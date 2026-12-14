import { ApiProperty } from '@nestjs/swagger';

export class PayorPlanDto {
  @ApiProperty({ example: '5' })
  plan_id!: string;

  @ApiProperty({ example: '002INHOH01' })
  plan_code!: string;

  @ApiProperty({ example: 'ประกันชีวิตกลุ่ม OPD' })
  plan_desc!: string;

  @ApiProperty({ example: 'ประกันชีวิต' })
  plan_alias!: string;

  @ApiProperty({ example: '2006-09-22' })
  date_from!: string;

  @ApiProperty({ example: '' })
  date_to!: string;
}

export class PayorItemDto {
  @ApiProperty({ example: '2' })
  payor_id!: string;

  @ApiProperty({ example: '002' })
  payor_code!: string;

  @ApiProperty({
    example: 'กรุงเทพประกันภัย จำกัด (มหาชน)',
  })
  payor_desc!: string;

  @ApiProperty({ example: 2 })
  plan_count!: number;

  @ApiProperty({
    type: [PayorPlanDto],
  })
  plan_list!: PayorPlanDto[];
}

export class GetPayorPlansResponseDto {
  @ApiProperty({ example: 200 })
  StatusCode!: number;

  @ApiProperty({ example: 1 })
  total_payors!: number;

  @ApiProperty({
    type: [PayorItemDto],
  })
  payors!: PayorItemDto[];
}