import { useNavigate } from 'react-router';
import { Smartphone, ArrowLeft, Calendar, Clock, User, ArrowRight } from 'lucide-react';

export function BlogPage() {
  const navigate = useNavigate();

  const blogPosts = [
    {
      id: 1,
      title: "كيف تختار شريك التطوير المناسب لمشروعك التقني",
      excerpt: "دليل شامل لاختيار أفضل شركة تطوير برمجيات لمشروعك، مع التركيز على معايير الجودة والخبرة والاحترافية في التنفيذ.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop",
      date: "2025-01-15",
      readTime: "10 دقائق",
      author: "فريق Hoska Dev"
    },
    {
      id: 2,
      title: "أفضل الممارسات في تطوير تطبيقات الهاتف المحمول الحديثة",
      excerpt: "تعرف على أحدث التقنيات والأدوات التي نستخدمها في Hoska Dev لبناء تطبيقات موبايل عالية الأداء وسهلة الاستخدام.",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=500&fit=crop",
      date: "2025-01-20",
      readTime: "12 دقيقة",
      author: "فريق Hoska Dev"
    },
    {
      id: 3,
      title: "التحول الرقمي: كيف تنقل مشروعك إلى العصر الحديث",
      excerpt: "استراتيجيات عملية للتحول الرقمي الناجح وكيف ساعدت Hoska Dev مئات الشركات في رحلة التطور التقني.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
      date: "2025-01-25",
      readTime: "15 دقيقة",
      author: "فريق Hoska Dev"
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-2xl flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#6d898c] to-[#5a7275]">BENKIMA</h1>
                <p className="text-xs text-gray-600">تصليح هاتفك في منزلك</p>
              </div>
            </button>
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-700 hover:text-[#6d898c] font-medium transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              العودة للرئيسية
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-b from-[#6d898c]/5 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
            مدونة <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6d898c] to-[#5a7275]">BENKIMA</span>
          </h1>
          <p className="text-xl text-gray-600">أحدث المقالات في عالم التطوير والتقنية</p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-1 gap-8">
            {blogPosts.map((post) => (
              <article 
                key={post.id}
                className="group bg-white rounded-3xl overflow-hidden border-2 border-gray-100 hover:border-[#6d898c]/30 hover:shadow-2xl transition-all cursor-pointer"
                onClick={() => navigate(`/blog/${post.id}`)}
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative overflow-hidden h-64 md:h-auto">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                  <div className="p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#6d898c]" />
                          <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#6d898c]" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 group-hover:text-[#6d898c] transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <User className="w-4 h-4 text-[#6d898c]" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#6d898c] font-bold group-hover:gap-4 transition-all">
                        اقرأ المزيد
                        <ArrowLeft className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#6d898c] to-[#5a7275] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6">هل تحتاج خدمة تصليح هاتف؟</h2>
          <p className="text-xl mb-8 opacity-90">احجز الآن واحصل على خدمة سريعة واحترافية</p>
          <button 
            onClick={() => navigate('/login')}
            className="bg-white text-[#6d898c] px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all inline-flex items-center gap-2"
          >
            <Smartphone className="w-5 h-5" />
            احجز الآن
          </button>
        </div>
      </section>
    </div>
  );
}
