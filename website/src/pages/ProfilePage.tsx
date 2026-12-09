import { useNavigate } from "react-router";
import { 
  User, 
  Mail, 
  LogOut, 
  Bike, 
  Phone,
  MapPin,
  HelpCircle,
  FileText,
  Star,
  ChevronLeft,
  Trash2,
  Sparkles,
  Shield,
  Award,
  TrendingUp
} from "lucide-react";
import { getCurrentUser, logout, deleteAccount } from "../utils/auth";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

export function ProfilePage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  
  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };
  
  const confirmDelete = () => {
    const success = deleteAccount();
    if (success) {
      navigate("/login");
    }
  };
  
  if (!user) {
    return null;
  }
  
  const menuItems = [
    {
      icon: User,
      label: "معلومات الحساب",
      description: "عرض وتعديل البيانات الشخصية",
      action: () => navigate("/account-info"),
      gradient: "from-[#6d898c] to-[#5a7275]",
      bgColor: "bg-[#6d898c]/10"
    },
    {
      icon: Shield,
      label: "سياسة الخصوصية",
      description: "��يف نحمي بياناتك ونستخدمها",
      action: () => navigate("/privacy"),
      gradient: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: HelpCircle,
      label: "المساعدة والدعم",
      description: "تواصل معنا للحصول على المساعدة",
      action: () => navigate("/support"),
      gradient: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: FileText,
      label: "الشروط والأحكام",
      description: "اطلع على شروط الخدمة",
      action: () => navigate("/terms"),
      gradient: "from-green-500 to-green-600",
      bgColor: "bg-green-50"
    },
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-[#6d898c]/5 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#6d898c] via-[#5f7e81] to-[#5a7275] text-white relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 -translate-x-32"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 translate-x-24"></div>
        
        <div className="max-w-md mx-auto px-4 py-8 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <User className="w-8 h-8" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-3xl font-black">حسابي</h1>
              <p className="text-[#a8c4c7] text-sm font-medium">إدارة الملف الشخصي 👤</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Profile Card */}
      <div className="max-w-md mx-auto px-4 -mt-8 mb-6 relative z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl shadow-slate-300/50 p-6 border border-white/50">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-3xl overflow-hidden border-4 border-[#6d898c]/30 flex-shrink-0 shadow-lg">
                <ImageWithFallback
                  src={user.picture}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-black text-gray-900 mb-1">
                {user.name}
              </h2>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm font-medium">{user.email}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
                <span className="text-sm font-bold text-gray-700">عميل مميز</span>
              </div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-gradient-to-br from-[#6d898c]/10 to-[#6d898c]/20 rounded-2xl p-4 text-center border border-[#6d898c]/30">
              <div className="w-10 h-10 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-xl flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-black text-[#6d898c]">8</p>
              <p className="text-xs text-gray-600 font-medium">إصلاحات</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 text-center border border-green-200">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Star className="w-6 h-6 text-white" fill="white" />
              </div>
              <p className="text-2xl font-black text-green-600">4.9</p>
              <p className="text-xs text-gray-600 font-medium">التقييم</p>
            </div>
            <div className="bg-gradient-to-br from-[#6d898c]/10 to-[#6d898c]/20 rounded-2xl p-4 text-center border border-[#6d898c]/30">
              <div className="w-10 h-10 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-xl flex items-center justify-center mx-auto mb-2">
                <Award className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-black text-[#6d898c]">VIP</p>
              <p className="text-xs text-gray-600 font-medium">المستوى</p>
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-3 pt-4 border-t-2 border-gray-100">
            <div className="flex items-center gap-3 text-gray-700">
              <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-purple-100 rounded-2xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-slate-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold">رقم الجوال</p>
                <p className="font-black text-gray-900">{user.phone}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 text-gray-700">
              <div className="w-12 h-12 bg-gradient-to-br from-[#6d898c]/20 to-[#6d898c]/30 rounded-2xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[#6d898c]" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold">المدينة</p>
                <p className="font-black text-gray-900">الرياض، السعودية 🇸🇦</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Menu Items */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="space-y-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={item.action}
                className="w-full flex items-center gap-4 p-5 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg shadow-slate-200/50 hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] border border-white/50"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                </div>
                <div className="flex-1 text-right">
                  <p className="font-black text-gray-900 mb-0.5">{item.label}</p>
                  <p className="text-sm text-gray-500 font-medium">{item.description}</p>
                </div>
                <ChevronLeft className="w-5 h-5 text-gray-400 flex-shrink-0 transform rotate-180" />
              </button>
            );
          })}
        </div>
        
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full mt-6 bg-gradient-to-r from-red-500 to-red-600 text-white py-5 rounded-2xl font-black flex items-center justify-center gap-2 hover:shadow-xl transition-all shadow-lg shadow-red-400/30 transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <LogOut className="w-6 h-6" />
          <span>تسجيل الخروج</span>
        </button>
        
        {/* Delete Account Button */}
        <button
          onClick={handleDeleteAccount}
          className="w-full mt-3 bg-white/90 backdrop-blur-sm border-2 border-red-300 text-red-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-50 transition-all shadow-md"
        >
          <Trash2 className="w-5 h-5" />
          <span>حذف الحساب</span>
        </button>
        
        {/* App Version */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 font-bold">BENKIMA</p>
          <p className="text-xs text-gray-400 mt-1">الإصدار 1.0.0</p>
        </div>
      </div>
      
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-sm w-full p-8 border border-white/50 animate-scale-in">
            <div className="w-20 h-20 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl shadow-red-400/30">
              <Trash2 className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            
            <h3 className="text-2xl font-black text-gray-900 mb-2 text-center">
              تأكيد حذف الحساب
            </h3>
            
            <p className="text-gray-600 text-center mb-6 font-medium">
              هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وطلباتك بشكل نهائي ولا يمكن استرجاعها.
            </p>
            
            <div className="space-y-3">
              <button
                onClick={confirmDelete}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-4 rounded-2xl font-black hover:shadow-xl transition-all shadow-lg shadow-red-400/30 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                نعم، احذف الحساب
              </button>
              
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="w-full bg-gray-100 text-gray-700 py-4 rounded-2xl font-black hover:bg-gray-200 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}