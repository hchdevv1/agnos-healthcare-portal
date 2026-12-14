
import { ApiProperty } from '@nestjs/swagger';

export class UpdatePayorResponseDto {
  @ApiProperty({
    example: 200,
    description: 'HIS response status code',
  })
  StatusCode!: number;

  @ApiProperty({
    example: '',
    description: 'Response message from HIS',
  })
  message!: string;
}
