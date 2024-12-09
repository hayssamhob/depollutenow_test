import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  rememberMe: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setRememberMe: (remember: boolean) => void;
  logout: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      rememberMe: false,
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setRememberMe: (remember) => set({ rememberMe: remember }),
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => ({
        setItem: (name, value) => {
          const state = JSON.parse(value);
          const storage = state.rememberMe ? localStorage : sessionStorage;
          storage.setItem(name, value);
        },
        getItem: (name) => {
          const localValue = localStorage.getItem(name);
          const sessionValue = sessionStorage.getItem(name);
          return localValue || sessionValue || null;
        },
        removeItem: (name) => {
          localStorage.removeItem(name);
          sessionStorage.removeItem(name);
        },
      })),
    }
  )
);