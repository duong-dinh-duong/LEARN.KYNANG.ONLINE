
'use client';

import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface ReportsChartProps {
  data: any[];
  type: 'revenue' | 'users';
}

export default function ReportsChart({ data, type }: ReportsChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const value = payload[0].value;
      const formattedValue = type === 'revenue' 
        ? `${(value / 1000000).toFixed(1)}M VNĐ`
        : `${value} người dùng`;
      
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-gray-600">{`Tháng ${label}`}</p>
          <p className="font-semibold text-gray-900">{formattedValue}</p>
        </div>
      );
    }
    return null;
  };

  const formatYAxis = (value: number) => {
    if (type === 'revenue') {
      return `${(value / 1000000).toFixed(0)}M`;
    }
    return value.toString();
  };

  if (!mounted) {
    return (
      <div className="w-full h-[300px] bg-gray-50 rounded-lg flex items-center justify-center">
        <div className="text-gray-500">Đang tải biểu đồ...</div>
      </div>
    );
  }

  if (type === 'users') {
    return (
      <div suppressHydrationWarning={true}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="month" 
              stroke="#666"
              fontSize={12}
            />
            <YAxis 
              stroke="#666"
              fontSize={12}
              tickFormatter={formatYAxis}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="users" 
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div suppressHydrationWarning={true}>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="month" 
            stroke="#666"
            fontSize={12}
          />
          <YAxis 
            stroke="#666"
            fontSize={12}
            tickFormatter={formatYAxis}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="revenue" 
            stroke="#14b8a6" 
            fill="#14b8a6"
            fillOpacity={0.1}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
