
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300" suppressHydrationWarning={true}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="font-['Pacifico'] text-2xl text-teal-400">
              EduLearn
            </Link>
            <p className="mt-4 text-sm">
              Nền tảng học trực tuyến hàng đầu Việt Nam với hàng nghìn khóa học chất lượng cao.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Khóa học</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/courses" className="hover:text-teal-400 transition-colors cursor-pointer">Tất cả khóa học</Link></li>
              <li><Link href="/courses?category=cntt" className="hover:text-teal-400 transition-colors cursor-pointer">CNTT</Link></li>
              <li><Link href="/courses?category=marketing" className="hover:text-teal-400 transition-colors cursor-pointer">Marketing</Link></li>
              <li><Link href="/courses?category=kinh-doanh" className="hover:text-teal-400 transition-colors cursor-pointer">Kinh doanh</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Về chúng tôi</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-teal-400 transition-colors cursor-pointer">Giới thiệu</Link></li>
              <li><Link href="/contact" className="hover:text-teal-400 transition-colors cursor-pointer">Liên hệ</Link></li>
              <li><Link href="/terms" className="hover:text-teal-400 transition-colors cursor-pointer">Điều khoản</Link></li>
              <li><Link href="/privacy" className="hover:text-teal-400 transition-colors cursor-pointer">Chính sách</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Kết nối</h3>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-teal-600 transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-xl"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-teal-600 transition-colors cursor-pointer">
                <i className="ri-youtube-fill text-xl"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-teal-600 transition-colors cursor-pointer">
                <i className="ri-instagram-fill text-xl"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-teal-600 transition-colors cursor-pointer">
                <i className="ri-linkedin-fill text-xl"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2024 EduLearn. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Link href="https://readdy.ai/?origin=logo" target="_blank" className="hover:text-teal-400 transition-colors cursor-pointer">
              Made with Readdy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
