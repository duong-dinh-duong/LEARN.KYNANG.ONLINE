
'use client';

import { useState } from 'react';
import LessonEditor from './LessonEditor';

interface Lesson {
  id: string;
  title: string;
  duration: number;
  videoUrl: string;
}

interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

interface SectionEditorProps {
  sections: Section[];
  onUpdate: (sections: Section[]) => void;
}

export default function SectionEditor({ sections, onUpdate }: SectionEditorProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const addSection = () => {
    const newSection: Section = {
      id: `section-${Date.now()}`,
      title: 'Chương mới',
      lessons: []
    };
    onUpdate([...sections, newSection]);
    setExpandedSections(new Set([...expandedSections, newSection.id]));
  };

  const deleteSection = (sectionId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa chương này?')) {
      onUpdate(sections.filter(s => s.id !== sectionId));
    }
  };

  const startEditSection = (section: Section) => {
    setEditingSection(section.id);
    setEditingTitle(section.title);
  };

  const saveEditSection = () => {
    if (editingSection && editingTitle.trim()) {
      onUpdate(sections.map(s => 
        s.id === editingSection 
          ? { ...s, title: editingTitle.trim() }
          : s
      ));
    }
    setEditingSection(null);
    setEditingTitle('');
  };

  const cancelEditSection = () => {
    setEditingSection(null);
    setEditingTitle('');
  };

  const updateSectionLessons = (sectionId: string, lessons: Lesson[]) => {
    onUpdate(sections.map(s => 
      s.id === sectionId 
        ? { ...s, lessons }
        : s
    ));
  };

  const getTotalDuration = (lessons: Lesson[]) => {
    return lessons.reduce((total, lesson) => total + lesson.duration, 0);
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
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Nội dung khóa học</h2>
          <p className="text-sm text-gray-600 mt-1">
            {sections.length} chương • {sections.reduce((total, s) => total + s.lessons.length, 0)} bài học
          </p>
        </div>
        <button
          onClick={addSection}
          className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap flex items-center gap-2"
        >
          <i className="ri-add-line"></i>
          Thêm chương
        </button>
      </div>

      <div className="space-y-4">
        {sections.map((section, index) => (
          <div key={section.id} className="bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                  >
                    <i className={`ri-arrow-${expandedSections.has(section.id) ? 'down' : 'right'}-s-line text-gray-500`}></i>
                  </button>
                  
                  <div className="flex-1">
                    {editingSection === section.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') saveEditSection();
                            if (e.key === 'Escape') cancelEditSection();
                          }}
                          autoFocus
                        />
                        <button
                          onClick={saveEditSection}
                          className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                        >
                          <i className="ri-check-line"></i>
                        </button>
                        <button
                          onClick={cancelEditSection}
                          className="p-1 text-gray-500 hover:bg-gray-50 rounded transition-colors"
                        >
                          <i className="ri-close-line"></i>
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-500">Chương {index + 1}:</span>
                        <h3 className="font-medium text-gray-900">{section.title}</h3>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>{section.lessons.length} bài học</span>
                  <span>•</span>
                  <span>{formatDuration(getTotalDuration(section.lessons))}</span>
                  
                  <div className="flex items-center gap-1 ml-3">
                    <button
                      onClick={() => startEditSection(section)}
                      className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded transition-colors"
                    >
                      <i className="ri-edit-line"></i>
                    </button>
                    <button
                      onClick={() => deleteSection(section.id)}
                      className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      <i className="ri-delete-bin-line"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {expandedSections.has(section.id) && (
              <div className="p-4">
                <LessonEditor
                  sectionId={section.id}
                  lessons={section.lessons}
                  onUpdate={(lessons) => updateSectionLessons(section.id, lessons)}
                />
              </div>
            )}
          </div>
        ))}

        {sections.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <i className="ri-book-open-line text-4xl text-gray-400 mb-4"></i>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Chưa có chương nào</h3>
            <p className="text-gray-600 mb-4">Bắt đầu tạo nội dung khóa học bằng cách thêm chương đầu tiên</p>
            <button
              onClick={addSection}
              className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap"
            >
              Thêm chương đầu tiên
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
