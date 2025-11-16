'use client';

import EarningTable from '../components/EarningTable';
import EnrollmentChart from '../components/EnrollmentChart';

export default function EarningsPage() {
  const mockEarnings = [
    {
      id: '1',
      date: '15/01/2024',
      course: 'React và Next.js từ cơ bản đến nâng cao',
      student: 'Nguyễn Văn An',
      amount: 1500000,
      status: 'completed' as const,
    },
    {
      id: '2',
      date: '15/01/2024',
      course: 'UI/UX Design Masterclass',
      student: 'Trần Thị Bình',
      amount: 2000000,
      status: 'completed' as const,
    },
    {
      id: '3',
      date: '14/01/2024',
      course: 'Python cho Data Science',
      student: 'Lê Minh Cường',
      amount: 1800000,
      status: 'processing' as const,
    },
    {
      id: '4',
      date: '14/01/2024',
      course: 'Digital Marketing 2024',
      student: 'Phạm Thu Hà',
      amount: 1200000,
      status: 'completed' as const,
    },
    {
      id: '5',
      date: '13/01/2024',
      course: 'React và Next.js từ cơ bản đến nâng cao',
      student: 'Hoàng Đức Duy',
      amount: 1500000,
      status: 'pending' as const,
    },
    {
      id: '6',
      date: '13/01/2024',
      course: 'UI/UX Design Masterclass',
      student: 'Vũ Thị Mai',
      amount: 2000000,
      status: 'completed' as const,
    },
    {
      id: '7',
      date: '12/01/2024',
      course: 'Python cho Data Science',
      student: 'Đỗ Quang Huy',
      amount: 1800000,
      status: 'completed' as const,
    },
    {
      id: '8',
      date: '12/01/2024',
      course: 'Digital Marketing 2024',
      student: 'Bùi Thị Lan',
      amount: 1200000,
      status: 'processing' as const,
    },
  ];

  const totalEarnings = mockEarnings.reduce((sum, e) => sum + e.amount, 0);
  const completedEarnings = mockEarnings.filter(e => e.status === 'completed').reduce((sum, e) => sum + e.amount, 0);
  const pendingEarnings = mockEarnings.filter(e => e.status === 'pending').reduce((sum, e) => sum + e.amount, 0);
  const processingEarnings = mockEarnings.filter(e => e.status === 'processing').reduce((sum, e) => sum + e.amount, 0);

  const chartData = [
    { label: 'T2', value: 3200000 },
    { label: 'T3', value: 4100000 },
    { label: 'T4', value: 2800000 },
    { label: 'T5', value: 5200000 },
    { label: 'T6', value: 4500000 },
    { label: 'T7', value: 3700000 },
    { label: 'CN', value: 2900000 },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Thu nhập</h1>
        <p className="text-gray-600">Theo dõi doanh thu và giao dịch của bạn</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
              <i className="ri-money-dollar-circle-line text-2xl text-teal-600"></i>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {(totalEarnings / 1000000).toFixed(1)}M VNĐ
          </div>
          <div className="text-sm text-gray-600">Tổng thu nhập</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i className="ri-check-double-line text-2xl text-green-600"></i>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {(completedEarnings / 1000000).toFixed(1)}M VNĐ
          </div>
          <div className="text-sm text-gray-600">Đã hoàn thành</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="ri-time-line text-2xl text-blue-600"></i>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {(processingEarnings / 1000000).toFixed(1)}M VNĐ
          </div>
          <div className="text-sm text-gray-600">Đang xử lý</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <i className="ri-hourglass-line text-2xl text-yellow-600"></i>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {(pendingEarnings / 1000000).toFixed(1)}M VNĐ
          </div>
          <div className="text-sm text-gray-600">Chờ xử lý</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Doanh thu 7 ngày qua</h2>
          <div className="text-sm text-gray-600">
            Tổng: <span className="font-bold text-teal-600">26.4M VNĐ</span>
          </div>
        </div>
        <EnrollmentChart data={chartData} color="#14B8A6" />
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Lịch sử giao dịch</h2>
      </div>

      <EarningTable earnings={mockEarnings} />
    </div>
  );
}
