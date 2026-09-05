export interface Profile {
  id: string;
  name: string | null;
  current_mode: string | null;
  created_at: string;
}

export interface LifeBucket {
  id: string;
  name: string;
}

export type IdentityStatus = 'Later' | 'Next' | 'Active' | 'Done';

export interface Identity {
  id: string;
  user_id: string;
  bucket_id: string | null;
  title: string;
  status: IdentityStatus;
  archived: boolean;
  core_shift: string | null;
  traits: string | null;
  skills: string | null;
  beliefs: string | null;
  habits: string | null;
  limiting_beliefs: string | null;
  bad_habits: string | null;
  photo_url: string | null;
  created_at: string;
}

export interface Skill {
  id: string;
  user_id: string;
  identity_id: string;
  name: string;
  created_at: string;
}

export interface Affirmation {
  id: string;
  user_id: string;
  identity_id: string;
  text: string;
  created_at: string;
}

export type GoalStatus = 'planning' | 'active' | 'paused' | 'completed';

export interface Goal {
  id: string;
  user_id: string;
  identity_id: string;
  life_bucket_id: string;
  title: string;
  description: string;
  status: GoalStatus;
  timeline_start: string | null;
  timeline_end: string | null;
  archived: boolean;
  created_at: string;
  updated_at: string;
}
