
import { supabase } from '../client'

export async function getInstructorProfile(id: string) {
  try {
    const { data, error } = await supabase
      .from('instructors')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      return { success: false, error: error.message, data: null }
    }
    
    return { success: true, data }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi lấy thông tin giảng viên', data: null }
  }
}

export async function getInstructorCourses(id: string) {
  try {
    const { data, error } = await supabase
      .from('courses')
      .select(`
        *,
        categories (
          id,
          name
        )
      `)
      .eq('instructor_id', id)
      .order('created_at', { ascending: false })
    
    if (error) {
      return { success: false, error: error.message, data: [] }
    }
    
    return { success: true, data: data || [] }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi lấy khóa học của giảng viên', data: [] }
  }
}

export async function getInstructorReviews(id: string) {
  try {
    const { data, error } = await supabase
      .from('course_reviews')
      .select(`
        *,
        courses (
          id,
          title
        )
      `)
      .eq('courses.instructor_id', id)
      .order('created_at', { ascending: false })
    
    if (error) {
      return { success: false, error: error.message, data: [] }
    }
    
    return { success: true, data: data || [] }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi lấy đánh giá của giảng viên', data: [] }
  }
}
