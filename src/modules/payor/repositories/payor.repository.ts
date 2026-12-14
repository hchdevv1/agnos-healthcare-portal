
import axios, {
  AxiosInstance,
} from 'axios';

import {
  Injectable,
  Logger,
} from '@nestjs/common';

import { handleHisTransportError } from '../../../common/utils/his-transport-error-handler';

import { GetPayorPlansDto } from '../dto/get-payor-plans.dto';
import { GetPayorPlansResponseDto } from '../dto/get-payor-plans-response.dto';
import { UpdatePayorDto } from '../dto/update-payor.dto';
import { UpdatePayorResponseDto } from '../dto/update-payor-response.dto';

@Injectable()
export class PayorRepository {
  private readonly logger = new Logger(
    PayorRepository.name,
  );

  private readonly axiosClient: AxiosInstance;

  constructor() {
    this.axiosClient = axios.create({
      timeout: Number(
        process.env.TRAKCARE_TIMEOUT_MS ??
          30000,
      ),
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async getPayorPlans(
    payload: GetPayorPlansDto,
  ): Promise<GetPayorPlansResponseDto> {
    const apiUrl =
      `${process.env.TRAKCARE_URL}` +
      `${process.env.TRAKCARE_API_GATEWAY_PATH}` +
      `${process.env.TRAKCARE_PAYOR_GET_PAYORPLANS_ENDPOINT}`;

    this.logger.log(
      'Calling TRAKCARE GetPayorPlans API',
    );

    try {
      const response =
        await this.axiosClient.post<GetPayorPlansResponseDto>(
          apiUrl,
          payload,
        );

      this.logger.log(
        'Received response from TRAKCARE GetPayorPlans API',
      );

      return response.data;
    } catch (error) {
      handleHisTransportError(
        error,
        this.logger,
        'HIS GetPayorPlans',
      );
    }
  }

  async updatePayor(
    payload: UpdatePayorDto,
  ): Promise<UpdatePayorResponseDto> {
    const apiUrl =
      `${process.env.TRAKCARE_URL}` +
      `${process.env.TRAKCARE_API_GATEWAY_PATH}` +
      `${process.env.TRAKCARE_PAYOR_UPDATE_PAYORPLANS_ENDPOINT}`;

    this.logger.log(
      'Calling TRAKCARE UpdatePayor API',
    );

    try {
      const response =
        await this.axiosClient.post<UpdatePayorResponseDto>(
          apiUrl,
          payload,
        );

      this.logger.log(
        'Received response from TRAKCARE UpdatePayor API',
      );

      return response.data;
    } catch (error) {
      handleHisTransportError(
        error,
        this.logger,
        'HIS UpdatePayor',
      );
    }
  }
}
