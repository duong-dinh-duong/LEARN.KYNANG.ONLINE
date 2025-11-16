
import { Suspense } from 'react';
import CourseEditContent from './CourseEditContent';

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
  ];
}

export default function CourseEditPage({ params }: { params: { id: string } }) {
  return (
    <Suspense fallback={<div className="p-6">Đang tải...</div>}>
      <CourseEditContent courseId={params.id} />
    </Suspense>
  );
}
