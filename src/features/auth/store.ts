import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthState } from './types';
import { STORAGE_KEYS } from '@/config/constants';

/**
 * Auth store with persistence.
 *
 * Uses Zustand's persist middleware to survive page reloads.
 * Only token and user are persisted — isLoading is transient state.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: (user, token) => {
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        set({ user, token, isAuthenticated: true });
      },

      logout: () => {
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
        set({ user: null, token: null, isAuthenticated: false });
      },

      setUser: (user) => set({ user }),
      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'auth-storage',
      // Only persist what's needed — skip transient state
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
