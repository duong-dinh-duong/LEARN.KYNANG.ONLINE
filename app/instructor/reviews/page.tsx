'use client';

import { useState } from 'react';
import ReviewItem from '../components/ReviewItem';

export default function ReviewsPage() {
  const [filterRating, setFilterRating] = useState('all');
  const [filterCourse, setFilterCourse] = useState('all');

  const mockReviews = [
    {
      id: '1',
      studentName: 'Nguyễn Văn An',
      studentAvatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20friendly%20smile&width=100&height=100&seq=review1&orientation=squarish',
      rating: 5,
      comment: 'Khóa học rất chi tiết và dễ hiểu. Giảng viên giải thích rất rõ ràng, các ví dụ thực tế giúp tôi áp dụng ngay vào dự án của mình. Rất đáng để đầu tư!',
      course: 'React và Next.js từ cơ bản đến nâng cao',
      date: '15/01/2024',
    },
    {
      id: '2',
      studentName: 'Trần Thị Bình',
      studentAvatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20female%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20friendly%20smile&width=100&height=100&seq=review2&orientation=squarish',
      rating: 5,
      comment: 'Nội dung khóa học được cập nhật liên tục, phù hợp với xu hướng hiện tại. Tôi đã học được rất nhiều kỹ năng mới và có thể tự tin làm việc với các dự án thực tế.',
      course: 'UI/UX Design Masterclass',
      date: '14/01/2024',
    },
    {
      id: '3',
      studentName: 'Lê Minh Cường',
      studentAvatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20confident%20look&width=100&height=100&seq=review3&orientation=squarish',
      rating: 4,
      comment: 'Khóa học tốt, nội dung phong phú. Tuy nhiên tôi mong muốn có thêm nhiều bài tập thực hành hơn nữa để củng cố kiến thức.',
      course: 'Python cho Data Science',
      date: '13/01/2024',
    },
    {
      id: '4',
      studentName: 'Phạm Thu Hà',
      studentAvatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20female%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20warm%20smile&width=100&height=100&seq=review4&orientation=squarish',
      rating: 5,
      comment: 'Giảng viên nhiệt tình, luôn sẵn sàng giải đáp thắc mắc. Khóa học giúp tôi hiểu rõ hơn về Digital Marketing và có thể áp dụng vào công việc ngay lập tức.',
      course: 'Digital Marketing 2024',
      date: '12/01/2024',
    },
    {
      id: '5',
      studentName: 'Hoàng Đức Duy',
      studentAvatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20professional%20look&width=100&height=100&seq=review5&orientation=squarish',
      rating: 4,
      comment: 'Nội dung khóa học hay và bổ ích. Tôi đánh giá cao cách truyền đạt của giảng viên. Chỉ mong có thêm video demo thực tế nhiều hơn.',
      course: 'React và Next.js từ cơ bản đến nâng cao',
      date: '11/01/2024',
    },
    {
      id: '6',
      studentName: 'Vũ Thị Mai',
      studentAvatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20female%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20bright%20smile&width=100&height=100&seq=review6&orientation=squarish',
      rating: 5,
      comment: 'Đây là khóa học UI/UX tốt nhất mà tôi từng tham gia. Giảng viên có kinh nghiệm thực tế, các case study rất hữu ích. Cảm ơn thầy rất nhiều!',
      course: 'UI/UX Design Masterclass',
      date: '10/01/2024',
    },
    {
      id: '7',
      studentName: 'Đỗ Quang Huy',
      studentAvatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20male%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20casual%20smile&width=100&height=100&seq=review7&orientation=squarish',
      rating: 3,
      comment: 'Khóa học ổn, nhưng tôi cảm thấy một số phần hơi nhanh. Nếu có thể giải thích chậm hơn một chút sẽ tốt hơn cho người mới bắt đầu.',
      course: 'Python cho Data Science',
      date: '09/01/2024',
    },
    {
      id: '8',
      studentName: 'Bùi Thị Lan',
      studentAvatar: 'https://readdy.ai/api/search-image?query=professional%20vietnamese%20female%20student%20portrait%20with%20clean%20white%20background%20modern%20style%20gentle%20smile&width=100&height=100&seq=review8&orientation=squarish',
      rating: 5,
      comment: 'Khóa học xuất sắc! Tôi đã áp dụng được ngay những kiến thức học được vào chiến dịch marketing của công ty và đạt kết quả tốt. Rất cảm ơn!',
      course: 'Digital Marketing 2024',
      date: '08/01/2024',
    },
  ];

  const courses = ['all', ...Array.from(new Set(mockReviews.map(r => r.course)))];

  const filteredReviews = mockReviews.filter(review => {
    const matchesRating = filterRating === 'all' || review.rating === parseInt(filterRating);
    const matchesCourse = filterCourse === 'all' || review.course === filterCourse;
    return matchesRating && matchesCourse;
  });

  const averageRating = (mockReviews.reduce((sum, r) => sum + r.rating, 0) / mockReviews.length).toFixed(1);
  const ratingCounts = [5, 4, 3, 2, 1].map(rating => 
    mockReviews.filter(r => r.rating === rating).length
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Đánh giá</h1>
        <p className="text-gray-600">Xem phản hồi từ học viên của bạn</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900 mb-2">{averageRating}</div>
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, index) => (
                <i
                  key={index}
                  className={`ri-star-fill text-2xl ${
                    index < Math.round(parseFloat(averageRating)) ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <div className="text-sm text-gray-600">{mockReviews.length} đánh giá</div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((rating, index) => (
              <div key={rating} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-20">
                  <span className="text-sm font-medium text-gray-700">{rating}</span>
                  <i className="ri-star-fill text-yellow-400"></i>
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all"
                    style={{ width: `${(ratingCounts[index] / mockReviews.length) * 100}%` }}
                  />
                </div>
                <div className="text-sm font-medium text-gray-700 w-12 text-right">
                  {ratingCounts[index]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <select
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm bg-white pr-8"
          >
            <option value="all">Tất cả đánh giá</option>
            <option value="5">5 sao</option>
            <option value="4">4 sao</option>
            <option value="3">3 sao</option>
            <option value="2">2 sao</option>
            <option value="1">1 sao</option>
          </select>
          <select
            value={filterCourse}
            onChange={(e) => setFilterCourse(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm bg-white pr-8"
          >
            <option value="all">Tất cả khóa học</option>
            {courses.slice(1).map((course) => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredReviews.length > 0 ? (
          filteredReviews.map((review) => (
            <ReviewItem key={review.id} review={review} />
          ))
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <i className="ri-star-line text-5xl text-gray-300 mb-3"></i>
            <p className="text-lg font-medium text-gray-500">Không tìm thấy đánh giá</p>
            <p className="text-sm text-gray-400">Thử thay đổi bộ lọc để xem thêm đánh giá</p>
          </div>
        )}
      </div>
    </div>
  );
}
