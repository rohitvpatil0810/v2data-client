/**
 * Browser token storage for the stateless Spring JWT pair.
 * The backend returns both tokens in the login response body, so the client
 * stores them locally and refreshes through POST /auth/refresh-token.
 * Moving the refresh token to an httpOnly cookie needs a backend or BFF
 * change and is tracked as future work in the client README.
 */
const ACCESS_TOKEN_KEY = 'v2data.accessToken';
const REFRESH_TOKEN_KEY = 'v2data.refreshToken';
export const TOKENS_CHANGED_EVENT = 'v2data:tokens-changed';

function read(key: string): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(key);
}

function notify() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(TOKENS_CHANGED_EVENT));
  }
}

export function getAccessToken(): string | null {
  return read(ACCESS_TOKEN_KEY);
}

export function getRefreshToken(): string | null {
  return read(REFRESH_TOKEN_KEY);
}

export function setTokens(accessToken: string, refreshToken: string): void {
  window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  window.localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  notify();
}

export function clearTokens(): void {
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(REFRESH_TOKEN_KEY);
  notify();
}
