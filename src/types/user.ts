export interface User {
  id: string;
  email: string;
  username: string;
  avatarUrl?: string;
  xp: number;
  streakDays: number;
  lastActive: string;
  isPublic: boolean;
  createdAt: string;
}

export interface Badge {
  id: string;
  type: BadgeType;
  label: string;
  description: string;
  icon: string;
  color: string;
  earnedAt?: string;
}

export type BadgeType =
  | 'seedling'
  | 'sapling'
  | 'tree'
  | 'forest_guardian'
  | 'planet_protector'
  | 'streak_7'
  | 'streak_30'
  | 'first_assessment'
  | 'challenge_master'
  | 'top_10';

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  avatarUrl?: string;
  xp: number;
  totalCo2Saved: number;
  streakDays: number;
  isCurrentUser?: boolean;
}
