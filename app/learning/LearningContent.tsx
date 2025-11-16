
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';
import { getMyLearnings } from '../../supabase/services/learning';

export default function LearningContent() {
  const searchParams = useSearchParams();
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'all');
  const [learnings, setLearnings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user's learning data
  const fetchLearnings = async () => {
    if (!user?.id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await getMyLearnings(user.id);
      
      if (result.success) {
        setLearnings(result.data || []);
      } else {
        setError(result.error || 'Không thể tải danh sách khóa học');
      }
    } catch (err) {
      setError('Đã xảy ra lỗi khi tải dữ liệu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && user) {
      fetchLearnings();
    } else if (!authLoading && !user) {
      setLoading(false);
    }
  }, [user, authLoading]);

  // Filter courses based on active tab
  const filteredCourses = learnings.filter(learning => {
    switch (activeTab) {
      case 'in-progress':
        return learning.progress > 0 && learning.progress < 100;
      case 'completed':
        return learning.progress >= 100;
      case 'saved':
        return learning.is_bookmarked;
      default:
        return true;
    }
  });

  // Loading skeleton
  const CourseCardSkeleton = () => (
    <div className="bg-white rounded-lg shadow-sm border p-4 animate-pulse">
      <div className="flex items-start space-x-4">
        <div className="w-20 h-20 bg-gray-300 rounded-lg flex-shrink-0"></div>
        <div className="flex-1 space-y-3">
          <div className="h-4 bg-gray-300 rounded w-3/4"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          <div className="h-2 bg-gray-200 rounded w-full"></div>
        </div>
      </div>
    </div>
  );

  // If user is not logged in
  if (!authLoading && !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <i className="ri-lock-line text-6xl text-gray-400 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Đăng nhập để xem khóa học</h2>
          <p className="text-gray-600 mb-6">Bạn cần đăng nhập để truy cập trang học tập của mình</p>
          <div className="space-x-4">
            <Link href="/login" className="bg-[#188FC5] text-white px-6 py-2 rounded-lg hover:bg-[#146a9a] transition-colors">
              Đăng nhập
            </Link>
            <Link href="/register" className="border border-[#188FC5] text-[#188FC5] px-6 py-2 rounded-lg hover:bg-[#188FC5] hover:text-white transition-colors">
              Đăng ký
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" suppressHydrationWarning={true}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-['Pacifico'] text-[#188FC5]">
                LEARN.KYNANG.ONLINE
              </Link>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/courses" className="text-gray-700 hover:text-[#188FC5] transition-colors">
                Khóa học
              </Link>
              <Link href="/learning" className="text-[#188FC5] font-medium">
                Học tập
              </Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-[#188FC5] transition-colors">
                Dashboard
              </Link>
              <Link href="/profile" className="text-gray-700 hover:text-[#188FC5] transition-colors">
                Hồ sơ
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="text-gray-700 hover:text-[#188FC5] transition-colors">
                <i className="ri-notification-line text-xl"></i>
              </button>
              <Link href="/profile" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-[#188FC5] rounded-full flex items-center justify-center text-white font-semibold">
                  {(user?.email || 'U').charAt(0).toUpperCase()}
                </div>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Học tập của tôi</h1>
          <p className="text-gray-600">Theo dõi tiến độ và tiếp tục học các khóa học đã đăng ký</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <i className="ri-book-line text-2xl text-blue-600 w-6 h-6 flex items-center justify-center"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Khóa học đã đăng ký</p>
                <p className="text-2xl font-bold text-gray-900">{learnings.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <i className="ri-play-circle-line text-2xl text-yellow-600 w-6 h-6 flex items-center justify-center"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Đang học</p>
                <p className="text-2xl font-bold text-gray-900">
                  {learnings.filter(l => l.progress > 0 && l.progress < 100).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <i className="ri-check-line text-2xl text-green-600 w-6 h-6 flex items-center justify-center"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Đã hoàn thành</p>
                <p className="text-2xl font-bold text-gray-900">
                  {learnings.filter(l => l.progress >= 100).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="p-3 bg-[#188FC5]/10 rounded-lg">
                <i className="ri-time-line text-2xl text-[#188FC5] w-6 h-6 flex items-center justify-center"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Tổng thời gian học</p>
                <p className="text-2xl font-bold text-gray-900">
                  {learnings.reduce((total, learning) => {
                    const duration = learning.courses?.duration || '0 giờ';
                    const hours = parseInt(duration.split(' ')[0]) || 0;
                    return total + hours;
                  }, 0)} giờ
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="border-b">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'all', name: 'Tất cả', count: learnings.length },
                { id: 'in-progress', name: 'Đang học', count: learnings.filter(l => l.progress > 0 && l.progress < 100).length },
                { id: 'completed', name: 'Đã hoàn thành', count: learnings.filter(l => l.progress >= 100).length },
                { id: 'saved', name: 'Đã lưu', count: learnings.filter(l => l.is_bookmarked).length }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[#188FC5] text-[#188FC5]'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.name} ({tab.count})
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <i className="ri-error-warning-line text-red-500 mr-2"></i>
              <span className="text-red-700">{error}</span>
            </div>
            <button 
              onClick={fetchLearnings}
              className="mt-2 text-red-600 hover:text-red-800 font-medium"
            >
              Thử lại
            </button>
          </div>
        )}

        {/* Course List */}
        <div className="space-y-4">
          {loading ? (
            // Loading skeletons
            [...Array(3)].map((_, index) => (
              <CourseCardSkeleton key={index} />
            ))
          ) : filteredCourses.length > 0 ? (
            filteredCourses.map(learning => (
              <div key={learning.id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start space-x-4">
                    {/* Course Thumbnail */}
                    <img 
                      src={learning.courses?.thumbnail_url || `https://readdy.ai/api/search-image?query=$%7Blearning.courses%3F.title%7D%20course%20thumbnail%2C%20educational%20illustration%2C%20professional%20design&width=200&height=120&seq=learning-${learning.id}&orientation=landscape`}
                      alt={learning.courses?.title}
                      className="w-32 h-20 object-cover rounded-lg flex-shrink-0"
                    />
                    
                    {/* Course Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {learning.courses?.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-2">
                            Giảng viên: {learning.courses?.instructors?.name || 'Đang cập nhật'}
                          </p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                            <span className="flex items-center">
                              <i className="ri-time-line mr-1"></i>
                              {learning.courses?.duration || 'N/A'}
                            </span>
                            <span className="flex items-center">
                              <i className="ri-bar-chart-line mr-1"></i>
                              {learning.courses?.level === 'beginner' ? 'Cơ bản' :
                               learning.courses?.level === 'intermediate' ? 'Trung cấp' : 'Nâng cao'}
                            </span>
                          </div>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                            <i className="ri-heart-line"></i>
                          </button>
                          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                            <i className="ri-more-line"></i>
                          </button>
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">Tiến độ học tập</span>
                          <span className="font-medium text-gray-900">{Math.round(learning.progress || 0)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-[#188FC5] h-2 rounded-full transition-all duration-300"
                            style={{ width: `${learning.progress || 0}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex items-center space-x-3">
                        <Link 
                          href={`/courses/${learning.course_id}`}
                          className="bg-[#188FC5] text-white px-4 py-2 rounded-lg hover:bg-[#146a9a] transition-colors text-sm font-medium"
                        >
                          {learning.progress > 0 ? 'Tiếp tục học' : 'Bắt đầu học'}
                        </Link>
                        <Link 
                          href={`/courses/${learning.course_id}`}
                          className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                        >
                          Xem chi tiết
                        </Link>
                        
                        {/* Progress Status Badge */}
                        <div className="ml-auto">
                          {learning.progress >= 100 ? (
                            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                              <i className="ri-check-line mr-1"></i>
                              Hoàn thành
                            </span>
                          ) : learning.progress > 0 ? (
                            <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
                              <i className="ri-play-line mr-1"></i>
                              Đang học
                            </span>
                          ) : (
                            <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-medium">
                              <i className="ri-time-line mr-1"></i>
                              Chưa bắt đầu
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            // Empty state
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                {activeTab === 'all' ? (
                  <>
                    <i className="ri-book-line text-6xl text-gray-400 mb-4"></i>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Chưa có khóa học nào</h3>
                    <p className="text-gray-600 mb-6">
                      Bạn chưa đăng ký khóa học nào. Hãy khám phá các khóa học hấp dẫn của chúng tôi.
                    </p>
                    <Link 
                      href="/courses" 
                      className="bg-[#188FC5] text-white px-6 py-3 rounded-lg hover:bg-[#146a9a] transition-colors font-medium"
                    >
                      Khám phá khóa học
                    </Link>
                  </>
                ) : (
                  <>
                    <i className="ri-search-line text-6xl text-gray-400 mb-4"></i>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">
                      Không có khóa học trong danh mục này
                    </h3>
                    <p className="text-gray-600">
                      Thử chuyển sang tab khác để xem các khóa học của bạn.
                    </p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Load More Button */}
        {!loading && filteredCourses.length > 0 && filteredCourses.length >= 10 && (
          <div className="text-center mt-8">
            <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors font-medium">
              Tải thêm khóa học
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
