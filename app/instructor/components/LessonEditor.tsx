
'use client';

import { useState } from 'react';

interface Lesson {
  id: string;
  title: string;
  duration: number;
  videoUrl: string;
}

interface LessonEditorProps {
  sectionId: string;
  lessons: Lesson[];
  onUpdate: (lessons: Lesson[]) => void;
}

export default function LessonEditor({ sectionId, lessons, onUpdate }: LessonEditorProps) {
  const [editingLesson, setEditingLesson] = useState<string | null>(null);
  const [editingData, setEditingData] = useState({ title: '', duration: 0 });

  const addLesson = () => {
    const newLesson: Lesson = {
      id: `lesson-${Date.now()}`,
      title: 'Bài học mới',
      duration: 10,
      videoUrl: 'placeholder-video-url'
    };
    onUpdate([...lessons, newLesson]);
    startEditLesson(newLesson);
  };

  const deleteLesson = (lessonId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa bài học này?')) {
      onUpdate(lessons.filter(l => l.id !== lessonId));
    }
  };

  const startEditLesson = (lesson: Lesson) => {
    setEditingLesson(lesson.id);
    setEditingData({
      title: lesson.title,
      duration: lesson.duration
    });
  };

  const saveEditLesson = () => {
    if (editingLesson && editingData.title.trim()) {
      onUpdate(lessons.map(l => 
        l.id === editingLesson 
          ? { ...l, title: editingData.title.trim(), duration: editingData.duration }
          : l
      ));
    }
    setEditingLesson(null);
    setEditingData({ title: '', duration: 0 });
  };

  const cancelEditLesson = () => {
    setEditingLesson(null);
    setEditingData({ title: '', duration: 0 });
  };

  const moveLesson = (lessonId: string, direction: 'up' | 'down') => {
    const currentIndex = lessons.findIndex(l => l.id === lessonId);
    if (currentIndex === -1) return;

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= lessons.length) return;

    const newLessons = [...lessons];
    [newLessons[currentIndex], newLessons[newIndex]] = [newLessons[newIndex], newLessons[currentIndex]];
    onUpdate(newLessons);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium text-gray-900">Danh sách bài học</h4>
        <button
          onClick={addLesson}
          className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap flex items-center gap-1"
        >
          <i className="ri-add-line text-sm"></i>
          Thêm bài học
        </button>
      </div>

      <div className="space-y-2">
        {lessons.map((lesson, index) => (
          <div key={lesson.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
            {editingLesson === lesson.id ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Tiêu đề bài học
                  </label>
                  <input
                    type="text"
                    value={editingData.title}
                    onChange={(e) => setEditingData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    placeholder="Nhập tiêu đề bài học"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEditLesson();
                      if (e.key === 'Escape') cancelEditLesson();
                    }}
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Thời lượng (phút)
                  </label>
                  <input
                    type="number"
                    value={editingData.duration}
                    onChange={(e) => setEditingData(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
                    className="w-24 px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    min="1"
                    max="300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Video
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded p-4 text-center">
                    <i className="ri-video-line text-2xl text-gray-400 mb-2"></i>
                    <p className="text-xs text-gray-500 mb-2">Tải lên video bài học</p>
                    <button className="text-xs text-teal-600 hover:text-teal-700 font-medium">
                      Chọn file video
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={saveEditLesson}
                    className="px-3 py-1.5 text-xs bg-teal-600 text-white rounded hover:bg-teal-700 transition-colors whitespace-nowrap"
                  >
                    Lưu
                  </button>
                  <button
                    onClick={cancelEditLesson}
                    className="px-3 py-1.5 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors whitespace-nowrap"
                  >
                    Hủy
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => moveLesson(lesson.id, 'up')}
                      disabled={index === 0}
                      className={`p-0.5 rounded text-xs ${
                        index === 0 
                          ? 'text-gray-300 cursor-not-allowed' 
                          : 'text-gray-400 hover:text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <i className="ri-arrow-up-s-line"></i>
                    </button>
                    <button
                      onClick={() => moveLesson(lesson.id, 'down')}
                      disabled={index === lessons.length - 1}
                      className={`p-0.5 rounded text-xs ${
                        index === lessons.length - 1 
                          ? 'text-gray-300 cursor-not-allowed' 
                          : 'text-gray-400 hover:text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <i className="ri-arrow-down-s-line"></i>
                    </button>
                  </div>

                  <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                    <i className="ri-play-line text-gray-500 text-sm"></i>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">Bài {index + 1}:</span>
                      <h5 className="text-sm font-medium text-gray-900">{lesson.title}</h5>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {formatDuration(lesson.duration)} • Video
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => startEditLesson(lesson)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded transition-colors"
                  >
                    <i className="ri-edit-line text-sm"></i>
                  </button>
                  <button
                    onClick={() => deleteLesson(lesson.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-100 rounded transition-colors"
                  >
                    <i className="ri-delete-bin-line text-sm"></i>
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {lessons.length === 0 && (
          <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <i className="ri-video-line text-3xl text-gray-400 mb-2"></i>
            <p className="text-sm text-gray-600 mb-3">Chưa có bài học nào trong chương này</p>
            <button
              onClick={addLesson}
              className="px-3 py-1.5 text-sm bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap"
            >
              Thêm bài học đầu tiên
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
