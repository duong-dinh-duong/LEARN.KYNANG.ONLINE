
'use client';

import CourseRow from './CourseRow';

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

interface CourseTableProps {
  courses: Course[];
}

export default function CourseTable({ courses }: CourseTableProps) {
  if (courses.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <div className="text-center">
          <i className="ri-book-line text-4xl text-gray-400 mb-4"></i>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy khóa học</h3>
          <p className="text-gray-600">Thử thay đổi bộ lọc hoặc tạo khóa học mới</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Table Header */}
      <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
        <div className="grid grid-cols-12 gap-4 items-center text-sm font-medium text-gray-700">
          <div className="col-span-4">Khóa Học</div>
          <div className="col-span-1 text-center">Giá</div>
          <div className="col-span-1 text-center">Học Viên</div>
          <div className="col-span-2 text-center">Đánh Giá</div>
          <div className="col-span-2 text-center">Trạng Thái</div>
          <div className="col-span-2 text-center">Thao Tác</div>
        </div>
      </div>

      {/* Table Body */}
      <div className="divide-y divide-gray-200">
        {courses.map((course) => (
          <CourseRow key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
