'use client';

import InstructorSidebar from './components/InstructorSidebar';
import InstructorHeader from './components/InstructorHeader';

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      <InstructorSidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <InstructorHeader />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}