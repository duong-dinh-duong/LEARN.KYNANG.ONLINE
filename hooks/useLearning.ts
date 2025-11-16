
'use client'

import { useState, useEffect } from 'react'
import { getMyLearnings, enrollCourse, updateLessonProgress } from '../supabase/services/learning'
import { useAuth } from './useAuth'

export function useLearning() {
  const { user } = useAuth()
  const [myCourses, setMyCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMyCourses = async (userId: string) => {
    try {
      setLoading(true)
      const result = await getMyLearnings(userId)
      
      if (result.success) {
        setMyCourses(result.data)
      } else {
        setError(result.error)
      }
    } catch (err) {
      setError('Đã xảy ra lỗi khi tải khóa học của bạn')
    } finally {
      setLoading(false)
    }
  }

  const startCourse = async (courseId: string) => {
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' }

    try {
      const result = await enrollCourse(courseId, user.id)
      
      if (result.success) {
        await fetchMyCourses(user.id)
      }
      
      return result
    } catch (err) {
      return { success: false, error: 'Đã xảy ra lỗi khi ghi danh khóa học' }
    }
  }

  const updateProgress = async (lessonId: string, progress: number) => {
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' }

    try {
      const result = await updateLessonProgress(user.id, lessonId, progress)
      return result
    } catch (err) {
      return { success: false, error: 'Đã xảy ra lỗi khi cập nhật tiến độ' }
    }
  }

  const markLessonComplete = async (lessonId: string) => {
    return await updateProgress(lessonId, 100)
  }

  useEffect(() => {
    if (user) {
      fetchMyCourses(user.id)
    }
  }, [user])

  return {
    myCourses,
    loading,
    error,
    fetchMyCourses,
    startCourse,
    updateProgress,
    markLessonComplete
  }
}
