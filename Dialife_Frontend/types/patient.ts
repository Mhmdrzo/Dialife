export type PatientGender = "Male" | "Female";

export interface PatientAuth {
  patientId: string;
  firstName: string;
  lastName: string;
  nationalCode: string;
  mobileNumber: string;
  gender: PatientGender | null;
  hasPassword: boolean;
  token: string;
  expireTime: string;
}

export interface RequestOtpResult {
  mobileNumber: string;
}

export interface PatientProfile {
  patientId: string;
  firstName: string;
  lastName: string;
  nationalCode: string;
  mobileNumber: string;
  gender: PatientGender | null;
  birthDate: string | null;
  bloodGroup: string | null;
  address: string | null;
  hasPassword: boolean;
}
