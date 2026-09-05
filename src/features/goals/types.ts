import type { Goal } from '@/types';

export interface GoalWithMeta {
  goal: Goal;
  bucketName: string | null;
  identityTitle: string | null;
}
