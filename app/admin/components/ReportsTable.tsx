
'use client';

import { useState, useEffect } from 'react';

interface ReportsTableProps {
  data: any[];
  type: 'instructors' | 'categories';
}

export default function ReportsTable({ data, type }: ReportsTableProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-64 bg-gray-50 rounded-lg flex items-center justify-center">
        <div className="text-gray-500">Đang tải dữ liệu...</div>
      </div>
    );
  }

  if (type === 'instructors') {
    return (
      <div className="overflow-hidden" suppressHydrationWarning={true}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Giảng viên</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Khóa học</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Học viên</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Doanh thu</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Đánh giá</th>
              </tr>
            </thead>
            <tbody>
              {data.map((instructor, index) => (
                <tr key={instructor.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <img 
                          src={instructor.avatar} 
                          alt={instructor.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="absolute -top-1 -left-1 w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-teal-600">#{index + 1}</span>
                        </div>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{instructor.name}</p>
                        <p className="text-xs text-gray-500">ID: {instructor.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-900 font-medium">{instructor.courses}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-900">{instructor.students.toLocaleString()}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm font-medium text-gray-900">
                      {(instructor.revenue / 1000000).toFixed(1)}M VNĐ
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i}
                            className={`ri-star-${i < Math.floor(instructor.rating) ? 'fill' : 'line'} text-yellow-400 text-sm`}
                          ></i>
                        ))}
                      </div>
                      <span className="text-xs text-gray-600 ml-1">({instructor.rating})</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden" suppressHydrationWarning={true}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Danh mục</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Khóa học</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Học viên</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Doanh thu</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">Tăng trưởng</th>
            </tr>
          </thead>
          <tbody>
            {data.map((category, index) => (
              <tr key={category.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-600 rounded-lg flex items-center justify-center">
                        <i className="ri-code-line text-white text-lg"></i>
                      </div>
                      <div className="absolute -top-1 -left-1 w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-orange-600">#{index + 1}</span>
                      </div>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{category.name}</p>
                      <p className="text-xs text-gray-500">ID: {category.id}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-gray-900 font-medium">{category.courses}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-gray-900">{category.students.toLocaleString()}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm font-medium text-gray-900">
                    {(category.revenue / 1000000).toFixed(1)}M VNĐ
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium ${
                      category.growth >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {category.growth >= 0 ? '+' : ''}{category.growth}%
                    </span>
                    <i className={`text-sm ${
                      category.growth >= 0 
                        ? 'ri-arrow-up-line text-green-600' 
                        : 'ri-arrow-down-line text-red-600'
                    }`}></i>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
