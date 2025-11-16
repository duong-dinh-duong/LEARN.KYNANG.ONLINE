
'use client'

import { useState, useEffect } from 'react'
import { getCourseById, getCourseSections, getLessons } from '../supabase/services/courses'
import { getCourseReviews } from '../supabase/services/reviews'

export function useCourse(courseId: string) {
  const [course, setCourse] = useState<any>(null)
  const [sections, setSections] = useState<any[]>([])
  const [reviews, setReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCourse = async (id: string) => {
    try {
      setLoading(true)
      const result = await getCourseById(id)
      
      if (result.success) {
        setCourse(result.data)
      } else {
        setError(result.error)
      }
    } catch (err) {
      setError('Đã xảy ra lỗi khi tải khóa học')
    } finally {
      setLoading(false)
    }
  }

  const fetchCurriculum = async (id: string) => {
    try {
      const sectionsResult = await getCourseSections(id)
      
      if (sectionsResult.success) {
        const sectionsWithLessons = await Promise.all(
          sectionsResult.data.map(async (section: any) => {
            const lessonsResult = await getLessons(section.id)
            return {
              ...section,
              lessons: lessonsResult.success ? lessonsResult.data : []
            }
          })
        )
        setSections(sectionsWithLessons)
      }
    } catch (err) {
      setError('Đã xảy ra lỗi khi tải chương trình học')
    }
  }

  const fetchLessons = async (sectionId: string) => {
    try {
      const result = await getLessons(sectionId)
      return result.success ? result.data : []
    } catch (err) {
      return []
    }
  }

  const fetchReviews = async (courseId: string) => {
    try {
      const result = await getCourseReviews(courseId)
      
      if (result.success) {
        setReviews(result.data)
      }
    } catch (err) {
      setError('Đã xảy ra lỗi khi tải đánh giá')
    }
  }

  useEffect(() => {
    if (courseId) {
      fetchCourse(courseId)
      fetchCurriculum(courseId)
      fetchReviews(courseId)
    }
  }, [courseId])

  return {
    course,
    sections,
    reviews,
    loading,
    error,
    fetchCourse,
    fetchCurriculum,
    fetchLessons,
    fetchReviews
  }
}
