
import { supabase } from '../client'

export async function getCourseReviews(course_id: string) {
  try {
    const { data, error } = await supabase
      .from('course_reviews')
      .select(`
        *,
        profiles (
          id,
          full_name,
          avatar_url
        )
      `)
      .eq('course_id', course_id)
      .order('created_at', { ascending: false })
    
    if (error) {
      return { success: false, error: error.message, data: [] }
    }
    
    return { success: true, data: data || [] }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi lấy đánh giá khóa học', data: [] }
  }
}

export async function addReview(course_id: string, user_id: string, rating: number, comment: string) {
  try {
    const { data, error } = await supabase
      .from('course_reviews')
      .insert({
        course_id,
        user_id,
        rating,
        comment,
        created_at: new Date().toISOString()
      })
      .select(`
        *,
        profiles (
          id,
          full_name,
          avatar_url
        )
      `)
      .single()
    
    if (error) {
      return { success: false, error: error.message, data: null }
    }
    
    return { success: true, data }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi thêm đánh giá', data: null }
  }
}
