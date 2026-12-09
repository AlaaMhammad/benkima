import { useState, useEffect } from "react";
import { Link } from "react-router";
import { 
  MapPin, 
  CheckCircle, 
  AlertCircle,
  Package,
  Sparkles,
  TrendingUp,
  Calendar as CalendarIcon,
  DollarSign,
  Smartphone,
  Clock,
  Wrench
} from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { getUserBookings, Booking } from "../utils/booking";
import { ResetDemoButton } from "../components/ResetDemoButton";

const statusConfig = {
  all: {
    label: "الكل",
    icon: Package,
    color: "text-[#6d898c]",
    bgColor: "bg-[#6d898c]/10",
    borderColor: "border-[#6d898c]/30",
    gradientFrom: "from-[#6d898c]",
    gradientTo: "to-[#5a7275]"
  },
  confirmed: {
    label: "قيد التنفيذ",
    icon: Wrench,
    color: "text-[#6d898c]",
    bgColor: "bg-[#6d898c]/10",
    borderColor: "border-[#6d898c]/30",
    gradientFrom: "from-[#6d898c]",
    gradientTo: "to-[#5a7275]"
  },
  completed: {
    label: "مكتملة",
    icon: CheckCircle,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    gradientFrom: "from-green-500",
    gradientTo: "to-green-600"
  },
};

const appointmentTimes = ["صباحاً", "ظهراً", "مساءً", "ليلاً"];

export function MyBookingsPage() {
  const user = getCurrentUser();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<"all" | Booking["status"]>("all");
  
  useEffect(() => {
    if (user) {
      const userBookings = getUserBookings(user.email);
      setBookings(userBookings.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ));
    }
  }, [user?.email]);
  
  const filteredBookings = filter === "all" 
    ? bookings 
    : bookings.filter(b => b.status === filter);
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6d898c]/10 via-white to-[#6d898c]/5 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#6d898c] to-[#5a7275] p-6 rounded-b-3xl shadow-xl mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Smartphone className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-white font-medium mb-1">طلبات التصليح</h2>
            <p className="text-white/80 text-sm">تابع حالة طلباتك</p>
          </div>
        </div>
      </div>
      
      {/* Filters */}
      <div className="max-w-md mx-auto px-4 -mt-4 mb-4 relative z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 p-2 flex gap-2 overflow-x-auto border border-white/50">
          <button
            onClick={() => setFilter("all")}
            className={`px-5 py-3 rounded-xl font-black whitespace-nowrap transition-all transform hover:scale-105 ${
              filter === "all"
                ? "bg-gradient-to-br from-[#6d898c] to-[#5a7275] text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            الكل ({bookings.length})
          </button>
          <button
            onClick={() => setFilter("confirmed")}
            className={`px-5 py-3 rounded-xl font-black whitespace-nowrap transition-all transform hover:scale-105 ${
              filter === "confirmed"
                ? "bg-gradient-to-br from-[#6d898c] to-[#5a7275] text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            قيد التنفيذ ({bookings.filter(b => b.status === "confirmed").length})
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-5 py-3 rounded-xl font-black whitespace-nowrap transition-all transform hover:scale-105 ${
              filter === "completed"
                ? "bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            مكتملة ({bookings.filter(b => b.status === "completed").length})
          </button>
        </div>
      </div>
      
      {/* Bookings List */}
      <div className="max-w-md mx-auto px-4 pb-6">
        {filteredBookings.length === 0 ? (
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-gray-200/50 p-8 text-center border border-white/50">
            <div className="w-24 h-24 bg-gradient-to-br from-[#6d898c]/20 to-[#6d898c]/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Smartphone className="w-12 h-12 text-[#6d898c]" strokeWidth={2} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">
              لا توجد طلبات تصليح
            </h3>
            <p className="text-gray-600 mb-6 font-medium">
              ابدأ بطلب تصليح هاتفك الآن واستمتع بخدماتنا المنزلية السريعة 📱✨
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#6d898c] via-[#5f7e81] to-[#5a7275] text-white px-8 py-4 rounded-2xl font-black hover:shadow-xl transition-all transform hover:scale-105"
            >
              <Sparkles className="w-5 h-5" />
              تصفح خدمات التصليح
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => {
              const statusInfo = statusConfig[booking.status] || statusConfig.confirmed;
              const StatusIcon = statusInfo.icon;
              const appointmentTime = appointmentTimes[booking.distance - 1] || "غير محدد";
              
              return (
                <div
                  key={booking.id}
                  className={`bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border-2 ${statusInfo.borderColor} transform hover:scale-[1.01] transition-transform`}
                >
                  <div className={`bg-gradient-to-r ${statusInfo.gradientFrom} ${statusInfo.gradientTo} px-5 py-4 flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-white/30 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <StatusIcon className="w-5 h-5 text-white" strokeWidth={2.5} />
                      </div>
                      <span className="font-black text-white">
                        {statusInfo.label}
                      </span>
                    </div>
                    <span className="text-sm text-white/80 font-medium">
                      #{booking.id}
                    </span>
                  </div>
                  
                  <div className="p-5">
                    <div className="space-y-3 mb-4">
                      {/* نوع الهاتف والخدمة */}
                      <div className="bg-gradient-to-br from-[#6d898c]/10 to-[#6d898c]/5 rounded-2xl p-4 border-2 border-[#6d898c]/30">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-xl flex items-center justify-center flex-shrink-0">
                            <Smartphone className="w-7 h-7 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs text-gray-500 font-bold mb-1">نوع الهاتف</p>
                            <p className="font-black text-gray-900 text-xl">
                              {booking.deliveryLocation || "غير محدد"}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3 pt-3 border-t border-[#6d898c]/20">
                          <div className="w-12 h-12 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-xl flex items-center justify-center flex-shrink-0">
                            <Wrench className="w-7 h-7 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs text-gray-500 font-bold mb-1">نوع الإصلاح</p>
                            <p className="font-black text-gray-900 text-xl">
                              {booking.serviceTitle}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {/* وصف المشكلة */}
                      {booking.notes && (
                        <div className="bg-amber-50 rounded-2xl p-4 border-2 border-amber-300">
                          <div className="flex items-start gap-2 mb-2">
                            <span className="text-lg">📝</span>
                            <p className="text-xs text-gray-600 font-bold">وصف المشكلة</p>
                          </div>
                          <p className="text-sm text-gray-800 font-medium leading-relaxed pr-6">
                            {booking.notes}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                      <div className="flex items-center gap-2 text-gray-600">
                        <DollarSign className="w-5 h-5" />
                        <span className="font-bold">تكلفة التصليح</span>
                      </div>
                      <span className={`text-2xl font-black ${statusInfo.color}`}>
                        {booking.totalPrice} ر.س
                      </span>
                    </div>
                    
                    {/* تاريخ الطلب */}
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-gray-500 text-xs">
                        <CalendarIcon className="w-4 h-4" />
                        <span>تاريخ الطلب: {new Date(booking.createdAt).toLocaleDateString('ar-SA')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      
      {/* Reset Demo Button */}
      <ResetDemoButton />
    </div>
  );
}