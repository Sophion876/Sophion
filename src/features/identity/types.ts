import type { Identity } from '@/types';

export interface IdentityProgress {
  hasGoals: boolean;
  percent: number;
}

export interface IdentityStats {
  skills: number;
  affirmations: number;
  habits: number;
}

export interface IdentityWithProgress {
  identity: Identity;
  bucketName: string | null;
  progress: IdentityProgress;
  stats: IdentityStats;
}
