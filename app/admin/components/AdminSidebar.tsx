
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { icon: 'ri-dashboard-line', label: 'Dashboard', href: '/admin' },
    { icon: 'ri-book-line', label: 'Khóa học', href: '/admin/courses' },
    { icon: 'ri-user-line', label: 'Người dùng', href: '/admin/users' },
    { icon: 'ri-user-star-line', label: 'Giảng viên', href: '/admin/instructors' },
    { icon: 'ri-bar-chart-line', label: 'Báo cáo', href: '/admin/reports' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <Link href="/admin" className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-[#188FC5] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">L</span>
          </div>
          <div>
            <h1 className="font-['Pacifico'] text-lg text-gray-900">LEARN.KYNANG</h1>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#188FC5] text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <i className={`${item.icon} text-lg w-5 h-5 flex items-center justify-center`}></i>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3 px-3 py-2">
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <i className="ri-user-line text-gray-600"></i>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">Admin User</p>
            <p className="text-xs text-gray-500">admin@kynang.online</p>
          </div>
        </div>
      </div>
    </div>
  );
}
