
'use client';

import { useState } from 'react';

interface Filters {
  status: string;
  category: string;
  search: string;
}

interface CourseFiltersProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  totalResults: number;
}

export default function CourseFilters({ filters, onFilterChange, totalResults }: CourseFiltersProps) {
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const statusOptions = [
    { value: 'all', label: 'Tất cả trạng thái' },
    { value: 'published', label: 'Đã xuất bản' },
    { value: 'draft', label: 'Bản nháp' },
    { value: 'review', label: 'Đang duyệt' },
    { value: 'rejected', label: 'Bị từ chối' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'Tất cả danh mục' },
    { value: 'Programming', label: 'Lập trình' },
    { value: 'Design', label: 'Thiết kế' },
    { value: 'Marketing', label: 'Marketing' },
    { value: 'Business', label: 'Kinh doanh' },
    { value: 'Photography', label: 'Nhiếp ảnh' },
    { value: 'Music', label: 'Âm nhạc' }
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({
      ...filters,
      search: e.target.value
    });
  };

  const handleStatusChange = (status: string) => {
    onFilterChange({
      ...filters,
      status
    });
    setIsStatusOpen(false);
  };

  const handleCategoryChange = (category: string) => {
    onFilterChange({
      ...filters,
      category
    });
    setIsCategoryOpen(false);
  };

  const clearFilters = () => {
    onFilterChange({
      status: 'all',
      category: 'all',
      search: ''
    });
  };

  const getStatusLabel = (value: string) => {
    return statusOptions.find(option => option.value === value)?.label || 'Tất cả trạng thái';
  };

  const getCategoryLabel = (value: string) => {
    return categoryOptions.find(option => option.value === value)?.label || 'Tất cả danh mục';
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Left side - Filters */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="ri-search-line text-gray-400"></i>
            </div>
            <input
              type="text"
              placeholder="Tìm kiếm khóa học..."
              value={filters.search}
              onChange={handleSearchChange}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 w-64 text-sm"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <button
              onClick={() => setIsStatusOpen(!isStatusOpen)}
              className="flex items-center justify-between px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 min-w-[160px] whitespace-nowrap"
            >
              <span>{getStatusLabel(filters.status)}</span>
              <i className={`ri-arrow-down-s-line ml-2 transition-transform ${isStatusOpen ? 'rotate-180' : ''}`}></i>
            </button>

            {isStatusOpen && (
              <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg">
                {statusOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleStatusChange(option.value)}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg ${
                      filters.status === option.value ? 'bg-teal-50 text-teal-700' : 'text-gray-700'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Category Filter */}
          <div className="relative">
            <button
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
              className="flex items-center justify-between px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 min-w-[160px] whitespace-nowrap"
            >
              <span>{getCategoryLabel(filters.category)}</span>
              <i className={`ri-arrow-down-s-line ml-2 transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`}></i>
            </button>

            {isCategoryOpen && (
              <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg">
                {categoryOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleCategoryChange(option.value)}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg ${
                      filters.category === option.value ? 'bg-teal-50 text-teal-700' : 'text-gray-700'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clear Filters */}
          {(filters.status !== 'all' || filters.category !== 'all' || filters.search) && (
            <button
              onClick={clearFilters}
              className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              <i className="ri-close-line mr-1"></i>
              Xóa bộ lọc
            </button>
          )}
        </div>

        {/* Right side - Results count */}
        <div className="text-sm text-gray-600">
          Hiển thị <span className="font-medium text-gray-900">{totalResults}</span> khóa học
        </div>
      </div>

      {/* Active filters display */}
      {(filters.status !== 'all' || filters.category !== 'all' || filters.search) && (
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200">
          <span className="text-sm text-gray-600">Bộ lọc đang áp dụng:</span>
          
          {filters.search && (
            <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-teal-100 text-teal-800 rounded-full">
              Từ khóa: "{filters.search}"
              <button
                onClick={() => onFilterChange({ ...filters, search: '' })}
                className="ml-2 text-teal-600 hover:text-teal-800"
              >
                <i className="ri-close-line"></i>
              </button>
            </span>
          )}

          {filters.status !== 'all' && (
            <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
              {getStatusLabel(filters.status)}
              <button
                onClick={() => onFilterChange({ ...filters, status: 'all' })}
                className="ml-2 text-blue-600 hover:text-blue-800"
              >
                <i className="ri-close-line"></i>
              </button>
            </span>
          )}

          {filters.category !== 'all' && (
            <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full">
              {getCategoryLabel(filters.category)}
              <button
                onClick={() => onFilterChange({ ...filters, category: 'all' })}
                className="ml-2 text-purple-600 hover:text-purple-800"
              >
                <i className="ri-close-line"></i>
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
