
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../../hooks/useAuth';
import { useLearning } from '../../hooks/useLearning';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const { fetchMyCourses } = useLearning();
  const [myCourses, setMyCourses] = useState([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      window.location.href = '/login';
    }
  }, [user, loading]);

  useEffect(() => {
    const loadMyCourses = async () => {
      if (user) {
        setIsLoadingCourses(true);
        const result = await fetchMyCourses(user.id);
        if (result.success) {
          setMyCourses(result.data || []);
        }
        setIsLoadingCourses(false);
      }
    };

    loadMyCourses();
  }, [user, fetchMyCourses]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-16 h-16 border-4 border-[#188FC5] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-[#188FC5]">
                LEARN.KYNANG
              </Link>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/courses" className="text-gray-600 hover:text-[#188FC5]">
                Khóa học
              </Link>
              <Link href="/learning" className="text-gray-600 hover:text-[#188FC5]">
                Học tập của tôi
              </Link>
              <Link href="/profile" className="text-gray-600 hover:text-[#188FC5]">
                Hồ sơ
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Xin chào, {user.user_metadata?.full_name || user.email}
              </span>
              <div className="w-8 h-8 bg-[#188FC5] rounded-full flex items-center justify-center text-white text-sm font-medium">
                {(user.user_metadata?.full_name || user.email || '').charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Chào mừng trở lại, {user.user_metadata?.full_name || 'Học viên'}!
          </h1>
          <p className="text-gray-600">
            Tiếp tục hành trình học tập của bạn với các khóa học chất lượng cao.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <i className="ri-book-open-line text-2xl text-blue-600"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Khóa học đang học</p>
                <p className="text-2xl font-bold text-gray-900">
                  {isLoadingCourses ? '...' : myCourses.filter((course: any) => course.progress < 100).length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <i className="ri-trophy-line text-2xl text-green-600"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Khóa học hoàn thành</p>
                <p className="text-2xl font-bold text-gray-900">
                  {isLoadingCourses ? '...' : myCourses.filter((course: any) => course.progress === 100).length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <i className="ri-time-line text-2xl text-purple-600"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Giờ học tuần này</p>
                <p className="text-2xl font-bold text-gray-900">12.5</p>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Learning */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Tiếp tục học tập</h2>
          </div>
          <div className="p-6">
            {isLoadingCourses ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-8 h-8 border-2 border-[#188FC5] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : myCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myCourses.slice(0, 3).map((course: any) => (
                  <div key={course.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="aspect-video bg-gray-200 relative">
                      <img
                        src={course.thumbnail || `https://readdy.ai/api/search-image?query=online%20course%20$%7Bcourse.title%7D%20education%20learning%20modern%20clean%20background&width=400&height=225&seq=${course.id}&orientation=landscape`}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <Link
                          href={`/learning/${course.id}`}
                          className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100"
                        >
                          Tiếp tục học
                        </Link>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {course.instructor_name}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                            <span>Tiến độ</span>
                            <span>{course.progress || 0}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-[#188FC5] h-2 rounded-full"
                              style={{ width: `${course.progress || 0}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <i className="ri-book-line text-4xl text-gray-400 mb-4"></i>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Chưa có khóa học nào
                </h3>
                <p className="text-gray-600 mb-4">
                  Khám phá và đăng ký các khóa học thú vị để bắt đầu hành trình học tập.
                </p>
                <Link
                  href="/courses"
                  className="inline-flex items-center px-4 py-2 bg-[#188FC5] text-white rounded-lg hover:bg-[#0f6b94] transition-colors"
                >
                  Khám phá khóa học
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Khám phá thêm</h3>
            <div className="space-y-3">
              <Link
                href="/courses"
                className="flex items-center p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <i className="ri-search-line text-xl text-[#188FC5] mr-3"></i>
                <span className="font-medium">Tìm kiếm khóa học mới</span>
              </Link>
              <Link
                href="/learning"
                className="flex items-center p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <i className="ri-play-circle-line text-xl text-[#188FC5] mr-3"></i>
                <span className="font-medium">Xem tất cả khóa học của tôi</span>
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Mục tiêu học tập</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                  <span>Mục tiêu tuần này</span>
                  <span>8/10 giờ</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                  <span>Mục tiêu tháng này</span>
                  <span>25/40 giờ</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '62.5%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
