
import {
  BadGatewayException,
  Injectable,
  Logger,
} from '@nestjs/common';

import { handleHisBusinessResponse } from '../../common/utils/his-response-handler';

import { PayorRepository } from './repositories/payor.repository';

import { GetPayorPlansDto } from './dto/get-payor-plans.dto';
import { GetPayorPlansResponseDto } from './dto/get-payor-plans-response.dto';
import { UpdatePayorDto } from './dto/update-payor.dto';
import { UpdatePayorResponseDto } from './dto/update-payor-response.dto';

@Injectable()
export class PayorService {
  private readonly logger = new Logger(
    PayorService.name,
  );

  constructor(
    private readonly payorRepository: PayorRepository,
  ) {}

  async getPayorPlans(
    dto: GetPayorPlansDto,
  ): Promise<GetPayorPlansResponseDto> {
    this.logger.log(
      'Fetching payor plans',
    );

    const response =
      await this.payorRepository.getPayorPlans(
        dto,
      );

    handleHisBusinessResponse(
      response,
      this.logger,
      'TRAKCARE GetPayorPlans',
    );

    if (
      response.StatusCode !== 200 ||
      typeof response.total_payors !== 'number' ||
      !Array.isArray(response.payors)
    ) {
      this.logger.error(
        'TRAKCARE GetPayorPlans returned invalid response structure',
      );

      throw new BadGatewayException({
        message:
          'External HIS service returned invalid response',
      });
    }

    this.logger.log(
      `GetPayorPlans completed successfully with ${response.total_payors} payors`,
    );

    return response;
  }

  async updatePayor(
    dto: UpdatePayorDto,
  ): Promise<UpdatePayorResponseDto> {
    this.logger.log(
      'Updating patient payor information',
    );

    const response =
      await this.payorRepository.updatePayor(
        dto,
      );

    handleHisBusinessResponse(
      response,
      this.logger,
      'TRAKCARE UpdatePayor',
    );

    if (
      response.StatusCode !== 200 ||
      typeof response.message !== 'string'
    ) {
      this.logger.error(
        'TRAKCARE UpdatePayor returned invalid response structure',
      );

      throw new BadGatewayException({
        message:
          'External HIS service returned invalid response',
      });
    }

    this.logger.log(
      'UpdatePayor completed successfully',
    );

    return response;
  }
}
