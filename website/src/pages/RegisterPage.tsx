import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Smartphone, User, Mail, Phone, Lock, AlertCircle, Sparkles, ShieldCheck } from "lucide-react";
import { register } from "../utils/auth";

export function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (formData.password.length < 6) {
      setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("كلمة المرور غير متطابقة");
      return;
    }

    setLoading(true);

    const success = register(
      formData.name,
      formData.email,
      formData.phone,
      formData.password
    );

    if (success) {
      navigate("/app");
    } else {
      setError("البريد الإلكتروني مستخدم بالفعل");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-[#6d898c]/10 to-gray-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#6d898c]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#6d898c]/15 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-md w-full relative z-10">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="relative inline-block mb-3">
            <div className="w-20 h-20 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-3xl flex items-center justify-center shadow-2xl shadow-[#6d898c]/30 transform hover:scale-105 transition-transform">
              <Smartphone className="w-12 h-12 text-white" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#6d898c] to-[#5a7275] mb-1 drop-shadow-sm">BENKIMA</h1>
          <p className="text-gray-600 text-sm font-medium">انضم لعائلة تصليح الهواتف 📱</p>
        </div>

        {/* Register Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-gray-300/50 p-8 mb-6 border border-white/50">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-1 w-8 bg-gradient-to-r from-[#6d898c] to-[#5a7275] rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-900">إنشاء حساب جديد</h2>
            <div className="h-1 w-8 bg-gradient-to-l from-[#6d898c] to-[#5a7275] rounded-full"></div>
          </div>

          {error && (
            <div className="bg-gradient-to-r from-red-50 to-red-100/50 border-r-4 border-red-500 rounded-2xl p-4 mb-4 flex items-start gap-3 animate-shake">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div className="group">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                الاسم الكامل
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <User className="w-5 h-5 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
                </div>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-2xl focus:border-[#6d898c] focus:ring-2 focus:ring-[#6d898c]/20 outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>
            </div>

            {/* Email */}
            <div className="group">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Mail className="w-5 h-5 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
                </div>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-2xl focus:border-[#6d898c] focus:ring-2 focus:ring-[#6d898c]/20 outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="example@email.com"
                  dir="ltr"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="group">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                رقم الجوال
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Phone className="w-5 h-5 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
                </div>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-2xl focus:border-[#6d898c] focus:ring-2 focus:ring-[#6d898c]/20 outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="+966501234567"
                  dir="ltr"
                />
              </div>
            </div>

            {/* Password */}
            <div className="group">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                كلمة المرور
              </label>
              <div className="relative">
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <Lock className="w-5 h-5 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
                </div>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pr-12 pl-4 py-3.5 border-2 border-gray-200 rounded-2xl focus:border-[#6d898c] focus:ring-2 focus:ring-[#6d898c]/20 outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="••••••••"
                  dir="ltr"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                يجب أن تكون 6 أحرف على الأقل
              </p>
            </div>

            {/* Confirm Password */}
            <div className="group">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                تأكيد كلمة المرور
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Lock className="w-5 h-5 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
                </div>
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-2xl focus:border-slate-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="••••••••"
                  dir="ltr"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#6d898c] via-[#5f7e81] to-[#5a7275] text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-[#6d898c]/30 hover:shadow-2xl hover:shadow-[#6d898c]/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-6 relative overflow-hidden group transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="relative z-10">
                {loading ? "جاري التسجيل..." : "إنشاء حساب"}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#5a7275] to-[#6d898c] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 font-medium">
              لديك حساب بالفعل؟{" "}
              <Link
                to="/login"
                className="text-transparent bg-clip-text bg-gradient-to-r from-[#6d898c] to-[#5a7275] font-bold hover:from-[#5a7275] hover:to-[#6d898c] transition-all"
              >
                تسجيل الدخول
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500">
          بإنشاء حساب، أنت توافق على{" "}
          <button onClick={() => navigate("/terms")} className="text-[#6d898c] hover:text-[#5a7275] font-medium">
            الشروط والأحكام
          </button>
          {" "}و{" "}
          <button onClick={() => navigate("/privacy")} className="text-[#6d898c] hover:text-[#5a7275] font-medium">
            سياسة الخصوصية
          </button>
        </p>
      </div>
    </div>
  );
}