import {
  BadGatewayException,
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';

import { VisitListDto } from './dto/visit-list.dto';
import { VisitListResponseDto } from './dto/visit-list-response.dto';
import { VisitsRepository } from './repositories/visits.repository';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { CreateEpisodeResponseDto } from './dto/create-episode-response.dto';
import { HisCreateEpisodeResponseDto } from './dto/external/his-create-episode-response.dto';
import { handleHisBusinessResponse } from '../../common/utils/his-response-handler';

import { ClaimFormDto } from './dto/claim-form.dto';
import { ClaimFormResponseDto } from './dto/claim-form-response.dto';
import { HisClaimFormResponseDto } from './dto/external/his-claim-form-response.dto';

@Injectable()
export class VisitsService {
  private readonly logger =
    new Logger(VisitsService.name);

  constructor(
    private readonly visitsRepository: VisitsRepository,
  ) {}

  async getVisitList(
    payload: VisitListDto,
  ): Promise<
    Omit<
      VisitListResponseDto,
      'StatusCode' | 'errors'
    >
  > {
    const response =
      await this.visitsRepository.getVisitList(
        payload,
      );

    if (
      !response ||
      typeof response.StatusCode !==
        'number'
    ) {
      this.logger.error(
        'TRAKCARE GetVisitList returned malformed response',
      );

      throw new BadGatewayException({
        message:
          'Invalid response from TRAKCARE service',
      });
    }

    switch (response.StatusCode) {
      case 200: {
        this.logger.log(
          'Visit list retrieved successfully',
        );

        /**
         * Remove integration-only fields
         * before returning public API response.
         */
        const {
          StatusCode,
          errors,
          ...result
        } = response;

        return result;
      }

      case 400:
        this.logger.warn(
          'TRAKCARE GetVisitList validation failed',
        );

        throw new BadRequestException({
          message:
            response.errors?.[0]
              ?.message ??
            'Validation failed',
          errors:
            response.errors ?? [],
        });

      case 404:
        this.logger.warn(
          'TRAKCARE GetVisitList not found',
        );

        throw new NotFoundException({
          message:
            response.errors?.[0]
              ?.message ??
            'Visit data not found',
          errors:
            response.errors ?? [],
        });

      case 409:
        this.logger.warn(
          'TRAKCARE GetVisitList conflict detected',
        );

        throw new ConflictException({
          message:
            response.errors?.[0]
              ?.message ??
            'Duplicate or conflicting data',
          errors:
            response.errors ?? [],
        });

      case 500:
        this.logger.error(
          'TRAKCARE GetVisitList returned server error',
        );

        throw new BadGatewayException({
          message:
            'TRAKCARE service unavailable',
        });

      default:
        this.logger.error(
          `Unexpected TRAKCARE GetVisitList StatusCode: ${response.StatusCode}`,
        );

        throw new BadGatewayException({
          message:
            'Unexpected response from TRAKCARE service',
        });
    }
  }
async createEpisode(
  payload: CreateEpisodeDto,
): Promise<CreateEpisodeResponseDto> {
  const response: HisCreateEpisodeResponseDto =
    await this.visitsRepository.createEpisode(
      payload,
    );

  /**
   * Validate malformed HIS payload
   */
  if (
    !response ||
    response.StatusCode === undefined
  ) {
    this.logger.error(
      `TRAKCARE CreateEpisode returned malformed response for HN ${payload.hn}`,
    );

    throw new BadGatewayException({
      message:
        'Malformed response from external visit service',
    });
  }

  handleHisBusinessResponse(
    response,
    this.logger,
    'TRAKCARE CreateEpisode',
  );

  this.logger.log(
    `TRAKCARE CreateEpisode successful for HN ${payload.hn}`,
  );

  return {
    hn: response.hn,
    en: response.en,
    en_status: response.en_status,
    appointment_id:
      response.appointment_id,
    doctorID: response.doctorID,
    location_code:
      response.location_code,
    note: response.note,
  };
}


async setClaimForm2(
  payload: ClaimFormDto,
): Promise<ClaimFormResponseDto> {
  const response: HisClaimFormResponseDto =
    await this.visitsRepository.setClaimForm(payload);

  if (
    !response ||
    typeof response.StatusCode !== 'number'
  ) {
    throw new BadGatewayException(
      'Invalid response from TRAKCARE SetClaimForm',
    );
  }

  // ตรวจสอบ HTTP Status จาก HIS ก่อน
  if (
    response.StatusCode < 200 ||
    response.StatusCode >= 300
  ) {
    this.logger.error(
      `TRAKCARE SetClaimForm HTTP Error: ${response.StatusCode}`,
    );

    throw new BadGatewayException(
      `TRAKCARE SetClaimForm returned HTTP ${response.StatusCode}`,
    );
  }

  // ใช้ Business Response Handler ตามมาตรฐานเดิม
  handleHisBusinessResponse(
    response,
    this.logger,
    'TRAKCARE SetClaimForm',
  );

  // ตรวจสอบข้อมูล Success ที่จำเป็น
  if (
    response.status !== 'Success' ||
    !response.reference_id
  ) {
    throw new BadGatewayException(
      'Invalid success response from TRAKCARE SetClaimForm',
    );
  }

  return {
    status: response.status,
    reference_id: response.reference_id,
  };
}
async setClaimForm(
  payload: ClaimFormDto,
): Promise<ClaimFormResponseDto> {
  const response: HisClaimFormResponseDto =
    await this.visitsRepository.setClaimForm(
      payload,
    );

  /**
   * Validate HIS response structure
   */
  if (
    !response ||
    typeof response.StatusCode !== 'number'
  ) {
    this.logger.error(
      'TRAKCARE SetClaimForm returned malformed response',
    );

    throw new BadGatewayException(
      'Invalid response from TRAKCARE SetClaimForm',
    );
  }

  /**
   * Handle HIS business response.
   * Convert HIS StatusCode into appropriate
   * NestJS exceptions.
   */
  handleHisBusinessResponse(
    response,
    this.logger,
    'TRAKCARE SetClaimForm',
  );

  /**
   * Validate successful response payload
   */
  if (
    response.status !== 'Success' ||
    !response.reference_id
  ) {
    this.logger.error(
      'TRAKCARE SetClaimForm returned invalid success response',
    );

    throw new BadGatewayException(
      'Invalid success response from TRAKCARE SetClaimForm',
    );
  }

  this.logger.log(
    `TRAKCARE SetClaimForm successfully submitted. Reference ID: ${response.reference_id}`,
  );

  /**
   * Return public API response
   */
  return {
    status: response.status,
    reference_id: response.reference_id,
  };
}

}