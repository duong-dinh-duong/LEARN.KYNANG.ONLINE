
'use client';

import Link from 'next/link';

export default function AboutPage() {
  const stats = [
    { number: '1,000+', label: 'Học viên', icon: 'ri-user-line' },
    { number: '120+', label: 'Khóa học', icon: 'ri-book-line' },
    { number: '98%', label: 'Hài lòng', icon: 'ri-heart-line' },
    { number: '24/7', label: 'Hỗ trợ', icon: 'ri-customer-service-line' }
  ];

  const team = [
    {
      name: 'Nguyễn Văn An',
      role: 'Founder & CEO',
      description: 'Chuyên gia công nghệ với 10+ năm kinh nghiệm trong phát triển phần mềm và giáo dục trực tuyến.',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20Vietnamese%20male%20CEO%20portrait%2C%20confident%20smile%2C%20business%20suit%2C%20modern%20office%20background%2C%20clean%20professional%20headshot%2C%20high%20quality%20photography&width=300&height=300&seq=ceo-avatar&orientation=squarish',
      social: {
        linkedin: '#',
        twitter: '#',
        github: '#'
      }
    },
    {
      name: 'Trần Thị Bình',
      role: 'Head of Education',
      description: 'Chuyên gia giáo dục với kinh nghiệm thiết kế chương trình học và phát triển nội dung chất lượng cao.',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20Vietnamese%20female%20education%20director%20portrait%2C%20warm%20smile%2C%20business%20attire%2C%20modern%20office%20background%2C%20clean%20professional%20headshot%2C%20high%20quality%20photography&width=300&height=300&seq=education-head-avatar&orientation=squarish',
      social: {
        linkedin: '#',
        twitter: '#',
        facebook: '#'
      }
    },
    {
      name: 'Lê Minh Cường',
      role: 'Head of Technology',
      description: 'Kiến trúc sư phần mềm senior, chuyên về xây dựng nền tảng học tập trực tuyến và trải nghiệm người dùng.',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20Vietnamese%20male%20technology%20director%20portrait%2C%20friendly%20smile%2C%20casual%20business%20attire%2C%20modern%20tech%20office%20background%2C%20clean%20professional%20headshot%2C%20high%20quality%20photography&width=300&height=300&seq=tech-head-avatar&orientation=squarish',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#'
      }
    },
    {
      name: 'Phạm Thị Hoa',
      role: 'Head of Marketing',
      description: 'Chuyên gia marketing digital với đam mê lan tỏa giá trị giáo dục và kết nối cộng đồng học tập.',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20Vietnamese%20female%20marketing%20director%20portrait%2C%20confident%20smile%2C%20modern%20business%20attire%2C%20creative%20office%20background%2C%20clean%20professional%20headshot%2C%20high%20quality%20photography&width=300&height=300&seq=marketing-head-avatar&orientation=squarish',
      social: {
        linkedin: '#',
        facebook: '#',
        instagram: '#'
      }
    }
  ];

  const values = [
    {
      icon: 'ri-lightbulb-line',
      title: 'Đổi mới sáng tạo',
      description: 'Chúng tôi không ngừng cập nhật và áp dụng những phương pháp giảng dạy tiên tiến nhất để mang lại trải nghiệm học tập tốt nhất.'
    },
    {
      icon: 'ri-heart-line',
      title: 'Tận tâm chất lượng',
      description: 'Mỗi khóa học được thiết kế tỉ mỉ với nội dung chất lượng cao, được kiểm duyệt kỹ lưỡng bởi các chuyên gia.'
    },
    {
      icon: 'ri-team-line',
      title: 'Cộng đồng học tập',
      description: 'Xây dựng môi trường học tập tích cực, nơi mọi người có thể chia sẻ kiến thức và cùng nhau phát triển.'
    },
    {
      icon: 'ri-rocket-line',
      title: 'Phát triển bền vững',
      description: 'Cam kết đồng hành cùng học viên trong suốt hành trình học tập và phát triển sự nghiệp dài hạn.'
    }
  ];

  const milestones = [
    {
      year: '2020',
      title: 'Thành lập KYNANG.ONLINE',
      description: 'Ra mắt nền tảng với 10 khóa học đầu tiên về lập trình và thiết kế.'
    },
    {
      year: '2021',
      title: 'Mở rộng danh mục',
      description: 'Bổ sung thêm các khóa học về kinh doanh, marketing và kỹ năng mềm.'
    },
    {
      year: '2022',
      title: 'Đạt 500 học viên',
      description: 'Cột mốc quan trọng với cộng đồng học viên ngày càng lớn mạnh.'
    },
    {
      year: '2023',
      title: 'Hợp tác SEACO',
      description: 'Liên kết với SEACO để mở rộng chương trình đào tạo chuyên sâu.'
    },
    {
      year: '2024',
      title: 'Vượt 1,000 học viên',
      description: 'Trở thành một trong những nền tảng học tập trực tuyến hàng đầu Việt Nam.'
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
              <Link href="/about" className="text-[#188FC5] font-medium">
                Giới thiệu
              </Link>
              <Link href="/pricing" className="text-gray-700 hover:text-[#188FC5] transition-colors">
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
      <section className="relative bg-gradient-to-br from-[#188FC5] to-[#5CB9DF] text-white py-20">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Về chúng tôi</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            LEARN.KYNANG.ONLINE được sinh ra từ niềm đam mê chia sẻ kiến thức và mong muốn 
            tạo ra một nền tảng học tập chất lượng cao, dễ tiếp cận cho mọi người Việt Nam.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Sứ mệnh của chúng tôi</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Chúng tôi tin rằng học tập là chìa khóa để mở ra những cơ hội mới trong cuộc sống. 
                Sứ mệnh của LEARN.KYNANG.ONLINE là democratize education - làm cho giáo dục chất lượng cao 
                trở nên dễ tiếp cận với mọi người, bất kể họ ở đâu, hoàn cảnh ra sao.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Chúng tôi cam kết mang đến những khóa học thực tế, cập nhật và được thiết kế 
                bởi các chuyên gia hàng đầu trong từng lĩnh vực, giúp học viên không chỉ học được 
                kiến thức mà còn có thể áp dụng ngay vào công việc và cuộc sống.
              </p>
              <div className="flex space-x-4">
                <Link href="/courses" className="bg-[#188FC5] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#5CB9DF] transition-colors whitespace-nowrap">
                  Khám phá khóa học
                </Link>
                <Link href="/contact" className="border border-[#188FC5] text-[#188FC5] px-6 py-3 rounded-lg font-semibold hover:bg-[#188FC5] hover:text-white transition-colors whitespace-nowrap">
                  Liên hệ với chúng tôi
                </Link>
              </div>
            </div>
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Modern%20online%20education%20mission%20illustration%20with%20diverse%20students%20learning%20on%20laptops%20and%20tablets%2C%20global%20connectivity%2C%20knowledge%20sharing%2C%20blue%20gradient%20background%2C%20professional%20educational%20design%2C%20inspiring%20and%20motivational%20style&width=600&height=400&seq=mission-image&orientation=landscape"
                alt="Sứ mệnh giáo dục"
                className="w-full h-auto rounded-lg shadow-lg object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Những con số ấn tượng</h2>
            <p className="text-xl text-gray-600">Thành tựu chúng tôi đạt được cùng cộng đồng học viên</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-8 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-[#188FC5] rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${stat.icon} text-2xl text-white`}></i>
                </div>
                <div className="text-3xl font-bold text-[#188FC5] mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Giá trị cốt lõi</h2>
            <p className="text-xl text-gray-600">Những nguyên tắc định hướng mọi hoạt động của chúng tôi</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#188FC5] to-[#5CB9DF] rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${value.icon} text-2xl text-white`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Đội ngũ lãnh đạo</h2>
            <p className="text-xl text-gray-600">Những người đứng sau thành công của LEARN.KYNANG.ONLINE</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
                <img 
                  src={member.avatar}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover object-top"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-[#188FC5] font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{member.description}</p>
                <div className="flex justify-center space-x-3">
                  {Object.entries(member.social).map(([platform, url]) => (
                    <a 
                      key={platform}
                      href={url}
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#188FC5] hover:text-white transition-colors"
                    >
                      <i className={`ri-${platform}-line text-sm`}></i>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Hành trình phát triển</h2>
            <p className="text-xl text-gray-600">Những cột mốc quan trọng trong quá trình xây dựng nền tảng</p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-[#188FC5]"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-lg p-6 shadow-md">
                      <div className="text-2xl font-bold text-[#188FC5] mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-[#188FC5] rounded-full border-4 border-white shadow-md"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="py-16 bg-gradient-to-r from-[#188FC5] to-[#5CB9DF] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Đối tác chiến lược</h2>
              <p className="text-xl text-blue-100 mb-6 leading-relaxed">
                Chúng tôi tự hào hợp tác với SEACO - tổ chức giáo dục uy tín, 
                để mang đến những chương trình đào tạo chuyên sâu và chứng chỉ 
                được công nhận rộng rãi trong ngành.
              </p>
              <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                Sự kết hợp giữa công nghệ hiện đại của KYNANG.ONLINE và 
                kinh nghiệm giáo dục sâu rộng của SEACO tạo nên một hệ sinh thái 
                học tập hoàn chỉnh và chất lượng cao.
              </p>
              <Link href="/courses" className="bg-white text-[#188FC5] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap">
                Khám phá chương trình SEACO
              </Link>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-xl p-8 backdrop-blur-sm">
                <div className="text-6xl font-['Pacifico'] text-white mb-4">SEACO</div>
                <p className="text-blue-100 text-lg">
                  Southeast Asian Center for Online Learning
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold">15+</div>
                    <div className="text-sm text-blue-200">Năm kinh nghiệm</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">50+</div>
                    <div className="text-sm text-blue-200">Chương trình đào tạo</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Sẵn sàng bắt đầu hành trình học tập?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Tham gia cùng hàng nghìn học viên đã tin tưởng và lựa chọn LEARN.KYNANG.ONLINE 
            để phát triển kỹ năng và thay đổi cuộc đời.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/courses" className="bg-[#188FC5] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#5CB9DF] transition-colors whitespace-nowrap">
              Khám phá khóa học
            </Link>
            <Link href="/contact" className="border border-[#188FC5] text-[#188FC5] px-8 py-3 rounded-lg font-semibold hover:bg-[#188FC5] hover:text-white transition-colors whitespace-nowrap">
              Liên hệ tư vấn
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
