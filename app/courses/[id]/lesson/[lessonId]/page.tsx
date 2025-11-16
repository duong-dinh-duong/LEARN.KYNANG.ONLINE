import { Suspense } from 'react';
import LessonContent from './LessonContent';

export async function generateStaticParams() {
  return [
    { id: '1', lessonId: '1' },
    { id: '1', lessonId: '2' },
    { id: '1', lessonId: '3' },
    { id: '2', lessonId: '1' },
    { id: '2', lessonId: '2' },
    { id: '3', lessonId: '1' },
  ];
}

export default function LessonPage({ params }: { params: { id: string; lessonId: string } }) {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-h-screen"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div></div>}>
      <LessonContent courseId={params.id} lessonId={params.lessonId} />
    </Suspense>
  );
}