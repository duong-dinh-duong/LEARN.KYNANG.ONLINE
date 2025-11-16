'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useAuth } from '../../../../hooks/useAuth';
import { getLessonProgress, updateLessonProgress } from '../../../../supabase/services/learning';
import { getCourseById, getCourseSections, getLessons } from '../../../../supabase/services/courses';

export default function LessonContent({ courseId, lessonId }: { courseId: string; lessonId: string }) {
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [sections, setSections] = useState([]);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [lessonProgress, setLessonProgress] = useState(null);
  const [videoProgress, setVideoProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState('');

  // Fetch course và lessons data
  const fetchCourseData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch course details
      const courseResult = await getCourseById(courseId);
      if (!courseResult.success) {
        throw new Error(courseResult.error);
      }
      setCourse(courseResult.data);

      // Fetch sections và lessons
      const sectionsResult = await getCourseSections(courseId);
      if (sectionsResult.success) {
        const sectionsWithLessons = await Promise.all(
          (sectionsResult.data || []).map(async (section) => {
            const lessonsResult = await getLessons(section.id);
            return {
              ...section,
              lessons: lessonsResult.success ? lessonsResult.data : []
            };
          })
        );
        setSections(sectionsWithLessons);
        
        // Find current lesson
        const foundLesson = sectionsWithLessons
          .flatMap(section => section.lessons)
          .find(lesson => lesson.id === parseInt(lessonId));
        
        if (foundLesson) {
          setCurrentLesson(foundLesson);
          
          // Fetch lesson progress if user is logged in
          if (user?.id) {
            fetchLessonProgress(foundLesson.id);
          }
        } else {
          setError('Không tìm thấy bài học');
        }
      }
    } catch (err) {
      setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu');
    } finally {
      setLoading(false);
    }
  };

  // Fetch lesson progress
  const fetchLessonProgress = async (lessonIdParam) => {
    if (!user?.id) return;
    
    try {
      const result = await getLessonProgress(user.id, lessonIdParam);
      if (result.success && result.data) {
        setLessonProgress(result.data);
        setVideoProgress(result.data.progress || 0);
        setNotes(result.data.notes || '');
      }
    } catch (err) {
      console.error('Error fetching lesson progress:', err);
    }
  };

  // Update lesson progress
  const handleProgressUpdate = async (progress) => {
    if (!user?.id || !currentLesson) return;
    
    try {
      const result = await updateLessonProgress(user.id, currentLesson.id, progress);
      if (result.success) {
        setLessonProgress(result.data);
        setVideoProgress(progress);
        
        // Show completion message if lesson is completed
        if (progress >= 100 && (!lessonProgress || lessonProgress.progress < 100)) {
          // Toast notification or modal for completion
          console.log('Lesson completed!');
        }
      }
    } catch (err) {
      console.error('Error updating progress:', err);
    }
  };

  // Handle video progress (simulate)
  const handleVideoTimeUpdate = (currentTime, duration) => {
    if (duration > 0) {
      const progress = (currentTime / duration) * 100;
      if (progress > videoProgress) {
        setVideoProgress(progress);
        
        // Update progress every 10%
        if (progress - (lessonProgress?.progress || 0) >= 10) {
          handleProgressUpdate(Math.floor(progress));
        }
      }
    }
  };

  // Mark lesson as complete
  const markAsComplete = () => {
    handleProgressUpdate(100);
  };

  // Navigate to next/previous lesson
  const navigateLesson = (direction) => {
    const allLessons = sections.flatMap(section => 
      section.lessons.map(lesson => ({ ...lesson, sectionTitle: section.title }))
    );
    const currentIndex = allLessons.findIndex(lesson => lesson.id === parseInt(lessonId));
    
    if (direction === 'next' && currentIndex < allLessons.length - 1) {
      const nextLesson = allLessons[currentIndex + 1];
      window.location.href = `/courses/${courseId}/lesson/${nextLesson.id}`;
    } else if (direction === 'prev' && currentIndex > 0) {
      const prevLesson = allLessons[currentIndex - 1];
      window.location.href = `/courses/${courseId}/lesson/${prevLesson.id}`;
    }
  };

  useEffect(() => {
    fetchCourseData();
  }, [courseId, lessonId, user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white">Đang tải bài học...</p>
        </div>
      </div>
    );
  }

  if (error || !currentLesson) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <i className="ri-error-warning-line text-6xl mb-4"></i>
          <h2 className="text-2xl font-bold mb-2">Không thể tải bài học</h2>
          <p className="mb-4">{error}</p>
          <Link 
            href={`/courses/${courseId}`}
            className="bg-[#188FC5] text-white px-6 py-2 rounded-lg hover:bg-[#146a9a] transition-colors"
          >
            Quay lại khóa học
          </Link>
        </div>
      </div>
    );
  }

  const allLessons = sections.flatMap(section => 
    section.lessons.map(lesson => ({ ...lesson, sectionTitle: section.title }))
  );
  const currentLessonIndex = allLessons.findIndex(lesson => lesson.id === parseInt(lessonId));
  const hasNext = currentLessonIndex < allLessons.length - 1;
  const hasPrev = currentLessonIndex > 0;

  return (
    <div className="min-h-screen bg-gray-900 text-white" suppressHydrationWarning={true}>
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-xl font-['Pacifico'] text-[#188FC5]">
                LEARN.KYNANG.ONLINE
              </Link>
              <div className="hidden md:flex items-center space-x-2 text-sm text-gray-300">
                <Link href={`/courses/${courseId}`} className="hover:text-white transition-colors">
                  {course?.title}
                </Link>
                <i className="ri-arrow-right-s-line"></i>
                <span>{currentLesson.title}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 text-gray-300 hover:text-white transition-colors md:hidden"
              >
                <i className="ri-menu-line text-xl"></i>
              </button>
              
              <div className="hidden md:flex items-center space-x-2 text-sm">
                <span className="text-gray-400">Tiến độ:</span>
                <span className="text-[#188FC5] font-medium">
                  {Math.round(videoProgress)}%
                </span>
              </div>
              
              <Link 
                href={`/courses/${courseId}`}
                className="p-2 text-gray-300 hover:text-white transition-colors"
              >
                <i className="ri-close-line text-xl"></i>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static inset-y-0 left-0 z-50 w-80 bg-gray-800 overflow-y-auto transition-transform duration-300 ease-in-out`}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6 md:hidden">
              <h2 className="text-lg font-semibold">Nội dung khóa học</h2>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="p-2 text-gray-300 hover:text-white"
              >
                <i className="ri-close-line"></i>
              </button>
            </div>

            {/* Course Progress */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">{course?.title}</h3>
              <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                <div 
                  className="bg-[#188FC5] h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${sections.length > 0 ? 
                      (allLessons.filter(l => l.progress >= 100).length / allLessons.length) * 100 : 0}%` 
                  }}
                ></div>
              </div>
              <p className="text-sm text-gray-400">
                {allLessons.filter(l => l.progress >= 100).length} / {allLessons.length} bài học
              </p>
            </div>

            {/* Lesson List */}
            <div className="space-y-4">
              {sections.map((section, sectionIndex) => (
                <div key={section.id}>
                  <h4 className="font-medium text-gray-300 mb-2">{section.title}</h4>
                  <div className="space-y-1">
                    {section.lessons.map((lesson, lessonIndex) => (
                      <Link
                        key={lesson.id}
                        href={`/courses/${courseId}/lesson/${lesson.id}`}
                        className={`block p-3 rounded-lg transition-colors ${
                          lesson.id === parseInt(lessonId)
                            ? 'bg-[#188FC5] text-white'
                            : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <i className={`${
                              lesson.progress >= 100 ? 'ri-check-line text-green-500' :
                              lesson.id === parseInt(lessonId) ? 'ri-play-fill' : 'ri-play-line'
                            }`}></i>
                            <div>
                              <p className="text-sm font-medium">{lesson.title}</p>
                              <p className="text-xs text-gray-400">{lesson.duration || 'N/A'}</p>
                            </div>
                          </div>
                          {lesson.progress >= 100 && (
                            <i className="ri-check-fill text-green-500"></i>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Video Player */}
          <div className="bg-black aspect-video">
            <div className="w-full h-full flex items-center justify-center">
              {currentLesson.video_url ? (
                <video 
                  controls 
                  className="w-full h-full"
                  onTimeUpdate={(e) => {
                    const video = e.target;
                    handleVideoTimeUpdate(video.currentTime, video.duration);
                  }}
                >
                  <source src={currentLesson.video_url} type="video/mp4" />
                  Trình duyệt của bạn không hỗ trợ video.
                </video>
              ) : (
                <div className="text-center">
                  <i className="ri-play-circle-line text-6xl text-gray-500 mb-4"></i>
                  <p className="text-gray-400">Video đang được cập nhật</p>
                </div>
              )}
            </div>
          </div>

          {/* Lesson Content */}
          <div className="flex-1 p-6">
            <div className="max-w-4xl mx-auto">
              {/* Lesson Header */}
              <div className="mb-6">
                <h1 className="text-2xl font-bold mb-2">{currentLesson.title}</h1>
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>Bài {currentLessonIndex + 1} / {allLessons.length}</span>
                  <span>•</span>
                  <span>{currentLesson.duration || 'N/A'}</span>
                  {lessonProgress?.completed && (
                    <>
                      <span>•</span>
                      <span className="text-green-500 flex items-center">
                        <i className="ri-check-line mr-1"></i>
                        Đã hoàn thành
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Lesson Description */}
              {currentLesson.description && (
                <div className="mb-6 p-4 bg-gray-800 rounded-lg">
                  <h3 className="font-semibold mb-2">Mô tả bài học</h3>
                  <div 
                    className="text-gray-300"
                    dangerouslySetInnerHTML={{ __html: currentLesson.description }}
                  />
                </div>
              )}

              {/* Notes Section */}
              <div className="mb-6">
                <button
                  onClick={() => setShowNotes(!showNotes)}
                  className="flex items-center space-x-2 text-[#188FC5] hover:text-[#5CB9DF] transition-colors"
                >
                  <i className={`ri-arrow-${showNotes ? 'down' : 'right'}-s-line`}></i>
                  <span>Ghi chú của tôi</span>
                </button>
                
                {showNotes && (
                  <div className="mt-3 p-4 bg-gray-800 rounded-lg">
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Thêm ghi chú cho bài học này..."
                      className="w-full h-32 bg-gray-700 text-white p-3 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#188FC5]"
                    />
                    <button className="mt-2 bg-[#188FC5] text-white px-4 py-2 rounded-lg hover:bg-[#146a9a] transition-colors text-sm">
                      Lưu ghi chú
                    </button>
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-700">
                <button
                  onClick={() => navigateLesson('prev')}
                  disabled={!hasPrev}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    hasPrev 
                      ? 'bg-gray-700 text-white hover:bg-gray-600' 
                      : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <i className="ri-arrow-left-line"></i>
                  <span>Bài trước</span>
                </button>

                <div className="flex items-center space-x-3">
                  {!lessonProgress?.completed && (
                    <button
                      onClick={markAsComplete}
                      className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                      <i className="ri-check-line mr-2"></i>
                      Hoàn thành bài học
                    </button>
                  )}
                </div>

                <button
                  onClick={() => navigateLesson('next')}
                  disabled={!hasNext}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    hasNext 
                      ? 'bg-[#188FC5] text-white hover:bg-[#146a9a]' 
                      : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <span>Bài tiếp theo</span>
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}
