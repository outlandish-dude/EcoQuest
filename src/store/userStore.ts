import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types/user';
import { supabase } from '../lib/supabase';

export const LEVELS = [
  { level: 1, xp: 0, title: 'Eco Seedling' },
  { level: 2, xp: 100, title: 'Green Starter' },
  { level: 3, xp: 250, title: 'Eco Explorer' },
  { level: 4, xp: 500, title: 'Eco Guardian' },
  { level: 5, xp: 1000, title: 'Eco Warrior' },
];

export function getLevelInfo(xp: number) {
  const current = [...LEVELS].reverse().find((l) => xp >= l.xp) || LEVELS[0];
  return current;
}

interface UserState {
  user: User | null;
  badges: string[];
  isAuthenticated: boolean;
  isLoading: boolean;

  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  addXP: (amount: number) => void;
  incrementStreak: () => void;
  unlockBadge: (badgeId: string) => void;
  resetProgress: () => void;
  deleteAccount: () => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      badges: [],
      isAuthenticated: false,
      isLoading: false,

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setLoading: (loading) => set({ isLoading: loading }),

      addXP: (amount) =>
        set((state) => {
          if (!state.user) return {};
          const newXp = state.user.xp + amount;
          
          // Async sync to Supabase
          supabase.from('profiles').update({ xp: newXp }).eq('id', state.user.id).then();

          return {
            user: { ...state.user, xp: newXp }
          };
        }),

      incrementStreak: () =>
        set((state) => {
          if (!state.user) return { user: null };
          
          const today = new Date().toDateString();
          const lastActive = new Date(state.user.lastActive).toDateString();
          
          if (today === lastActive) {
            return { user: state.user };
          }
          
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          
          let newStreak = state.user.streakDays;
          if (lastActive === yesterday.toDateString()) {
            newStreak += 1;
          } else {
            newStreak = 1; 
          }
          
          const isoNow = new Date().toISOString();
          
          // Async sync to Supabase
          supabase.from('profiles').update({ 
            streak_days: newStreak, 
            last_active: isoNow.split('T')[0] 
          }).eq('id', state.user.id).then();

          return {
            user: {
              ...state.user,
              streakDays: newStreak,
              lastActive: isoNow
            }
          };
        }),

      unlockBadge: (badgeId) =>
        set((state) => {
          if (state.badges.includes(badgeId)) return {};
          const nextBadges = [...state.badges, badgeId];
          return { badges: nextBadges };
        }),

      resetProgress: () =>
        set((state) => {
          if (!state.user) return {};
          const isoNow = new Date().toISOString();
          
          supabase.from('profiles').update({ 
            xp: 0, 
            streak_days: 0, 
            last_active: isoNow.split('T')[0] 
          }).eq('id', state.user.id).then();

          return {
            badges: [],
            user: {
              ...state.user,
              xp: 0,
              streakDays: 0,
              lastActive: isoNow
            }
          };
        }),

      deleteAccount: () => {
        const { user } = get();
        if (user) {
          // Cascade deleting profile in Supabase
          supabase.from('profiles').delete().eq('id', user.id).then(() => {
            supabase.auth.signOut().then();
          });
        }
        set({
          user: null,
          badges: [],
          isAuthenticated: false,
          isLoading: false
        });
      },

      logout: () => {
        supabase.auth.signOut().then();
        set({ user: null, isAuthenticated: false, badges: [] });
      },
    }),
    {
      name: 'ecoquest-user',
    }
  )
);
