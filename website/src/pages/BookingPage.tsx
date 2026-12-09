import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { 
  ArrowRight, 
  Calendar, 
  Clock, 
  MapPin, 
  FileText,
  CheckCircle,
  Smartphone,
  Battery,
  Droplets,
  Settings,
  Plug,
  Sparkles,
  Package,
  DollarSign
} from "lucide-react";
import { services } from "../data/services";
import { getCurrentUser } from "../utils/auth";
import { saveBooking, calculatePrice } from "../utils/booking";

const iconMap: Record<string, any> = {
  Smartphone,
  Battery,
  Droplets,
  Settings,
  Plug,
};

export function BookingDetailsPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  
  const service = services.find(s => s.id === serviceId);
  
  const [formData, setFormData] = useState({
    pickupLocation: "",
    deliveryLocation: "",
    distance: 5,
    notes: "",
  });
  
  const [showConfirmation, setShowConfirmation] = useState(false);
  
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-[#6d898c]/10 to-gray-100">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">الخدمة غير موجودة</p>
        </div>
      </div>
    );
  }
  
  const Icon = iconMap[service.icon];
  const totalPrice = calculatePrice(service.basePrice, service.pricePerKm, formData.distance);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    saveBooking({
      serviceId: service.id,
      serviceTitle: service.title,
      userId: user.email,
      pickupLocation: formData.pickupLocation,
      deliveryLocation: formData.deliveryLocation,
      distance: formData.distance,
      notes: formData.notes,
      totalPrice,
      status: "confirmed",
    });
    
    setShowConfirmation(true);
    
    setTimeout(() => {
      navigate("/my-bookings");
    }, 2000);
  };
  
  if (showConfirmation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-[#6d898c]/10 to-gray-100 px-4 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-green-200/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#6d898c]/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-md w-full relative z-10">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-gray-300/50 p-8 text-center border border-white/50">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-500/30 animate-bounce-slow">
                <CheckCircle className="w-14 h-14 text-white" strokeWidth={3} />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg animate-ping">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
            </div>
            
            <h2 className="text-3xl font-black text-gray-900 mb-2">تم الحجز بنجاح! 🎉</h2>
            <p className="text-gray-600 mb-6 font-medium">
              سيتم التواصل معك قريباً لتأكيد موعد الإصلاح
            </p>
            
            <div className="bg-gradient-to-r from-[#6d898c]/10 to-[#6d898c]/20 rounded-2xl p-4 border-r-4 border-green-500">
              <p className="text-sm text-gray-500 mb-1">رقم الطلب</p>
              <p className="text-xl font-black text-gray-900">#{Math.floor(Math.random() * 10000)}</p>
            </div>
            
            <div className="mt-6 text-sm text-gray-500 flex items-center justify-center gap-2">
              <div className="animate-spin w-4 h-4 border-2 border-gray-300 border-t-[#6d898c] rounded-full"></div>
              <span>جاري التحويل إلى صفحة الطلبات...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-[#6d898c]/5 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#6d898c] via-[#5f7e81] to-[#5a7275] text-white relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-24 translate-x-24"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-16 -translate-x-16"></div>
        
        <div className="max-w-md mx-auto px-4 py-6 relative z-10">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white mb-6 hover:opacity-80 transition-opacity font-medium group"
          >
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span>العودة للرئيسية</span>
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-20 h-20 ${service.bgColor} rounded-3xl flex items-center justify-center shadow-2xl transform -rotate-6 hover:rotate-0 transition-transform`}>
              {Icon && <Icon className={`w-10 h-10 ${service.iconColor}`} strokeWidth={2.5} />}
            </div>
            <div>
              <h1 className="text-3xl font-black mb-1">{service.title}</h1>
              <p className="text-[#a8c4c7] text-sm font-medium">{service.description}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Form */}
      <div className="max-w-md mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Pickup Location */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 p-5 border border-white/50">
            <label className="flex items-center gap-2 text-gray-900 font-black mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-xl flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span>عنوانك</span>
            </label>
            <textarea
              required
              value={formData.pickupLocation}
              onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
              rows={2}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-[#6d898c] focus:ring-2 focus:ring-[#6d898c]/20 outline-none resize-none bg-gray-50/50 hover:bg-white transition-colors font-medium"
              placeholder="أدخل عنوانك بالتفصيل ليصل الفني إليك..."
            />
          </div>

          {/* Phone Model */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 p-5 border border-white/50">
            <label className="flex items-center gap-2 text-gray-900 font-black mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <span>نوع الهاتف</span>
            </label>
            <textarea
              required
              value={formData.deliveryLocation}
              onChange={(e) => setFormData({ ...formData, deliveryLocation: e.target.value })}
              rows={2}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-[#6d898c] focus:ring-2 focus:ring-[#6d898c]/20 outline-none resize-none bg-gray-50/50 hover:bg-white transition-colors font-medium"
              placeholder="أدخل نوع وموديل الهاتف (مثال: iPhone 14 Pro)..."
            />
          </div>
          
          {/* Appointment Time */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 p-5 border border-white/50">
            <label className="flex items-center gap-2 text-gray-900 font-black mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <span>وقت الموعد المفضل</span>
            </label>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {["صباحاً", "ظهراً", "مساءً", "ليلاً"].map((time, index) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setFormData({ ...formData, distance: index + 1 })}
                  className={`py-3 px-4 rounded-2xl font-black transition-all transform hover:scale-105 ${
                    formData.distance === index + 1
                      ? "bg-gradient-to-br from-[#6d898c] to-[#5a7275] text-white shadow-xl shadow-[#6d898c]/30"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
          
          {/* Notes */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 p-5 border border-white/50">
            <label className="flex items-center gap-2 text-gray-900 font-black mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <span>وصف المشكلة</span>
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-[#6d898c] focus:ring-2 focus:ring-[#6d898c]/20 outline-none resize-none bg-gray-50/50 hover:bg-white transition-colors font-medium"
              placeholder="صف المشكلة بالتفصيل لتسهيل عمل الفني..."
            />
          </div>
          
          {/* Price Summary */}
          <div className="bg-gradient-to-br from-[#6d898c] via-[#5f7e81] to-[#5a7275] rounded-3xl p-6 border border-white/20 shadow-2xl shadow-[#6d898c]/30 relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <DollarSign className="w-6 h-6 text-yellow-400" />
                <h3 className="font-black text-white text-xl">ملخص التكلفة</h3>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                  <span className="text-[#a8c4c7] font-medium">سعر الخدمة</span>
                  <span className="font-black text-white">{service.basePrice} ر.س</span>
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border-2 border-white/30 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-black text-white text-lg">الإجمالي</span>
                    <span className="text-3xl font-black text-yellow-400 drop-shadow-lg">
                      {service.basePrice} ر.س
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#6d898c] via-[#5f7e81] to-[#5a7275] text-white py-5 rounded-3xl font-black text-lg shadow-2xl shadow-[#6d898c]/40 hover:shadow-[#6d898c]/50 transition-all transform hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6" />
              تأكيد الحجز
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#5a7275] to-[#6d898c] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </form>
      </div>
    </div>
  );
}
