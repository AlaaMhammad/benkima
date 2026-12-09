import { useNavigate } from "react-router";
import { 
  ArrowRight, 
  Shield, 
  Lock,
  Eye,
  Database,
  UserCheck,
  FileText,
  Sparkles,
  Phone,
  Mail
} from "lucide-react";

export function PrivacyPage() {
  const navigate = useNavigate();
  
  const sections = [
    {
      title: "المقدمة",
      icon: Shield,
      color: "slate",
      content: [
        "في Prox top، نحن نقدر خصوصيتك ونلتزم بحماية معلوماتك الشخصية.",
        "هذه السياسة توضح كيفية جمع واستخدام وحماية بياناتك عند استخدام تطبيق توصيل الأغراض الشخصية.",
        "باستخدامك للتطبيق، فإنك توافق على جمع واستخدام المعلومات وفقاً لهذه السياسة.",
      ]
    },
    {
      title: "المعلومات التي نجمعها",
      icon: Database,
      color: "purple",
      content: [
        "معلومات الحساب: الاسم، البريد الإلكتروني، رقم الجوال، وكلمة المرور.",
        "معلومات الطلب: تفاصيل الطلبات، عناوين الاستلام والتوصيل، ونوع الخدمة المطلوبة.",
        "معلومات الدفع: تفاصيل الدفع يتم معالجتها عبر بوابات دفع آمنة ومعتمدة.",
        "معلومات الاستخدام: بيانات حول كيفية استخدامك للتطبيق لتحسين خدماتنا.",
      ]
    },
    {
      title: "كيفية استخدام المعلومات",
      icon: Eye,
      color: "slate",
      content: [
        "تقديم وتحسين خدمات التوصيل المطلوبة.",
        "التواصل معك بخصوص الطلبات والتحديثات المهمة.",
        "معالجة المدفوعات وإدارة الحساب.",
        "تحسين تجربة المستخدم وتطوير خدمات جديدة.",
        "ضمان أمن وسلامة المنصة ومنع الاحتيال.",
      ]
    },
    {
      title: "مشاركة المعلومات",
      icon: UserCheck,
      color: "purple",
      content: [
        "مقدمو الخدمة: نشارك المعلومات الضرورية مع السائقين المعتمدين لتنفيذ الخدمة.",
        "بوابات الدفع: معلومات الدفع تُشارك فقط مع مزودي الدفع المعتمدين.",
        "الجهات القانونية: قد نكشف عن المعلومات إذا كان ذلك مطلوباً قانونياً.",
        "لن نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة للأغراض التسويقية.",
      ]
    },
    {
      title: "أمن البيانات",
      icon: Lock,
      color: "slate",
      content: [
        "نستخدم تقنيات التشفير المتقدمة لحماية بياناتك.",
        "جميع المعلومات الحساسة يتم تخزينها بشكل آمن على خوادم محمية.",
        "نتبع أفضل الممارسات الأمنية لمنع الوصول غير المصرح به.",
        "موظفونا ومقدمو خدماتنا ملزمون بالحفاظ على سرية معلوماتك.",
      ]
    },
    {
      title: "حقوقك",
      icon: FileText,
      color: "purple",
      content: [
        "الوصول: يمكنك الوصول إلى معلوماتك الشخصية وتحديثها في أي وقت.",
        "الحذف: يمكنك طلب حذف حسابك وجميع بياناتك المرتبطة به.",
        "التصحيح: يمكنك تصحيح أي معلومات غير دقيقة في حسابك.",
        "الاعتراض: يمكنك الاعتراض على معالجة بياناتك في حالات معينة.",
        "للمزيد من المعلومات حول حقوقك، يرجى التواصل معنا.",
      ]
    },
  ];
  
  const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
    purple: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200" },
    slate: { bg: "bg-slate-50", text: "text-slate-600", border: "border-slate-200" },
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/20 to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-600 via-slate-700 to-purple-600 text-white relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 -translate-x-32"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 translate-x-24"></div>
        
        <div className="max-w-md mx-auto px-4 py-8 relative z-10">
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
          >
            <ArrowRight className="w-5 h-5" />
            <span className="font-bold">العودة</span>
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Shield className="w-8 h-8" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-3xl font-black">سياسة الخصوصية</h1>
              <p className="text-purple-200 text-sm font-medium">كيف نحمي بياناتك ونستخدمها</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Last Updated */}
      <div className="max-w-md mx-auto px-4 -mt-4 mb-4 relative z-10">
        <div className="bg-white/90 backdrop-blur-sm border-2 border-purple-200 rounded-2xl p-4 shadow-xl shadow-slate-200/50">
          <p className="text-slate-700 text-center font-bold">
            <span className="text-purple-600">آخر تحديث:</span> 25 يناير 2026
          </p>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-md mx-auto px-4 pb-6 space-y-4">
        {sections.map((section, index) => {
          const Icon = section.icon;
          const colors = colorClasses[section.color];
          
          return (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-md overflow-hidden border-2 ${colors.border}`}
            >
              <div className={`${colors.bg} p-4`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${colors.bg} rounded-full flex items-center justify-center border-2 ${colors.border}`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <h2 className={`text-xl font-bold ${colors.text}`}>
                    {section.title}
                  </h2>
                </div>
              </div>
              
              <div className="p-4 space-y-3">
                {section.content.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-gray-700 leading-relaxed">
                    • {paragraph}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
        
        {/* Contact Section */}
        <div className="bg-gradient-to-br from-slate-600 via-slate-700 to-purple-600 text-white rounded-3xl shadow-xl shadow-slate-200/50 p-6 border border-white/20 relative overflow-hidden">
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
          
          <div className="relative z-10">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-9 h-9" strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-black mb-2 text-center">لديك استفسار؟</h3>
            <p className="text-purple-200 mb-6 text-center font-medium">
              إذا كان لديك أي سؤال حول سياسة الخصوصية، تواصل معنا
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div className="text-right flex-1">
                  <p className="text-xs text-purple-200 mb-1 font-bold">الموقع الإلكتروني</p>
                  <a 
                    href="https://proxtop.shop" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-bold text-white hover:text-purple-100 transition-colors"
                  >
                    proxtop.shop
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div className="text-right flex-1">
                  <p className="text-xs text-purple-200 mb-1 font-bold">رقم الهاتف</p>
                  <a 
                    href="tel:+966500000000"
                    className="font-bold text-white hover:text-purple-100 transition-colors direction-ltr block"
                  >
                    +966 50 000 0000
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div className="text-right flex-1">
                  <p className="text-xs text-purple-200 mb-1 font-bold">البريد الإلكتروني</p>
                  <a 
                    href="mailto:info@proxtop.shop"
                    className="font-bold text-white hover:text-purple-100 transition-colors"
                  >
                    info@proxtop.shop
                  </a>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => navigate("/support")}
              className="w-full bg-white text-slate-700 px-6 py-4 rounded-2xl font-black hover:bg-purple-50 transition-all transform hover:scale-105 shadow-lg"
            >
              المساعدة والدعم
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}