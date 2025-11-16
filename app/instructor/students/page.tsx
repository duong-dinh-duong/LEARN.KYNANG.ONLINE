'use client';

import { useState } from 'react';
import StudentRow from '../components/StudentRow';

export default function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCourse, setFilterCourse] = useState('all');

  const mockStudents = [
    {
      id: '1',
      name: 'Nguyễn Văn An',
      email: 'nguyenvanan@email.com',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20friendly%20smile&width=100&height=100&seq=student1&orientation=squarish',
      course: 'React và Next.js từ cơ bản đến nâng cao',
      progress: 75,
      lastActivity: '2 giờ trước',
    },
    {
      id: '2',
      name: 'Trần Thị Bình',
      email: 'tranthibinh@email.com',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20female%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20friendly%20smile&width=100&height=100&seq=student2&orientation=squarish',
      course: 'UI/UX Design Masterclass',
      progress: 92,
      lastActivity: '1 ngày trước',
    },
    {
      id: '3',
      name: 'Lê Minh Cường',
      email: 'leminhcuong@email.com',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20confident%20look&width=100&height=100&seq=student3&orientation=squarish',
      course: 'Python cho Data Science',
      progress: 45,
      lastActivity: '3 giờ trước',
    },
    {
      id: '4',
      name: 'Phạm Thu Hà',
      email: 'phamthuha@email.com',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20female%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20warm%20smile&width=100&height=100&seq=student4&orientation=squarish',
      course: 'Digital Marketing 2024',
      progress: 88,
      lastActivity: '5 giờ trước',
    },
    {
      id: '5',
      name: 'Hoàng Đức Duy',
      email: 'hoangducduy@email.com',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20professional%20look&width=100&height=100&seq=student5&orientation=squarish',
      course: 'React và Next.js từ cơ bản đến nâng cao',
      progress: 60,
      lastActivity: '1 ngày trước',
    },
    {
      id: '6',
      name: 'Vũ Thị Mai',
      email: 'vuthimai@email.com',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20female%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20bright%20smile&width=100&height=100&seq=student6&orientation=squarish',
      course: 'UI/UX Design Masterclass',
      progress: 34,
      lastActivity: '2 ngày trước',
    },
    {
      id: '7',
      name: 'Đỗ Quang Huy',
      email: 'doquanghuy@email.com',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20casual%20smile&width=100&height=100&seq=student7&orientation=squarish',
      course: 'Python cho Data Science',
      progress: 100,
      lastActivity: '4 giờ trước',
    },
    {
      id: '8',
      name: 'Bùi Thị Lan',
      email: 'buithilan@email.com',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20female%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20gentle%20smile&width=100&height=100&seq=student8&orientation=squarish',
      course: 'Digital Marketing 2024',
      progress: 67,
      lastActivity: '6 giờ trước',
    },
  ];

  const courses = ['all', ...Array.from(new Set(mockStudents.map(s => s.course)))];

  const filteredStudents = mockStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = filterCourse === 'all' || student.course === filterCourse;
    return matchesSearch && matchesCourse;
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Học viên</h1>
        <p className="text-gray-600">Quản lý và theo dõi tiến độ học viên của bạn</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
              <i className="ri-user-line text-2xl text-teal-600"></i>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{mockStudents.length}</div>
          <div className="text-sm text-gray-600">Tổng học viên</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i className="ri-user-follow-line text-2xl text-green-600"></i>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {mockStudents.filter(s => s.lastActivity.includes('giờ')).length}
          </div>
          <div className="text-sm text-gray-600">Hoạt động hôm nay</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="ri-trophy-line text-2xl text-blue-600"></i>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {mockStudents.filter(s => s.progress === 100).length}
          </div>
          <div className="text-sm text-gray-600">Hoàn thành khóa học</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i className="ri-percent-line text-2xl text-purple-600"></i>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {Math.round(mockStudents.reduce((acc, s) => acc + s.progress, 0) / mockStudents.length)}%
          </div>
          <div className="text-sm text-gray-600">Tiến độ trung bình</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="Tìm kiếm học viên theo tên hoặc email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
            />
          </div>
          <select
            value={filterCourse}
            onChange={(e) => setFilterCourse(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm bg-white pr-8"
          >
            <option value="all">Tất cả khóa học</option>
            {courses.slice(1).map((course) => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Học viên
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Khóa học
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tiến độ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hoạt động gần nhất
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <StudentRow key={student.id} student={student} />
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-500">
                      <i className="ri-user-search-line text-5xl mb-3"></i>
                      <p className="text-lg font-medium">Không tìm thấy học viên</p>
                      <p className="text-sm">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
