import { Link } from "react-router";
import { Smartphone, Battery, Droplets, Settings, Plug, ChevronLeft, Wrench } from "lucide-react";
import { services } from "../data/services";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const iconMap: Record<string, any> = {
  Smartphone,
  Battery,
  Droplets,
  Settings,
  Plug,
};

export function BookingMainPage() {
  // ألوان مميزة لكل خدمة
  const serviceColors = [
    "from-[#6d898c] to-[#5a7275]",      // تصليح الشاشة
    "from-emerald-400 to-emerald-600",   // تغيير البطارية
    "from-blue-400 to-blue-600",         // معالجة الماء
    "from-purple-400 to-purple-600",     // مشاكل البرمجيات
    "from-orange-400 to-orange-600",     // إصلاح منفذ الشحن
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-[#6d898c]/5 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#6d898c] via-[#5f7e81] to-[#5a7275] text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Smartphone className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-3xl font-black">خدمات التصليح</h1>
              <p className="text-[#a8c4c7] text-sm font-medium">اختر نوع الإصلاح المطلوب 🔧</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="space-y-4">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Link
                key={service.id}
                to={`/booking/${service.id}`}
                className="block bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-[1.02] border border-white/50"
              >
                <div className={`relative h-48 bg-gradient-to-br ${serviceColors[index]}`}>
                  {/* Pattern Overlay */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                      backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                      backgroundSize: '20px 20px'
                    }} />
                  </div>
                  
                  {/* Service Icon */}
                  <div className="absolute top-4 right-4 w-16 h-16 bg-white/95 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl">
                    {Icon && <Icon className="w-8 h-8 text-[#6d898c]" strokeWidth={2.5} />}
                  </div>

                  {/* Price Badge */}
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm text-gray-900 px-5 py-3 rounded-2xl shadow-xl">
                    <p className="text-xs opacity-70 font-medium">السعر</p>
                    <p className="text-2xl font-black text-[#6d898c]">{service.basePrice} ر.س</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-black text-gray-900">
                      {service.title}
                    </h3>
                    <ChevronLeft className="w-6 h-6 text-gray-400 flex-shrink-0 transform rotate-180" />
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.slice(0, 4).map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <div className="w-2 h-2 bg-[#6d898c] rounded-full" />
                        <span className="text-xs font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-gradient-to-br from-[#6d898c] via-[#5f7e81] to-[#5a7275] rounded-3xl p-6 text-white shadow-2xl shadow-[#6d898c]/30 relative overflow-hidden">
          {/* Decorative */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 -translate-x-16"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/5 rounded-full translate-y-20 translate-x-20"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Wrench className="w-6 h-6" />
              <h3 className="font-black text-xl">
                كيفية الحجز؟
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md text-white rounded-xl flex items-center justify-center font-black flex-shrink-0 border border-white/30">
                  1
                </div>
                <p className="text-sm text-[#a8c4c7] pt-2 font-medium">
                  اختر خدمة الإصلاح المناسبة لهاتفك
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md text-white rounded-xl flex items-center justify-center font-black flex-shrink-0 border border-white/30">
                  2
                </div>
                <p className="text-sm text-[#a8c4c7] pt-2 font-medium">
                  حدد التاريخ والوقت المناسب لزيارة الفني
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md text-white rounded-xl flex items-center justify-center font-black flex-shrink-0 border border-white/30">
                  3
                </div>
                <p className="text-sm text-[#a8c4c7] pt-2 font-medium">
                  أكد الطلب وسيصل الفني في الموعد المحدد إلى منزلك
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
