'use client';

import { useState } from 'react';

interface AIFlashcardPanelProps {
  onClose: () => void;
}

interface Flashcard {
  id: number;
  term: string;
  definition: string;
  category: string;
}

// Placeholder function
async function generateFlashcards(count: number): Promise<Flashcard[]> {
  await new Promise(resolve => setTimeout(resolve, 2500));
  
  const sampleFlashcards: Flashcard[] = [
    {
      id: 1,
      term: "Component",
      definition: "Khối xây dựng cơ bản của React, là một hàm hoặc class trả về JSX để hiển thị giao diện người dùng.",
      category: "Cơ bản"
    },
    {
      id: 2,
      term: "Props",
      definition: "Dữ liệu được truyền từ component cha xuống component con, giống như tham số của hàm.",
      category: "Cơ bản"
    },
    {
      id: 3,
      term: "State",
      definition: "Dữ liệu nội bộ của component có thể thay đổi theo thời gian và gây ra việc re-render.",
      category: "Cơ bản"
    },
    {
      id: 4,
      term: "JSX",
      definition: "JavaScript XML - cú pháp mở rộng cho phép viết HTML-like code trong JavaScript.",
      category: "Cú pháp"
    },
    {
      id: 5,
      term: "Virtual DOM",
      definition: "Bản sao ảo của DOM thực tế trong bộ nhớ, giúp tối ưu hiệu suất bằng cách so sánh và cập nhật chỉ những phần thay đổi.",
      category: "Nâng cao"
    },
    {
      id: 6,
      term: "useState",
      definition: "Hook cho phép thêm state vào functional component, trả về giá trị hiện tại và hàm để cập nhật.",
      category: "Hooks"
    },
    {
      id: 7,
      term: "useEffect",
      definition: "Hook để thực hiện side effects như gọi API, đăng ký event listeners, hoặc cleanup.",
      category: "Hooks"
    },
    {
      id: 8,
      term: "Key Prop",
      definition: "Thuộc tính đặc biệt giúp React xác định element nào đã thay đổi, được thêm hoặc xóa trong danh sách.",
      category: "Tối ưu"
    }
  ];
  
  return sampleFlashcards.slice(0, count);
}

export default function AIFlashcardPanel({ onClose }: AIFlashcardPanelProps) {
  const [cardCount, setCardCount] = useState(6);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [studiedCards, setStudiedCards] = useState<Set<number>>(new Set());

  const handleGenerate = async () => {
    setIsLoading(true);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setStudiedCards(new Set());
    try {
      const result = await generateFlashcards(cardCount);
      setFlashcards(result);
    } catch (error) {
      console.error('Error generating flashcards:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentCardIndex < flashcards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleMarkStudied = () => {
    const newStudiedCards = new Set(studiedCards);
    if (studiedCards.has(currentCardIndex)) {
      newStudiedCards.delete(currentCardIndex);
    } else {
      newStudiedCards.add(currentCardIndex);
    }
    setStudiedCards(newStudiedCards);
  };

  const currentCard = flashcards[currentCardIndex];

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <i className="ri-stack-line text-white"></i>
          </div>
          <h4 className="font-semibold text-gray-900">Flashcards ghi nhớ</h4>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
        >
          <i className="ri-close-line text-gray-500"></i>
        </button>
      </div>

      {/* Settings */}
      {flashcards.length === 0 && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Số lượng flashcards: {cardCount}
          </label>
          <input
            type="range"
            min="4"
            max="8"
            value={cardCount}
            onChange={(e) => setCardCount(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>4 thẻ</span>
            <span>8 thẻ</span>
          </div>
        </div>
      )}

      {/* Generate Button */}
      {flashcards.length === 0 && (
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-4 whitespace-nowrap"
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Đang tạo flashcards...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <i className="ri-magic-line"></i>
              <span>Tạo flashcards</span>
            </div>
          )}
        </button>
      )}

      {/* Flashcard Viewer */}
      {flashcards.length > 0 && (
        <div className="space-y-4">
          {/* Progress */}
          <div className="bg-gray-100 rounded-lg p-3">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-medium">
                Thẻ {currentCardIndex + 1}/{flashcards.length}
              </span>
              <span className="text-orange-600 font-medium">
                Đã học: {studiedCards.size}/{flashcards.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentCardIndex + 1) / flashcards.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Flashcard */}
          {currentCard && (
            <div className="relative">
              <div 
                className={`
                  w-full h-64 rounded-xl cursor-pointer transition-transform duration-500 preserve-3d
                  ${isFlipped ? 'rotate-y-180' : ''}
                `}
                onClick={handleFlip}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front Side */}
                <div className={`
                  absolute inset-0 w-full h-full rounded-xl border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100 p-6 flex flex-col justify-center items-center text-center backface-hidden
                  ${isFlipped ? 'rotate-y-180' : ''}
                `}>
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-orange-500 text-white text-xs rounded-full">
                      {currentCard.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-orange-900 mb-4">
                    {currentCard.term}
                  </h3>
                  <p className="text-sm text-orange-700">
                    Click để xem định nghĩa
                  </p>
                  <div className="absolute bottom-4 right-4">
                    <i className="ri-refresh-line text-orange-400"></i>
                  </div>
                </div>

                {/* Back Side */}
                <div className={`
                  absolute inset-0 w-full h-full rounded-xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 p-6 flex flex-col justify-center items-center text-center backface-hidden rotate-y-180
                  ${isFlipped ? '' : 'rotate-y-180'}
                `}>
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-blue-500 text-white text-xs rounded-full">
                      Định nghĩa
                    </span>
                  </div>
                  <p className="text-blue-900 leading-relaxed">
                    {currentCard.definition}
                  </p>
                  <div className="absolute bottom-4 right-4">
                    <i className="ri-refresh-line text-blue-400"></i>
                  </div>
                </div>
              </div>

              {/* Study Status */}
              <button
                onClick={handleMarkStudied}
                className={`
                  absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10
                  ${studiedCards.has(currentCardIndex)
                    ? 'bg-green-500 text-white'
                    : 'bg-white text-gray-400 border-2 border-gray-200 hover:border-green-500 hover:text-green-500'
                  }
                `}
              >
                <i className="ri-check-line"></i>
              </button>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentCardIndex === 0}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              <i className="ri-arrow-left-line"></i>
              <span>Trước</span>
            </button>

            <div className="flex gap-2">
              {flashcards.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentCardIndex(index);
                    setIsFlipped(false);
                  }}
                  className={`
                    w-3 h-3 rounded-full transition-all
                    ${index === currentCardIndex
                      ? 'bg-orange-500'
                      : studiedCards.has(index)
                      ? 'bg-green-500'
                      : 'bg-gray-300'
                    }
                  `}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={currentCardIndex === flashcards.length - 1}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              <span>Sau</span>
              <i className="ri-arrow-right-line"></i>
            </button>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors whitespace-nowrap"
            >
              <i className="ri-refresh-line"></i>
              <span>Lật thẻ</span>
            </button>
            <button
              onClick={() => {
                setFlashcards([]);
                setCurrentCardIndex(0);
                setIsFlipped(false);
                setStudiedCards(new Set());
              }}
              className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap"
            >
              <i className="ri-restart-line"></i>
              <span>Tạo mới</span>
            </button>
          </div>

          {/* Study Progress */}
          {studiedCards.size === flashcards.length && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <i className="ri-trophy-line text-white"></i>
                </div>
                <div>
                  <h5 className="font-medium text-green-900">Hoàn thành!</h5>
                  <p className="text-sm text-green-700">
                    Bạn đã học xong tất cả {flashcards.length} flashcards
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}