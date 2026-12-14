
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMinSize,
  Equals,
  IsArray,
  IsBoolean,
  IsEmail,
  IsIn,
  IsInt,
  IsString,
  Matches,
  Min,
  Validate,
  ValidateIf,
  ValidateNested,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
  registerDecorator,
  ValidationOptions,
} from 'class-validator';
import { Type } from 'class-transformer';

/**
 * Validate that at least one identity field is provided:
 * national_id or passport_no.
 */
@ValidatorConstraint({
  name: 'atLeastOneIdentity',
  async: false,
})
class AtLeastOneIdentityConstraint
  implements ValidatorConstraintInterface
{
  validate(_: unknown, args: ValidationArguments): boolean {
    const object = args.object as ClaimFormDto;

    const nationalId =
      typeof object.national_id === 'string'
        ? object.national_id.trim()
        : '';

    const passportNo =
      typeof object.passport_no === 'string'
        ? object.passport_no.trim()
        : '';

    return nationalId.length > 0 || passportNo.length > 0;
  }

  defaultMessage(): string {
    return 'Either national_id or passport_no must be provided';
  }
}

/**
 * Validate accident datetime format:
 * YYYY-MM-DD HH:mm:ssZ
 * and ensure the datetime is not in the future.
 */
@ValidatorConstraint({
  name: 'validAccidentDatetime',
  async: false,
})
class ValidAccidentDatetimeConstraint
  implements ValidatorConstraintInterface
{
  validate(value: unknown): boolean {
    if (typeof value !== 'string') {
      return false;
    }

    const match = value.match(
      /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})Z$/,
    );

    if (!match) {
      return false;
    }

    const [, year, month, day, hour, minute, second] = match;

    const date = new Date(
      Date.UTC(
        Number(year),
        Number(month) - 1,
        Number(day),
        Number(hour),
        Number(minute),
        Number(second),
      ),
    );

    // Reject invalid calendar dates and times.
    if (
      date.getUTCFullYear() !== Number(year) ||
      date.getUTCMonth() !== Number(month) - 1 ||
      date.getUTCDate() !== Number(day) ||
      date.getUTCHours() !== Number(hour) ||
      date.getUTCMinutes() !== Number(minute) ||
      date.getUTCSeconds() !== Number(second)
    ) {
      return false;
    }

    return date.getTime() <= Date.now();
  }

  defaultMessage(): string {
    return 'accident_datetime must use YYYY-MM-DD HH:mm:ssZ format and cannot be in the future';
  }
}

export class ClaimFormInsuranceDto {
  @ApiProperty({
    description: 'Insurance rank',
    example: 1,
  })
  @IsInt()
  @Min(1)
  insurancerank!: number;

  @ApiProperty({
    description: 'Insurance company name',
    example: 'เอเชียประกันภัย จำกัด (มหาชน)',
  })
  @IsString()
  insurancename!: string;

  @ApiPropertyOptional({
    description: 'Insurance policy number',
    example: 'POL-0012345',
  })
  @ValidateIf(
    (object: ClaimFormInsuranceDto) =>
      object.policyno !== undefined && object.policyno !== null,
  )
  @IsString()
  policyno?: string;
}

