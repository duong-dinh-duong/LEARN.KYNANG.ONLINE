'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getAllCourses, searchCourses } from '../../lib/courses';

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const coursesPerPage = 12;

  const categories = [
    { id: 'all', name: 'Tất cả' },
    { id: 'it', name: 'Công nghệ thông tin' },
    { id: 'business', name: 'Kinh doanh' },
    { id: 'design', name: 'Thiết kế' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'language', name: 'Ngoại ngữ' },
    { id: 'soft-skills', name: 'Kỹ năng mềm' }
  ];

  const levels = [
    { id: 'all', name: 'Tất cả cấp độ' },
    { id: 'beginner', name: 'Cơ bản' },
    { id: 'intermediate', name: 'Trung cấp' },
    { id: 'advanced', name: 'Nâng cao' }
  ];

  const priceRanges = [
    { id: 'all', name: 'Tất cả giá' },
    { id: 'free', name: 'Miễn phí' },
    { id: 'under-1m', name: 'Dưới 1 triệu' },
    { id: '1m-2m', name: '1-2 triệu' },
    { id: 'above-2m', name: 'Trên 2 triệu' }
  ];

  const sortOptions = [
    { id: 'newest', name: 'Mới nhất' },
    { id: 'popular', name: 'Bán chạy' },
    { id: 'rating', name: 'Đánh giá cao' },
    { id: 'price-low', name: 'Giá thấp đến cao' },
    { id: 'price-high', name: 'Giá cao đến thấp' }
  ];

  // Fetch courses from Supabase
  const fetchCourses = async () => {
    setLoading(true);
    setError(null);
    
    try {
      let result;
      if (searchTerm.trim()) {
        result = await searchCourses(searchTerm);
      } else {
        result = await getAllCourses();
      }

      if (result.success) {
        setCourses(result.data || []);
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
    fetchCourses();
  }, [searchTerm]);

  // Filter courses
  const filteredCourses = courses.filter(course => {
    const categoryMatch = selectedCategory === 'all' || course.categories?.name === selectedCategory;
    const levelMatch = selectedLevel === 'all' || course.level === selectedLevel;
    
    let priceMatch = true;
    if (selectedPrice === 'free') priceMatch = course.price === 0;
    else if (selectedPrice === 'under-1m') priceMatch = course.price < 1000000;
    else if (selectedPrice === '1m-2m') priceMatch = course.price >= 1000000 && course.price <= 2000000;
    else if (selectedPrice === 'above-2m') priceMatch = course.price > 2000000;
    
    return categoryMatch && levelMatch && priceMatch;
  });

  // Sort courses
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return (b.enrolled_count || 0) - (a.enrolled_count || 0);
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'price-low':
        return (a.price || 0) - (b.price || 0);
      case 'price-high':
        return (b.price || 0) - (a.price || 0);
      default:
        return new Date(b.created_at) - new Date(a.created_at);
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedCourses.length / coursesPerPage);
  const startIndex = (currentPage - 1) * coursesPerPage;
  const currentCourses = sortedCourses.slice(startIndex, startIndex + coursesPerPage);

  // Loading Skeleton
  const CourseCardSkeleton = () => (
    <div className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
      <div className="w-full h-48 bg-gray-300"></div>
      <div className="p-6">
        <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2 mb-3"></div>
        <div className="h-3 bg-gray-200 rounded w-1/4 mb-4"></div>
        <div className="flex justify-between">
          <div className="h-4 bg-gray-300 rounded w-1/3"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        </div>
      </div>
    </div>
  );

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
              <Link href="/courses" className="text-[#188FC5] font-medium">
                Khóa học
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-[#188FC5] transition-colors">
                Giới thiệu
              </Link>
              <Link href="/pricing" className="text-gray-700 hover:text-[#188FC5] transition-colors">
                Gói học viên
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-[#188FC5] transition-colors">
                Liên hệ
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-gray-700 hover:text-[#188FC5] transition-colors">
                Đăng nhập
              </Link>
              <Link href="/register" className="bg-[#188FC5] text-white px-4 py-2 rounded-lg hover:bg-[#5CB9DF] transition-colors whitespace-nowrap">
                Đăng ký
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#188FC5] to-[#5CB9DF] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Tất cả khóa học</h1>
          <p className="text-xl text-blue-100">Khám phá hơn {courses.length} khóa học chất lượng cao từ các chuyên gia</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h3 className="text-lg font-semibold mb-4">Bộ lọc</h3>
              
              {/* Search */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Tìm kiếm</h4>
                <input
                  type="text"
                  placeholder="Tìm khóa học..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#188FC5] focus:border-transparent text-sm"
                />
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Danh mục</h4>
                <div className="space-y-2">
                  {categories.map(category => (
                    <label key={category.id} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={category.id}
                        checked={selectedCategory === category.id}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="mr-2 text-[#188FC5]"
                      />
                      <span className="text-gray-700">{category.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Level Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Cấp độ</h4>
                <div className="space-y-2">
                  {levels.map(level => (
                    <label key={level.id} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="level"
                        value={level.id}
                        checked={selectedLevel === level.id}
                        onChange={(e) => setSelectedLevel(e.target.value)}
                        className="mr-2 text-[#188FC5]"
                      />
                      <span className="text-gray-700">{level.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Mức giá</h4>
                <div className="space-y-2">
                  {priceRanges.map(range => (
                    <label key={range.id} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        value={range.id}
                        checked={selectedPrice === range.id}
                        onChange={(e) => setSelectedPrice(e.target.value)}
                        className="mr-2 text-[#188FC5]"
                      />
                      <span className="text-gray-700">{range.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedLevel('all');
                  setSelectedPrice('all');
                  setSearchTerm('');
                }}
                className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap"
              >
                Xóa bộ lọc
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {loading ? 'Đang tải...' : `${filteredCourses.length} khóa học được tìm thấy`}
                </h2>
              </div>
              <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                <span className="text-gray-600">Sắp xếp theo:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-[#188FC5] focus:border-transparent"
                >
                  {sortOptions.map(option => (
                    <option key={option.id} value={option.id}>{option.name}</option>
                  ))}
                </select>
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
                  onClick={fetchCourses}
                  className="mt-2 text-red-600 hover:text-red-800 font-medium"
                >
                  Thử lại
                </button>
              </div>
            )}

            {/* Courses Grid */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              {loading ? (
                // Loading skeletons
                [...Array(6)].map((_, index) => (
                  <CourseCardSkeleton key={index} />
                ))
              ) : currentCourses.length > 0 ? (
                currentCourses.map(course => (
                  <Link key={course.id} href={`/courses/${course.id}`} className="group">
                    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                      <div className="relative">
                        <img 
                          src={course.thumbnail_url || `https://readdy.ai/api/search-image?query=modern%20educational%20course%20illustration%20with%20$%7Bcourse.title%7D%20theme%2C%20professional%20design%2C%20clean%20blue%20background&width=400&height=240&seq=course-${course.id}&orientation=landscape`}
                          alt={course.title}
                          className="w-full h-48 object-cover object-top"
                        />
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${
                            course.level === 'beginner' ? 'bg-green-500' :
                            course.level === 'intermediate' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}>
                            {course.level === 'beginner' ? 'Cơ bản' :
                             course.level === 'intermediate' ? 'Trung cấp' : 'Nâng cao'}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-[#188FC5] transition-colors line-clamp-2">
                          {course.title}
                        </h3>
                        <p className="text-gray-600 mb-3">Giảng viên: {course.instructors?.name || 'Đang cập nhật'}</p>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <i key={i} className={`ri-star-${i < Math.floor(course.rating || 0) ? 'fill' : 'line'} text-yellow-400 text-sm`}></i>
                              ))}
                            </div>
                            <span className="text-sm text-gray-600">({course.rating || 0})</span>
                          </div>
                          <span className="text-sm text-gray-500">{course.enrolled_count || 0} học viên</span>
                        </div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <span className="text-xl font-bold text-[#188FC5]">{(course.price || 0).toLocaleString()}đ</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span className="flex items-center">
                            <i className="ri-time-line mr-1"></i>
                            {course.duration || 'N/A'}
                          </span>
                          <span className="flex items-center">
                            <i className="ri-play-circle-line mr-1"></i>
                            {course.total_lessons || 0} bài học
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <i className="ri-search-line text-4xl text-gray-400 mb-4"></i>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy khóa học</h3>
                  <p className="text-gray-600">Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc</p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  <i className="ri-arrow-left-line"></i>
                </button>
                
                {[...Array(totalPages)].map((_, index) => {
                  const page = index + 1;
                  if (page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)) {
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                          currentPage === page
                            ? 'bg-[#188FC5] text-white'
                            : 'border border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  } else if (page === currentPage - 2 || page === currentPage + 2) {
                    return <span key={page} className="px-2">...</span>;
                  }
                  return null;
                })}
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
