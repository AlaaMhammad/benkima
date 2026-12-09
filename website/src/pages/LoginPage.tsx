import { useState } from "react";
import { useNavigate } from "react-router";
import { Mail, Lock, Eye, EyeOff, Smartphone, ArrowRight } from "lucide-react";
import { login } from "../utils/auth";

export function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(formData.email, formData.password);
    if (success) {
      navigate("/app");
    } else {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    }
  };

  const useDemoAccount = () => {
    setFormData({
      email: "demo@benkima.shop",
      password: "123456",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-[#6d898c]/10 to-gray-100 flex items-center justify-center px-4 relative overflow-hidden" dir="rtl">
      {/* Back to Website Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-white/90 backdrop-blur-sm text-gray-700 hover:text-[#6d898c] px-4 py-2.5 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all border border-gray-200 hover:border-[#6d898c]"
      >
        <ArrowRight className="w-5 h-5" />
        العودة للموقع
      </button>

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#6d898c]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#6d898c]/15 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-[#6d898c]/5 to-gray-100/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo & Title */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-3xl flex items-center justify-center shadow-2xl shadow-[#6d898c]/30 transform hover:scale-105 transition-transform duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              <Smartphone className="w-12 h-12 text-white" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#6d898c] to-[#5a7275] mb-2 drop-shadow-sm">
            BENKIMA
          </h1>
          <p className="text-base text-gray-600 font-medium">تصليح هاتفك في منزلك 📱</p>
        </div>

        {/* Login Form */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-gray-300/50 p-8 border border-white/50">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-1 w-8 bg-gradient-to-r from-[#6d898c] to-[#5a7275] rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-900">تسجيل الدخول</h2>
            <div className="h-1 w-8 bg-gradient-to-l from-[#6d898c] to-[#5a7275] rounded-full"></div>
          </div>
          
          {error && (
            <div className="mb-4 p-4 bg-gradient-to-r from-red-50 to-red-100/50 border-r-4 border-red-500 rounded-2xl text-red-700 text-sm font-medium animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="group">
              <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <div className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors">
                  <Mail className="w-5 h-5 text-slate-400 group-focus-within:text-slate-600" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pr-12 pl-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#6d898c]/20 focus:border-[#6d898c] outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="example@email.com"
                  dir="ltr"
                />
              </div>
            </div>

            {/* Password */}
            <div className="group">
              <label htmlFor="password" className="block text-sm font-bold text-gray-700 mb-2">
                كلمة المرور
              </label>
              <div className="relative">
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <Lock className="w-5 h-5 text-gray-400 group-focus-within:text-[#6d898c]" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pr-12 pl-14 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#6d898c]/20 focus:border-[#6d898c] outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="••••••••"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#6d898c] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-left">
              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-sm text-[#6d898c] hover:text-[#5a7275] font-bold transition-colors hover:underline"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#6d898c] via-[#5f7e81] to-[#5a7275] text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-[#6d898c]/30 hover:shadow-2xl hover:shadow-[#6d898c]/40 transform hover:scale-[1.02] active:scale-[0.98] transition-all relative overflow-hidden group"
            >
              <span className="relative z-10">دخول</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#5a7275] to-[#6d898c] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 font-medium">
              ليس لديك حساب؟{" "}
              <button
                onClick={() => navigate("/register")}
                className="text-transparent bg-clip-text bg-gradient-to-r from-[#6d898c] to-[#5a7275] font-bold hover:from-[#5a7275] hover:to-[#6d898c] transition-all"
              >
                إنشاء حساب جديد
              </button>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          بتسجيل الدخول، أنت توافق على{" "}
          <button onClick={() => navigate("/terms")} className="text-[#6d898c] hover:text-[#5a7275] font-medium">
            الشروط والأحكام
          </button>
        </p>
      </div>
    </div>
  );
}