import { API_BASE_URL } from '@/lib/site';
import { clearTokens, getAccessToken, getRefreshToken, setTokens } from '@/lib/auth/tokens';
import type { ApiEnvelope, FieldErrors, LoginResponse } from './types';

export class ApiError extends Error {
  status: number;
  fieldErrors?: FieldErrors;

  constructor(message: string, status: number, fieldErrors?: FieldErrors) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

function toFieldErrors(error: unknown): FieldErrors | undefined {
  if (!error || typeof error !== 'object' || Array.isArray(error)) return undefined;
  const entries = Object.entries(error as Record<string, unknown>).filter(
    (entry): entry is [string, string] => typeof entry[1] === 'string',
  );
  return entries.length > 0 ? Object.fromEntries(entries) : undefined;
}

async function parseEnvelope(response: Response): Promise<ApiEnvelope<unknown>> {
  try {
    return (await response.json()) as ApiEnvelope<unknown>;
  } catch {
    return { message: response.statusText || 'Request failed' };
  }
}

let refreshInFlight: Promise<boolean> | null = null;

async function refreshAccessToken(): Promise<boolean> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;
  refreshInFlight ??= (async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/refresh-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });
      if (!response.ok) return false;
      const envelope = (await response.json()) as ApiEnvelope<LoginResponse>;
      if (!envelope.data?.accessToken || !envelope.data?.refreshToken) return false;
      setTokens(envelope.data.accessToken, envelope.data.refreshToken);
      return true;
    } catch {
      return false;
    } finally {
      refreshInFlight = null;
    }
  })();
  return refreshInFlight;
}

interface ExecuteOptions {
  auth?: boolean;
  retryOnUnauthorized?: boolean;
}

async function execute(
  path: string,
  init: RequestInit,
  options: ExecuteOptions = {},
  retried = false,
): Promise<Response> {
  const headers = new Headers(init.headers);
  if (options.auth !== false) {
    const token = getAccessToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }
  const response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  if (response.status === 401 && options.retryOnUnauthorized !== false && !retried) {
    if (await refreshAccessToken()) {
      return execute(path, init, options, true);
    }
    clearTokens();
  }
  return response;
}

async function handleEnvelope<T>(response: Response): Promise<T> {
  const envelope = await parseEnvelope(response);
  if (!response.ok) {
    throw new ApiError(
      envelope.message || 'Request failed. Please try again.',
      response.status,
      toFieldErrors(envelope.error),
    );
  }
  return envelope.data as T;
}

export interface RequestOptions {
  auth?: boolean;
  retryOnUnauthorized?: boolean;
}

/** Authenticated JSON request. Unwraps the backend envelope and returns data. */
export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
  options: RequestOptions = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  const response = await execute(path, { ...init, headers }, options);
  return handleEnvelope<T>(response);
}

/** Request whose success payload is only the envelope message (register, verify). */
export async function apiRequestMessage(path: string, init: RequestInit = {}): Promise<string> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  const response = await execute(path, { ...init, headers }, { auth: false, retryOnUnauthorized: false });
  const envelope = await parseEnvelope(response);
  if (!response.ok) {
    throw new ApiError(
      envelope.message || 'Request failed. Please try again.',
      response.status,
      toFieldErrors(envelope.error),
    );
  }
  return envelope.message;
}

/** Raw JSON request for endpoints without the envelope (GET /notes returns a Page). */
export async function rawRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await execute(path, init);
  if (!response.ok) {
    const envelope = await parseEnvelope(response);
    throw new ApiError(
      envelope.message || 'Request failed. Please try again.',
      response.status,
      toFieldErrors(envelope.error),
    );
  }
  return (await response.json()) as T;
}
