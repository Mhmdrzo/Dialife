export type PatientGender = "Male" | "Female";

export type PractitionerRole = "Doctor" | "Nurse";

export interface PatientPractitioner {
  practitionerId: string | null;
  name: string;
  specialty: string | null;
  mobileNumber: string | null;
  role: PractitionerRole | null;
}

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
  doctor: PatientPractitioner;
  nurse: PatientPractitioner;
  /** Optional until the backend exposes dialysis program details. */
  dialysisStartDate?: string | null;
  dialysisCenter?: string | null;
}
