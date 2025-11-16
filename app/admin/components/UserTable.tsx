'use client';

import { useState } from 'react';
import UserRow from './UserRow';
import UserEditDialog from './UserEditDialog';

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

interface UserTableProps {
  users: User[];
}

export default function UserTable({ users }: UserTableProps) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setShowEditDialog(true);
  };

  const handleCloseDialog = () => {
    setShowEditDialog(false);
    setSelectedUser(null);
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="text-left py-3 px-6 text-sm font-semibold text-gray-700">Người dùng</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Vai trò</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Trạng thái</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Ngày tham gia</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Hoạt động cuối</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Thống kê</th>
              <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                onEdit={() => handleEditUser(user)}
              />
            ))}
          </tbody>
        </table>
      </div>

      {showEditDialog && selectedUser && (
        <UserEditDialog
          user={selectedUser}
          onClose={handleCloseDialog}
        />
      )}
    </>
  );
}