'use client';

import { useState, useEffect } from 'react';

export default function RealtimeStatus() {
  const [status, setStatus] = useState<'connecting' | 'online' | 'reconnecting' | 'offline'>('connecting');
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    // Giả lập trạng thái realtime với setInterval
    const interval = setInterval(() => {
      const random = Math.random();
      
      if (random < 0.8) {
        setStatus('online');
      } else if (random < 0.9) {
        setStatus('reconnecting');
      } else if (random < 0.95) {
        setStatus('connecting');
      } else {
        setStatus('offline');
      }
      
      setLastUpdate(new Date());
    }, 3000);

    // Bắt đầu với trạng thái connecting, sau 2s chuyển thành online
    setTimeout(() => {
      setStatus('online');
      setLastUpdate(new Date());
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getStatusConfig = () => {
    switch (status) {
      case 'online':
        return {
          color: 'bg-green-500',
          text: 'Đang kết nối',
          icon: '●'
        };
      case 'connecting':
        return {
          color: 'bg-yellow-500 animate-pulse',
          text: 'Đang kết nối...',
          icon: '●'
        };
      case 'reconnecting':
        return {
          color: 'bg-orange-500 animate-pulse',
          text: 'Đang kết nối lại...',
          icon: '●'
        };
      case 'offline':
        return {
          color: 'bg-red-500',
          text: 'Mất kết nối',
          icon: '●'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className={`w-2 h-2 rounded-full ${config.color}`}></div>
      <span className="text-sm text-gray-700">{config.text}</span>
      {status === 'online' && (
        <span className="text-xs text-gray-500">
          {lastUpdate.toLocaleTimeString('vi-VN', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </span>
      )}
    </div>
  );
}