export class ClaimFormDto {
  @ApiPropertyOptional({
    description: 'Document language',
    enum: ['th', 'en'],
    example: 'th',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      object.document_language !== undefined &&
      object.document_language !== null &&
      object.document_language !== '',
  )
  @IsIn(['th', 'en'])
  document_language?: string;

  @ApiPropertyOptional({
    description: 'Clinic or location code',
    example: 'MED01',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      object.location !== undefined && object.location !== null,
  )
  @IsString()
  location?: string;

  @ApiProperty({
    description: 'Hospital number',
    example: '64-024577',
  })
  @IsString()
  hn!: string;

  @ApiPropertyOptional({
    description: 'Thai national identification number (13 digits)',
    example: '1101700203451',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      typeof object.national_id === 'string' &&
      object.national_id.trim() !== '',
  )
  @IsString()
  @Matches(/^\d{13}$/, {
    message: 'national_id must contain exactly 13 digits',
  })
  national_id?: string;

  @ApiPropertyOptional({
    description: 'Passport number',
    example: 'AB1234567',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      typeof object.passport_no === 'string' &&
      object.passport_no.trim() !== '',
  )
  @IsString()
  passport_no?: string;

  @Validate(AtLeastOneIdentityConstraint)
  private readonly identityValidation?: string;

  @ApiPropertyOptional({
    description: 'Patient prefix',
    example: 'นาย',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      object.prefix !== undefined && object.prefix !== null,
  )
  @IsString()
  prefix?: string;

  @ApiPropertyOptional({
    description: 'Patient first name',
    example: 'สมชาย',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      object.first_name !== undefined && object.first_name !== null,
  )
  @IsString()
  first_name?: string;

  @ApiPropertyOptional({
    description: 'Patient middle name',
    example: '',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      object.middle_name !== undefined && object.middle_name !== null,
  )
  @IsString()
  middle_name?: string;

  @ApiPropertyOptional({
    description: 'Patient last name',
    example: 'ใจดี',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      object.last_name !== undefined && object.last_name !== null,
  )
  @IsString()
  last_name?: string;

  @ApiPropertyOptional({
    description: 'Patient gender',
    example: 'Male',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      object.gender !== undefined && object.gender !== null,
  )
  @IsString()
  gender?: string;

  @ApiPropertyOptional({
    description: 'Birth date (YYYY-MM-DD)',
    example: '1985-04-12',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      typeof object.birth_date === 'string' &&
      object.birth_date.trim() !== '',
  )
  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'birth_date must use YYYY-MM-DD format',
  })
  birth_date?: string;

  @ApiPropertyOptional({
    description: 'Patient address',
    example: '99/1 ถนนสุขุมวิท กรุงเทพฯ 10110',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      object.address !== undefined && object.address !== null,
  )
  @IsString()
  address?: string;

  @ApiPropertyOptional({
    description: 'Patient phone number',
    example: '0812345678',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      object.phone !== undefined && object.phone !== null,
  )
  @IsString()
  phone?: string;

  @ApiPropertyOptional({
    description: 'Patient email',
    example: 'somchai@example.com',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      typeof object.email === 'string' && object.email.trim() !== '',
  )
  @IsEmail()
  email?: string;

  @ApiProperty({
    description: 'Visit number',
    example: 'VN26112400001',
  })
  @IsString()
  vn!: string;

  @ApiProperty({
    description: 'Patient consent must be true',
    example: true,
  })
  @IsBoolean()
  @Equals(true, {
    message: 'consent must be true',
  })
  consent!: boolean;

  @ApiProperty({
    description: 'Whether the patient has sickness',
    example: true,
  })
  @IsBoolean()
  sick!: boolean;

  @ApiPropertyOptional({
    description: 'Sickness symptoms (required when sick is true)',
    example: 'ไข้ไอ 3 วัน',
  })
  @ValidateIf((object: ClaimFormDto) => object.sick === true)
  @IsString()
  @Matches(/\S/, {
    message: 'sick_symptom must not be empty when sick is true',
  })
  sick_symptom?: string;

  @ApiProperty({
    description: 'Whether the visit is related to an accident',
    example: true,
  })
  @IsBoolean()
  accident!: boolean;

  @ApiPropertyOptional({
    description:
      'Accident datetime (YYYY-MM-DD HH:mm:ssZ), required when accident is true',
    example: '2026-11-23 11:30:00Z',
  })
  @ValidateIf((object: ClaimFormDto) => object.accident === true)
  @Validate(ValidAccidentDatetimeConstraint)
  accident_datetime?: string;

  @ApiProperty({
    description: 'Insurance information',
    type: [ClaimFormInsuranceDto],
    example: [
      {
        insurancerank: 1,
        insurancename: 'เอเชียประกันภัย จำกัด (มหาชน)',
        policyno: 'POL-0012345',
      },
    ],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ClaimFormInsuranceDto)
  insurance_list!: ClaimFormInsuranceDto[];

  @ApiPropertyOptional({
    description: 'Patient signature in Base64 PNG format',
    example: 'iVBORw0KGgoAAAANSUhEUgAA...',
  })
  @ValidateIf(
    (object: ClaimFormDto) =>
      typeof object.signature === 'string' &&
      object.signature.trim() !== '',
  )
  @IsString()
  @Matches(/^[A-Za-z0-9+/]+={0,2}$/, {
    message: 'signature must be a valid Base64 string',
  })
  signature?: string;
}
