import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  displayName: string;
  avatar_url?: string;
  tier: 'free' | 'pro' | 'creator';
  credits_remaining: number;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  updateCredits: (credits: number) => void;
  upgradeTier: (tier: 'free' | 'pro' | 'creator') => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: {
    id: '1',
    email: 'demo@loopforge.ai',
    displayName: 'Demo User',
    tier: 'free',
    credits_remaining: 3,
  }, // Demo user for development
  isLoading: false,
  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  updateCredits: (credits) =>
    set((state) => ({
      user: state.user ? { ...state.user, credits_remaining: credits } : null,
    })),
  upgradeTier: (tier) =>
    set((state) => ({
      user: state.user ? { ...state.user, tier } : null,
    })),
}));