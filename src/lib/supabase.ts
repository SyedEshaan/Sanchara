import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  name: string;
  email: string;
  accessibility_type: 'blind' | 'deaf';
  tts_speed: number;
  text_size: 'small' | 'medium' | 'large' | 'extra-large';
  high_contrast: boolean;
  created_at: string;
  updated_at: string;
};

export type Location = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  has_ramps: boolean;
  has_elevators: boolean;
  has_tactile_paths: boolean;
  has_accessible_washroom: boolean;
  photo_url: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type Review = {
  id: string;
  location_id: string;
  user_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
};
