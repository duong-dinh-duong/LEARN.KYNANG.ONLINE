
import { supabase } from '../client'

export async function enrollCourse(course_id: string, user_id: string) {
  try {
    const { data, error } = await supabase
      .from('enrolled_courses')
      .insert({
        course_id,
        user_id,
        enrolled_at: new Date().toISOString(),
        progress: 0
      })
      .select()
      .single()
    
    if (error) {
      return { success: false, error: error.message, data: null }
    }
    
    return { success: true, data }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi ghi danh khóa học', data: null }
  }
}

export async function getMyLearnings(user_id: string) {
  try {
    const { data, error } = await supabase
      .from('enrolled_courses')
      .select(`
        *,
        courses (
          id,
          title,
          thumbnail_url,
          duration,
          level,
          instructors (
            id,
            name
          )
        )
      `)
      .eq('user_id', user_id)
      .order('enrolled_at', { ascending: false })
    
    if (error) {
      return { success: false, error: error.message, data: [] }
    }
    
    return { success: true, data: data || [] }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi lấy danh sách khóa học đã ghi danh', data: [] }
  }
}

export async function getLessonProgress(user_id: string, lesson_id: string) {
  try {
    const { data, error } = await supabase
      .from('lesson_progress')
      .select('*')
      .eq('user_id', user_id)
      .eq('lesson_id', lesson_id)
      .single()
    
    if (error && error.code !== 'PGRST116') {
      return { success: false, error: error.message, data: null }
    }
    
    return { success: true, data: data || null }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi lấy tiến độ bài học', data: null }
  }
}

export async function updateLessonProgress(user_id: string, lesson_id: string, progress: number) {
  try {
    const { data, error } = await supabase
      .from('lesson_progress')
      .upsert({
        user_id,
        lesson_id,
        progress,
        completed: progress >= 100,
        last_watched_at: new Date().toISOString()
      })
      .select()
      .single()
    
    if (error) {
      return { success: false, error: error.message, data: null }
    }
    
    return { success: true, data }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi cập nhật tiến độ bài học', data: null }
  }
}
