import { ApiProperty } from '@nestjs/swagger';

import {
  IsString,
  ValidateIf,
} from 'class-validator';

export class GetPayorPlansDto {
  @ApiProperty({
    description: 'Payor code',
    example: '2',
    nullable: true,
  })
  @ValidateIf((_object, value) => value !== null)
  @IsString()
  payor_code!: string | null;

  @ApiProperty({
    description: 'Plan code',
    example: '',
    nullable: true,
  })
  @ValidateIf((_object, value) => value !== null)
  @IsString()
  plan_code!: string | null;
}