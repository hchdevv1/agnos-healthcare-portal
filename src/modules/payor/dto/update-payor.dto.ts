
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsDateString,
  IsInt,
  IsString,
  ValidateIf,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class UpdatePayorInsuranceDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Insurance rank',
    nullable: true,
  })
  @ValidateIf((_object, value) => value !== undefined && value !== null)
  @IsInt()
  insurance_rank?: number | null;

  @ApiProperty({
    example: 'CTI0086',
    description: 'Payor code',
  })
  @IsString()
  payor_code!: string;

  @ApiProperty({
    example: 'ชับบ์ ไลฟ์ แอสชัวรันซ์ จำกัด (มหาชน)',
    description: 'Payor description',
  })
  @IsString()
  payor_desc!: string;

  @ApiProperty({
    example: 'CTI008756',
    description: 'Plan code',
  })
  @IsString()
  plan_code!: string;

  @ApiProperty({
    example: 'ประกันชีวิตกลุ่ม OPD',
    description: 'Plan description',
  })
  @IsString()
  plan_desc!: string;

  @ApiPropertyOptional({
    example: '2026-11-23T00:00:00Z',
    description: 'Insurance date',
    nullable: true,
  })
  @ValidateIf((_object, value) => value !== undefined && value !== null)
  @IsDateString()
  insurance_date?: string | null;
}

export class UpdatePayorDto {
  @ApiProperty({
    example: '53-034xxx',
    description: 'Patient hospital number',
  })
  @IsString()
  hn!: string;

  @ApiProperty({
    example: 'O123456-69',
    description: 'Visit number',
  })
  @IsString()
  vn!: string;

  @ApiProperty({
    type: [UpdatePayorInsuranceDto],
    description: 'Patient insurance list',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdatePayorInsuranceDto)
  insurance_list!: UpdatePayorInsuranceDto[];

    @ApiPropertyOptional({
    example: 'หมายเหตุ: ข้อมูลที่แสดงเป็นข้อมูลตัวอย่างเท่านั้น',
    description: 'Additional note',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  note?: string | null;
}
