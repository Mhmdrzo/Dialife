import { getPatientToken } from "@/lib/auth";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5080"
).replace(/\/$/, "");

interface ApiResponse<T> {
  isSuccess: boolean;
  data: T | null;
  errors: string[];
}

export class ApiError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);

  // Always send the stored bearer token unless the caller provided one.
  // Without this, a single forgotten header makes the API answer 401.
  if (!headers.has("Authorization")) {
    const token = getPatientToken();

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  if (init?.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: "no-store",
    ...init,
    headers,
  });

  let payload: ApiResponse<T> | null = null;

  try {
    payload = (await response.json()) as ApiResponse<T>;
  } catch {
    // The response was not JSON; handled below with a generic message.
  }

  if (!response.ok || !payload?.isSuccess || payload.data == null) {
    const message =
      payload?.errors?.filter(Boolean).join("، ") ||
      "دریافت اطلاعات از سرور ممکن نشد.";

    throw new ApiError(message, response.status);
  }

  return payload.data;
}

/**
 * Calls a Dialife API endpoint and unwraps the shared ApiResponse envelope.
 */
export function apiGet<T>(path: string, init?: RequestInit): Promise<T> {
  return request<T>(path, { ...init, method: "GET" });
}

/**
 * Sends JSON to a Dialife API endpoint and unwraps the shared ApiResponse envelope.
 */
export function apiPost<T>(
  path: string,
  body: unknown,
  init?: RequestInit,
): Promise<T> {
  return request<T>(path, {
    ...init,
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function getApiErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "خطای غیرمنتظره‌ای رخ داد. لطفاً دوباره تلاش کنید.";
}
