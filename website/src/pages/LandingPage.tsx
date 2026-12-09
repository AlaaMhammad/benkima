import { useNavigate } from 'react-router';
import { Smartphone, Shield, Clock, Star, Download, Mail, Phone, MapPin, Send, ArrowLeft, Facebook, Twitter, Instagram, Linkedin, CheckCircle, Zap, Users, Award } from 'lucide-react';
import { useState } from 'react';

export function LandingPage() {
  const navigate = useNavigate();
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setContactForm({ name: '', email: '', phone: '', message: '' });
      setFormSubmitted(false);
    }, 3000);
  };

  const testimonials = [
    {
      name: "محمد العمري",
      role: "مستخدم منذ 6 أشهر",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      rating: 5,
      text: "خدمة ممتازة! تم تصليح شاشة هاتفي في المنزل خلال ساعة واحدة. الفني كان محترف جداً والسعر معقول."
    },
    {
      name: "فاطمة الزهراني",
      role: "مستخدمة منذ سنة",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      rating: 5,
      text: "أفضل تطبيق لتصليح الهواتف! لا حاجة للذهاب إلى المحل، الخدمة تأتي إليك. سريع وموثوق."
    },
    {
      name: "خالد السعيد",
      role: "مستخدم منذ 3 أشهر",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      rating: 5,
      text: "تجربة رائعة من البداية للنهاية. استبدلت بطارية هاتفي والآن يعمل كأنه جديد. شكراً BENKIMA!"
    },
    {
      name: "نورة الحربي",
      role: "مستخدمة منذ 4 أشهر",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      rating: 5,
      text: "احترافية عالية في التعامل. هاتفي سقط في الماء وتم إصلاحه بنجاح. أنصح الجميع بهذا التطبيق."
    }
  ];

  const features = [
    {
      icon: Clock,
      title: "خدمة سريعة",
      description: "نصلك في أقل من ساعة من وقت الطلب"
    },
    {
      icon: Shield,
      title: "ضمان الجودة",
      description: "ضمان 6 أشهر على جميع أعمال التصليح"
    },
    {
      icon: Star,
      title: "فنيون محترفون",
      description: "فريق مدرب وذو خبرة عالية"
    },
    {
      icon: Zap,
      title: "أسعار تنافسية",
      description: "أفضل الأسعار في السوق"
    },
    {
      icon: Users,
      title: "خدمة عملاء 24/7",
      description: "دعم فني متواصل على مدار الساعة"
    },
    {
      icon: Award,
      title: "قطع غيار أصلية",
      description: "نستخدم قطع غيار أصلية 100%"
    }
  ];

  const services = [
    { name: "تصليح الشاشة", price: "من 150 ريال" },
    { name: "تغيير البطارية", price: "من 100 ريال" },
    { name: "معالجة أضرار الماء", price: "من 200 ريال" },
    { name: "إصلاح الكاميرا", price: "من 120 ريال" },
    { name: "تصليح السماعات", price: "من 80 ريال" },
    { name: "إصلاح زر الباور", price: "من 90 ريال" }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-2xl flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#6d898c] to-[#5a7275]">BENKIMA</h1>
                <p className="text-xs text-gray-600">تصليح هاتفك في منزلك</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-700 hover:text-[#6d898c] font-medium transition-colors">الخدمات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#6d898c] font-medium transition-colors">آراء العملاء</a>
              <a href="#download" className="text-gray-700 hover:text-[#6d898c] font-medium transition-colors">التحميل</a>
              <button 
                onClick={() => navigate('/blog')}
                className="text-gray-700 hover:text-[#6d898c] font-medium transition-colors"
              >
                المدونة
              </button>
              <a href="#contact" className="text-gray-700 hover:text-[#6d898c] font-medium transition-colors">اتصل بنا</a>
              <button 
                onClick={() => navigate('/login')}
                className="bg-gradient-to-r from-[#6d898c] to-[#5a7275] text-white px-6 py-2.5 rounded-xl font-bold hover:shadow-lg transition-all"
              >
                تسجيل الدخول
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-[#6d898c]/5 to-white relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#6d898c]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#6d898c]/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="inline-block bg-[#6d898c]/10 text-[#6d898c] px-4 py-2 rounded-full text-sm font-bold mb-6">
              🎉 أكثر من 10,000 عملية تصليح ناجحة
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
              تصليح هاتفك<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6d898c] to-[#5a7275]">
                في منزلك 📱
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              لا داعي للانتظار في المحلات! احجز موعد تصليح هاتفك وسيأتي الفني المحترف إلى موقعك في أقل من ساعة.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('/login')}
                className="bg-gradient-to-r from-[#6d898c] to-[#5a7275] text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <Smartphone className="w-5 h-5" />
                احجز الآن
              </button>
              <a 
                href="#download"
                className="bg-white border-2 border-[#6d898c] text-[#6d898c] px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#6d898c]/5 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                حمّل التطبيق
              </a>
            </div>
            <div className="mt-12 flex items-center gap-8">
              <div>
                <div className="text-3xl font-black text-[#6d898c]">10K+</div>
                <div className="text-sm text-gray-600">عملية تصليح</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl font-black text-[#6d898c]">4.9</div>
                <div className="text-sm text-gray-600">تقييم العملاء</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl font-black text-[#6d898c]">24/7</div>
                <div className="text-sm text-gray-600">خدمة متواصلة</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#6d898c]/20 to-[#5a7275]/20 rounded-3xl blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&h=800&fit=crop" 
              alt="Phone Repair" 
              className="relative rounded-3xl shadow-2xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">لماذا BENKIMA؟</h2>
            <p className="text-xl text-gray-600">نقدم أفضل خدمة تصليح هواتف في المملكة</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-[#6d898c]/5 p-8 rounded-3xl border-2 border-gray-100 hover:border-[#6d898c]/30 transition-all hover:shadow-xl group">
                <div className="w-16 h-16 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-[#6d898c]/5 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">خدماتنا</h2>
            <p className="text-xl text-gray-600">نصلح جميع أنواع مشاكل الهواتف</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl border-2 border-gray-100 hover:border-[#6d898c] transition-all hover:shadow-lg flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-[#6d898c]" />
                  <span className="font-bold text-gray-900">{service.name}</span>
                </div>
                <span className="text-[#6d898c] font-bold">{service.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">ثقة آلاف العملاء في خدماتنا</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-[#6d898c]/5 p-6 rounded-3xl border-2 border-gray-100 hover:shadow-xl transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-xs text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-br from-[#6d898c] to-[#5a7275] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Smartphone className="w-20 h-20 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-black mb-6">حمّل التطبيق الآن</h2>
          <p className="text-xl mb-12 opacity-90">متوفر على جميع الأجهزة - ابدأ رحلتك مع BENKIMA اليوم</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-black text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-900 transition-all flex items-center justify-center gap-3">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <div className="text-xs opacity-75">حمّل من</div>
                <div className="text-lg font-black">App Store</div>
              </div>
            </button>
            <button className="bg-black text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-900 transition-all flex items-center justify-center gap-3">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <div className="text-xs opacity-75">حمّل من</div>
                <div className="text-lg font-black">Google Play</div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">تواصل معنا</h2>
            <p className="text-xl text-gray-600 mb-8">نحن هنا للإجابة على جميع استفساراتك</p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#6d898c]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#6d898c]" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">الهاتف</h4>
                  <p className="text-gray-600" dir="ltr">+966 50 123 4567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#6d898c]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#6d898c]" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">البريد الإلكتروني</h4>
                  <p className="text-gray-600">info@benkima.shop</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#6d898c]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#6d898c]" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">العنوان</h4>
                  <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-bold text-gray-900 mb-4">تابعنا على</h4>
              <div className="flex gap-3">
                <a href="#" className="w-12 h-12 bg-[#6d898c]/10 rounded-xl flex items-center justify-center hover:bg-[#6d898c] hover:text-white transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 bg-[#6d898c]/10 rounded-xl flex items-center justify-center hover:bg-[#6d898c] hover:text-white transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 bg-[#6d898c]/10 rounded-xl flex items-center justify-center hover:bg-[#6d898c] hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 bg-[#6d898c]/10 rounded-xl flex items-center justify-center hover:bg-[#6d898c] hover:text-white transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div>
            {formSubmitted ? (
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-3xl text-center border-2 border-green-200">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-green-900 mb-2">تم إرسال رسالتك بنجاح!</h3>
                <p className="text-green-700">سنتواصل معك قريباً</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="bg-gradient-to-br from-[#6d898c]/5 to-white p-8 rounded-3xl border-2 border-gray-100">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">الاسم</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#6d898c] focus:outline-none transition-all"
                      placeholder="اسمك الكامل"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">البريد الإلكتروني</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#6d898c] focus:outline-none transition-all"
                      placeholder="example@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">رقم الهاتف</label>
                    <input
                      type="tel"
                      required
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#6d898c] focus:outline-none transition-all"
                      placeholder="+966 50 123 4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">الرسالة</label>
                    <textarea
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#6d898c] focus:outline-none transition-all resize-none"
                      placeholder="كيف يمكننا مساعدتك؟"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#6d898c] to-[#5a7275] text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    إرسال الرسالة
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-2xl flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-black">BENKIMA</h3>
              </div>
              <p className="text-gray-400">تصليح هاتفك في منزلك بكل سهولة واحترافية</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-[#6d898c] transition-colors">الخدمات</a></li>
                <li><a href="#testimonials" className="hover:text-[#6d898c] transition-colors">آراء العملاء</a></li>
                <li><button onClick={() => navigate('/blog')} className="hover:text-[#6d898c] transition-colors">المدونة</button></li>
                <li><a href="#contact" className="hover:text-[#6d898c] transition-colors">اتصل بنا</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">الدعم</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => navigate('/terms')} className="hover:text-[#6d898c] transition-colors">الشروط والأحكام</button></li>
                <li><button onClick={() => navigate('/privacy')} className="hover:text-[#6d898c] transition-colors">سياسة الخصوصية</button></li>
                <li><a href="#" className="hover:text-[#6d898c] transition-colors">الأسئلة الشائعة</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">تطوير بواسطة</h4>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#6d898c] hover:text-[#5a7275] transition-colors font-bold"
              >
                <Laptop className="w-5 h-5" />
                Hoska Dev
              </a>
              <p className="text-gray-400 text-sm mt-2">شركة تطوير برمجيات رائدة</p>
              <div className="flex gap-2 mt-4">
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#6d898c] transition-all"
                >
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2025 BENKIMA. جميع الحقوق محفوظة. تطوير بواسطة <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#6d898c] hover:underline">Hoska Dev</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Missing icons import
import { Laptop, Globe } from 'lucide-react';
