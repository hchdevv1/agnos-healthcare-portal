
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class HisClaimFormErrorDto {
  @ApiProperty({
    example: 'hn',
  })
  field!: string;

  @ApiProperty({
    example: 'Invalid hospital number',
  })
  message!: string;
}

export class HisClaimFormResponseDto {
  @ApiProperty({
    example: 'Success',
  })
  status!: string;

  @ApiProperty({
    example: 'CFA-2611240001',
  })
  reference_id!: string;


  @ApiPropertyOptional({
    example: 200,
  })
  StatusCode?: number;

  @ApiPropertyOptional({
    type: [HisClaimFormErrorDto],
  })
  errors?: HisClaimFormErrorDto[];
}
