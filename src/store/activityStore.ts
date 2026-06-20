import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ActivityEvent {
  id: string;
  type: 'assessment_completed' | 'challenge_completed' | 'level_up' | 'streak_milestone' | 'badge_earned';
  title: string;
  detail: string;
  icon: string;
  timestamp: string;
}

interface ActivityState {
  activities: ActivityEvent[];
  logActivity: (activity: Omit<ActivityEvent, 'id' | 'timestamp'>) => void;
  clearActivities: () => void;
}

export const useActivityStore = create<ActivityState>()(
  persist(
    (set) => ({
      activities: [],
      
      logActivity: (activity) => 
        set((state) => {
          const newEvent: ActivityEvent = {
            ...activity,
            id: Math.random().toString(36).substring(7),
            timestamp: new Date().toISOString(),
          } as ActivityEvent;
          
          const newActivities = [newEvent, ...state.activities].slice(0, 50); // Keep max 50
          return { activities: newActivities };
        }),
        
      clearActivities: () => set({ activities: [] })
    }),
    {
      name: 'ecoquest-activities'
    }
  )
);
