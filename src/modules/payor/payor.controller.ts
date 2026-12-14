
import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';

import {
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { PayorService } from './payor.service';

import { GetPayorPlansDto } from './dto/get-payor-plans.dto';
import { GetPayorPlansResponseDto } from './dto/get-payor-plans-response.dto';
import { UpdatePayorDto } from './dto/update-payor.dto';
import { UpdatePayorResponseDto } from './dto/update-payor-response.dto';

@ApiTags('Payor')
@Controller('payor')
export class PayorController {
  constructor(
    private readonly payorService: PayorService,
  ) {}

  @Post('get-payor-plans')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get payor plans',
    description:
      'Retrieve payor and insurance plan information from external HIS system.',
  })
  @ApiBody({
    type: GetPayorPlansDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Payor plans retrieved successfully.',
    type: GetPayorPlansResponseDto,
  })
  async getPayorPlans(
    @Body() getPayorPlansDto: GetPayorPlansDto,
  ): Promise<GetPayorPlansResponseDto> {
    return this.payorService.getPayorPlans(
      getPayorPlansDto,
    );
  }

  @Post('update-payor')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Update patient payor information',
    description:
      'Update patient insurance information through external HIS system.',
  })
  @ApiBody({
    type: UpdatePayorDto,
  })
  @ApiResponse({
    status: 200,
    description:
      'Patient payor information updated successfully.',
    type: UpdatePayorResponseDto,
  })
  async updatePayor(
    @Body() updatePayorDto: UpdatePayorDto,
  ): Promise<UpdatePayorResponseDto> {
    return this.payorService.updatePayor(
      updatePayorDto,
    );
  }
}
