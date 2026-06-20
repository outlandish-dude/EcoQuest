import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DailyChallenge } from '@/types/challenge';
import { useCarbonStore } from './carbonStore';

const ALL_CHALLENGES: DailyChallenge[] = [
  // Transport
  { id: 'ch1', title: 'Walk or Cycle Today', description: 'Skip your vehicle for one trip and walk or cycle instead', category: 'transport', xpReward: 50, co2SavedKg: 0.3, icon: '🚶', difficulty: 'easy', completed: false },
  { id: 'ch5', title: 'Use Public Transport', description: 'Take the bus or metro instead of driving today', category: 'transport', xpReward: 45, co2SavedKg: 0.6, icon: '🚌', difficulty: 'easy', completed: false },
  { id: 'ch12', title: 'Carpool or Rideshare', description: 'Share your commute with someone else today', category: 'transport', xpReward: 55, co2SavedKg: 0.9, icon: '🚗', difficulty: 'medium', completed: false },
  
  // Food
  { id: 'ch3', title: 'Skip Food Delivery', description: 'Cook at home or eat local instead of ordering delivery', category: 'food', xpReward: 30, co2SavedKg: 0.5, icon: '🥘', difficulty: 'easy', completed: false },
  { id: 'ch4', title: 'Meat-Free Meal', description: 'Replace one meat meal with a plant-based alternative', category: 'food', xpReward: 40, co2SavedKg: 0.8, icon: '🥗', difficulty: 'easy', completed: false },
  
  // Energy
  { id: 'ch6', title: 'Air-Dry Your Clothes', description: 'Skip the dryer and air-dry your laundry today', category: 'energy', xpReward: 25, co2SavedKg: 0.2, icon: '👕', difficulty: 'easy', completed: false },
  { id: 'ch7', title: '5-Minute Shorter Shower', description: 'Cut your shower by 5 minutes to save water and energy', category: 'energy', xpReward: 15, co2SavedKg: 0.1, icon: '🚿', difficulty: 'easy', completed: false },
  { id: 'ch8', title: 'Turn Off Standby', description: 'Unplug all devices not in use for the entire day', category: 'energy', xpReward: 20, co2SavedKg: 0.15, icon: '🔌', difficulty: 'easy', completed: false },
  
  // Shopping
  { id: 'ch2', title: 'Carry a Reusable Bottle', description: 'Avoid single-use plastic by carrying your own bottle all day', category: 'shopping', xpReward: 20, co2SavedKg: 0.05, icon: '🍶', difficulty: 'easy', completed: false },
  { id: 'ch9', title: 'Buy Nothing Day', description: 'Avoid all non-essential purchases today', category: 'shopping', xpReward: 60, co2SavedKg: 1.0, icon: '🛑', difficulty: 'medium', completed: false },
  
  // Waste
  { id: 'ch10', title: 'Plant Something', description: 'Plant a seed, herb, or sapling today', category: 'waste', xpReward: 80, co2SavedKg: 0.05, icon: '🌱', difficulty: 'medium', completed: false },
  { id: 'ch11', title: 'Zero Waste Lunch', description: 'Pack a waste-free lunch with reusable containers', category: 'waste', xpReward: 35, co2SavedKg: 0.3, icon: '🥙', difficulty: 'easy', completed: false },

  // Digital
  { id: 'ch13', title: 'Digital Detox Hour', description: 'Power down all screens and spend an hour unplugged', category: 'digital', xpReward: 30, co2SavedKg: 0.1, icon: '📵', difficulty: 'easy', completed: false },
  { id: 'ch14', title: 'Inbox Cleanup', description: 'Delete 100 unneeded emails to reduce data center storage energy', category: 'digital', xpReward: 25, co2SavedKg: 0.05, icon: '📧', difficulty: 'easy', completed: false }
];

function getDailyChallenges(largestCategory?: string): DailyChallenge[] {
  // Filter for matching category first if it exists
  const targetCategory = largestCategory || 'transport';
  const primary = ALL_CHALLENGES.filter(c => c.category === targetCategory);
  const secondary = ALL_CHALLENGES.filter(c => c.category !== targetCategory);

  // Return 2 from primary category, 2 from secondary
  const dayOfYear = Math.floor(Date.now() / 86400000);
  
  const shuffledPrimary = [...primary].sort((a, b) => 
    (parseInt(a.id.replace('ch', '')) * dayOfYear % 100) - (parseInt(b.id.replace('ch', '')) * dayOfYear % 100)
  );

  const shuffledSecondary = [...secondary].sort((a, b) => 
    (parseInt(a.id.replace('ch', '')) * dayOfYear % 100) - (parseInt(b.id.replace('ch', '')) * dayOfYear % 100)
  );

  return [...shuffledPrimary.slice(0, 2), ...shuffledSecondary.slice(0, 2)];
}

interface ChallengeState {
  dailyChallenges: DailyChallenge[];
  completedIds: Set<string>;
  totalCo2Saved: number;
  lastRefreshDate: string;

  initChallenges: () => void;
  completeChallenge: (id: string) => { xpEarned: number; co2Saved: number };
  getTodaysChallenges: () => DailyChallenge[];
  resetChallenges: () => void;
}

export const useChallengeStore = create<ChallengeState>()(
  persist(
    (set, get) => ({
      dailyChallenges: getDailyChallenges(),
      completedIds: new Set<string>(),
      totalCo2Saved: 0,
      lastRefreshDate: new Date().toDateString(),

      initChallenges: () => {
        const today = new Date().toDateString();
        const { lastRefreshDate } = get();
        if (today !== lastRefreshDate) {
          const carbonResult = useCarbonStore.getState().result;
          const largest = carbonResult?.largestContributor;
          set({
            dailyChallenges: getDailyChallenges(largest),
            completedIds: new Set<string>(),
            lastRefreshDate: today,
          });
        }
      },

      completeChallenge: (id: string) => {
        const { dailyChallenges, completedIds, totalCo2Saved } = get();
        const challenge = dailyChallenges.find((c) => c.id === id);
        if (!challenge || completedIds.has(id)) return { xpEarned: 0, co2Saved: 0 };

        const newCompleted = new Set(completedIds);
        newCompleted.add(id);

        set({
          dailyChallenges: dailyChallenges.map((c) =>
            c.id === id ? { ...c, completed: true, completedAt: new Date().toISOString() } : c
          ),
          completedIds: newCompleted,
          totalCo2Saved: totalCo2Saved + challenge.co2SavedKg,
        });

        return { xpEarned: challenge.xpReward, co2Saved: challenge.co2SavedKg };
      },

      getTodaysChallenges: () => {
        const { dailyChallenges, completedIds } = get();
        return dailyChallenges.map((c) => ({ ...c, completed: completedIds.has(c.id) }));
      },

      resetChallenges: () => {
        const carbonResult = useCarbonStore.getState().result;
        const largest = carbonResult?.largestContributor;
        set({
          completedIds: new Set<string>(),
          totalCo2Saved: 0,
          dailyChallenges: getDailyChallenges(largest),
          lastRefreshDate: new Date().toDateString()
        });
      }
    }),
    {
      name: 'ecoquest-challenges',
      partialize: (state) => ({
        completedIds: Array.from(state.completedIds),
        totalCo2Saved: state.totalCo2Saved,
        lastRefreshDate: state.lastRefreshDate,
      }),
      onRehydrateStorage: () => (state) => {
        if (state && Array.isArray((state as any).completedIds)) {
          state.completedIds = new Set((state as any).completedIds);
        }
      },
    }
  )
);
