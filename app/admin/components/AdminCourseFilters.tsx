'use client';

interface AdminCourseFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedStatus: string;
  setSelectedStatus: (status: string) => void;
  selectedInstructor: string;
  setSelectedInstructor: (instructor: string) => void;
}

export default function AdminCourseFilters({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  selectedStatus,
  setSelectedStatus,
  selectedInstructor,
  setSelectedInstructor
}: AdminCourseFiltersProps) {
  const categories = [
    'Lập trình Web',
    'Data Science',
    'Thiết kế',
    'Marketing',
    'AI & Machine Learning',
    'Mobile Development',
    'Blockchain',
    'Nghệ thuật'
  ];

  const instructors = [
    'Nguyễn Văn An',
    'Trần Thị Bình',
    'Lê Minh Cường',
    'Phạm Thị Dung',
    'Hoàng Văn Em',
    'Vũ Thị Phương',
    'Đỗ Minh Giang',
    'Ngô Thị Hạnh'
  ];

  const statuses = [
    { value: 'published', label: 'Đã xuất bản' },
    { value: 'draft', label: 'Bản nháp' },
    { value: 'pending', label: 'Chờ duyệt' }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="ri-search-line text-gray-400"></i>
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-teal-500 focus:border-teal-500 text-sm"
              placeholder="Tìm kiếm theo tên khóa học hoặc giảng viên..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex gap-3">
          <select
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 bg-white cursor-pointer pr-8"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">Tất cả danh mục</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 bg-white cursor-pointer pr-8"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="all">Tất cả trạng thái</option>
            {statuses.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>

          <select
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 bg-white cursor-pointer pr-8"
            value={selectedInstructor}
            onChange={(e) => setSelectedInstructor(e.target.value)}
          >
            <option value="all">Tất cả giảng viên</option>
            {instructors.map((instructor) => (
              <option key={instructor} value={instructor}>
                {instructor}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            setSearchTerm('');
            setSelectedCategory('all');
            setSelectedStatus('all');
            setSelectedInstructor('all');
          }}
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 hover:bg-gray-200 cursor-pointer whitespace-nowrap"
        >
          <i className="ri-refresh-line mr-1"></i>
          Đặt lại bộ lọc
        </button>
        
        <button
          onClick={() => setSelectedStatus('published')}
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap ${
            selectedStatus === 'published'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
          }`}
        >
          <i className="ri-check-line mr-1"></i>
          Đã xuất bản
        </button>
        
        <button
          onClick={() => setSelectedStatus('draft')}
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap ${
            selectedStatus === 'draft'
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
          }`}
        >
          <i className="ri-draft-line mr-1"></i>
          Bản nháp
        </button>
        
        <button
          onClick={() => setSelectedStatus('pending')}
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap ${
            selectedStatus === 'pending'
              ? 'bg-blue-100 text-blue-800'
              : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
          }`}
        >
          <i className="ri-time-line mr-1"></i>
          Chờ duyệt
        </button>
      </div>
    </div>
  );
}