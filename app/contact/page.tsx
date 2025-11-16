
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong vòng 24 giờ.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: 'ri-mail-line',
      title: 'Email',
      content: 'support@kynang.online',
      description: 'Gửi email cho chúng tôi bất cứ lúc nào'
    },
    {
      icon: 'ri-phone-line',
      title: 'Hotline',
      content: '1900 1234',
      description: 'Hỗ trợ 24/7 cho học viên'
    },
    {
      icon: 'ri-map-pin-line',
      title: 'Địa chỉ',
      content: '123 Đường ABC, Quận 1, TP.HCM',
      description: 'Văn phòng chính tại Hồ Chí Minh'
    },
    {
      icon: 'ri-time-line',
      title: 'Giờ làm việc',
      content: 'T2 - T6: 8:00 - 18:00',
      description: 'Thứ 7: 8:00 - 12:00'
    }
  ];

  const faqs = [
    {
      question: 'Làm thế nào để đăng ký khóa học?',
      answer: 'Bạn có thể đăng ký khóa học bằng cách tạo tài khoản, chọn khóa học mong muốn và thanh toán trực tuyến. Sau khi thanh toán thành công, bạn sẽ có quyền truy cập ngay lập tức.'
    },
    {
      question: 'Tôi có thể học offline không?',
      answer: 'Hiện tại tất cả khóa học đều được thiết kế để học trực tuyến. Tuy nhiên, bạn có thể tải xuống tài liệu và xem video khi có kết nối internet.'
    },
    {
      question: 'Chính sách hoàn tiền như thế nào?',
      answer: 'Chúng tôi có chính sách hoàn tiền 100% trong vòng 7 ngày đầu tiên nếu bạn không hài lòng với khóa học, với điều kiện chưa hoàn thành quá 20% nội dung.'
    },
    {
      question: 'Tôi có được hỗ trợ khi học không?',
      answer: 'Có, bạn sẽ được hỗ trợ qua diễn đàn Q&A, email và chat trực tuyến. Các giảng viên và đội ngũ hỗ trợ sẽ trả lời câu hỏi trong vòng 24 giờ.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-['Pacifico'] text-[#188FC5]">
                LEARN.KYNANG.ONLINE
              </Link>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/courses" className="text-gray-700 hover:text-[#188FC5] transition-colors">
                Khóa học
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-[#188FC5] transition-colors">
                Giới thiệu
              </Link>
              <Link href="/pricing" className="text-gray-700 hover:text-[#188FC5] transition-colors">
                Gói học viên
              </Link>
              <Link href="/contact" className="text-[#188FC5] font-medium">
                Liên hệ
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-gray-700 hover:text-[#188FC5] transition-colors">
                Đăng nhập
              </Link>
              <Link href="/register" className="bg-[#188FC5] text-white px-4 py-2 rounded-lg hover:bg-[#5CB9DF] transition-colors whitespace-nowrap">
                Đăng ký
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#188FC5] to-[#5CB9DF] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Liên hệ với chúng tôi</h1>
          <p className="text-xl text-blue-100">
            Chúng tôi luôn sẵn sàng hỗ trợ bạn trong hành trình học tập
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Gửi tin nhắn cho chúng tôi</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#188FC5] focus:border-transparent"
                      placeholder="Nhập họ và tên của bạn"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#188FC5] focus:border-transparent"
                      placeholder="Nhập email của bạn"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Số điện thoại
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#188FC5] focus:border-transparent"
                      placeholder="Nhập số điện thoại"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Chủ đề *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#188FC5] focus:border-transparent pr-8"
                    >
                      <option value="">Chọn chủ đề</option>
                      <option value="course-inquiry">Tư vấn khóa học</option>
                      <option value="technical-support">Hỗ trợ kỹ thuật</option>
                      <option value="payment-issue">Vấn đề thanh toán</option>
                      <option value="partnership">Hợp tác kinh doanh</option>
                      <option value="feedback">Góp ý và phản hồi</option>
                      <option value="other">Khác</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Nội dung tin nhắn *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#188FC5] focus:border-transparent resize-none"
                    placeholder="Nhập nội dung tin nhắn của bạn..."
                  />
                  <div className="text-right text-sm text-gray-500 mt-1">
                    {formData.message.length}/500 ký tự
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#188FC5] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#5CB9DF] transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <i className="ri-loader-4-line animate-spin mr-2"></i>
                      Đang gửi...
                    </span>
                  ) : (
                    'Gửi tin nhắn'
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Thông tin liên hệ</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#188FC5] rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className={`${info.icon} text-white text-xl`}></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{info.title}</h4>
                      <p className="text-[#188FC5] font-medium">{info.content}</p>
                      <p className="text-gray-600 text-sm">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#188FC5] to-[#5CB9DF] rounded-xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Cần hỗ trợ ngay?</h3>
              <p className="text-blue-100 mb-6">
                Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giúp đỡ bạn 24/7
              </p>
              <div className="space-y-3">
                <a href="tel:19001234" className="flex items-center space-x-3 text-white hover:text-blue-100 transition-colors">
                  <i className="ri-phone-line"></i>
                  <span>Gọi ngay: 1900 1234</span>
                </a>
                <a href="mailto:support@kynang.online" className="flex items-center space-x-3 text-white hover:text-blue-100 transition-colors">
                  <i className="ri-mail-line"></i>
                  <span>Email: support@kynang.online</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <section className="mt-16">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-8 border-b">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Vị trí văn phòng</h2>
              <p className="text-gray-600">Ghé thăm văn phòng chính của chúng tôi tại TP.HCM</p>
            </div>
            <div className="h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4326002567447!2d106.69312631533414!3d10.776530192318146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4b3330bcc9%3A0x2b6c6b8c6b8c6b8c!2zVGjDoG5oIHBo4buRIEjhu5MgQ2jDrSBNaW5o!5e0!3m2!1svi!2s!4v1234567890123!5m2!1svi!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vị trí văn phòng LEARN.KYNANG.ONLINE"
              />
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Câu hỏi thường gặp</h2>
            <p className="text-xl text-gray-600">Những câu hỏi phổ biến từ học viên</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md">
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-['Pacifico'] text-[#5CB9DF] mb-4">LEARN.KYNANG.ONLINE</h3>
              <p className="text-gray-400 mb-4">
                Nền tảng học tập trực tuyến hàng đầu Việt Nam, mang đến những khóa học chất lượng cao từ các chuyên gia.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-[#188FC5] rounded-full flex items-center justify-center hover:bg-[#5CB9DF] transition-colors">
                  <i className="ri-facebook-fill"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-[#188FC5] rounded-full flex items-center justify-center hover:bg-[#5CB9DF] transition-colors">
                  <i className="ri-youtube-fill"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-[#188FC5] rounded-full flex items-center justify-center hover:bg-[#5CB9DF] transition-colors">
                  <i className="ri-linkedin-fill"></i>
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Khóa học</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/courses" className="hover:text-white transition-colors">Công nghệ thông tin</Link></li>
                <li><Link href="/courses" className="hover:text-white transition-colors">Kinh doanh</Link></li>
                <li><Link href="/courses" className="hover:text-white transition-colors">Thiết kế</Link></li>
                <li><Link href="/courses" className="hover:text-white transition-colors">Marketing</Link></li>
                <li><Link href="/courses" className="hover:text-white transition-colors">Ngoại ngữ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Hỗ trợ</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white transition-colors">Giới thiệu</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Liên hệ</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Gói học viên</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Câu hỏi thường gặp</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Liên hệ</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <i className="ri-mail-line mr-2"></i>
                  support@kynang.online
                </li>
                <li className="flex items-center">
                  <i className="ri-phone-line mr-2"></i>
                  1900 1234
                </li>
                <li className="flex items-center">
                  <i className="ri-map-pin-line mr-2"></i>
                  Hà Nội, Việt Nam
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">© 2024 LEARN.KYNANG.ONLINE. Tất cả quyền được bảo lưu.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Điều khoản sử dụng</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Chính sách bảo mật</a>
              <a href="https://readdy.ai/?origin=logo" className="text-gray-400 hover:text-white transition-colors">Made with Readdy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
