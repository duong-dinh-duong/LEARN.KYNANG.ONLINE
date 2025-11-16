'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { getCoursesByInstructor } from '../../../supabase/services/courses';
import CourseTable from '../components/CourseTable';
import CourseFilters from '../components/CourseFilters';

export default function InstructorCoursesPage() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    search: ''
  });

  // Fetch instructor's courses
  const fetchCourses = async () => {
    if (!user?.id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await getCoursesByInstructor(user.id);
      
      if (result.success) {
        const coursesData = (result.data || []).map(course => ({
          ...course,
          thumbnail: course.thumbnail_url || `https://readdy.ai/api/search-image?query=$%7Bcourse.title%7D%20course%20thumbnail%2C%20professional%20educational%20illustration&width=200&height=120&seq=instructor-${course.id}&orientation=landscape`,
          students: course.enrolled_count || 0,
          rating: course.rating || 0,
          reviews: course.reviews_count || 0,
          total_lessons: course.total_lessons || 0,
          duration: course.duration || 'N/A',
          category: course.categories?.name || 'Khác'
        }));
        setCourses(coursesData);
        setFilteredCourses(coursesData);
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
    if (user?.id) {
      fetchCourses();
    } else if (user === null) {
      setLoading(false);
      setError('Bạn cần đăng nhập để truy cập trang này');
    }
  }, [user]);

  useEffect(() => {
    let filtered = [...courses];

    // Filter by status
    if (filters.status !== 'all') {
      filtered = filtered.filter(course => course.status === filters.status);
    }

    // Filter by category
    if (filters.category !== 'all') {
      filtered = filtered.filter(course => course.category === filters.category);
    }

    // Filter by search
    if (filters.search) {
      filtered = filtered.filter(course => 
        course.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredCourses(filtered);
  }, [filters, courses]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Loading skeleton
  const CoursesTableSkeleton = () => (
    <div className="bg-white rounded-lg border border-gray-200 animate-pulse">
      <div className="p-6">
        <div className="space-y-4">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gray-300 rounded-lg"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
              <div className="w-20 h-8 bg-gray-300 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // If user is not logged in
  if (!user && !loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <i className="ri-lock-line text-6xl text-gray-400 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Truy cập bị từ chối</h2>
          <p className="text-gray-600 mb-6">Bạn cần đăng nhập với tài khoản giảng viên để truy cập trang này</p>
          <div className="space-x-4">
            <a href="/login" className="bg-[#188FC5] text-white px-6 py-2 rounded-lg hover:bg-[#146a9a] transition-colors">
              Đăng nhập
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6" suppressHydrationWarning={true}>
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Quản Lý Khóa Học</h1>
            <p className="text-gray-600 mt-1">Quản lý và theo dõi tất cả khóa học của bạn</p>
          </div>
          <button className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap">
            <i className="ri-add-line mr-2"></i>
            Tạo Khóa Học Mới
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <i className="ri-error-warning-line text-red-500 mr-2"></i>
              <span className="text-red-700">{error}</span>
            </div>
            <button 
              onClick={fetchCourses}
              className="mt-2 text-red-600 hover:text-red-800 font-medium"
            >
              Thử lại
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-sm text-gray-600">Tổng Khóa Học</div>
            <div className="text-2xl font-bold text-gray-900">
              {loading ? (
                <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
              ) : (
                courses.length
              )}
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-sm text-gray-600">Đã Xuất Bản</div>
            <div className="text-2xl font-bold text-green-600">
              {loading ? (
                <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
              ) : (
                courses.filter(c => c.status === 'published').length
              )}
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-sm text-gray-600">Bản Nháp</div>
            <div className="text-2xl font-bold text-yellow-600">
              {loading ? (
                <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
              ) : (
                courses.filter(c => c.status === 'draft').length
              )}
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-sm text-gray-600">Tổng Học Viên</div>
            <div className="text-2xl font-bold text-blue-600">
              {loading ? (
                <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
              ) : (
                courses.reduce((total, course) => total + (course.students || 0), 0).toLocaleString()
              )}
            </div>
          </div>
        </div>

        {/* Filters */}
        {!loading && (
          <CourseFilters 
            filters={filters}
            onFilterChange={handleFilterChange}
            totalResults={filteredCourses.length}
          />
        )}
      </div>

      {/* Course Table */}
      {loading ? (
        <CoursesTableSkeleton />
      ) : courses.length > 0 ? (
        <CourseTable courses={filteredCourses} />
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <div className="text-center">
            <i className="ri-book-line text-6xl text-gray-400 mb-4"></i>
            <h3 className="text-xl font-medium text-gray-900 mb-2">Chưa có khóa học nào</h3>
            <p className="text-gray-600 mb-6">
              Bạn chưa tạo khóa học nào. Hãy bắt đầu tạo khóa học đầu tiên của bạn.
            </p>
            <button className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors font-medium">
              <i className="ri-add-line mr-2"></i>
              Tạo Khóa Học Đầu Tiên
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
