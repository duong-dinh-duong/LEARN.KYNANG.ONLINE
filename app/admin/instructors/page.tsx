'use client';

import { useState } from 'react';

export default function AdminInstructorsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const mockInstructors = [
    {
      id: 1,
      name: 'Trần Thị Bình',
      email: 'tranthib@gmail.com',
      status: 'active',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20instructor%20portrait%2C%20confident%20expression%2C%20clean%20background%2C%20modern%20style&width=100&height=100&seq=instructor1&orientation=squarish',
      joinedAt: '2024-01-10',
      coursesCreated: 8,
      totalStudents: 1245,
      totalEarnings: 45000000,
      rating: 4.8,
      specialization: 'Data Science'
    },
    {
      id: 2,
      name: 'Phạm Thị Dung',
      email: 'phamthidung@gmail.com',
      status: 'pending',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20instructor%20portrait%2C%20warm%20smile%2C%20clean%20background%2C%20business%20style&width=100&height=100&seq=instructor2&orientation=squarish',
      joinedAt: '2024-02-01',
      coursesCreated: 2,
      totalStudents: 156,
      totalEarnings: 8500000,
      rating: 4.6,
      specialization: 'Digital Marketing'
    },
    {
      id: 3,
      name: 'Đỗ Minh Giang',
      email: 'dominggiang@gmail.com',
      status: 'active',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20instructor%20portrait%2C%20expert%20look%2C%20clean%20background%2C%20modern%20style&width=100&height=100&seq=instructor3&orientation=squarish',
      joinedAt: '2024-01-18',
      coursesCreated: 12,
      totalStudents: 2134,
      totalEarnings: 67000000,
      rating: 4.9,
      specialization: 'Blockchain & Crypto'
    },
    {
      id: 4,
      name: 'Lê Văn Hoàng',
      email: 'levanhoang@gmail.com',
      status: 'active',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20instructor%20portrait%2C%20friendly%20smile%2C%20clean%20background%2C%20casual%20style&width=100&height=100&seq=instructor4&orientation=squarish',
      joinedAt: '2024-01-05',
      coursesCreated: 15,
      totalStudents: 3456,
      totalEarnings: 89000000,
      rating: 4.7,
      specialization: 'Web Development'
    },
    {
      id: 5,
      name: 'Nguyễn Thị Mai',
      email: 'nguyenthimai@gmail.com',
      status: 'inactive',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20instructor%20portrait%2C%20thoughtful%20expression%2C%20clean%20background%2C%20business%20attire&width=100&height=100&seq=instructor5&orientation=squarish',
      joinedAt: '2023-12-20',
      coursesCreated: 5,
      totalStudents: 567,
      totalEarnings: 23000000,
      rating: 4.4,
      specialization: 'UI/UX Design'
    }
  ];

  const filteredInstructors = mockInstructors.filter(instructor => {
    const matchesSearch = instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         instructor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         instructor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || instructor.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const totalInstructors = mockInstructors.length;
  const activeInstructors = mockInstructors.filter(i => i.status === 'active').length;
  const pendingInstructors = mockInstructors.filter(i => i.status === 'pending').length;
  const totalCourses = mockInstructors.reduce((sum, i) => sum + i.coursesCreated, 0);

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active': return 'Đang hoạt động';
      case 'inactive': return 'Không hoạt động';
      case 'pending': return 'Chờ duyệt';
      default: return status;
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý giảng viên</h1>
          <p className="text-gray-600 mt-1">Quản lý tất cả giảng viên trên nền tảng</p>
        </div>
        <button className="bg-[#188FC5] text-white px-4 py-2 rounded-lg hover:bg-[#146a9a] transition-colors whitespace-nowrap cursor-pointer">
          <i className="ri-add-line mr-2 w-4 h-4 flex items-center justify-center inline-flex"></i>
          Mời giảng viên
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-3 bg-[#188FC5]/10 rounded-lg">
              <i className="ri-user-star-line text-2xl text-[#188FC5] w-6 h-6 flex items-center justify-center"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Tổng giảng viên</p>
              <p className="text-2xl font-bold text-gray-900">{totalInstructors}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <i className="ri-check-line text-2xl text-green-600 w-6 h-6 flex items-center justify-center"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Đang hoạt động</p>
              <p className="text-2xl font-bold text-gray-900">{activeInstructors}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <i className="ri-time-line text-2xl text-yellow-600 w-6 h-6 flex items-center justify-center"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Chờ duyệt</p>
              <p className="text-2xl font-bold text-gray-900">{pendingInstructors}</p>
            </div>
          </div>
        </div>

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
      </div>

      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 flex items-center justify-center"></i>
                <input
                  type="text"
                  placeholder="Tìm kiếm theo tên, email hoặc chuyên môn..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#188FC5] focus:border-transparent text-sm"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <div className="min-w-[150px]">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#188FC5] focus:border-transparent text-sm pr-8"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="active">Đang hoạt động</option>
                  <option value="inactive">Không hoạt động</option>
                  <option value="pending">Chờ duyệt</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left py-3 px-6 text-sm font-semibold text-gray-700">Giảng viên</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Chuyên môn</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Trạng thái</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Khóa học</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Học viên</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Doanh thu</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Đánh giá</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredInstructors.map((instructor) => (
                <tr key={instructor.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <img
                        src={instructor.avatar}
                        alt={instructor.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{instructor.name}</p>
                        <p className="text-sm text-gray-500">{instructor.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-700">
                    {instructor.specialization}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusBadgeColor(instructor.status)}`}>
                      {getStatusLabel(instructor.status)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center text-sm text-gray-700">
                    {instructor.coursesCreated}
                  </td>
                  <td className="py-4 px-4 text-center text-sm text-gray-700">
                    {instructor.totalStudents.toLocaleString('vi-VN')}
                  </td>
                  <td className="py-4 px-4 text-right text-sm font-medium text-gray-900">
                    {instructor.totalEarnings.toLocaleString('vi-VN')} đ
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <i className="ri-star-fill text-yellow-400 text-sm w-4 h-4 flex items-center justify-center"></i>
                      <span className="text-sm font-medium text-gray-900">{instructor.rating}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        className="p-1 text-gray-600 hover:text-[#188FC5] transition-colors cursor-pointer"
                        title="Chỉnh sửa"
                      >
                        <i className="ri-edit-line w-4 h-4 flex items-center justify-center"></i>
                      </button>
                      <button
                        className="p-1 text-gray-600 hover:text-blue-600 transition-colors cursor-pointer"
                        title="Xem chi tiết"
                      >
                        <i className="ri-eye-line w-4 h-4 flex items-center justify-center"></i>
                      </button>
                      <button
                        className="p-1 text-gray-600 hover:text-green-600 transition-colors cursor-pointer"
                        title="Phê duyệt"
                      >
                        <i className="ri-check-line w-4 h-4 flex items-center justify-center"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="px-6 py-4 border-t bg-gray-50">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-700">
              Hiển thị <span className="font-medium">{filteredInstructors.length}</span> trong tổng số <span className="font-medium">{totalInstructors}</span> giảng viên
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