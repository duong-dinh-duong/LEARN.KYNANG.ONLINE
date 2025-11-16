
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Free',
      description: 'Dành cho người mới bắt đầu',
      monthlyPrice: 0,
      yearlyPrice: 0,
      features: [
        'Truy cập 5 khóa học miễn phí',
        'Video chất lượng cơ bản',
        'Tài liệu học tập cơ bản',
        'Hỗ trợ qua email',
        'Chứng chỉ hoàn thành cơ bản'
      ],
      limitations: [
        'Không truy cập khóa học premium',
        'Không có mentor 1-1',
        'Không có nhóm học tập riêng'
      ],
      buttonText: 'Bắt đầu miễn phí',
      buttonStyle: 'border border-[#188FC5] text-[#188FC5] hover:bg-[#188FC5] hover:text-white',
      popular: false
    },
    {
      name: 'Pro',
      description: 'Dành cho học viên nghiêm túc',
      monthlyPrice: 299000,
      yearlyPrice: 2990000,
      features: [
        'Truy cập tất cả 120+ khóa học',
        'Video chất lượng HD',
        'Tài liệu và source code đầy đủ',
        'Hỗ trợ ưu tiên 24/7',
        'Chứng chỉ được công nhận',
        'Truy cập nhóm học tập',
        'Webinar hàng tháng',
        'Tải xuống để học offline'
      ],
      limitations: [
        'Không có mentor cá nhân'
      ],
      buttonText: 'Chọn gói Pro',
      buttonStyle: 'bg-[#188FC5] text-white hover:bg-[#5CB9DF]',
      popular: true
    },
    {
      name: 'Mentor Access',
      description: 'Dành cho chuyên gia và doanh nghiệp',
      monthlyPrice: 599000,
      yearlyPrice: 5990000,
      features: [
        'Tất cả tính năng gói Pro',
        'Mentor 1-1 cá nhân hóa',
        'Review code và dự án',
        'Lộ trình học tập cá nhân',
        'Ưu tiên hỗ trợ tức thì',
        'Truy cập sớm khóa học mới',
        'Nhóm học tập VIP',
        'Chứng chỉ chuyên nghiệp',
        'Career coaching',
        'Networking events'
      ],
      limitations: [],
      buttonText: 'Chọn gói Mentor',
      buttonStyle: 'bg-gradient-to-r from-[#188FC5] to-[#5CB9DF] text-white hover:from-[#5CB9DF] hover:to-[#188FC5]',
      popular: false
    }
  ];

  const faqs = [
    {
      question: 'Tôi có thể thay đổi gói đăng ký bất cứ lúc nào không?',
      answer: 'Có, bạn có thể nâng cấp hoặc hạ cấp gói đăng ký bất cứ lúc nào. Khi nâng cấp, bạn sẽ được tính phí theo tỷ lệ thời gian còn lại. Khi hạ cấp, thay đổi sẽ có hiệu lực từ chu kỳ thanh toán tiếp theo.'
    },
    {
      question: 'Chính sách hoàn tiền như thế nào?',
      answer: 'Chúng tôi có chính sách hoàn tiền 100% trong vòng 7 ngày đầu tiên cho tất cả các gói trả phí. Sau thời gian này, bạn có thể hủy đăng ký bất cứ lúc nào mà không bị tính phí cho chu kỳ tiếp theo.'
    },
    {
      question: 'Gói Mentor Access bao gồm những gì?',
      answer: 'Gói Mentor Access bao gồm tất cả tính năng của gói Pro, cộng với mentor cá nhân 1-1, review code/dự án, lộ trình học tập cá nhân hóa, và nhiều quyền lợi độc quyền khác.'
    },
    {
      question: 'Tôi có thể chia sẻ tài khoản với người khác không?',
      answer: 'Mỗi tài khoản chỉ dành cho một người sử dụng. Việc chia sẻ tài khoản vi phạm điều khoản sử dụng và có thể dẫn đến việc khóa tài khoản.'
    },
    {
      question: 'Chứng chỉ có được công nhận không?',
      answer: 'Chứng chỉ từ LEARN.KYNANG.ONLINE được công nhận bởi nhiều doanh nghiệp và tổ chức. Đặc biệt, chứng chỉ từ các khóa học hợp tác với SEACO có giá trị cao trong ngành.'
    }
  ];

  const getPrice = (plan: typeof plans[0]) => {
    if (plan.monthlyPrice === 0) return 'Miễn phí';
    const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
    return `${price.toLocaleString()}đ`;
  };

  const getSavings = (plan: typeof plans[0]) => {
    if (plan.monthlyPrice === 0) return null;
    const monthlyTotal = plan.monthlyPrice * 12;
    const savings = monthlyTotal - plan.yearlyPrice;
    const percentage = Math.round((savings / monthlyTotal) * 100);
    return { amount: savings, percentage };
  };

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
              <Link href="/pricing" className="text-[#188FC5] font-medium">
                Gói học viên
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-[#188FC5] transition-colors">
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
          <h1 className="text-4xl font-bold mb-4">Chọn gói học viên phù hợp</h1>
          <p className="text-xl text-blue-100 mb-8">
            Đầu tư vào tương lai của bạn với các gói học tập linh hoạt
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className={`text-lg ${billingCycle === 'monthly' ? 'text-white font-semibold' : 'text-blue-200'}`}>
              Hàng tháng
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-16 h-8 bg-white/20 rounded-full transition-colors"
            >
              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${
                billingCycle === 'yearly' ? 'translate-x-9' : 'translate-x-1'
              }`} />
            </button>
            <span className={`text-lg ${billingCycle === 'yearly' ? 'text-white font-semibold' : 'text-blue-200'}`}>
              Hàng năm
            </span>
            {billingCycle === 'yearly' && (
              <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold">
                Tiết kiệm 17%
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${
                plan.popular ? 'ring-2 ring-[#188FC5] scale-105' : ''
              }`}>
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-[#188FC5] text-white text-center py-2 text-sm font-semibold">
                    Phổ biến nhất
                  </div>
                )}
                
                <div className={`p-8 ${plan.popular ? 'pt-12' : ''}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold text-[#188FC5]">
                        {getPrice(plan)}
                      </span>
                      {plan.monthlyPrice > 0 && (
                        <span className="text-gray-500 ml-2">
                          /{billingCycle === 'monthly' ? 'tháng' : 'năm'}
                        </span>
                      )}
                    </div>
                    {billingCycle === 'yearly' && plan.monthlyPrice > 0 && (
                      <div className="text-sm text-green-600 mt-1">
                        Tiết kiệm {getSavings(plan)?.amount.toLocaleString()}đ ({getSavings(plan)?.percentage}%)
                      </div>
                    )}
                  </div>

                  <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors mb-8 whitespace-nowrap ${plan.buttonStyle}`}>
                    {plan.buttonText}
                  </button>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">Tính năng bao gồm:</h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-3">
                          <i className="ri-check-line text-green-500 mt-0.5 flex-shrink-0"></i>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {plan.limitations.length > 0 && (
                      <>
                        <h4 className="font-semibold text-gray-900 mt-6">Giới hạn:</h4>
                        <ul className="space-y-3">
                          {plan.limitations.map((limitation, limitIndex) => (
                            <li key={limitIndex} className="flex items-start space-x-3">
                              <i className="ri-close-line text-red-500 mt-0.5 flex-shrink-0"></i>
                              <span className="text-gray-700">{limitation}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">So sánh chi tiết các gói</h2>
            <p className="text-xl text-gray-600">Tìm hiểu sự khác biệt giữa các gói đăng ký</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tính năng</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Free</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Pro</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Mentor Access</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { feature: 'Số lượng khóa học', free: '5 khóa học', pro: '120+ khóa học', mentor: '120+ khóa học' },
                    { feature: 'Chất lượng video', free: 'Cơ bản', pro: 'HD', mentor: 'HD + 4K' },
                    { feature: 'Tải xuống offline', free: '✗', pro: '✓', mentor: '✓' },
                    { feature: 'Chứng chỉ', free: 'Cơ bản', pro: 'Được công nhận', mentor: 'Chuyên nghiệp' },
                    { feature: 'Hỗ trợ', free: 'Email', pro: '24/7', mentor: 'Ưu tiên tức thì' },
                    { feature: 'Mentor 1-1', free: '✗', pro: '✗', mentor: '✓' },
                    { feature: 'Review code/dự án', free: '✗', pro: '✗', mentor: '✓' },
                    { feature: 'Lộ trình cá nhân', free: '✗', pro: '✗', mentor: '✓' },
                    { feature: 'Nhóm học tập', free: '✗', pro: 'Cơ bản', mentor: 'VIP' },
                    { feature: 'Webinar', free: '✗', pro: 'Hàng tháng', mentor: 'Hàng tuần' },
                    { feature: 'Career coaching', free: '✗', pro: '✗', mentor: '✓' },
                    { feature: 'Networking events', free: '✗', pro: '✗', mentor: '✓' }
                  ].map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.feature}</td>
                      <td className="px-6 py-4 text-sm text-center text-gray-700">{row.free}</td>
                      <td className="px-6 py-4 text-sm text-center text-gray-700">{row.pro}</td>
                      <td className="px-6 py-4 text-sm text-center text-gray-700">{row.mentor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Câu hỏi thường gặp</h2>
            <p className="text-xl text-gray-600">Giải đáp những thắc mắc về gói đăng ký</p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#188FC5] to-[#5CB9DF] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Bắt đầu hành trình học tập ngay hôm nay</h2>
          <p className="text-xl text-blue-100 mb-8">
            Tham gia cùng hàng nghìn học viên đã thay đổi cuộc đời thông qua việc học tập
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="bg-white text-[#188FC5] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap">
              Đăng ký miễn phí
            </Link>
            <Link href="/courses" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#188FC5] transition-colors whitespace-nowrap">
              Xem khóa học
            </Link>
          </div>
        </div>
      </section>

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
