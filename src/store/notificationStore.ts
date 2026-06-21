import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type NotificationType = 'challenge' | 'streak' | 'badge' | 'footprint' | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

interface NotificationState {
  notifications: Notification[];
  addNotification: (n: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  clearAll: () => void;
  unreadCount: () => number;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: [
        {
          id: 'welcome-1',
          type: 'info',
          title: 'Welcome to EcoQuest! 🌿',
          message: 'Complete your carbon assessment to unlock your personalised Twin World.',
          timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
          read: false,
        },
        {
          id: 'tip-1',
          type: 'footprint',
          title: 'Tip: Transport accounts for ~27% of emissions',
          message: 'Try the Impact Simulator to see how switching to public transit would affect your footprint.',
          timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
          read: false,
        },
        {
          id: 'streak-1',
          type: 'streak',
          title: 'Start your streak today 🔥',
          message: 'Complete a daily challenge to begin building your eco streak.',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
          read: false,
        },
      ],

      addNotification: (n) =>
        set((state) => ({
          notifications: [
            {
              ...n,
              id: `notif-${Date.now()}`,
              timestamp: new Date().toISOString(),
              read: false,
            },
            ...state.notifications,
          ].slice(0, 50), // cap at 50
        })),

      markRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),

      markAllRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),

      clearAll: () => set({ notifications: [] }),

      unreadCount: () => get().notifications.filter((n) => !n.read).length,
    }),
    { name: 'ecoquest-notifications' }
  )
);
