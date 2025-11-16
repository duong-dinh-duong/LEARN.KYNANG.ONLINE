import { Suspense } from 'react';
import LearningCourseContent from './LearningCourseContent';

export async function generateStaticParams() {
  return [
    { courseId: '1' },
    { courseId: '2' },
    { courseId: '3' },
  ];
}

export default function LearningCoursePage({ params }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LearningCourseContent courseId={params.courseId} />
    </Suspense>
  );
}
