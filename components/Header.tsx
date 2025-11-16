
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-200 rounded-lg animate-pulse"></div>
              <div className="w-24 h-6 bg-gray-200 rounded ml-2 animate-pulse"></div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <div className="w-16 h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-16 h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-16 h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-16 h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-16 h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-16 h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-20 h-8 bg-gray-200 rounded animate-pulse"></div>
            </div>
            <div className="md:hidden">
              <div className="w-6 h-6 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-100" suppressHydrationWarning={true}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                <i className="ri-graduation-cap-line text-white text-lg"></i>
              </div>
              <span className="font-['Pacifico'] text-xl text-gray-900">EduLearn</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-teal-600 transition-colors whitespace-nowrap cursor-pointer">
              Home
            </Link>
            <Link href="/courses" className="text-gray-700 hover:text-teal-600 transition-colors whitespace-nowrap cursor-pointer">
              Courses
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-teal-600 transition-colors whitespace-nowrap cursor-pointer">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-teal-600 transition-colors whitespace-nowrap cursor-pointer">
              Contact
            </Link>
            <Link href="/dashboard" className="text-gray-700 hover:text-teal-600 transition-colors whitespace-nowrap cursor-pointer">
              Dashboard
            </Link>
            <Link href="/profile" className="text-gray-700 hover:text-teal-600 transition-colors whitespace-nowrap cursor-pointer">
              Profile
            </Link>
            <Link href="/login" className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap cursor-pointer">
              Sign In
            </Link>
          </nav>

          <button
            className="md:hidden w-6 h-6 flex items-center justify-center cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            suppressHydrationWarning={true}
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
          </button>
        </div>

        <div 
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            isMenuOpen ? 'max-h-96 py-4 border-t border-gray-100' : 'max-h-0'
          }`}
          suppressHydrationWarning={true}
        >
          <div className="flex flex-col space-y-4">
            <Link href="/" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">
              Home
            </Link>
            <Link href="/courses" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">
              Courses
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">
              Contact
            </Link>
            <Link href="/dashboard" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">
              Dashboard
            </Link>
            <Link href="/profile" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">
              Profile
            </Link>
            <Link href="/login" className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors text-center cursor-pointer">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
