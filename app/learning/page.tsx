import { Suspense } from 'react';
import LearningContent from './LearningContent';

export default function LearningPage() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-h-screen"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div></div>}>
      <LearningContent />
    </Suspense>
  );
}