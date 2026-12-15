import { apiRequest, apiRequestMessage } from './client';
import type { LoginRequest, LoginResponse, RegistrationRequest } from './types';

export function login(request: LoginRequest): Promise<LoginResponse> {
  return apiRequest<LoginResponse>(
    '/auth/login',
    { method: 'POST', body: JSON.stringify(request) },
    { auth: false, retryOnUnauthorized: false },
  );
}

export function register(request: RegistrationRequest): Promise<string> {
  return apiRequestMessage('/auth/register', {
    method: 'POST',
    body: JSON.stringify(request),
  });
}

export function verifyEmail(token: string): Promise<string> {
  return apiRequestMessage(`/auth/verify?token=${encodeURIComponent(token)}`, {
    method: 'GET',
  });
}

export function setPasswordAfterVerification(token: string, password: string): Promise<string> {
  return apiRequestMessage('/auth/verify/set-password', {
    method: 'POST',
    body: JSON.stringify({ token, password }),
  });
}

export function requestPasswordReset(email: string): Promise<string> {
  return apiRequestMessage('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export function validateResetToken(token: string): Promise<string> {
  return apiRequestMessage(`/auth/reset-password?token=${encodeURIComponent(token)}`, {
    method: 'GET',
  });
}

export function setPasswordAfterReset(token: string, password: string): Promise<string> {
  return apiRequestMessage('/auth/reset-password/set-password', {
    method: 'POST',
    body: JSON.stringify({ token, password }),
  });
}

export function logout(refreshToken: string): Promise<string> {
  return apiRequestMessage('/auth/logout', {
    method: 'POST',
    body: JSON.stringify({ refreshToken }),
  });
}
