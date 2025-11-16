
'use client';

import { useState } from 'react';

interface Course {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
  students: number;
  rating: number;
  reviews: number;
  status: string;
  category: string;
  created_at: string;
  total_lessons: number;
  duration: string;
}

interface CourseRowProps {
  course: Course;
}

export default function CourseRow({ course }: CourseRowProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'review':
        return 'bg-blue-100 text-blue-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'published':
        return 'Đã xuất bản';
      case 'draft':
        return 'Bản nháp';
      case 'review':
        return 'Đang duyệt';
      case 'rejected':
        return 'Bị từ chối';
      default:
        return status;
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  const handleMenuAction = (action: string) => {
    setIsMenuOpen(false);
    
    switch (action) {
      case 'edit':
        // Navigate to edit course page
        console.log('Chỉnh sửa khóa học:', course.id);
        break;
      case 'duplicate':
        console.log('Nhân bản khóa học:', course.id);
        break;
      case 'view':
        console.log('Xem khóa học:', course.id);
        break;
      case 'analytics':
        console.log('Xem thống kê:', course.id);
        break;
      case 'students':
        console.log('Xem học viên:', course.id);
        break;
      case 'delete':
        if (confirm('Bạn có chắc chắn muốn xóa khóa học này?')) {
          console.log('Xóa khóa học:', course.id);
        }
        break;
    }
  };

  return (
    <div className="px-6 py-4 hover:bg-gray-50 transition-colors">
      <div className="grid grid-cols-12 gap-4 items-center">
        {/* Course Info */}
        <div className="col-span-4 flex items-center space-x-3">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-16 h-10 rounded object-cover flex-shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-medium text-gray-900 truncate">{course.title}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
              <span>{course.category}</span>
              <span>•</span>
              <span>{course.total_lessons} bài học</span>
              <span>•</span>
              <span>{course.duration}</span>
            </div>
          </div>
        </div>

        {/* Price */}
        <div className="col-span-1 text-center">
          <span className="font-medium text-gray-900">{formatPrice(course.price)}</span>
        </div>

        {/* Students */}
        <div className="col-span-1 text-center">
          <span className="text-gray-900">{course.students.toLocaleString()}</span>
        </div>

        {/* Rating */}
        <div className="col-span-2 text-center">
          <div className="flex items-center justify-center space-x-1">
            <div className="flex items-center">
              <i className="ri-star-fill text-yellow-400 text-sm"></i>
              <span className="ml-1 text-sm font-medium text-gray-900">{course.rating}</span>
            </div>
            <span className="text-gray-500 text-sm">({course.reviews})</span>
          </div>
        </div>

        {/* Status */}
        <div className="col-span-2 text-center">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(course.status)}`}>
            {getStatusText(course.status)}
          </span>
        </div>

        {/* Actions */}
        <div className="col-span-2 text-center">
          <div className="flex items-center justify-center space-x-2">
            <button className="text-teal-600 hover:text-teal-800 text-sm font-medium px-3 py-1 rounded-md hover:bg-teal-50 transition-colors whitespace-nowrap">
              Chỉnh sửa
            </button>
            
            {/* More Actions Menu */}
            <div className="relative">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center p-1.5 text-gray-400 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
              >
                <i className="ri-more-line"></i>
              </button>

              {/* Dropdown Menu */}
              {isMenuOpen && (
                <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  <div className="py-1">
                    <button
                      onClick={() => handleMenuAction('view')}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <i className="ri-eye-line w-4 h-4 mr-3"></i>
                      Xem khóa học
                    </button>
                    
                    <button
                      onClick={() => handleMenuAction('analytics')}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <i className="ri-bar-chart-line w-4 h-4 mr-3"></i>
                      Thống kê
                    </button>
                    
                    <button
                      onClick={() => handleMenuAction('students')}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <i className="ri-group-line w-4 h-4 mr-3"></i>
                      Học viên ({course.students})
                    </button>
                    
                    <div className="border-t border-gray-200 my-1"></div>
                    
                    <button
                      onClick={() => handleMenuAction('duplicate')}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <i className="ri-file-copy-line w-4 h-4 mr-3"></i>
                      Nhân bản
                    </button>
                    
                    <div className="border-t border-gray-200 my-1"></div>
                    
                    <button
                      onClick={() => handleMenuAction('delete')}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <i className="ri-delete-bin-line w-4 h-4 mr-3"></i>
                      Xóa khóa học
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Click outside to close menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-0" 
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
    </div>
  );
}
