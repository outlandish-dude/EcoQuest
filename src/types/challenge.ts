export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: ChallengeCategory;
  xpReward: number;
  co2SavedKg: number;
  icon: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export type ChallengeCategory =
  | 'transport'
  | 'food'
  | 'energy'
  | 'shopping'
  | 'lifestyle'
  | 'waste'
  | 'digital';

export interface ChallengeCompletion {
  id: string;
  userId: string;
  challengeId: string;
  completedAt: string;
}

export interface DailyChallenge extends Challenge {
  completed: boolean;
  completedAt?: string;
}
