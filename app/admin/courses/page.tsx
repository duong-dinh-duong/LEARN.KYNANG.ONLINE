
'use client';

import { useState } from 'react';
import AdminCourseTable from '../components/AdminCourseTable';
import AdminCourseFilters from '../components/AdminCourseFilters';

export default function AdminCoursesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedInstructor, setSelectedInstructor] = useState('all');

  const mockCourses = [
    {
      id: 1,
      title: 'React và Next.js từ cơ bản đến nâng cao',
      instructor: 'Nguyễn Văn An',
      category: 'Lập trình Web',
      price: 1500000,
      status: 'published',
      enrolledStudents: 245,
      thumbnail: 'https://readdy.ai/api/search-image?query=modern%20web%20development%20course%20with%20React%20and%20Next.js%2C%20professional%20programming%20tutorial%2C%20clean%20blue%20background%20with%20code%20elements&width=300&height=200&seq=course1&orientation=landscape',
      createdAt: '2024-01-15',
      rating: 4.8
    },
    {
      id: 2,
      title: 'Python cho Data Science',
      instructor: 'Trần Thị Bình',
      category: 'Data Science',
      price: 1800000,
      status: 'published',
      enrolledStudents: 189,
      thumbnail: 'https://readdy.ai/api/search-image?query=Python%20data%20science%20course%20with%20charts%20and%20graphs%2C%20professional%20analytics%20tutorial%2C%20clean%20green%20background%20with%20data%20visualization%20elements&width=300&height=200&seq=course2&orientation=landscape',
      createdAt: '2024-01-20',
      rating: 4.9
    },
    {
      id: 3,
      title: 'UI/UX Design Fundamentals',
      instructor: 'Lê Minh Cường',
      category: 'Thiết kế',
      price: 1200000,
      status: 'draft',
      enrolledStudents: 0,
      thumbnail: 'https://readdy.ai/api/search-image?query=UI%20UX%20design%20course%20with%20modern%20interface%20elements%2C%20professional%20design%20tutorial%2C%20clean%20purple%20background%20with%20design%20tools&width=300&height=200&seq=course3&orientation=landscape',
      createdAt: '2024-02-01',
      rating: 0
    },
    {
      id: 4,
      title: 'Digital Marketing Strategy',
      instructor: 'Phạm Thị Dung',
      category: 'Marketing',
      price: 1000000,
      status: 'published',
      enrolledStudents: 156,
      thumbnail: 'https://readdy.ai/api/search-image?query=digital%20marketing%20strategy%20course%20with%20social%20media%20icons%2C%20professional%20marketing%20tutorial%2C%20clean%20orange%20background%20with%20marketing%20elements&width=300&height=200&seq=course4&orientation=landscape',
      createdAt: '2024-01-25',
      rating: 4.6
    },
    {
      id: 5,
      title: 'Machine Learning cơ bản',
      instructor: 'Hoàng Văn Em',
      category: 'AI & Machine Learning',
      price: 2000000,
      status: 'published',
      enrolledStudents: 98,
      thumbnail: 'https://readdy.ai/api/search-image?query=machine%20learning%20course%20with%20neural%20network%20diagrams%2C%20professional%20AI%20tutorial%2C%20clean%20blue%20background%20with%20technology%20elements&width=300&height=200&seq=course5&orientation=landscape',
      createdAt: '2024-02-05',
      rating: 4.7
    },
    {
      id: 6,
      title: 'Mobile App Development với Flutter',
      instructor: 'Vũ Thị Phương',
      category: 'Mobile Development',
      price: 1600000,
      status: 'published',
      enrolledStudents: 134,
      thumbnail: 'https://readdy.ai/api/search-image?query=Flutter%20mobile%20app%20development%20course%20with%20smartphone%20mockups%2C%20professional%20mobile%20tutorial%2C%20clean%20teal%20background%20with%20app%20interface%20elements&width=300&height=200&seq=course6&orientation=landscape',
      createdAt: '2024-01-30',
      rating: 4.5
    },
    {
      id: 7,
      title: 'Blockchain và Cryptocurrency',
      instructor: 'Đỗ Minh Giang',
      category: 'Blockchain',
      price: 2200000,
      status: 'pending',
      enrolledStudents: 0,
      thumbnail: 'https://readdy.ai/api/search-image?query=blockchain%20cryptocurrency%20course%20with%20digital%20coins%20and%20chain%20links%2C%20professional%20crypto%20tutorial%2C%20clean%20gold%20background%20with%20blockchain%20elements&width=300&height=200&seq=course7&orientation=landscape',
      createdAt: '2024-02-10',
      rating: 0
    },
    {
      id: 8,
      title: 'Photography Masterclass',
      instructor: 'Ngô Thị Hạnh',
      category: 'Nghệ thuật',
      price: 800000,
      status: 'published',
      enrolledStudents: 267,
      thumbnail: 'https://readdy.ai/api/search-image?query=photography%20masterclass%20course%20with%20professional%20camera%20and%20beautiful%20landscapes%2C%20artistic%20photography%20tutorial%2C%20clean%20warm%20background%20with%20photography%20equipment&width=300&height=200&seq=course8&orientation=landscape',
      createdAt: '2024-01-18',
      rating: 4.9
    }
  ];

  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || course.status === selectedStatus;
    const matchesInstructor = selectedInstructor === 'all' || course.instructor === selectedInstructor;
    
    return matchesSearch && matchesCategory && matchesStatus && matchesInstructor;
  });

  const totalCourses = mockCourses.length;
  const publishedCourses = mockCourses.filter(c => c.status === 'published').length;
  const draftCourses = mockCourses.filter(c => c.status === 'draft').length;
  const totalEnrollments = mockCourses.reduce((sum, c) => sum + c.enrolledStudents, 0);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý khóa học</h1>
          <p className="text-gray-600 mt-1">Quản lý tất cả khóa học trên nền tảng</p>
        </div>
        <button className="bg-[#188FC5] text-white px-4 py-2 rounded-lg hover:bg-[#146a9a] transition-colors whitespace-nowrap cursor-pointer">
          <i className="ri-add-line mr-2 w-4 h-4 flex items-center justify-center inline-flex"></i>
          Thêm khóa học
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <i className="ri-book-line text-2xl text-blue-600 w-6 h-6 flex items-center justify-center"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Tổng khóa học</p>
              <p className="text-2xl font-bold text-gray-900">{totalCourses}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <i className="ri-check-line text-2xl text-green-600 w-6 h-6 flex items-center justify-center"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Đã xuất bản</p>
              <p className="text-2xl font-bold text-gray-900">{publishedCourses}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <i className="ri-draft-line text-2xl text-yellow-600 w-6 h-6 flex items-center justify-center"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Bản nháp</p>
              <p className="text-2xl font-bold text-gray-900">{draftCourses}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-3 bg-[#188FC5]/10 rounded-lg">
              <i className="ri-user-line text-2xl text-[#188FC5] w-6 h-6 flex items-center justify-center"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Tổng học viên</p>
              <p className="text-2xl font-bold text-gray-900">{totalEnrollments.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <AdminCourseFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
            selectedInstructor={selectedInstructor}
            setSelectedInstructor={setSelectedInstructor}
          />
        </div>
        
        <AdminCourseTable courses={filteredCourses} />
        
        <div className="px-6 py-4 border-t bg-gray-50">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-700">
              Hiển thị <span className="font-medium">{filteredCourses.length}</span> trong tổng số <span className="font-medium">{totalCourses}</span> khóa học
            </p>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 text-sm border rounded hover:bg-gray-100 cursor-pointer">Trước</button>
              <button className="px-3 py-1 text-sm bg-[#188FC5] text-white rounded cursor-pointer">1</button>
              <button className="px-3 py-1 text-sm border rounded hover:bg-gray-100 cursor-pointer">2</button>
              <button className="px-3 py-1 text-sm border rounded hover:bg-gray-100 cursor-pointer">Sau</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
