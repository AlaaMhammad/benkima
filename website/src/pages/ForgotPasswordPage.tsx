import { useState } from "react";
import { Link } from "react-router";
import { Bike, Mail, ArrowRight, CheckCircle, AlertCircle, Sparkles } from "lucide-react";
import { resetPassword } from "../utils/auth";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const success = resetPassword(email);

    if (success) {
      setSubmitted(true);
    } else {
      setError("البريد الإلكتروني غير مسجل");
    }

    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-slate-100 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-green-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-md w-full relative z-10">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-slate-300/50 p-8 text-center border border-white/50">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl shadow-green-500/30 animate-bounce-slow">
              <CheckCircle className="w-14 h-14 text-white" strokeWidth={2.5} />
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              تم إرسال الرابط! ✨
            </h2>
            
            <p className="text-gray-600 mb-6 font-medium">
              تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني
            </p>
            
            <div className="bg-gradient-to-r from-slate-50 to-purple-50 border-r-4 border-slate-500 rounded-2xl p-4 mb-6">
              <p className="text-sm text-slate-800 font-bold" dir="ltr">
                {email}
              </p>
            </div>

            <p className="text-sm text-gray-500 mb-6">
              يرجى التحقق من صندوق الوارد الخاص بك واتباع التعليمات لإعادة تعيين كلمة المرور
            </p>

            <Link
              to="/login"
              className="inline-block w-full bg-gradient-to-r from-[#6d898c] via-[#5f7e81] to-[#5a7275] text-white py-4 rounded-2xl font-bold hover:shadow-2xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-[#6d898c]/30"
            >
              العودة لتسجيل الدخول
            </Link>

            <button
              onClick={() => setSubmitted(false)}
              className="w-full mt-3 text-slate-600 hover:text-purple-600 font-bold py-3 transition-colors"
            >
              إعادة الإرسال
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-[#6d898c]/10 to-gray-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-slate-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-md w-full relative z-10">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="relative inline-block mb-3">
            <div className="w-20 h-20 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-3xl flex items-center justify-center shadow-2xl shadow-[#6d898c]/30 transform hover:scale-105 transition-transform">
              <Bike className="w-12 h-12 text-white" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-700 to-purple-700 mb-1 drop-shadow-sm">Prox top</h1>
          <p className="text-gray-600 text-sm font-medium">استعادة كلمة المرور</p>
        </div>

        {/* Form Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-slate-300/50 p-8 mb-6 border border-white/50">
          <Link
            to="/login"
            className="flex items-center gap-2 text-gray-600 hover:text-slate-700 mb-6 transition-colors font-medium group"
          >
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span>العودة لتسجيل الدخول</span>
          </Link>

          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-1 w-6 bg-gradient-to-r from-slate-600 to-purple-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-900">نسيت كلمة المرور؟</h2>
            <div className="h-1 w-6 bg-gradient-to-l from-[#6d898c] to-[#5a7275] rounded-full"></div>
          </div>
          
          <p className="text-gray-600 mb-6 text-center text-sm">
            أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور
          </p>

          {error && (
            <div className="bg-gradient-to-r from-red-50 to-red-100/50 border-r-4 border-red-500 rounded-2xl p-4 mb-4 flex items-start gap-3 animate-shake">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:border-slate-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="example@email.com"
                  dir="ltr"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#6d898c] via-[#5f7e81] to-[#5a7275] text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-[#6d898c]/30 hover:shadow-2xl hover:shadow-[#6d898c]/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="relative z-10">
                {loading ? "جاري الإرسال..." : "إرسال رابط الاستعادة"}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#5a7275] to-[#6d898c] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}