
import { ApiProperty } from '@nestjs/swagger';

export class ClaimFormResponseDto {
  @ApiProperty({
    description: 'Claim form submission status',
    example: 'Success',
  })
  status!: string;

  @ApiProperty({
    description: 'Claim form reference ID',
    example: 'CFA-2611240001',
  })
  reference_id!: string;
}
