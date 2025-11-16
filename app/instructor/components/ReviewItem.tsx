'use client';

import Image from 'next/image';

interface ReviewItemProps {
  review: {
    id: string;
    studentName: string;
    studentAvatar: string;
    rating: number;
    comment: string;
    course: string;
    date: string;
  };
}

export default function ReviewItem({ review }: ReviewItemProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Image
            src={review.studentAvatar}
            alt={review.studentName}
            width={48}
            height={48}
            className="rounded-full object-cover"
          />
          <div>
            <h4 className="font-medium text-gray-900">{review.studentName}</h4>
            <p className="text-sm text-gray-500">{review.date}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, index) => (
            <i
              key={index}
              className={`ri-star-${index < review.rating ? 'fill' : 'line'} text-lg ${
                index < review.rating ? 'text-yellow-400' : 'text-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
      <p className="text-gray-700 mb-3 leading-relaxed">{review.comment}</p>
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <i className="ri-book-line"></i>
        <span>{review.course}</span>
      </div>
    </div>
  );
}
