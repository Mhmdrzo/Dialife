import type { PatientAuth } from "@/types/patient";

const AUTH_STORAGE_KEY = "dialife.patient-auth";

export function savePatientAuth(auth: PatientAuth): void {
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
}

function hasValidSession(auth: PatientAuth): boolean {
  if (!auth.token) {
    return false;
  }

  const expiresAt = Date.parse(auth.expireTime);

  // An unparseable date is left to the API; only a known, past expiry is rejected.
  return Number.isNaN(expiresAt) || expiresAt > Date.now();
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
    const auth = JSON.parse(stored) as PatientAuth;

    if (!hasValidSession(auth)) {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }

    return auth;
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
