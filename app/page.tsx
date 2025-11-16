'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = [
    { name: 'Công nghệ thông tin', icon: 'ri-computer-line', courses: 45, color: 'bg-blue-100 text-blue-600' },
    { name: 'Kinh doanh', icon: 'ri-briefcase-line', courses: 32, color: 'bg-green-100 text-green-600' },
    { name: 'Thiết kế', icon: 'ri-palette-line', courses: 28, color: 'bg-purple-100 text-purple-600' },
    { name: 'Marketing', icon: 'ri-megaphone-line', courses: 24, color: 'bg-orange-100 text-orange-600' },
    { name: 'Ngoại ngữ', icon: 'ri-translate-2', courses: 18, color: 'bg-pink-100 text-pink-600' },
    { name: 'Kỹ năng mềm', icon: 'ri-user-heart-line', courses: 15, color: 'bg-indigo-100 text-indigo-600' }
  ];

  const featuredCourses = [
    {
      id: 1,
      title: 'React.js từ cơ bản đến nâng cao',
      instructor: 'Nguyễn Văn An',
      price: '1.299.000',
      originalPrice: '1.999.000',
      rating: 4.8,
      students: 2847,
      image: 'https://readdy.ai/api/search-image?query=Modern%20React.js%20programming%20course%20illustration%20with%20clean%20blue%20background%2C%20laptop%20showing%20code%20editor%20with%20React%20components%2C%20professional%20educational%20design%2C%20minimalist%20style%2C%20high%20quality%20digital%20art&width=400&height=240&seq=react-course&orientation=landscape',
      level: 'Trung cấp',
      duration: '24 giờ'
    },
    {
      id: 2,
      title: 'Digital Marketing toàn diện 2024',
      instructor: 'Trần Thị Bình',
      price: '899.000',
      originalPrice: '1.499.000',
      rating: 4.9,
      students: 1923,
      image: 'https://readdy.ai/api/search-image?query=Digital%20marketing%20course%20illustration%20with%20social%20media%20icons%2C%20analytics%20charts%2C%20smartphone%20and%20laptop%2C%20modern%20blue%20gradient%20background%2C%20professional%20educational%20design%2C%20clean%20minimalist%20style&width=400&height=240&seq=marketing-course&orientation=landscape',
      level: 'Cơ bản',
      duration: '18 giờ'
    },
    {
      id: 3,
      title: 'UI/UX Design với Figma',
      instructor: 'Lê Minh Cường',
      price: '1.099.000',
      originalPrice: '1.699.000',
      rating: 4.7,
      students: 1456,
      image: 'https://readdy.ai/api/search-image?query=UI%20UX%20design%20course%20with%20Figma%20interface%2C%20design%20tools%2C%20wireframes%20and%20prototypes%2C%20modern%20blue%20background%2C%20professional%20educational%20illustration%2C%20clean%20minimalist%20style%2C%20high%20quality%20digital%20art&width=400&height=240&seq=design-course&orientation=landscape',
      level: 'Trung cấp',
      duration: '20 giờ'
    },
    {
      id: 4,
      title: 'Python cho Data Science',
      instructor: 'Phạm Văn Đức',
      price: '1.499.000',
      originalPrice: '2.299.000',
      rating: 4.8,
      students: 987,
      image: 'https://readdy.ai/api/search-image?query=Python%20data%20science%20course%20illustration%20with%20code%20editor%2C%20data%20visualization%20charts%2C%20graphs%20and%20analytics%2C%20modern%20blue%20background%2C%20professional%20educational%20design%2C%20clean%20style&width=400&height=240&seq=python-course&orientation=landscape',
      level: 'Nâng cao',
      duration: '32 giờ'
    },
    {
      id: 5,
      title: 'Quản lý dự án Agile & Scrum',
      instructor: 'Hoàng Thị Lan',
      price: '799.000',
      originalPrice: '1.299.000',
      rating: 4.6,
      students: 2156,
      image: 'https://readdy.ai/api/search-image?query=Agile%20Scrum%20project%20management%20course%20illustration%20with%20kanban%20board%2C%20sprint%20planning%2C%20team%20collaboration%20icons%2C%20modern%20blue%20background%2C%20professional%20educational%20design%2C%20clean%20minimalist%20style&width=400&height=240&seq=agile-course&orientation=landscape',
      level: 'Cơ bản',
      duration: '16 giờ'
    },
    {
      id: 6,
      title: 'Tiếng Anh giao tiếp Business',
      instructor: 'Sarah Johnson',
      price: '1.199.000',
      originalPrice: '1.799.000',
      rating: 4.9,
      students: 3421,
      image: 'https://readdy.ai/api/search-image?query=Business%20English%20communication%20course%20illustration%20with%20professional%20meeting%2C%20presentation%2C%20global%20business%20icons%2C%20modern%20blue%20background%2C%20educational%20design%2C%20clean%20minimalist%20style&width=400&height=240&seq=english-course&orientation=landscape',
      level: 'Trung cấp',
      duration: '28 giờ'
    }
  ];

  const instructors = [
    {
      name: 'Nguyễn Văn An',
      title: 'Senior Full-stack Developer',
      experience: '8+ năm kinh nghiệm',
      students: 5420,
      courses: 12,
      rating: 4.9,
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20Vietnamese%20male%20software%20developer%20portrait%2C%20friendly%20smile%2C%20modern%20office%20background%2C%20clean%20professional%20headshot%2C%20high%20quality%20photography&width=120&height=120&seq=instructor-1&orientation=squarish'
    },
    {
      name: 'Trần Thị Bình',
      title: 'Digital Marketing Expert',
      experience: '6+ năm kinh nghiệm',
      students: 3890,
      courses: 8,
      rating: 4.8,
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20Vietnamese%20female%20marketing%20expert%20portrait%2C%20confident%20smile%2C%20modern%20office%20background%2C%20clean%20professional%20headshot%2C%20high%20quality%20photography&width=120&height=120&seq=instructor-2&orientation=squarish'
    },
    {
      name: 'Lê Minh Cường',
      title: 'UI/UX Design Lead',
      experience: '7+ năm kinh nghiệm',
      students: 2340,
      courses: 6,
      rating: 4.9,
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20Vietnamese%20male%20UI%20UX%20designer%20portrait%2C%20creative%20smile%2C%20modern%20design%20studio%20background%2C%20clean%20professional%20headshot%2C%20high%20quality%20photography&width=120&height=120&seq=instructor-3&orientation=squarish'
    }
  ];

  const testimonials = [
    {
      name: 'Nguyễn Minh Tuấn',
      role: 'Frontend Developer tại VNG',
      content: 'Khóa học React.js đã giúp tôi nâng cao kỹ năng lập trình và có được công việc mơ ước. Giảng viên rất tận tâm và nội dung cực kỳ thực tế.',
      rating: 5,
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20Vietnamese%20male%20developer%20portrait%2C%20happy%20expression%2C%20modern%20tech%20office%20background%2C%20clean%20professional%20headshot%2C%20high%20quality%20photography&width=80&height=80&seq=student-1&orientation=squarish'
    },
    {
      name: 'Phạm Thị Hương',
      role: 'Marketing Manager tại Shopee',
      content: 'Khóa Digital Marketing thực sự thay đổi cách tôi tiếp cận công việc. Từ một người mới bắt đầu, giờ tôi đã tự tin quản lý các chiến dịch lớn.',
      rating: 5,
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20Vietnamese%20female%20marketing%20manager%20portrait%2C%20confident%20smile%2C%20modern%20office%20background%2C%20clean%20professional%20headshot%2C%20high%20quality%20photography&width=80&height=80&seq=student-2&orientation=squarish'
    },
    {
      name: 'Trần Văn Hải',
      role: 'Product Designer tại Grab',
      content: 'Khóa UI/UX Design với Figma đã mở ra con đường sự nghiệp mới cho tôi. Nội dung từ cơ bản đến nâng cao, rất dễ hiểu và áp dụng.',
      rating: 5,
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20Vietnamese%20male%20product%20designer%20portrait%2C%20creative%20smile%2C%20modern%20design%20studio%20background%2C%20clean%20professional%20headshot%2C%20high%20quality%20photography&width=80&height=80&seq=student-3&orientation=squarish'
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-white">
        <div className="animate-pulse">
          <div className="h-16 bg-gray-100"></div>
          <div className="h-96 bg-gray-100"></div>
          <div className="h-64 bg-gray-50"></div>
          <div className="h-64 bg-white"></div>
          <div className="h-64 bg-gray-50"></div>
          <div className="h-64 bg-white"></div>
          <div className="h-32 bg-gray-900"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" suppressHydrationWarning={true}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b" suppressHydrationWarning={true}>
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

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#188FC5] to-[#5CB9DF] text-white py-20" suppressHydrationWarning={true}>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="w-full">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Học tập không giới hạn cùng 
                <span className="block text-yellow-300">KYNANG.ONLINE</span>
              </h1>
              <p className="text-xl mb-8 text-blue-100 leading-relaxed">
                Nâng cao kỹ năng chuyên môn với hơn 120+ khóa học chất lượng cao từ các chuyên gia hàng đầu. 
                Học mọi lúc, mọi nơi với chứng chỉ được công nhận.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/courses" className="bg-white text-[#188FC5] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center whitespace-nowrap">
                  Bắt đầu học ngay
                </Link>
                <Link href="/about" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#188FC5] transition-colors text-center whitespace-nowrap">
                  Tìm hiểu thêm
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold">1,000+</div>
                  <div className="text-blue-200">Học viên</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">120+</div>
                  <div className="text-blue-200">Khóa học</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">98%</div>
                  <div className="text-blue-200">Hài lòng</div>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <img 
                src="https://readdy.ai/api/search-image?query=Modern%20online%20learning%20illustration%20with%20students%20using%20laptops%20and%20tablets%2C%20digital%20education%20concept%2C%20blue%20gradient%20background%2C%20professional%20educational%20design%2C%20clean%20minimalist%20style%2C%20high%20quality%20digital%20art&width=600&height=500&seq=hero-learning&orientation=landscape"
                alt="Online Learning"
                className="w-full h-auto rounded-lg shadow-2xl object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50" suppressHydrationWarning={true}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Danh mục khóa học</h2>
            <p className="text-xl text-gray-600">Khám phá các lĩnh vực học tập đa dạng</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <Link key={index} href="/courses" className="group">
                <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full ${category.color} flex items-center justify-center`}>
                    <i className={`${category.icon} text-2xl`}></i>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.courses} khóa học</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16" suppressHydrationWarning={true}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Khóa học nổi bật</h2>
            <p className="text-xl text-gray-600">Những khóa học được yêu thích nhất</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <Link key={course.id} href={`/courses/${course.id}`} className="group">
                <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                  <div className="relative">
                    <img 
                      src={course.image}
                      alt={course.title}
                      className="w-full h-48 object-cover object-top"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#188FC5] text-white px-3 py-1 rounded-full text-sm font-medium">
                        {course.level}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-[#188FC5] transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 mb-3">Giảng viên: {course.instructor}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <i key={i} className={`ri-star-${i < Math.floor(course.rating) ? 'fill' : 'line'} text-yellow-400 text-sm`}></i>
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">({course.rating})</span>
                      </div>
                      <span className="text-sm text-gray-500">{course.students.toLocaleString()} học viên</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-xl font-bold text-[#188FC5]">{course.price.toLocaleString()}đ</span>
                        <span className="text-sm text-gray-400 line-through">{course.originalPrice.toLocaleString()}đ</span>
                      </div>
                      <span className="text-sm text-gray-500">{course.duration}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/courses" className="bg-[#188FC5] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#5CB9DF] transition-colors whitespace-nowrap">
              Xem tất cả khóa học
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Instructors */}
      <section className="py-16 bg-gray-50" suppressHydrationWarning={true}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Giảng viên nổi bật</h2>
            <p className="text-xl text-gray-600">Học từ các chuyên gia hàng đầu</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {instructors.map((instructor, index) => (
              <div key={index} className="bg-white rounded-xl p-8 text-center shadow-md hover:shadow-lg transition-shadow">
                <img 
                  src={instructor.avatar}
                  alt={instructor.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover object-top"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{instructor.name}</h3>
                <p className="text-[#188FC5] font-medium mb-2">{instructor.title}</p>
                <p className="text-gray-600 mb-4">{instructor.experience}</p>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-[#188FC5]">{instructor.students.toLocaleString()}</div>
                    <div className="text-sm text-gray-500">Học viên</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#188FC5]">{instructor.courses}</div>
                    <div className="text-sm text-gray-500">Khóa học</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#188FC5]">{instructor.rating}</div>
                    <div className="text-sm text-gray-500">Đánh giá</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16" suppressHydrationWarning={true}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Phản hồi từ học viên</h2>
            <p className="text-xl text-gray-600">Câu chuyện thành công của các học viên</p>
          </div>
          <div className="relative" suppressHydrationWarning={true}>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <img 
                  src={testimonials[currentTestimonial].avatar}
                  alt={testimonials[currentTestimonial].name}
                  className="w-16 h-16 rounded-full mr-4 object-cover object-top"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonials[currentTestimonial].name}</h4>
                  <p className="text-gray-600">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-yellow-400 text-xl"></i>
                ))}
              </div>
              <p className="text-gray-700 text-lg leading-relaxed italic">
                "{testimonials[currentTestimonial].content}"
              </p>
            </div>
            <button 
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <i className="ri-arrow-left-line text-xl text-gray-600"></i>
            </button>
            <button 
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <i className="ri-arrow-right-line text-xl text-gray-600"></i>
            </button>
          </div>
          <div className="flex justify-center mt-6 space-x-2" suppressHydrationWarning={true}>
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentTestimonial ? 'bg-[#188FC5]' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#188FC5] to-[#5CB9DF] text-white" suppressHydrationWarning={true}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Sẵn sàng bắt đầu hành trình học tập?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Tham gia cùng hàng nghìn học viên đã thay đổi cuộc đời qua việc học tập
          </p>
          <Link href="/courses" className="bg-white text-[#188FC5] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg whitespace-nowrap">
            Khám phá khóa học ngay
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12" suppressHydrationWarning={true}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-['Pacifico'] text-[#5CB9DF] mb-4">LEARN.KYNANG.ONLINE</h3>
              <p className="text-gray-400 mb-4">
                Nền tảng học tập trực tuyến hàng đầu Việt Nam, mang đến những khóa học chất lượng cao từ các chuyên gia.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-[#188FC5] rounded-full flex items-center justify-center hover:bg-[#5CB9DF] transition-colors">
                  <i className="ri-facebook-fill"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-[#188FC5] rounded-full flex items-center justify-center hover:bg-[#5CB9DF] transition-colors">
                  <i className="ri-youtube-fill"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-[#188FC5] rounded-full flex items-center justify-center hover:bg-[#5CB9DF] transition-colors">
                  <i className="ri-linkedin-fill"></i>
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Khóa học</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/courses" className="hover:text-white transition-colors">Công nghệ thông tin</Link></li>
                <li><Link href="/courses" className="hover:text-white transition-colors">Kinh doanh</Link></li>
                <li><Link href="/courses" className="hover:text-white transition-colors">Thiết kế</Link></li>
                <li><Link href="/courses" className="hover:text-white transition-colors">Marketing</Link></li>
                <li><Link href="/courses" className="hover:text-white transition-colors">Ngoại ngữ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Hỗ trợ</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white transition-colors">Giới thiệu</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Liên hệ</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Gói học viên</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Câu hỏi thường gặp</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Liên hệ</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <i className="ri-mail-line mr-2"></i>
                  support@kynang.online
                </li>
                <li className="flex items-center">
                  <i className="ri-phone-line mr-2"></i>
                  1900 1234
                </li>
                <li className="flex items-center">
                  <i className="ri-map-pin-line mr-2"></i>
                  Hà Nội, Việt Nam
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">© 2024 LEARN.KYNANG.ONLINE. Tất cả quyền được bảo lưu.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Điều khoản sử dụng</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Chính sách bảo mật</a>
              <a href="https://readdy.ai/?origin=logo" className="text-gray-400 hover:text-white transition-colors">Made with Readdy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
