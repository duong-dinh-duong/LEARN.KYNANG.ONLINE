'use client';

import { useState } from 'react';

interface AIExplainPanelProps {
  onClose: () => void;
}

// Placeholder function
async function generateExplanation(topic: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 2500));
  
  const explanations = [
    "React Component là như một khối xây dựng của ứng dụng. Hãy tưởng tượng bạn đang xây một ngôi nhà - mỗi component như một căn phòng có chức năng riêng biệt. Ví dụ: Component Header chứa logo và menu, Component Footer chứa thông tin liên hệ.",
    "Props trong React giống như việc truyền thông tin từ phòng này sang phòng khác. Khi bạn muốn hiển thị tên người dùng ở nhiều nơi, bạn truyền tên đó qua props. Ví dụ: <UserCard name='John' age={25} />",
    "State là trạng thái hiện tại của component, giống như công tắc đèn - bật hoặc tắt. Khi người dùng click nút, state thay đổi và giao diện cập nhật tương ứng. Ví dụ: nút Like chuyển từ trắng sang đỏ khi được click.",
    "Virtual DOM như một bản thiết kế tạm thời trước khi xây thật. React so sánh bản thiết kế cũ và mới, chỉ thay đổi những phần khác biệt thay vì xây lại toàn bộ, giúp ứng dụng chạy nhanh hơn."
  ];
  
  return explanations[Math.floor(Math.random() * explanations.length)];
}

export default function AIExplainPanel({ onClose }: AIExplainPanelProps) {
  const [inputTopic, setInputTopic] = useState('');
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const suggestedTopics = [
    'Component là gì?',
    'Props vs State khác nhau như thế nào?',
    'Virtual DOM hoạt động ra sao?',
    'JSX syntax có gì đặc biệt?',
    'useEffect hook dùng khi nào?'
  ];

  const handleExplain = async (topic?: string) => {
    const topicToExplain = topic || inputTopic;
    if (!topicToExplain.trim()) return;

    setIsLoading(true);
    try {
      const result = await generateExplanation(topicToExplain);
      setExplanation(result);
      if (topic) setInputTopic(topic);
    } catch (error) {
      console.error('Error generating explanation:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
            <i className="ri-lightbulb-line text-white"></i>
          </div>
          <h4 className="font-semibold text-gray-900">Giải thích chi tiết</h4>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
        >
          <i className="ri-close-line text-gray-500"></i>
        </button>
      </div>

      {/* Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Bạn muốn hiểu rõ hơn về điều gì?
        </label>
        <div className="flex gap-2">
          <textarea
            value={inputTopic}
            onChange={(e) => setInputTopic(e.target.value)}
            placeholder="Ví dụ: Component trong React hoạt động như thế nào?"
            className="flex-1 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            rows={2}
            maxLength={200}
          />
          <button
            onClick={() => handleExplain()}
            disabled={isLoading || !inputTopic.trim()}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <i className="ri-send-plane-line"></i>
            )}
          </button>
        </div>
        <div className="text-xs text-gray-500 mt-1">
          {inputTopic.length}/200 ký tự
        </div>
      </div>

      {/* Suggested Topics */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Hoặc chọn câu hỏi gợi ý:
        </label>
        <div className="flex flex-wrap gap-2">
          {suggestedTopics.map((topic, index) => (
            <button
              key={index}
              onClick={() => handleExplain(topic)}
              disabled={isLoading}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="bg-green-50 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
            <div>
              <p className="font-medium text-green-900">AI đang suy nghĩ...</p>
              <p className="text-sm text-green-700">Đang tạo giải thích dễ hiểu cho bạn</p>
            </div>
          </div>
        </div>
      )}

      {/* Explanation Result */}
      {explanation && !isLoading && (
        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-lightbulb-line text-white"></i>
            </div>
            <div className="flex-1">
              <h5 className="font-medium text-green-900 mb-1">Giải thích chi tiết</h5>
              <p className="text-sm text-green-700 mb-2">Về: {inputTopic}</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 mb-3">
            <p className="text-gray-700 leading-relaxed">{explanation}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button className="flex items-center gap-1 px-3 py-1 text-sm text-green-600 hover:text-green-800 transition-colors">
              <i className="ri-file-copy-line"></i>
              <span>Sao chép</span>
            </button>
            <button className="flex items-center gap-1 px-3 py-1 text-sm text-green-600 hover:text-green-800 transition-colors">
              <i className="ri-bookmark-line"></i>
              <span>Lưu ghi chú</span>
            </button>
            <button 
              onClick={() => handleExplain()}
              className="flex items-center gap-1 px-3 py-1 text-sm text-green-600 hover:text-green-800 transition-colors"
            >
              <i className="ri-refresh-line"></i>
              <span>Giải thích khác</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}