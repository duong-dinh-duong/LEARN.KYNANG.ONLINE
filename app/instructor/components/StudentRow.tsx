'use client';

import Image from 'next/image';

interface StudentRowProps {
  student: {
    id: string;
    name: string;
    email: string;
    avatar: string;
    course: string;
    progress: number;
    lastActivity: string;
  };
}

export default function StudentRow({ student }: StudentRowProps) {
  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <Image
            src={student.avatar}
            alt={student.name}
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <div>
            <div className="font-medium text-gray-900">{student.name}</div>
            <div className="text-sm text-gray-500">{student.email}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="text-sm text-gray-900">{student.course}</div>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[120px]">
            <div
              className="bg-teal-500 h-2 rounded-full transition-all"
              style={{ width: `${student.progress}%` }}
            />
          </div>
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
            {student.progress}%
          </span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="text-sm text-gray-500">{student.lastActivity}</div>
      </td>
      <td className="px-6 py-4">
        <button className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-teal-600 bg-teal-50 rounded-lg hover:bg-teal-100 transition-colors whitespace-nowrap">
          <i className="ri-mail-line"></i>
          Liên hệ
        </button>
      </td>
    </tr>
  );
}
