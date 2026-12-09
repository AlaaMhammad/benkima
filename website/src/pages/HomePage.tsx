import { Link } from "react-router";
import { Smartphone, Star, TrendingUp, Award, Battery, ChevronLeft, Settings, Droplets, User, Sparkles, MapPin, Clock, Shield, Plug, Zap } from "lucide-react";
import { getCurrentUser } from "../utils/auth";

export function HomePage() {
  const user = getCurrentUser();

  const services = [
    {
      id: "screen-repair",
      icon: Smartphone,
      title: "تصليح الشاشة",
      desc: "إصلاح الشاشات المكسورة",
      price: "150",
      color: "from-[#6d898c] to-[#5a7275]",
      bgColor: "bg-[#6d898c]/10",
      iconColor: "text-[#6d898c]",
      priceColor: "text-[#6d898c]"
    },
    {
      id: "battery-replacement",
      icon: Battery,
      title: "تغيير البطارية",
      desc: "بطارية أصلية جديدة",
      price: "100",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-600",
      priceColor: "text-emerald-600"
    },
    {
      id: "water-damage",
      icon: Droplets,
      title: "معالجة الماء",
      desc: "إصلاح أضرار الماء",
      price: "200",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      priceColor: "text-blue-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-[#6d898c]/5 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#6d898c] via-[#5f7e81] to-[#5a7275] text-white relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        
        <div className="max-w-md mx-auto px-4 py-6 relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-white/90 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6 hover:rotate-0 transition-transform">
                <Smartphone className="w-8 h-8 text-[#6d898c]" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-2xl font-black">BENKIMA</h1>
                <p className="text-[#a8c4c7] text-xs font-medium">تصليح الهواتف 📱</p>
              </div>
            </div>
            <Link to="/profile" className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-white/30 transition-all transform hover:scale-105">
              <User className="w-6 h-6 text-white" />
            </Link>
          </div>

          <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-5 border border-white/20 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#a8c4c7] text-sm mb-1 flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  مرحباً،
                </p>
                <p className="text-2xl font-bold">{user?.name}</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl flex items-center justify-center shadow-lg">
                  <Star className="w-8 h-8 text-white" fill="white" />
                </div>
                <p className="text-xs text-[#a8c4c7] mt-1 font-bold">عميل مميز</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-md mx-auto px-4 -mt-8 mb-6 relative z-20">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 p-4 text-center border border-white/50 transform hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg">
              <Star className="w-6 h-6 text-white" fill="white" />
            </div>
            <p className="text-2xl font-black text-gray-900">4.9</p>
            <p className="text-xs text-gray-500 font-medium">التقييم</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 p-4 text-center border border-white/50 transform hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <p className="text-2xl font-black text-gray-900">500+</p>
            <p className="text-xs text-gray-500 font-medium">إصلاح</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 p-4 text-center border border-white/50 transform hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg">
              <Award className="w-6 h-6 text-white" />
            </div>
            <p className="text-2xl font-black text-gray-900">100%</p>
            <p className="text-xs text-gray-500 font-medium">موثوق</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-md mx-auto px-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black text-gray-900">إجراءات سريعة</h2>
          <div className="h-1 flex-1 bg-gradient-to-r from-[#6d898c]/20 to-transparent rounded-full mr-3"></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Link
            to="/booking"
            className="group bg-gradient-to-br from-[#6d898c] via-[#5f7e81] to-[#5a7275] text-white rounded-3xl p-6 shadow-2xl shadow-[#6d898c]/30 hover:shadow-[#6d898c]/40 transition-all transform hover:scale-[1.03] active:scale-[0.98] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-12 translate-x-12"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Smartphone className="w-8 h-8" strokeWidth={2.5} />
              </div>
              <h3 className="font-black text-lg mb-1">طلب تصليح</h3>
              <p className="text-sm text-[#a8c4c7]">احجز فني الآن 🔧</p>
            </div>
          </Link>

          <Link
            to="/my-bookings"
            className="group bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-3xl p-6 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:border-[#6d898c] transition-all transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-[#6d898c]/20 to-[#6d898c]/30 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Settings className="w-8 h-8 text-[#6d898c]" strokeWidth={2.5} />
            </div>
            <h3 className="font-black text-lg mb-1 text-gray-900">طلباتي</h3>
            <p className="text-sm text-gray-600">تتبع الإصلاحات 📦</p>
          </Link>
        </div>
      </div>

      {/* Popular Services */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black text-gray-900">الخدمات المميزة</h2>
          <Link to="/booking" className="text-[#6d898c] text-sm font-bold flex items-center gap-1 hover:text-[#5a7275] transition-colors group">
            <span>عرض الكل</span>
            <ChevronLeft className="w-4 h-4 transform rotate-180 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="space-y-3">
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/booking/${service.id}`}
              className="group flex items-center gap-4 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg shadow-gray-200/50 p-4 hover:shadow-xl hover:shadow-gray-300/50 transition-all transform hover:scale-[1.02] active:scale-[0.98] border border-white/50"
            >
              <div className={`w-16 h-16 ${service.bgColor} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-md`}>
                <service.icon className={`w-8 h-8 ${service.iconColor}`} strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h3 className="font-black text-gray-900 mb-1">{service.title}</h3>
                <p className="text-sm text-gray-600 font-medium">{service.desc}</p>
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 font-medium">من</p>
                <p className={`font-black text-lg ${service.priceColor}`}>{service.price} ر.س</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Features Banner */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="bg-gradient-to-br from-[#6d898c] via-[#5f7e81] to-[#5a7275] rounded-3xl p-6 text-white shadow-2xl shadow-[#6d898c]/30 relative overflow-hidden">
          {/* Decorative */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 -translate-x-16"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/5 rounded-full translate-y-20 translate-x-20"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-6 h-6 text-yellow-400" />
              <h3 className="text-2xl font-black">لماذا BENKIMA؟</h3>
            </div>
            <p className="text-[#a8c4c7] mb-5 text-sm font-medium">
              نوفر لك أفضل خدمات تصليح الهواتف في منزلك بسرعة وجودة عالية
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                  <Clock className="w-6 h-6" />
                </div>
                <p className="font-black mb-1">24/7</p>
                <p className="text-xs text-[#a8c4c7]">خدمة مستمرة</p>
              </div>
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                  <Shield className="w-6 h-6" />
                </div>
                <p className="font-black mb-1">ضمان</p>
                <p className="text-xs text-[#a8c4c7]">على الإصلاح</p>
              </div>
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                  <MapPin className="w-6 h-6" />
                </div>
                <p className="font-black mb-1">في منزلك</p>
                <p className="text-xs text-[#a8c4c7]">دون تعب</p>
              </div>
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                  <Zap className="w-6 h-6" />
                </div>
                <p className="font-black mb-1">إصلاح سريع</p>
                <p className="text-xs text-[#a8c4c7]">30-60 دقيقة</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
