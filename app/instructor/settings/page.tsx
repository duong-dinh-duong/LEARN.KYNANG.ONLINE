'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function SettingsPage() {
  const [formData, setFormData] = useState({
    name: 'Nguyễn Văn Minh',
    email: 'nguyenvanminh@email.com',
    phone: '0912345678',
    bio: 'Giảng viên với hơn 8 năm kinh nghiệm trong lĩnh vực phát triển web và thiết kế UI/UX. Đam mê chia sẻ kiến thức và giúp đỡ học viên phát triển kỹ năng lập trình.',
    website: 'https://nguyenvanminh.dev',
    facebook: 'https://facebook.com/nguyenvanminh',
    twitter: 'https://twitter.com/nguyenvanminh',
    linkedin: 'https://linkedin.com/in/nguyenvanminh',
    github: 'https://github.com/nguyenvanminh',
  });

  const [notification, setNotification] = useState({
    emailNewStudent: true,
    emailNewReview: true,
    emailNewEarning: true,
    emailWeeklySummary: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNotificationChange = (key: string) => {
    setNotification({
      ...notification,
      [key]: !notification[key as keyof typeof notification],
    });
  };

  const handleSave = () => {
    alert('Đã lưu thay đổi thành công!');
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Cài đặt</h1>
        <p className="text-gray-600">Quản lý thông tin cá nhân và tùy chọn tài khoản</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Thông tin cá nhân</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ảnh đại diện
              </label>
              <div className="flex items-center gap-4">
                <Image
                  src="https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20instructor%20portrait%20with%20clean%20white%20background%20modern%20style%20confident%20friendly%20smile%20wearing%20casual%20business%20attire&width=120&height=120&seq=instructor-avatar&orientation=squarish"
                  alt="Avatar"
                  width={80}
                  height={80}
                  className="rounded-full object-cover"
                />
                <div>
                  <button className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm font-medium whitespace-nowrap">
                    Thay đổi ảnh
                  </button>
                  <p className="text-xs text-gray-500 mt-2">JPG, PNG. Tối đa 2MB</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Họ và tên
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Số điện thoại
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Giới thiệu bản thân
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows={4}
                maxLength={500}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm resize-none"
              />
              <div className="text-xs text-gray-500 mt-1 text-right">
                {formData.bio.length}/500 ký tự
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Website
              </label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                placeholder="https://example.com"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Mạng xã hội</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <i className="ri-facebook-fill text-blue-600 mr-2"></i>
                  Facebook
                </label>
                <input
                  type="url"
                  name="facebook"
                  value={formData.facebook}
                  onChange={handleInputChange}
                  placeholder="https://facebook.com/username"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <i className="ri-twitter-fill text-blue-400 mr-2"></i>
                  Twitter
                </label>
                <input
                  type="url"
                  name="twitter"
                  value={formData.twitter}
                  onChange={handleInputChange}
                  placeholder="https://twitter.com/username"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <i className="ri-linkedin-fill text-blue-700 mr-2"></i>
                  LinkedIn
                </label>
                <input
                  type="url"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleInputChange}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <i className="ri-github-fill text-gray-900 mr-2"></i>
                  GitHub
                </label>
                <input
                  type="url"
                  name="github"
                  value={formData.github}
                  onChange={handleInputChange}
                  placeholder="https://github.com/username"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Thông báo</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">Học viên mới đăng ký</div>
                  <div className="text-sm text-gray-500">Nhận email khi có học viên mới</div>
                </div>
                <button
                  onClick={() => handleNotificationChange('emailNewStudent')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notification.emailNewStudent ? 'bg-teal-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notification.emailNewStudent ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">Đánh giá mới</div>
                  <div className="text-sm text-gray-500">Nhận email khi có đánh giá mới</div>
                </div>
                <button
                  onClick={() => handleNotificationChange('emailNewReview')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notification.emailNewReview ? 'bg-teal-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notification.emailNewReview ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">Thu nhập mới</div>
                  <div className="text-sm text-gray-500">Nhận email khi có giao dịch mới</div>
                </div>
                <button
                  onClick={() => handleNotificationChange('emailNewEarning')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notification.emailNewEarning ? 'bg-teal-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notification.emailNewEarning ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">Báo cáo hàng tuần</div>
                  <div className="text-sm text-gray-500">Nhận tổng kết hoạt động hàng tuần</div>
                </div>
                <button
                  onClick={() => handleNotificationChange('emailWeeklySummary')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notification.emailWeeklySummary ? 'bg-teal-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notification.emailWeeklySummary ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Thống kê tài khoản</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Ngày tham gia</span>
                <span className="text-sm font-medium text-gray-900">15/03/2023</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Tổng khóa học</span>
                <span className="text-sm font-medium text-gray-900">12 khóa</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Tổng học viên</span>
                <span className="text-sm font-medium text-gray-900">1,847 người</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Đánh giá trung bình</span>
                <span className="text-sm font-medium text-gray-900">4.8 ⭐</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Bảo mật</h3>
            <div className="space-y-3">
              <button className="w-full px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap">
                <i className="ri-lock-line mr-2"></i>
                Đổi mật khẩu
              </button>
              <button className="w-full px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap">
                <i className="ri-shield-check-line mr-2"></i>
                Xác thực 2 bước
              </button>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium whitespace-nowrap"
          >
            <i className="ri-save-line mr-2"></i>
            Lưu thay đổi
          </button>
        </div>
      </div>
    </div>
  );
}
