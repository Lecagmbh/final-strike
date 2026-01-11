import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User { id: string; username: string; }

interface AuthState {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isLoading: true,
      setAuth: (token, user) => set({ token, user, isLoading: false }),
      logout: () => set({ token: null, user: null, isLoading: false }),
      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'final-strike-auth',
      onRehydrateStorage: () => (state) => { if (state) state.isLoading = false; },
    }
  )
);
