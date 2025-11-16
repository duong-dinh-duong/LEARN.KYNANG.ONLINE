'use client';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  avatar: string;
  joinedAt: string;
  lastActive: string;
  coursesEnrolled?: number;
  totalSpent?: number;
  coursesCreated?: number;
  totalEarnings?: number;
  coursesManaged?: number;
  permissions?: string;
}

interface UserRowProps {
  user: User;
  onEdit: () => void;
}

export default function UserRow({ user, onEdit }: UserRowProps) {
  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'student': return 'Học viên';
      case 'instructor': return 'Giảng viên';
      case 'admin': return 'Quản trị viên';
      default: return role;
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'student': return 'bg-blue-100 text-blue-800';
      case 'instructor': return 'bg-[#188FC5]/10 text-[#188FC5]';
      case 'admin': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active': return 'Hoạt động';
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  const getStatistics = () => {
    if (user.role === 'student') {
      return (
        <div className="text-sm">
          <p className="text-gray-900">{user.coursesEnrolled} khóa học</p>
          <p className="text-gray-500">{user.totalSpent?.toLocaleString('vi-VN')} đ</p>
        </div>
      );
    } else if (user.role === 'instructor') {
      return (
        <div className="text-sm">
          <p className="text-gray-900">{user.coursesCreated} khóa học</p>
          <p className="text-gray-500">{user.totalEarnings?.toLocaleString('vi-VN')} đ</p>
        </div>
      );
    } else if (user.role === 'admin') {
      return (
        <div className="text-sm">
          <p className="text-gray-900">{user.coursesManaged} khóa học</p>
          <p className="text-gray-500">Quyền {user.permissions}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
      <td className="py-4 px-6">
        <div className="flex items-center space-x-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-medium text-gray-900">{user.name}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getRoleBadgeColor(user.role)}`}>
          {getRoleLabel(user.role)}
        </span>
      </td>
      <td className="py-4 px-4">
        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusBadgeColor(user.status)}`}>
          {getStatusLabel(user.status)}
        </span>
      </td>
      <td className="py-4 px-4 text-sm text-gray-700">
        {formatDate(user.joinedAt)}
      </td>
      <td className="py-4 px-4 text-sm text-gray-700">
        {formatDate(user.lastActive)}
      </td>
      <td className="py-4 px-4">
        {getStatistics()}
      </td>
      <td className="py-4 px-4">
        <div className="flex items-center justify-center space-x-2">
          <button
            onClick={onEdit}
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
            className="p-1 text-gray-600 hover:text-red-600 transition-colors cursor-pointer"
            title="Xóa"
          >
            <i className="ri-delete-bin-line w-4 h-4 flex items-center justify-center"></i>
          </button>
        </div>
      </td>
    </tr>
  );
}