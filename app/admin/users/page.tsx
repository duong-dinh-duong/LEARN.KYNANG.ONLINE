'use client';

import { useState } from 'react';
import UserTable from '../components/UserTable';
import UserFilters from '../components/UserFilters';

export default function AdminUsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const mockUsers = [
    {
      id: 1,
      name: 'Nguyễn Văn An',
      email: 'nguyenvana@gmail.com',
      role: 'student',
      status: 'active',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20student%20portrait%2C%20friendly%20smile%2C%20clean%20background%2C%20modern%20style&width=100&height=100&seq=user1&orientation=squarish',
      joinedAt: '2024-01-15',
      lastActive: '2024-02-15',
      coursesEnrolled: 5,
      totalSpent: 7500000
    },
    {
      id: 2,
      name: 'Trần Thị Bình',
      email: 'tranthib@gmail.com',
      role: 'instructor',
      status: 'active',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20instructor%20portrait%2C%20confident%20expression%2C%20clean%20background%2C%20modern%20style&width=100&height=100&seq=user2&orientation=squarish',
      joinedAt: '2024-01-10',
      lastActive: '2024-02-14',
      coursesCreated: 8,
      totalEarnings: 45000000
    },
    {
      id: 3,
      name: 'Lê Minh Cường',
      email: 'leminhcuong@gmail.com',
      role: 'student',
      status: 'active',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20student%20portrait%2C%20casual%20style%2C%20clean%20background%2C%20modern%20look&width=100&height=100&seq=user3&orientation=squarish',
      joinedAt: '2024-01-20',
      lastActive: '2024-02-13',
      coursesEnrolled: 3,
      totalSpent: 4200000
    },
    {
      id: 4,
      name: 'Phạm Thị Dung',
      email: 'phamthidung@gmail.com',
      role: 'instructor',
      status: 'pending',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20instructor%20portrait%2C%20warm%20smile%2C%20clean%20background%2C%20business%20style&width=100&height=100&seq=user4&orientation=squarish',
      joinedAt: '2024-02-01',
      lastActive: '2024-02-12',
      coursesCreated: 2,
      totalEarnings: 8500000
    },
    {
      id: 5,
      name: 'Hoàng Văn Em',
      email: 'hoangvanem@gmail.com',
      role: 'student',
      status: 'inactive',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20student%20portrait%2C%20thoughtful%20expression%2C%20clean%20background%2C%20casual%20style&width=100&height=100&seq=user5&orientation=squarish',
      joinedAt: '2024-01-25',
      lastActive: '2024-01-30',
      coursesEnrolled: 1,
      totalSpent: 1500000
    },
    {
      id: 6,
      name: 'Vũ Thị Phương',
      email: 'vuthiphuong@gmail.com',
      role: 'admin',
      status: 'active',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20admin%20portrait%2C%20authoritative%20look%2C%20clean%20background%2C%20business%20attire&width=100&height=100&seq=user6&orientation=squarish',
      joinedAt: '2023-12-01',
      lastActive: '2024-02-15',
      coursesManaged: 156,
      permissions: 'full'
    },
    {
      id: 7,
      name: 'Đỗ Minh Giang',
      email: 'dominggiang@gmail.com',
      role: 'instructor',
      status: 'active',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20instructor%20portrait%2C%20expert%20look%2C%20clean%20background%2C%20modern%20style&width=100&height=100&seq=user7&orientation=squarish',
      joinedAt: '2024-01-18',
      lastActive: '2024-02-14',
      coursesCreated: 12,
      totalEarnings: 67000000
    },
    {
      id: 8,
      name: 'Ngô Thị Hạnh',
      email: 'ngothihanh@gmail.com',
      role: 'student',
      status: 'active',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20student%20portrait%2C%20enthusiastic%20smile%2C%20clean%20background%2C%20casual%20style&width=100&height=100&seq=user8&orientation=squarish',
      joinedAt: '2024-02-05',
      lastActive: '2024-02-15',
      coursesEnrolled: 7,
      totalSpent: 12000000
    }
  ];

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const totalUsers = mockUsers.length;
  const activeUsers = mockUsers.filter(u => u.status === 'active').length;
  const instructors = mockUsers.filter(u => u.role === 'instructor').length;
  const students = mockUsers.filter(u => u.role === 'student').length;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý người dùng</h1>
          <p className="text-gray-600 mt-1">Quản lý tất cả người dùng trên nền tảng</p>
        </div>
        <button className="bg-[#188FC5] text-white px-4 py-2 rounded-lg hover:bg-[#146a9a] transition-colors whitespace-nowrap cursor-pointer">
          <i className="ri-add-line mr-2 w-4 h-4 flex items-center justify-center inline-flex"></i>
          Thêm người dùng
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <i className="ri-user-line text-2xl text-blue-600 w-6 h-6 flex items-center justify-center"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Tổng người dùng</p>
              <p className="text-2xl font-bold text-gray-900">{totalUsers}</p>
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
              <p className="text-2xl font-bold text-gray-900">{activeUsers}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-3 bg-[#188FC5]/10 rounded-lg">
              <i className="ri-user-star-line text-2xl text-[#188FC5] w-6 h-6 flex items-center justify-center"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Giảng viên</p>
              <p className="text-2xl font-bold text-gray-900">{instructors}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <i className="ri-graduation-cap-line text-2xl text-purple-600 w-6 h-6 flex items-center justify-center"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Học viên</p>
              <p className="text-2xl font-bold text-gray-900">{students}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <UserFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
          />
        </div>
        
        <UserTable users={filteredUsers} />
        
        <div className="px-6 py-4 border-t bg-gray-50">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-700">
              Hiển thị <span className="font-medium">{filteredUsers.length}</span> trong tổng số <span className="font-medium">{totalUsers}</span> người dùng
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