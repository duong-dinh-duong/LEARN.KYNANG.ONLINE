'use client';

import { useState } from 'react';

interface AIQuizPanelProps {
  onClose: () => void;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// Placeholder function
async function generateQuiz(difficulty: string, questionCount: number): Promise<QuizQuestion[]> {
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  const sampleQuestions: QuizQuestion[] = [
    {
      id: 1,
      question: "React là gì?",
      options: [
        "Một framework JavaScript",
        "Một thư viện JavaScript để xây dựng giao diện người dùng",
        "Một ngôn ngữ lập trình",
        "Một cơ sở dữ liệu"
      ],
      correctAnswer: 1,
      explanation: "React là thư viện JavaScript được phát triển bởi Facebook để xây dựng giao diện người dùng tương tác."
    },
    {
      id: 2,
      question: "JSX là viết tắt của gì?",
      options: [
        "JavaScript XML",
        "Java Syntax Extension",
        "JavaScript Extension",
        "JSON XML"
      ],
      correctAnswer: 0,
      explanation: "JSX là JavaScript XML, cho phép viết HTML-like syntax trong JavaScript."
    },
    {
      id: 3,
      question: "Props trong React được sử dụng để làm gì?",
      options: [
        "Lưu trữ dữ liệu cục bộ",
        "Truyền dữ liệu từ component cha sang component con",
        "Quản lý state của component",
        "Tạo event handlers"
      ],
      correctAnswer: 1,
      explanation: "Props được sử dụng để truyền dữ liệu từ component cha xuống component con."
    },
    {
      id: 4,
      question: "Virtual DOM có lợi ích gì?",
      options: [
        "Tăng kích thước ứng dụng",
        "Làm chậm hiệu suất",
        "Tối ưu hiệu suất bằng cách chỉ cập nhật những phần thay đổi",
        "Không có lợi ích gì"
      ],
      correctAnswer: 2,
      explanation: "Virtual DOM giúp tối ưu hiệu suất bằng cách so sánh và chỉ cập nhật những phần DOM thực sự thay đổi."
    },
    {
      id: 5,
      question: "useState hook được sử dụng để làm gì?",
      options: [
        "Tạo component mới",
        "Quản lý state trong functional component",
        "Gọi API",
        "Tạo event listener"
      ],
      correctAnswer: 1,
      explanation: "useState hook cho phép quản lý state trong functional component."
    }
  ];
  
  return sampleQuestions.slice(0, questionCount);
}

export default function AIQuizPanel({ onClose }: AIQuizPanelProps) {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [questionCount, setQuestionCount] = useState(5);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userAnswers, setUserAnswers] = useState<{[key: number]: number}>({});
  const [showResults, setShowResults] = useState(false);

  const difficulties = [
    { id: 'easy', name: 'Dễ', color: 'bg-green-500', description: 'Câu hỏi cơ bản' },
    { id: 'medium', name: 'Trung bình', color: 'bg-yellow-500', description: 'Câu hỏi vừa phải' },
    { id: 'hard', name: 'Khó', color: 'bg-red-500', description: 'Câu hỏi nâng cao' }
  ];

