'use client';

import { useState } from 'react';
import AIToolButton from './AIToolButton';
import AISummaryPanel from './AISummaryPanel';
import AIExplainPanel from './AIExplainPanel';
import AIQuizPanel from './AIQuizPanel';
import AIFlashcardPanel from './AIFlashcardPanel';

type ToolType = 'summary' | 'explain' | 'quiz' | 'flashcard' | null;

export default function AIToolbar() {
  const [activeTool, setActiveTool] = useState<ToolType>(null);

  const tools = [
    {
      id: 'summary' as const,
      name: 'Tóm tắt',
      icon: 'ri-file-text-line',
      description: 'Tóm tắt nội dung bài học',
      color: 'bg-blue-500'
    },
    {
      id: 'explain' as const,
      name: 'Giải thích',
      icon: 'ri-lightbulb-line',
      description: 'Giải thích chi tiết và ví dụ',
      color: 'bg-green-500'
    },
    {
      id: 'quiz' as const,
      name: 'Trắc nghiệm',
      icon: 'ri-question-line',
      description: 'Tạo câu hỏi kiểm tra',
      color: 'bg-purple-500'
    },
    {
      id: 'flashcard' as const,
      name: 'Flashcards',
      icon: 'ri-stack-line',
      description: 'Tạo thẻ ghi nhớ',
      color: 'bg-orange-500'
    }
  ];

  const handleToolClick = (toolId: ToolType) => {
    setActiveTool(activeTool === toolId ? null : toolId);
  };

  const renderPanel = () => {
    switch (activeTool) {
      case 'summary':
        return <AISummaryPanel onClose={() => setActiveTool(null)} />;
      case 'explain':
        return <AIExplainPanel onClose={() => setActiveTool(null)} />;
      case 'quiz':
        return <AIQuizPanel onClose={() => setActiveTool(null)} />;
      case 'flashcard':
        return <AIFlashcardPanel onClose={() => setActiveTool(null)} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white border rounded-lg shadow-sm">
      {/* Toolbar Header */}
      <div className="p-4 border-b">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-blue-500 rounded-lg flex items-center justify-center">
            <i className="ri-robot-line text-white text-lg"></i>
          </div>
          <h3 className="font-semibold text-gray-900">AI Study Tools</h3>
        </div>
        <p className="text-sm text-gray-600">Sử dụng AI để hỗ trợ học tập hiệu quả hơn</p>
      </div>

      {/* Tool Buttons */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {tools.map((tool) => (
            <AIToolButton
              key={tool.id}
              name={tool.name}
              icon={tool.icon}
              description={tool.description}
              color={tool.color}
              isActive={activeTool === tool.id}
              onClick={() => handleToolClick(tool.id)}
            />
          ))}
        </div>
      </div>

      {/* Active Panel */}
      {activeTool && (
        <div className="border-t">
          {renderPanel()}
        </div>
      )}
    </div>
  );
}