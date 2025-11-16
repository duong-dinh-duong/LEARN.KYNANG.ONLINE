'use client';

import { useState } from 'react';

interface Course {
  id: number;
  title: string;
  instructor: string;
  category: string;
  price: number;
  status: string;
  enrolledStudents: number;
  thumbnail: string;
  createdAt: string;
  rating: number;
}

interface AdminCourseTableProps {
  courses: Course[];
}

export default function AdminCourseTable({ courses }: AdminCourseTableProps) {
  const [selectedCourses, setSelectedCourses] = useState<number[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedCourses(courses.map(course => course.id));
    } else {
      setSelectedCourses([]);
    }
  };

  const handleSelectCourse = (courseId: number, checked: boolean) => {
    if (checked) {
      setSelectedCourses([...selectedCourses, courseId]);
    } else {
      setSelectedCourses(selectedCourses.filter(id => id !== courseId));
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      published: { label: 'Đã xuất bản', color: 'bg-green-100 text-green-800' },
      draft: { label: 'Bản nháp', color: 'bg-yellow-100 text-yellow-800' },
      pending: { label: 'Chờ duyệt', color: 'bg-blue-100 text-blue-800' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleAction = (action: string, courseId: number) => {
    switch (action) {
      case 'view':
        console.log('Xem khóa học:', courseId);
        break;
      case 'edit':
        console.log('Chỉnh sửa khóa học:', courseId);
        break;
      case 'students':
        console.log('Xem học viên:', courseId);
        break;
      case 'stats':
        console.log('Xem thống kê:', courseId);
        break;
      case 'publish':
        console.log('Xuất bản khóa học:', courseId);
        break;
      case 'unpublish':
        console.log('Hủy xuất bản khóa học:', courseId);
        break;
      case 'delete':
        setShowDeleteConfirm(courseId);
        break;
    }
  };

  const confirmDelete = (courseId: number) => {
    console.log('Xóa khóa học:', courseId);
    setShowDeleteConfirm(null);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                checked={selectedCourses.length === courses.length && courses.length > 0}
                onChange={(e) => handleSelectAll(e.target.checked)}
              />
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Khóa học
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Giảng viên
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Danh mục
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Giá
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Trạng thái
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Học viên
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Đánh giá
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Thao tác
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {courses.map((course) => (
            <tr key={course.id} className="hover:bg-gray-50">
              <td className="px-6 py-4">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                  checked={selectedCourses.includes(course.id)}
                  onChange={(e) => handleSelectCourse(course.id, e.target.checked)}
                />
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center">
                  <img
                    className="h-12 w-16 rounded-lg object-cover"
                    src={course.thumbnail}
                    alt={course.title}
                  />
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900 max-w-xs truncate">
                      {course.title}
                    </div>
                    <div className="text-sm text-gray-500">
                      Tạo: {new Date(course.createdAt).toLocaleDateString('vi-VN')}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">{course.instructor}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">{course.category}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">
                  {formatPrice(course.price)}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {getStatusBadge(course.status)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">{course.enrolledStudents.toLocaleString()}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className={`ri-star-${i < Math.floor(course.rating) ? 'fill' : 'line'} text-sm`}
                      ></i>
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    {course.rating > 0 ? course.rating.toFixed(1) : 'Chưa có'}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="relative inline-block text-left">
                  <button
                    className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm bg-white hover:bg-gray-50 cursor-pointer"
                    onClick={() => {
                      const dropdown = document.getElementById(`dropdown-${course.id}`);
                      if (dropdown) {
                        dropdown.classList.toggle('hidden');
                      }
                    }}
                  >
                    <i className="ri-more-line"></i>
                  </button>
                  <div
                    id={`dropdown-${course.id}`}
                    className="hidden absolute right-0 z-10 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5"
                  >
                    <div className="py-1">
                      <button
                        onClick={() => handleAction('view', course.id)}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        <i className="ri-eye-line mr-3"></i>
                        Xem khóa học
                      </button>
                      <button
                        onClick={() => handleAction('edit', course.id)}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        <i className="ri-edit-line mr-3"></i>
                        Chỉnh sửa
                      </button>
                      <button
                        onClick={() => handleAction('students', course.id)}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        <i className="ri-user-line mr-3"></i>
                        Xem học viên
                      </button>
                      <button
                        onClick={() => handleAction('stats', course.id)}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        <i className="ri-bar-chart-line mr-3"></i>
                        Thống kê
                      </button>
                      <div className="border-t border-gray-100"></div>
                      {course.status === 'published' ? (
                        <button
                          onClick={() => handleAction('unpublish', course.id)}
                          className="flex items-center w-full px-4 py-2 text-sm text-yellow-700 hover:bg-yellow-50 cursor-pointer"
                        >
                          <i className="ri-eye-off-line mr-3"></i>
                          Hủy xuất bản
                        </button>
                      ) : (
                        <button
                          onClick={() => handleAction('publish', course.id)}
                          className="flex items-center w-full px-4 py-2 text-sm text-green-700 hover:bg-green-50 cursor-pointer"
                        >
                          <i className="ri-eye-line mr-3"></i>
                          Xuất bản
                        </button>
                      )}
                      <button
                        onClick={() => handleAction('delete', course.id)}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <i className="ri-delete-bin-line mr-3"></i>
                        Xóa khóa học
                      </button>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <i className="ri-alert-line text-red-600 text-xl"></i>
              </div>
              <h3 className="ml-3 text-lg font-medium text-gray-900">
                Xác nhận xóa khóa học
              </h3>
            </div>
            <p className="text-sm text-gray-500 mb-6">
              Bạn có chắc chắn muốn xóa khóa học này? Hành động này không thể hoàn tác.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 whitespace-nowrap cursor-pointer"
              >
                Hủy
              </button>
              <button
                onClick={() => confirmDelete(showDeleteConfirm)}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 whitespace-nowrap cursor-pointer"
              >
                Xóa khóa học
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}