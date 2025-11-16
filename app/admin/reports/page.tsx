
'use client';

import { useState, useEffect } from 'react';
import ReportsChart from '../components/ReportsChart';
import ReportsTable from '../components/ReportsTable';

export default function AdminReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const revenueData = [
    { month: 'T1', revenue: 2400000 },
    { month: 'T2', revenue: 1800000 },
    { month: 'T3', revenue: 3200000 },
    { month: 'T4', revenue: 2800000 },
    { month: 'T5', revenue: 4100000 },
    { month: 'T6', revenue: 3600000 },
    { month: 'T7', revenue: 4800000 },
    { month: 'T8', revenue: 5200000 },
    { month: 'T9', revenue: 4600000 },
    { month: 'T10', revenue: 5800000 },
    { month: 'T11', revenue: 6200000 },
    { month: 'T12', revenue: 7100000 }
  ];

  const usersData = [
    { month: 'T1', users: 45 },
    { month: 'T2', users: 32 },
    { month: 'T3', users: 68 },
    { month: 'T4', users: 54 },
    { month: 'T5', users: 89 },
    { month: 'T6', users: 76 },
    { month: 'T7', users: 102 },
    { month: 'T8', users: 118 },
    { month: 'T9', users: 95 },
    { month: 'T10', users: 134 },
    { month: 'T11', users: 156 },
    { month: 'T12', users: 189 }
  ];

  const topInstructors = [
    { id: 1, name: 'Nguyễn Văn An', avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20teacher%20portrait%20with%20glasses%20and%20friendly%20smile%20in%20modern%20classroom%20setting&width=40&height=40&seq=instructor1&orientation=squarish', courses: 12, students: 2847, revenue: 1250000, rating: 4.9 },
    { id: 2, name: 'Trần Thị Bình', avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20female%20teacher%20portrait%20with%20warm%20smile%20in%20modern%20office%20setting&width=40&height=40&seq=instructor2&orientation=squarish', courses: 8, students: 1923, revenue: 980000, rating: 4.8 },
    { id: 3, name: 'Lê Minh Cường', avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20instructor%20portrait%20with%20confident%20expression%20in%20tech%20environment&width=40&height=40&seq=instructor3&orientation=squarish', courses: 15, students: 3156, revenue: 1680000, rating: 4.7 },
    { id: 4, name: 'Phạm Thu Dung', avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20female%20educator%20portrait%20with%20kind%20smile%20in%20bright%20classroom&width=40&height=40&seq=instructor4&orientation=squarish', courses: 6, students: 1456, revenue: 720000, rating: 4.9 },
    { id: 5, name: 'Hoàng Văn Em', avatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20teacher%20portrait%20with%20enthusiastic%20expression%20in%20modern%20learning%20space&width=40&height=40&seq=instructor5&orientation=squarish', courses: 10, students: 2234, revenue: 1120000, rating: 4.6 }
  ];

  const topCategories = [
    { id: 1, name: 'Lập trình Web', courses: 45, students: 8934, revenue: 4250000, growth: 15.2 },
    { id: 2, name: 'Thiết kế UI/UX', courses: 32, students: 6721, revenue: 3180000, growth: 12.8 },
    { id: 3, name: 'Marketing Digital', courses: 28, students: 5643, revenue: 2890000, growth: 18.5 },
    { id: 4, name: 'Phân tích dữ liệu', courses: 21, students: 4156, revenue: 2340000, growth: 22.1 },
    { id: 5, name: 'Kinh doanh', courses: 19, students: 3892, revenue: 1950000, growth: 8.7 },
    { id: 6, name: 'Ngoại ngữ', courses: 24, students: 4567, revenue: 2280000, growth: 6.3 },
    { id: 7, name: 'Nhiếp ảnh', courses: 16, students: 2834, revenue: 1420000, growth: 14.9 },
    { id: 8, name: 'Âm nhạc', courses: 12, students: 2156, revenue: 1080000, growth: 11.4 }
  ];

  if (!mounted) {
    return (
      <div className="p-6 space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/3"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-200 h-32 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6" suppressHydrationWarning={true}>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Báo cáo</h1>
          <p className="text-gray-600">Thống kê và phân tích dữ liệu hệ thống</p>
        </div>
        <div className="flex gap-2">
          <select 
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
          >
            <option value="week">7 ngày qua</option>
            <option value="month">30 ngày qua</option>
            <option value="quarter">3 tháng qua</option>
            <option value="year">12 tháng qua</option>
          </select>
          <button className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap">
            Xuất báo cáo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tổng doanh thu</p>
              <p className="text-2xl font-bold text-gray-900">47.2M VNĐ</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i className="ri-money-dollar-circle-line text-green-600 text-xl"></i>
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-600 text-sm font-medium">+12.5%</span>
            <span className="text-gray-500 text-sm ml-2">so với tháng trước</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Người dùng mới</p>
              <p className="text-2xl font-bold text-gray-900">1,158</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="ri-user-add-line text-blue-600 text-xl"></i>
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-600 text-sm font-medium">+8.2%</span>
            <span className="text-gray-500 text-sm ml-2">so với tháng trước</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Khóa học mới</p>
              <p className="text-2xl font-bold text-gray-900">23</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i className="ri-book-line text-purple-600 text-xl"></i>
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-600 text-sm font-medium">+15.7%</span>
            <span className="text-gray-500 text-sm ml-2">so với tháng trước</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tỷ lệ hoàn thành</p>
              <p className="text-2xl font-bold text-gray-900">68.4%</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <i className="ri-trophy-line text-orange-600 text-xl"></i>
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-600 text-sm font-medium">+3.1%</span>
            <span className="text-gray-500 text-sm ml-2">so với tháng trước</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Doanh thu theo tháng</h3>
          <ReportsChart data={revenueData} type="revenue" />
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Người dùng mới theo tháng</h3>
          <ReportsChart data={usersData} type="users" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top giảng viên</h3>
          <ReportsTable data={topInstructors} type="instructors" />
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top danh mục</h3>
          <ReportsTable data={topCategories} type="categories" />
        </div>
      </div>
    </div>
  );
}
