import Link from 'next/link';
import { Course } from '../lib/supabase';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.slug}`} className="group cursor-pointer">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={course.thumbnail_url} 
            alt={course.title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold text-teal-600">
            {course.level}
          </div>
        </div>
        
        <div className="p-5">
          <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-teal-600 transition-colors">
            {course.title}
          </h3>
          
          <div className="flex items-center text-sm text-gray-600 mb-3">
            <i className="ri-user-line mr-1"></i>
            <span>{course.instructors?.name}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <i className="ri-star-fill text-yellow-400 mr-1"></i>
              <span className="font-semibold text-gray-900">{course.rating}</span>
              <span className="text-gray-500 text-sm ml-1">(128)</span>
            </div>
            
            <div className="text-xl font-bold text-teal-600">
              {course.price.toLocaleString('vi-VN')}đ
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}