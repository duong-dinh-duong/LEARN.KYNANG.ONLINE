'use client';

import { useState } from 'react';

interface AISummaryPanelProps {
  onClose: () => void;
}

// Placeholder function
async function generateSummary(level: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  const summaries = {
    short: "React là thư viện JavaScript để xây dựng giao diện người dùng. Sử dụng component-based architecture và virtual DOM để tối ưu hiệu suất.",
    medium: "React là thư viện JavaScript mã nguồn mở được phát triển bởi Facebook. Nó sử dụng kiến trúc component-based, cho phép tái sử dụng code hiệu quả. Virtual DOM giúp tối ưu hiệu suất bằng cách chỉ cập nhật những phần thay đổi. JSX syntax giúp viết code dễ đọc hơn.",
    long: "React là thư viện JavaScript mạnh mẽ được Facebook phát triển để xây dựng giao diện người dùng tương tác. Kiến trúc component-based cho phép chia nhỏ UI thành các thành phần độc lập, dễ bảo trì và tái sử dụng. Virtual DOM là một trong những tính năng nổi bật, tạo ra bản sao ảo của DOM thực tế trong bộ nhớ, so sánh sự khác biệt và chỉ cập nhật những phần cần thiết, giúp tối ưu hiệu suất đáng kể. JSX syntax kết hợp JavaScript và HTML, làm cho code trở nên trực quan và dễ hiểu hơn."
  };
  
  return summaries[level as keyof typeof summaries] || summaries.medium;
}

export default function AISummaryPanel({ onClose }: AISummaryPanelProps) {
  const [selectedLevel, setSelectedLevel] = useState<'short' | 'medium' | 'long'>('medium');
  const [summary, setSummary] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const levels = [
    { id: 'short', name: 'Ngắn gọn', description: '1-2 câu chính', icon: 'ri-file-text-line' },
    { id: 'medium', name: 'Trung bình', description: '1 đoạn văn', icon: 'ri-file-list-2-line' },
    { id: 'long', name: 'Chi tiết', description: 'Đầy đủ nội dung', icon: 'ri-file-list-3-line' }
  ];

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const result = await generateSummary(selectedLevel);
      setSummary(result);
    } catch (error) {
      console.error('Error generating summary:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <i className="ri-file-text-line text-white"></i>
          </div>
          <h4 className="font-semibold text-gray-900">Tóm tắt bài học</h4>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
        >
          <i className="ri-close-line text-gray-500"></i>
        </button>
      </div>

      {/* Level Selection */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Chọn mức độ tóm tắt:
        </label>
        <div className="grid grid-cols-3 gap-2">
          {levels.map((level) => (
            <button
              key={level.id}
              onClick={() => setSelectedLevel(level.id as any)}
              className={`
                p-3 rounded-lg border text-left transition-all
                ${selectedLevel === level.id
                  ? 'border-blue-500 bg-blue-50 text-blue-900'
                  : 'border-gray-200 hover:border-gray-300'
                }
              `}
            >
              <div className="flex items-center gap-2 mb-1">
                <i className={`${level.icon} text-sm`}></i>
                <span className="font-medium text-sm">{level.name}</span>
              </div>
              <p className="text-xs text-gray-600">{level.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={isLoading}
        className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-4 whitespace-nowrap"
      >
        {isLoading ? (
          <div className="flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Đang tạo tóm tắt...</span>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2">
            <i className="ri-magic-line"></i>
            <span>Tạo tóm tắt</span>
          </div>
        )}
      </button>

      {/* Summary Result */}
      {summary && (
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <i className="ri-file-text-line text-blue-500"></i>
            <span className="font-medium text-gray-900">Tóm tắt ({selectedLevel})</span>
          </div>
          <p className="text-gray-700 leading-relaxed">{summary}</p>
          
          {/* Actions */}
          <div className="flex gap-2 mt-3">
            <button className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:text-gray-800 transition-colors">
              <i className="ri-file-copy-line"></i>
              <span>Sao chép</span>
            </button>
            <button className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:text-gray-800 transition-colors">
              <i className="ri-bookmark-line"></i>
              <span>Lưu ghi chú</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}