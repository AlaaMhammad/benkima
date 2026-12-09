import { useNavigate } from "react-router";
import { 
  ArrowRight, 
  FileText, 
  CheckCircle,
  Shield,
  AlertCircle,
  Info,
  Sparkles
} from "lucide-react";

export function TermsPage() {
  const navigate = useNavigate();
  
  const sections = [
    {
      title: "المقدمة",
      icon: Info,
      gradient: "from-blue-500 to-blue-600",
      content: [
        "مرحباً بك في تطبيق Prox top لخدمات توصيل الأغراض الشخصية. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بهذه الشروط والأحكام.",
        "يرجى قراءة هذه الشروط بعناية قبل استخدام خدماتنا. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.",
      ]
    },
    {
      title: "استخدام الخدمة",
      icon: CheckCircle,
      gradient: "from-green-500 to-green-600",
      content: [
        "يجب أن يكون عمرك 18 عاماً على الأقل لاستخدام هذه الخدمة.",
        "أنت مسؤول عن الحفاظ على سرية معلومات حسابك وكلمة المرور.",
        "أنت توافق على استخدام الخدمة فقط للأغراض القانونية والمشروعة.",
        "يحظر استخدام الخدمة بأي طريقة قد تضر بالتطبيق أو تعطل أو تفرط في تحميل البنية التحتية.",
      ]
    },
    {
      title: "الطلبات والدفع",
      icon: FileText,
      gradient: "from-purple-500 to-purple-600",
      content: [
        "جميع الطلبات تخضع للتوافر وتأكيد من قبل فريقنا.",
        "الأسعار المعروضة قابلة للتغيير دون إشعار مسبق.",
        "يمكنك إلغاء الطلب قبل 15 دقيقة من وصول السائق دون رسوم إضافية.",
        "الإلغاء بعد وصول السائق قد يؤدي إلى فرض رسوم إلغاء.",
        "جميع المدفوعات آمنة ومحمية من خلال بوابات الدفع المعتمدة.",
      ]
    },
    {
      title: "الخصوصية وحماية البيانات",
      icon: Shield,
      gradient: "from-slate-500 to-slate-600",
      content: [
        "نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية.",
        "المعلومات التي تقدمها تُستخدم فقط لتقديم خدمات التوصيل المطلوبة.",
        "لن نشارك معلوماتك الشخصية مع أطراف ثالثة دون موافقتك.",
        "نستخدم تقنيات التشفير لحماية بياناتك.",
      ]
    },
    {
      title: "المسؤولية",
      icon: AlertCircle,
      gradient: "from-orange-500 to-orange-600",
      content: [
        "نبذل قصارى جهدنا لتوفير خدمات توصيل آمنة وسريعة.",
        "Prox top غير مسؤولة عن أي أضرار مباشرة أو غير مباشرة ناتجة عن استخدام الخدمة.",
        "السائقون مدربون ومرخصون، ولكن المسؤولية المباشرة تقع على الشركة المزودة للخدمة.",
        "في حالة حدوث أي مشكلة، يرجى التواصل مع فريق الدعم الفني على الفور.",
      ]
    },
    {
      title: "تعديل الشروط",
      icon: FileText,
      gradient: "from-pink-500 to-pink-600",
      content: [
        "نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت.",
        "سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق.",
        "استمرارك في استخدام الخدمة بعد التعديلات يعني موافقتك على الشروط الجديدة.",
      ]
    },
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/20 to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-600 via-slate-700 to-purple-600 text-white relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        
        <div className="max-w-md mx-auto px-4 py-6 relative z-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white mb-6 hover:opacity-80 transition-opacity font-medium group"
          >
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span>العودة</span>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <FileText className="w-9 h-9" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-3xl font-black mb-1">الشروط والأحكام</h1>
              <p className="text-purple-200 text-sm font-medium">اطلع على شروط الاستخدام</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="space-y-4">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-white/50"
              >
                <div className={`bg-gradient-to-r ${section.gradient} p-5 flex items-center gap-3`}>
                  <div className="w-12 h-12 bg-white/30 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <Icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                  </div>
                  <h2 className="text-xl font-black text-white">{section.title}</h2>
                </div>
                
                <div className="p-5">
                  <ul className="space-y-3">
                    {section.content.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-gradient-to-br from-slate-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-slate-600" />
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed font-medium flex-1">
                          {item}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Footer Note */}
        <div className="mt-6 bg-gradient-to-r from-slate-600 via-slate-700 to-purple-600 rounded-3xl p-6 text-white shadow-xl shadow-slate-400/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 -translate-x-16"></div>
          
          <div className="relative z-10 flex items-start gap-3">
            <Sparkles className="w-6 h-6 flex-shrink-0 mt-1 text-yellow-400" />
            <div>
              <h3 className="font-black text-lg mb-2">هل لديك استفسار؟</h3>
              <p className="text-purple-200 text-sm mb-4 font-medium">
                إذا كان لديك أي أسئلة حول الشروط والأحكام، لا تتردد في التواصل مع فريق الدعم.
              </p>
              <button
                onClick={() => navigate("/support")}
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-6 py-3 rounded-2xl font-bold transition-all border border-white/30 transform hover:scale-105"
              >
                تواصل معنا
              </button>
            </div>
          </div>
        </div>
        
        <p className="text-center text-sm text-gray-500 mt-6">
          آخر تحديث: يناير 2026
        </p>
      </div>
    </div>
  );
}