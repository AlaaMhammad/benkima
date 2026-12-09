import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  ArrowRight,
  ArrowLeft,
  Phone, 
  Mail,
  HelpCircle,
  MessageCircle,
  Sparkles,
  ChevronDown,
  CheckCircle
} from "lucide-react";

export function SupportPage() {
  const navigate = useNavigate();
  
  const faqs = [
    {
      question: "كيف يمكنني طلب خدمة توصيل؟",
      answer: "اذهب إلى صفحة الحجز، اختر نوع الخدمة المطلوبة، املأ التفاصيل (التاريخ، عنوان الاستلام، عنوان التسليم، الوصف)، ثم أكد الطلب."
    },
    {
      question: "ما هي طرق الدفع المتاحة؟",
      answer: "نقبل الدفع نقداً عند التسليم، أو عن طريق التحويل البنكي، أو بطاقات الائتمان عبر التطبيق."
    },
    {
      question: "هل يمكنني إلغاء الطلب؟",
      answer: "نعم، يمكنك إلغاء الطلب قبل 30 دقيقة من موعد الاستلام دون أي رسوم. الإلغاء بعد ذلك قد يخضع لرسوم إلغاء."
    },
    {
      question: "كيف أتواصل مع السائق؟",
      answer: "سيتم إرسال بيانات التواصل مع السائق عبر البريد الإلك��روني أو الرسائل النصية فور قبول الطلب."
    },
    {
      question: "كم يستغرق التوصيل؟",
      answer: "يعتمد ذلك على المسافة ونوع الخدمة. عادةً من 15 دقيقة إلى ساعة. يمكنك تتبع موقع السائق مباشرة عبر التطبيق."
    },
    {
      question: "هل توجد ضمانات على الخدمة؟",
      answer: "نعم، جميع السائقين لدينا مرخصون ومؤمنون. في حالة حدوث أي مشكلة، سنقوم بحلها فوراً مع تعويض مناسب."
    },
  ];
  
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-600 to-purple-600 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 mb-4 hover:opacity-80"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>العودة</span>
          </button>
          <h1 className="text-3xl font-bold">المساعدة والدعم</h1>
          <p className="text-purple-100 mt-2">نحن هنا لمساعدتك في أي وقت</p>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Contact Methods */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
          
          <div className="space-y-4">
            <a
              href="tel:+966501234567"
              className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <div className="w-12 h-12 bg-slate-600 rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-bold text-gray-900">الهاتف</p>
                <p className="text-sm text-gray-600">+966 50 123 4567</p>
              </div>
            </a>
            
            <a
              href="mailto:support@benkima.shop"
              className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <div className="w-12 h-12 bg-slate-600 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-bold text-gray-900">البريد الإلكتروني</p>
                <p className="text-sm text-gray-600">support@benkima.shop</p>
              </div>
            </a>
            
            <a
              href="https://wa.me/966501234567"
              className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <div className="w-12 h-12 bg-slate-600 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-bold text-gray-900">واتساب</p>
                <p className="text-sm text-gray-600">+966 50 123 4567</p>
              </div>
            </a>
          </div>
        </div>
        
        {/* FAQs */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-slate-600" />
            <span>الأسئلة الشائعة</span>
          </h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group"
              >
                <summary className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
                  <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-slate-600 font-bold text-sm">{index + 1}</span>
                  </div>
                  <p className="font-bold text-gray-900 flex-1">{faq.question}</p>
                </summary>
                <div className="px-4 py-3 text-gray-700">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}