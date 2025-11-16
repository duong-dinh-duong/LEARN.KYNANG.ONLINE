'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getCourseById, getCourseSections, getLessons } from '../../../supabase/services/courses';
import { getCourseReviews } from '../../../supabase/services/reviews';

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
    { id: '7' },
    { id: '8' },
    { id: '9' },
    { id: '10' },
    { id: '11' },
    { id: '12' }
  ];
}

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedSection, setExpandedSection] = useState<number | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [course, setCourse] = useState(null);
  const [sections, setSections] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sectionsLoading, setSectionsLoading] = useState(false);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  // Fetch course details
  const fetchCourseDetails = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const courseResult = await getCourseById(params.id);
      
      if (courseResult.success && courseResult.data) {
        setCourse(courseResult.data);
        
        // Fetch sections và reviews song song
        Promise.all([
          fetchCourseSections(courseResult.data.id),
          fetchCourseReviews(courseResult.data.id)
        ]);
      } else {
        setError(courseResult.error || 'Không thể tải thông tin khóa học');
      }
    } catch (err) {
      setError('Đã xảy ra lỗi khi tải dữ liệu');
    } finally {
      setLoading(false);
    }
  };

  // Fetch course sections
  const fetchCourseSections = async (courseId) => {
    setSectionsLoading(true);
    try {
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
      }
    } catch (err) {
      console.error('Error fetching sections:', err);
    } finally {
      setSectionsLoading(false);
    }
  };

  // Fetch course reviews
  const fetchCourseReviews = async (courseId) => {
    setReviewsLoading(true);
    try {
      const reviewsResult = await getCourseReviews(courseId);
      if (reviewsResult.success) {
        setReviews(reviewsResult.data || []);
      }
    } catch (err) {
      console.error('Error fetching reviews:', err);
    } finally {
      setReviewsLoading(false);
    }
  };

  useEffect(() => {
    if (params.id) {
      fetchCourseDetails();
    }
  }, [params.id]);

  const faqs = [
    {
      question: 'Tôi có cần kiến thức lập trình trước đó không?',
      answer: 'Bạn cần có kiến thức cơ bản về HTML, CSS và JavaScript. Nếu bạn đã biết cách tạo website đơn giản với HTML/CSS và có thể viết JavaScript cơ bản, bạn đã sẵn sàng cho khóa học này.'
    },
    {
      question: 'Khóa học này có phù hợp với người mới bắt đầu không?',
      answer: 'Khóa học được thiết kế cho người có kiến thức JavaScript cơ bản muốn học React. Chúng tôi sẽ bắt đầu từ những khái niệm cơ bản nhất của React và dần dần nâng cao.'
    },
    {
      question: 'Tôi có được hỗ trợ khi gặp khó khăn không?',
      answer: 'Có, bạn sẽ có quyền truy cập vào diễn đàn Q&A của khóa học, nơi bạn có thể đặt câu hỏi và nhận được hỗ trợ từ giảng viên và cộng đồng học viên.'
    },
    {
      question: 'Sau khi hoàn thành khóa học, tôi có thể làm gì?',
      answer: 'Sau khóa học, bạn sẽ có thể xây dựng các ứng dụng web React hoàn chỉnh, hiểu được các best practices, và sẵn sàng cho các vị trí React Developer junior đến mid-level.'
    },
    {
      question: 'Khóa học có cập nhật theo phiên bản mới của React không?',
      answer: 'Có, chúng tôi thường xuyên cập nhật nội dung khóa học để đảm bảo luôn phù hợp với phiên bản React mới nhất và các best practices hiện tại.'
    }
  ];

  // Loading skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="animate-pulse">
          <div className="bg-gray-300 h-64 w-full"></div>
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-lg p-6">
                  <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-6">
                <div className="h-8 bg-gray-300 rounded w-1/2 mb-4"></div>
                <div className="h-12 bg-gray-300 rounded mb-4"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <i className="ri-error-warning-line text-6xl text-red-500 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Không thể tải khóa học</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={fetchCourseDetails}
            className="bg-[#188FC5] text-white px-6 py-2 rounded-lg hover:bg-[#146a9a] transition-colors"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  const relatedCourses = [
    {
      id: 7,
      title: 'Node.js & Express Backend Development',
      instructor: 'Trần Minh Khôi',
      price: 1399000,
      originalPrice: 2099000,
      rating: 4.7,
      image: 'https://readdy.ai/api/search-image?query=Node.js%20backend%20development%20course%20illustration%20with%20server%20architecture%2C%20API%20endpoints%2C%20database%20connections%2C%20modern%20blue%20background%2C%20professional%20educational%20design%2C%20clean%20minimalist%20style&width=300&height=180&seq=nodejs-related&orientation=landscape'
    },
    {
      id: 4,
      title: 'Python cho Data Science',
      instructor: 'Phạm Văn Đức',
      price: 1499000,
      originalPrice: 2299000,
      rating: 4.8,
      image: 'https://readdy.ai/api/search-image?query=Python%20data%20science%20course%20illustration%20with%20code%20editor%2C%20data%20visualization%20charts%2C%20graphs%20and%20analytics%2C%20modern%20blue%20background%2C%20professional%20educational%20design%2C%20clean%20style&width=300&height=180&seq=python-related&orientation=landscape'
    },
    {
      id: 3,
      title: 'UI/UX Design với Figma',
      instructor: 'Lê Minh Cường',
      price: 1099000,
      originalPrice: 1699000,
      rating: 4.7,
      image: 'https://readdy.ai/api/search-image?query=UI%20UX%20design%20course%20with%20Figma%20interface%2C%20design%20tools%2C%20wireframes%20and%20prototypes%2C%20modern%20blue%20background%2C%20professional%20educational%20illustration%2C%20clean%20minimalist%20style&width=300&height=180&seq=figma-related&orientation=landscape'
    }
  ];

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

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-[#188FC5]">Trang chủ</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <Link href="/courses" className="text-gray-500 hover:text-[#188FC5]">Khóa học</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <span className="text-gray-900">{course.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Header */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
              <img 
                src={course.thumbnail_url || `https://readdy.ai/api/search-image?query=$%7Bcourse.title%7D%20course%20illustration%2C%20professional%20educational%20design%2C%20clean%20blue%20background&width=800&height=450&seq=course-${course.id}&orientation=landscape`}
                alt={course.title}
                className="w-full h-64 object-cover object-top"
              />
              <div className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="bg-[#188FC5] text-white px-3 py-1 rounded-full text-sm font-medium">
                    {course.level === 'beginner' ? 'Cơ bản' :
                     course.level === 'intermediate' ? 'Trung cấp' : 'Nâng cao'}
                  </span>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`ri-star-${i < Math.floor(course.rating || 0) ? 'fill' : 'line'} text-yellow-400`}></i>
                    ))}
                    <span className="text-gray-600 ml-2">({course.rating || 0}) • {reviews.length} đánh giá</span>
                  </div>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h1>
                <p className="text-lg text-gray-600 mb-4">{course.subtitle || course.description}</p>
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <span className="flex items-center">
                    <i className="ri-user-line mr-1"></i>
                    {course.enrolled_count || 0} học viên
                  </span>
                  <span className="flex items-center">
                    <i className="ri-time-line mr-1"></i>
                    {course.duration || 'N/A'}
                  </span>
                  <span className="flex items-center">
                    <i className="ri-play-circle-line mr-1"></i>
                    {course.total_lessons || sections.reduce((total, section) => total + (section.lessons?.length || 0), 0)} bài học
                  </span>
                  <span className="flex items-center">
                    <i className="ri-global-line mr-1"></i>
                    Tiếng Việt
                  </span>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-md mb-8">
              <div className="border-b">
                <nav className="flex space-x-8 px-6">
                  {[
                    { id: 'overview', name: 'Tổng quan' },
                    { id: 'curriculum', name: 'Chương trình học' },
                    { id: 'instructor', name: 'Giảng viên' },
                    { id: 'reviews', name: 'Đánh giá' },
                    { id: 'faq', name: 'FAQ' }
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
                      {tab.name}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Mô tả khóa học</h3>
                      <div 
                        className="text-gray-700 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: course.description || 'Đang cập nhật mô tả khóa học...' }}
                      />
                    </div>

                    {course.what_you_will_learn && (
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Bạn sẽ học được gì</h3>
                        <div className="grid md:grid-cols-2 gap-3">
                          {JSON.parse(course.what_you_will_learn || '[]').map((item, index) => (
                            <div key={index} className="flex items-start space-x-3">
                              <i className="ri-check-line text-green-500 mt-1"></i>
                              <span className="text-gray-700">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {course.requirements && (
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Yêu cầu</h3>
                        <ul className="space-y-2">
                          {JSON.parse(course.requirements || '[]').map((req, index) => (
                            <li key={index} className="flex items-start space-x-3">
                              <i className="ri-arrow-right-line text-[#188FC5] mt-1"></i>
                              <span className="text-gray-700">{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Curriculum Tab */}
                {activeTab === 'curriculum' && (
                  <div>
                    <h3 className="text-xl font-semibold mb-6">Chương trình học</h3>
                    {sectionsLoading ? (
                      <div className="space-y-4">
                        {[...Array(3)].map((_, index) => (
                          <div key={index} className="animate-pulse">
                            <div className="h-16 bg-gray-200 rounded-lg"></div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {sections.map((section, index) => (
                          <div key={section.id} className="border border-gray-200 rounded-lg">
                            <button
                              onClick={() => setExpandedSection(expandedSection === index ? null : index)}
                              className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                            >
                              <div>
                                <h4 className="font-semibold text-gray-900">{section.title}</h4>
                                <p className="text-sm text-gray-600">
                                  {section.lessons?.length || 0} bài học • {section.total_duration || 'N/A'}
                                </p>
                              </div>
                              <i className={`ri-arrow-${expandedSection === index ? 'up' : 'down'}-s-line text-gray-400`}></i>
                            </button>
                            {expandedSection === index && (
                              <div className="border-t border-gray-200">
                                {section.lessons?.map((lesson, lessonIndex) => (
                                  <div key={lesson.id} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0">
                                    <div className="flex items-center space-x-3">
                                      <i className="ri-play-circle-line text-gray-400"></i>
                                      <span className="text-gray-700">{lesson.title}</span>
                                      {lesson.is_preview && (
                                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                                          Xem trước
                                        </span>
                                      )}
                                    </div>
                                    <span className="text-sm text-gray-500">{lesson.duration || 'N/A'}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Instructor Tab */}
                {activeTab === 'instructor' && (
                  <div>
                    <h3 className="text-xl font-semibold mb-6">Giảng viên</h3>
                    {course.instructors && (
                      <div className="flex items-start space-x-6">
                        <img 
                          src={course.instructors.avatar_url || `https://readdy.ai/api/search-image?query=professional%20instructor%20portrait%2C%20$%7Bcourse.instructors.name%7D%2C%20clean%20background&width=120&height=120&seq=instructor-${course.instructors.id}&orientation=squarish`}
                          alt={course.instructors.name}
                          className="w-24 h-24 rounded-full object-cover object-top"
                        />
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-gray-900 mb-1">{course.instructors.name}</h4>
                          <p className="text-[#188FC5] font-medium mb-2">Chuyên gia giảng dạy</p>
                          <div 
                            className="text-gray-600 mb-4"
                            dangerouslySetInnerHTML={{ __html: course.instructors.bio || 'Thông tin giảng viên đang được cập nhật...' }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Reviews Tab */}
                {activeTab === 'reviews' && (
                  <div>
                    <h3 className="text-xl font-semibold mb-6">Đánh giá từ học viên</h3>
                    {reviewsLoading ? (
                      <div className="space-y-6">
                        {[...Array(3)].map((_, index) => (
                          <div key={index} className="animate-pulse border-b pb-6">
                            <div className="flex items-center space-x-3 mb-3">
                              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                              <div className="space-y-2">
                                <div className="h-4 bg-gray-300 rounded w-32"></div>
                                <div className="h-3 bg-gray-200 rounded w-24"></div>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="h-3 bg-gray-200 rounded"></div>
                              <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : reviews.length > 0 ? (
                      <div className="space-y-6">
                        {reviews.map((review, index) => (
                          <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-[#188FC5] rounded-full flex items-center justify-center text-white font-semibold">
                                  {(review.profiles?.full_name || 'A').charAt(0)}
                                </div>
                                <div>
                                  <h5 className="font-semibold text-gray-900">{review.profiles?.full_name || 'Học viên'}</h5>
                                  <div className="flex items-center space-x-2">
                                    <div className="flex">
                                      {[...Array(5)].map((_, i) => (
                                        <i key={i} className={`ri-star-${i < review.rating ? 'fill' : 'line'} text-yellow-400 text-sm`}></i>
                                      ))}
                                    </div>
                                    <span className="text-sm text-gray-500">{new Date(review.created_at).toLocaleDateString('vi-VN')}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className="text-gray-700">{review.comment}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <i className="ri-star-line text-4xl text-gray-400 mb-2"></i>
                        <p className="text-gray-600">Chưa có đánh giá nào cho khóa học này</p>
                      </div>
                    )}
                  </div>
                )}

                {/* FAQ Tab */}
                {activeTab === 'faq' && (
                  <div>
                    <h3 className="text-xl font-semibold mb-6">Câu hỏi thường gặp</h3>
                    <div className="space-y-4">
                      {faqs.map((faq, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg">
                          <button
                            onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                            className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                          >
                            <h4 className="font-semibold text-gray-900">{faq.question}</h4>
                            <i className={`ri-arrow-${expandedFaq === index ? 'up' : 'down'}-s-line text-gray-400`}></i>
                          </button>
                          {expandedFaq === index && (
                            <div className="border-t border-gray-200 p-4">
                              <p className="text-gray-700">{faq.answer}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <span className="text-3xl font-bold text-[#188FC5]">{(course.price || 0).toLocaleString()}đ</span>
                  {course.original_price && course.original_price > course.price && (
                    <span className="text-lg text-gray-400 line-through">{course.original_price.toLocaleString()}đ</span>
                  )}
                </div>
                {course.original_price && course.original_price > course.price && (
                  <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium inline-block">
                    Giảm {Math.round((1 - course.price / course.original_price) * 100)}%
                  </div>
                )}
              </div>

              <button className="w-full bg-[#188FC5] text-white py-3 rounded-lg font-semibold hover:bg-[#5CB9DF] transition-colors mb-4 whitespace-nowrap">
                Ghi danh ngay
              </button>

              <button className="w-full border border-[#188FC5] text-[#188FC5] py-3 rounded-lg font-semibold hover:bg-[#188FC5] hover:text-white transition-colors mb-6 whitespace-nowrap">
                Thêm vào giỏ hàng
              </button>

              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Thời lượng:</span>
                  <span className="font-medium">{course.duration || 'N/A'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Số bài học:</span>
                  <span className="font-medium">{course.total_lessons || sections.reduce((total, section) => total + (section.lessons?.length || 0), 0)} bài</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Cấp độ:</span>
                  <span className="font-medium">
                    {course.level === 'beginner' ? 'Cơ bản' :
                     course.level === 'intermediate' ? 'Trung cấp' : 'Nâng cao'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Ngôn ngữ:</span>
                  <span className="font-medium">Tiếng Việt</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Chứng chỉ:</span>
                  <span className="font-medium text-green-600">
                    <i className="ri-check-line mr-1"></i>
                    Có
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Cập nhật:</span>
                  <span className="font-medium">{new Date(course.updated_at).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>

              <div className="border-t pt-4 mt-6">
                <h4 className="font-semibold mb-3">Khóa học này bao gồm:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <i className="ri-play-circle-line mr-2 text-[#188FC5]"></i>
                    {course.duration || 'N/A'} video on-demand
                  </li>
                  <li className="flex items-center">
                    <i className="ri-file-text-line mr-2 text-[#188FC5]"></i>
                    Tài liệu học tập
                  </li>
                  <li className="flex items-center">
                    <i className="ri-code-line mr-2 text-[#188FC5]"></i>
                    Source code dự án
                  </li>
                  <li className="flex items-center">
                    <i className="ri-smartphone-line mr-2 text-[#188FC5]"></i>
                    Truy cập trên mobile
                  </li>
                  <li className="flex items-center">
                    <i className="ri-time-line mr-2 text-[#188FC5]"></i>
                    Truy cập trọn đời
                  </li>
                  <li className="flex items-center">
                    <i className="ri-award-line mr-2 text-[#188FC5]"></i>
                    Chứng chỉ hoàn thành
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related Courses */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Khóa học liên quan</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedCourses.map(relatedCourse => (
              <Link key={relatedCourse.id} href={`/courses/${relatedCourse.id}`} className="group">
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                  <img 
                    src={relatedCourse.image}
                    alt={relatedCourse.title}
                    className="w-full h-40 object-cover object-top"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-[#188FC5] transition-colors">
                      {relatedCourse.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">{relatedCourse.instructor}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className={`ri-star-${i < Math.floor(relatedCourse.rating) ? 'fill' : 'line'} text-yellow-400 text-sm`}></i>
                        ))}
                        <span className="text-sm text-gray-600 ml-1">({relatedCourse.rating})</span>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-[#188FC5]">{relatedCourse.price.toLocaleString()}đ</div>
                        <div className="text-xs text-gray-400 line-through">{relatedCourse.originalPrice.toLocaleString()}đ</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
