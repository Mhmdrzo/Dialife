import type { PatientAuth } from "@/types/patient";

const AUTH_STORAGE_KEY = "dialife.patient-auth";

export function savePatientAuth(auth: PatientAuth): void {
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
}

export function getPatientAuth(): PatientAuth | null {
  if (typeof window === "undefined") {
    return null;
  }

  const stored = window.localStorage.getItem(AUTH_STORAGE_KEY);

  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored) as PatientAuth;
  } catch {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
}

export function getPatientToken(): string | null {
  return getPatientAuth()?.token ?? null;
}

export function clearPatientAuth(): void {
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}
