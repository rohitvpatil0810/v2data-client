'use client';

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { logout as logoutRequest } from '@/lib/api/auth';
import {
  TOKENS_CHANGED_EVENT,
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setTokens,
} from './tokens';

interface AuthContextValue {
  accessToken: string | null;
  isAuthenticated: boolean;
  isReady: boolean;
  login: (accessToken: string, refreshToken: string) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function subscribeToTokens(onStoreChange: () => void): () => void {
  window.addEventListener(TOKENS_CHANGED_EVENT, onStoreChange);
  window.addEventListener('storage', onStoreChange);
  return () => {
    window.removeEventListener(TOKENS_CHANGED_EVENT, onStoreChange);
    window.removeEventListener('storage', onStoreChange);
  };
}

function getServerAccessToken(): string | null {
  return null;
}

function subscribeToNothing(): () => void {
  return () => {};
}

function getIsReady(): boolean {
  return true;
}

function getServerIsReady(): boolean {
  return false;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const accessToken = useSyncExternalStore(
    subscribeToTokens,
    getAccessToken,
    getServerAccessToken,
  );
  const isReady = useSyncExternalStore(subscribeToNothing, getIsReady, getServerIsReady);

  const login = useCallback((nextAccessToken: string, nextRefreshToken: string) => {
    setTokens(nextAccessToken, nextRefreshToken);
  }, []);

  const logout = useCallback(async () => {
    const refreshToken = getRefreshToken();
    try {
      if (refreshToken) await logoutRequest(refreshToken);
    } catch {
      // Local sign-out proceeds even if the backend token revoke fails.
    } finally {
      clearTokens();
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ accessToken, isAuthenticated: accessToken !== null, isReady, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
