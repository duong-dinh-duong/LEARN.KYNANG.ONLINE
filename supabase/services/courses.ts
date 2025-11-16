import { supabase, Course } from '../../lib/supabase';

export async function getAllCourses(): Promise<{success: boolean, data?: Course[], error?: string}> {
  const { data, error } = await supabase
    .from('courses')
    .select(`
      *,
      categories (
        id,
        name,
        slug,
        icon
      ),
      instructors (
        id,
        name,
        avatar_url,
        bio
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching courses:', error);
    return { success: false, error: error.message };
  }

  return { success: true, data: data || [] };
}

export async function searchCourses(query: string): Promise<{success: boolean, data?: Course[], error?: string}> {
  const { data, error } = await supabase
    .from('courses')
    .select(`
      *,
      categories (
        id,
        name,
        slug,
        icon
      ),
      instructors (
        id,
        name,
        avatar_url,
        bio
      )
    `)
    .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error searching courses:', error);
    return { success: false, error: error.message };
  }

  return { success: true, data: data || [] };
}

export async function getCourseById(id: string): Promise<{success: boolean, data?: any, error?: string}> {
  const { data, error } = await supabase
    .from('courses')
    .select(`
      *,
      categories (
        id,
        name,
        slug,
        icon
      ),
      instructors (
        id,
        name,
        avatar_url,
        bio
      )
    `)
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching course:', error);
    return { success: false, error: error.message };
  }

  return { success: true, data };
}

export async function getCoursesByCategory(categoryId: string): Promise<Course[]> {
  const { data, error } = await supabase
    .from('courses')
    .select(`
      *,
      categories (
        id,
        name,
        slug,
        icon
      ),
      instructors (
        id,
        name,
        avatar_url,
        bio
      )
    `)
    .eq('category_id', categoryId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching courses by category:', error);
    return [];
  }

  return data || [];
}

export async function getCourseSections(courseId: string): Promise<{success: boolean, data?: any[], error?: string}> {
  const { data, error } = await supabase
    .from('course_sections')
    .select('*')
    .eq('course_id', courseId)
    .order('order_index', { ascending: true });

  if (error) {
    console.error('Error fetching course sections:', error);
    return { success: false, error: error.message };
  }

  return { success: true, data: data || [] };
}

export async function getLessons(sectionId: string): Promise<{success: boolean, data?: any[], error?: string}> {
  const { data, error } = await supabase
    .from('lessons')
    .select('*')
    .eq('section_id', sectionId)
    .order('order_index', { ascending: true });

  if (error) {
    console.error('Error fetching lessons:', error);
    return { success: false, error: error.message };
  }

  return { success: true, data: data || [] };
}
