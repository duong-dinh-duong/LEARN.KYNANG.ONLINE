import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export interface Instructor {
  id: string;
  name: string;
  avatar_url: string;
  bio: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail_url: string;
  price: number;
  level: string;
  category_id: string;
  instructor_id: string;
  rating: number;
  created_at: string;
  updated_at: string;
  categories?: Category;
  instructors?: Instructor;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  video_url: string;
  duration: number;
}