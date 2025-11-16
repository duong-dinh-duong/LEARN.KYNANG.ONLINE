
'use client';

import { useState } from 'react';
import CourseForm from '../../components/CourseForm';
import SectionEditor from '../../components/SectionEditor';

interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  level: string;
  price: number;
  thumbnail: string;
  sections: Section[];
}

interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

interface Lesson {
  id: string;
  title: string;
  duration: number;
  videoUrl: string;
}

const mockCourse: Course = {
  id: '1',
  title: 'React và Next.js từ cơ bản đến nâng cao',
  slug: 'react-nextjs-co-ban-den-nang-cao',
  description: 'Khóa học toàn diện về React và Next.js, từ những kiến thức cơ bản đến các kỹ thuật nâng cao. Bạn sẽ học cách xây dựng ứng dụng web hiện đại với React hooks, Next.js routing, và nhiều tính năng khác.',
  level: 'intermediate',
  price: 1299000,
  thumbnail: 'https://readdy.ai/api/search-image?query=Modern%20web%20development%20course%20with%20React%20and%20Next.js%2C%20professional%20programming%20tutorial%2C%20clean%20minimalist%20design%20with%20blue%20and%20white%20colors%2C%20laptop%20showing%20code%20editor%2C%20geometric%20patterns%20in%20background&width=400&height=300&seq=course-thumb-1&orientation=landscape',
  sections: [
    {
      id: 'section-1',
      title: 'Giới thiệu và cài đặt',
      lessons: [
        {
          id: 'lesson-1',
          title: 'Giới thiệu về React',
          duration: 15,
          videoUrl: 'placeholder-video-url'
        },
        {
          id: 'lesson-2',
          title: 'Cài đặt môi trường phát triển',
          duration: 20,
          videoUrl: 'placeholder-video-url'
        }
      ]
    },
    {
      id: 'section-2',
      title: 'React Hooks cơ bản',
      lessons: [
        {
          id: 'lesson-3',
          title: 'useState và useEffect',
          duration: 25,
          videoUrl: 'placeholder-video-url'
        },
        {
          id: 'lesson-4',
          title: 'useContext và useReducer',
          duration: 30,
          videoUrl: 'placeholder-video-url'
        }
      ]
    }
  ]
};

export default function CourseEditContent({ courseId }: { courseId: string }) {
  const [course, setCourse] = useState<Course>(mockCourse);
  const [activeTab, setActiveTab] = useState<'info' | 'content'>('info');

  const updateCourse = (updates: Partial<Course>) => {
    setCourse(prev => ({ ...prev, ...updates }));
  };

  const updateSections = (sections: Section[]) => {
    setCourse(prev => ({ ...prev, sections }));
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Chỉnh sửa khóa học</h1>
            <p className="text-gray-600 mt-1">ID: {courseId}</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
              Xem trước
            </button>
            <button className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap">
              Lưu thay đổi
            </button>
          </div>
        </div>

        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('info')}
              className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'info'
                  ? 'border-teal-500 text-teal-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Thông tin khóa học
            </button>
            <button
              onClick={() => setActiveTab('content')}
              className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'content'
                  ? 'border-teal-500 text-teal-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Nội dung khóa học
            </button>
          </nav>
        </div>
      </div>

      {activeTab === 'info' && (
        <CourseForm course={course} onUpdate={updateCourse} />
      )}

      {activeTab === 'content' && (
        <SectionEditor sections={course.sections} onUpdate={updateSections} />
      )}
    </div>
  );
}
