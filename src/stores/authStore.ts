import { create } from 'zustand';
import type { Session, User } from '@supabase/supabase-js';
import type { Database } from '@/types/database.types';

type Profile = Database['public']['Tables']['profiles']['Row'];
type UserRole = 'client' | 'contractor';

interface AuthState {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  activeRole: UserRole;
  isLoading: boolean;
  isOnboarded: boolean;

  setSession: (session: Session | null) => void;
  setProfile: (profile: Profile | null) => void;
  switchRole: (role: UserRole) => void;
  setLoading: (loading: boolean) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  session: null,
  user: null,
  profile: null,
  activeRole: 'client',
  isLoading: true,
  isOnboarded: false,

  setSession: (session) =>
    set({
      session,
      user: session?.user ?? null,
    }),

  setProfile: (profile) =>
    set({
      profile,
      activeRole: profile?.active_role ?? 'client',
      isOnboarded: profile?.onboarding_completed ?? false,
    }),

  switchRole: (role) => {
    const { profile } = get();
    if (!profile?.roles_enabled.includes(role)) return;
    set({ activeRole: role });
  },

  setLoading: (isLoading) => set({ isLoading }),

  signOut: () =>
    set({
      session: null,
      user: null,
      profile: null,
      activeRole: 'client',
      isOnboarded: false,
    }),
}));
