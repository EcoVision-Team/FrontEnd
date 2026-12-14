import { create } from 'zustand';
import type { AuthUser } from '@/shared/types';

const REFRESH_TOKEN_KEY = 'ecovision.refresh_token';
const USER_KEY = 'ecovision.user';
const REMEMBER_KEY = 'ecovision.remember';

function readStoredRefreshToken(): string | null {
  if (typeof window === 'undefined') return null;
  return (
    window.localStorage.getItem(REFRESH_TOKEN_KEY) ??
    window.sessionStorage.getItem(REFRESH_TOKEN_KEY)
  );
}

function readStoredUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  const raw =
    window.localStorage.getItem(USER_KEY) ??
    window.sessionStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: AuthUser | null;
  rememberMe: boolean;
  sessionNotice: string | null;
  setSession: (params: {
    accessToken: string;
    refreshToken: string;
    user: AuthUser;
    rememberMe?: boolean;
  }) => void;
  updateUser: (patch: Partial<AuthUser>) => void;
  setAccessToken: (token: string | null) => void;
  clearSession: (notice?: string | null) => void;
  clearNotice: () => void;
}

const initialRefresh = readStoredRefreshToken();
const initialUser = readStoredUser();

export const useAuthStore = create<AuthState>((set, get) => ({
  // Access token stays in memory; if refresh token exists on reload, restore an active session token in demo mode
  accessToken: initialRefresh ? 'restored-memory-jwt' : null,
  refreshToken: initialRefresh,
  user: initialUser,
  rememberMe:
    typeof window !== 'undefined' &&
    window.localStorage.getItem(REMEMBER_KEY) === 'true',
  sessionNotice: null,

  setSession: ({ accessToken, refreshToken, user, rememberMe = true }) => {
    if (typeof window !== 'undefined') {
      const storage = rememberMe ? window.localStorage : window.sessionStorage;
      const other = rememberMe ? window.sessionStorage : window.localStorage;
      other.removeItem(REFRESH_TOKEN_KEY);
      other.removeItem(USER_KEY);
      storage.setItem(REFRESH_TOKEN_KEY, refreshToken);
      storage.setItem(USER_KEY, JSON.stringify(user));
      window.localStorage.setItem(REMEMBER_KEY, String(rememberMe));
    }
    set({
      accessToken,
      refreshToken,
      user,
      rememberMe,
      sessionNotice: null,
    });
  },

  updateUser: (patch) => {
    const current = get().user;
    if (!current) return;
    const updated = { ...current, ...patch };
    if (typeof window !== 'undefined') {
      const storage = get().rememberMe ? window.localStorage : window.sessionStorage;
      storage.setItem(USER_KEY, JSON.stringify(updated));
    }
    set({ user: updated });
  },

  setAccessToken: (accessToken) => set({ accessToken }),

  clearSession: (notice = null) => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(REFRESH_TOKEN_KEY);
      window.localStorage.removeItem(USER_KEY);
      window.sessionStorage.removeItem(REFRESH_TOKEN_KEY);
      window.sessionStorage.removeItem(USER_KEY);
    }
    set({
      accessToken: null,
      refreshToken: null,
      user: null,
      sessionNotice: notice,
    });
  },

  clearNotice: () => set({ sessionNotice: null }),
}));
