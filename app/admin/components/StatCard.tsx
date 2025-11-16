
interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'increase' | 'decrease';
  iconBgColor?: string;
  iconColor?: string;
}

export default function StatCard({
  icon,
  label,
  value,
  change,
  changeType = 'increase',
  iconBgColor = 'bg-teal-100',
  iconColor = 'text-teal-600',
}: StatCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-3xl font-bold text-gray-900 mb-2">{value}</p>
          {change && (
            <div className="flex items-center space-x-1">
              <i
                className={`${
                  changeType === 'increase' ? 'ri-arrow-up-line' : 'ri-arrow-down-line'
                } text-sm w-4 h-4 flex items-center justify-center ${
                  changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}
              ></i>
              <span
                className={`text-sm font-medium ${
                  changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {change}
              </span>
              <span className="text-sm text-gray-500">so với tháng trước</span>
            </div>
          )}
        </div>
        <div className={`${iconBgColor} ${iconColor} w-12 h-12 rounded-lg flex items-center justify-center`}>
          <i className={`${icon} text-2xl w-6 h-6 flex items-center justify-center`}></i>
        </div>
      </div>
    </div>
  );
}
