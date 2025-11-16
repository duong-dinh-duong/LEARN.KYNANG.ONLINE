
import { supabase } from '../client'

export async function getStudentProfile(id: string) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      return { success: false, error: error.message, data: null }
    }
    
    return { success: true, data }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi lấy thông tin học viên', data: null }
  }
}

export async function getStudentProgress(user_id: string) {
  try {
    const { data: enrolledCourses, error: enrolledError } = await supabase
      .from('enrolled_courses')
      .select(`
        *,
        courses (
          id,
          title,
          duration
        )
      `)
      .eq('user_id', user_id)
    
    if (enrolledError) {
      return { success: false, error: enrolledError.message, data: null }
    }
    
    const { data: lessonProgress, error: progressError } = await supabase
      .from('lesson_progress')
      .select('*')
      .eq('user_id', user_id)
    
    if (progressError) {
      return { success: false, error: progressError.message, data: null }
    }
    
    const totalCourses = enrolledCourses?.length || 0
    const completedCourses = enrolledCourses?.filter(course => course.progress >= 100).length || 0
    const totalLessons = lessonProgress?.length || 0
    const completedLessons = lessonProgress?.filter(lesson => lesson.completed).length || 0
    const totalHours = enrolledCourses?.reduce((sum, course) => sum + (course.courses?.duration || 0), 0) || 0
    
    return {
      success: true,
      data: {
        totalCourses,
        completedCourses,
        totalLessons,
        completedLessons,
        totalHours,
        enrolledCourses: enrolledCourses || [],
        lessonProgress: lessonProgress || []
      }
    }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi lấy tiến độ học tập', data: null }
  }
}