  const handleGenerate = async () => {
    setIsLoading(true);
    setShowResults(false);
    setUserAnswers({});
    try {
      const result = await generateQuiz(difficulty, questionCount);
      setQuestions(result);
    } catch (error) {
      console.error('Error generating quiz:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    if (showResults) return;
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const getScore = () => {
    let correct = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return { correct, total: questions.length };
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
            <i className="ri-question-line text-white"></i>
          </div>
          <h4 className="font-semibold text-gray-900">Trắc nghiệm kiểm tra</h4>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
        >
          <i className="ri-close-line text-gray-500"></i>
        </button>
      </div>

      {/* Settings */}
      {questions.length === 0 && (
        <div className="space-y-4 mb-4">
          {/* Difficulty */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Độ khó:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {difficulties.map((diff) => (
                <button
                  key={diff.id}
                  onClick={() => setDifficulty(diff.id as any)}
                  className={`
                    p-2 rounded-lg border text-center transition-all
                    ${difficulty === diff.id
                      ? 'border-purple-500 bg-purple-50 text-purple-900'
                      : 'border-gray-200 hover:border-gray-300'
                    }
                  `}
                >
                  <div className={`w-6 h-6 ${diff.color} rounded-full mx-auto mb-1`}></div>
                  <div className="font-medium text-sm">{diff.name}</div>
                  <div className="text-xs text-gray-600">{diff.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Question Count */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Số câu hỏi: {questionCount}
            </label>
            <input
              type="range"
              min="5"
              max="10"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>5 câu</span>
              <span>10 câu</span>
            </div>
          </div>
        </div>
      )}

      {/* Generate Button */}
      {questions.length === 0 && (
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-4 whitespace-nowrap"
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Đang tạo câu hỏi...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <i className="ri-magic-line"></i>
              <span>Tạo bài trắc nghiệm</span>
            </div>
          )}
        </button>
      )}

      {/* Quiz Questions */}
      {questions.length > 0 && (
        <div className="space-y-4">
          {/* Progress */}
          <div className="bg-gray-100 rounded-lg p-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Tiến độ: {Object.keys(userAnswers).length}/{questions.length}</span>
              {showResults && (
                <span className="font-medium text-purple-600">
                  Điểm: {getScore().correct}/{getScore().total}
                </span>
              )}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(Object.keys(userAnswers).length / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Questions */}
          {questions.map((question, index) => (
            <div key={question.id} className="bg-white border rounded-lg p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                  {index + 1}
                </div>
                <h5 className="font-medium text-gray-900">{question.question}</h5>
              </div>

              <div className="space-y-2 ml-9">
                {question.options.map((option, optionIndex) => {
                  const isSelected = userAnswers[question.id] === optionIndex;
                  const isCorrect = optionIndex === question.correctAnswer;
                  const showCorrectAnswer = showResults && isCorrect;
                  const showWrongAnswer = showResults && isSelected && !isCorrect;

                  return (
                    <button
                      key={optionIndex}
                      onClick={() => handleAnswerSelect(question.id, optionIndex)}
                      disabled={showResults}
                      className={`
                        w-full text-left p-3 rounded-lg border transition-all
                        ${showCorrectAnswer 
                          ? 'border-green-500 bg-green-50 text-green-900'
                          : showWrongAnswer
                          ? 'border-red-500 bg-red-50 text-red-900'
                          : isSelected
                          ? 'border-purple-500 bg-purple-50 text-purple-900'
                          : 'border-gray-200 hover:border-gray-300'
                        }
                        ${showResults ? 'cursor-default' : 'cursor-pointer'}
                      `}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`
                          w-4 h-4 rounded-full border-2 flex items-center justify-center
                          ${showCorrectAnswer
                            ? 'border-green-500 bg-green-500'
                            : showWrongAnswer
                            ? 'border-red-500 bg-red-500'
                            : isSelected
                            ? 'border-purple-500 bg-purple-500'
                            : 'border-gray-300'
                          }
                        `}>
                          {(isSelected || showCorrectAnswer) && (
                            <i className={`
                              ri-check-line text-xs text-white
                              ${showWrongAnswer ? 'ri-close-line' : ''}
                            `}></i>
                          )}
                        </div>
                        <span>{option}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {showResults && (
                <div className="ml-9 mt-3 p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <i className="ri-information-line text-blue-500 mt-0.5"></i>
                    <div>
                      <p className="text-sm font-medium text-blue-900 mb-1">Giải thích:</p>
                      <p className="text-sm text-blue-800">{question.explanation}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Submit Button */}
          {!showResults && Object.keys(userAnswers).length === questions.length && (
            <button
              onClick={handleSubmit}
              className="w-full bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition-colors whitespace-nowrap"
            >
              <div className="flex items-center justify-center gap-2">
                <i className="ri-check-line"></i>
                <span>Nộp bài</span>
              </div>
            </button>
          )}

          {/* New Quiz Button */}
          {showResults && (
            <button
              onClick={() => {
                setQuestions([]);
                setUserAnswers({});
                setShowResults(false);
              }}
              className="w-full bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors whitespace-nowrap"
            >
              <div className="flex items-center justify-center gap-2">
                <i className="ri-refresh-line"></i>
                <span>Tạo bài mới</span>
              </div>
            </button>
          )}
        </div>
      )}
    </div>
  );
}