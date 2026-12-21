export class HisAppointmentPayorDto {
  payor_code?: string;

  payor_desc?: string;

  plan_code?: string;

  plan_desc?: string;

  plan_alias?: string;
}

export class HisAppointmentDetailDto {
  en?: string;

  appointment_id?: string;

  appointment_date?: string;

  appointment_time?: string;

  location_code?: string;

  location_desc?: string;

  doctor_code?: string;

  doctor_desc?: string;

  service_code?: string;

  service_desc?: string;

  appointment_status?: string;

  note?: string;

  overbook?: boolean;

  payor?: HisAppointmentPayorDto[] | null;
}
export class HisGetAppointmentResponseDto {
  hn?: string;

  Appointments?: HisAppointmentDetailDto;
}