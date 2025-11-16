
import StatCard from './components/StatCard';
import Chart from './components/Chart';

export default function AdminDashboard() {
  const revenueData = [
    { name: '01/01', value: 12500000 },
    { name: '03/01', value: 15200000 },
    { name: '05/01', value: 13800000 },
    { name: '07/01', value: 18900000 },
    { name: '09/01', value: 16700000 },
    { name: '11/01', value: 21300000 },
    { name: '13/01', value: 19500000 },
    { name: '15/01', value: 23400000 },
    { name: '17/01', value: 20800000 },
    { name: '19/01', value: 25600000 },
    { name: '21/01', value: 22900000 },
    { name: '23/01', value: 27100000 },
    { name: '25/01', value: 24500000 },
    { name: '27/01', value: 28900000 },
    { name: '29/01', value: 26300000 },
    { name: '31/01', value: 31200000 },
  ];

  const enrollmentData = [
    { name: '01/01', value: 45 },
    { name: '03/01', value: 52 },
    { name: '05/01', value: 48 },
    { name: '07/01', value: 67 },
    { name: '09/01', value: 58 },
    { name: '11/01', value: 73 },
    { name: '13/01', value: 65 },
    { name: '15/01', value: 81 },
    { name: '17/01', value: 72 },
    { name: '19/01', value: 89 },
    { name: '21/01', value: 78 },
    { name: '23/01', value: 95 },
    { name: '25/01', value: 84 },
    { name: '27/01', value: 102 },
    { name: '29/01', value: 91 },
    { name: '31/01', value: 108 },
  ];

  const recentActivities = [
    { id: 1, type: 'user', text: 'Người dùng mới: nguyenvana@gmail.com', time: '5 phút trước', icon: 'ri-user-add-line', color: 'text-blue-600', bg: 'bg-blue-100' },
    { id: 2, type: 'course', text: 'Khóa học "React Advanced" được phê duyệt', time: '15 phút trước', icon: 'ri-book-line', color: 'text-green-600', bg: 'bg-green-100' },
    { id: 3, type: 'review', text: 'Đánh giá mới 5 sao cho khóa Next.js', time: '1 giờ trước', icon: 'ri-star-line', color: 'text-yellow-600', bg: 'bg-yellow-100' },
    { id: 4, type: 'payment', text: 'Thanh toán mới: 2.500.000 VNĐ', time: '2 giờ trước', icon: 'ri-money-dollar-circle-line', color: 'text-[#188FC5]', bg: 'bg-blue-50' },
    { id: 5, type: 'instructor', text: 'Giảng viên mới đăng ký: Trần Văn B', time: '3 giờ trước', icon: 'ri-user-star-line', color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  const topCourses = [
    { id: 1, name: 'React và Next.js từ cơ bản đến nâng cao', students: 1234, revenue: 30850000, rating: 4.8 },
    { id: 2, name: 'JavaScript ES6+ và TypeScript', students: 987, revenue: 24675000, rating: 4.7 },
    { id: 3, name: 'Node.js và Express Backend Development', students: 856, revenue: 21400000, rating: 4.6 },
    { id: 4, name: 'Vue.js 3 Composition API', students: 743, revenue: 18575000, rating: 4.5 },
    { id: 5, name: 'Python Django Web Framework', students: 621, revenue: 15525000, rating: 4.7 },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Tổng quan về hoạt động của nền tảng</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon="ri-user-line"
          label="Tổng số người dùng"
          value="8,542"
          change="+12.5%"
          changeType="increase"
          iconBgColor="bg-blue-100"
          iconColor="text-blue-600"
        />
        <StatCard
          icon="ri-book-line"
          label="Tổng khóa học"
          value="156"
          change="+8.2%"
          changeType="increase"
          iconBgColor="bg-[#188FC5]/10"
          iconColor="text-[#188FC5]"
        />
        <StatCard
          icon="ri-money-dollar-circle-line"
          label="Tổng doanh thu"
          value="342.5M"
          change="+15.3%"
          changeType="increase"
          iconBgColor="bg-green-100"
          iconColor="text-green-600"
        />
        <StatCard
          icon="ri-play-circle-line"
          label="Tổng số bài học"
          value="2,847"
          change="+6.7%"
          changeType="increase"
          iconBgColor="bg-purple-100"
          iconColor="text-purple-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Chart
          data={revenueData}
          title="Doanh thu 30 ngày qua"
          type="area"
          color="#188FC5"
          formatType="currency"
        />
        <Chart
          data={enrollmentData}
          title="Lượt đăng ký 30 ngày qua"
          type="line"
          color="#3B82F6"
          formatType="number"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top khóa học</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Khóa học</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Học viên</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Doanh thu</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Đánh giá</th>
                </tr>
              </thead>
              <tbody>
                {topCourses.map((course) => (
                  <tr key={course.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <p className="text-sm font-medium text-gray-900">{course.name}</p>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-sm text-gray-700">{course.students.toLocaleString('vi-VN')}</span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className="text-sm font-medium text-gray-900">
                        {course.revenue.toLocaleString('vi-VN')} đ
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <i className="ri-star-fill text-yellow-400 text-sm w-4 h-4 flex items-center justify-center"></i>
                        <span className="text-sm font-medium text-gray-900">{course.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Hoạt động gần đây</h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className={`${activity.bg} ${activity.color} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <i className={`${activity.icon} text-lg w-5 h-5 flex items-center justify-center`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.text}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm text-[#188FC5] hover:text-[#146a9a] font-medium border border-[#188FC5]/20 rounded-lg hover:bg-[#188FC5]/5 transition-colors whitespace-nowrap cursor-pointer">
            Xem tất cả hoạt động
          </button>
        </div>
      </div>
    </div>
  );
}
