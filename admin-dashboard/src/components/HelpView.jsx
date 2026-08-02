import { useState } from "react";
import { HelpCircle, Mail, MessageSquare, ChevronDown, ChevronUp } from "lucide-react";

export default function HelpView({ isDarkMode }) {
  // قائمة بالأسئلة الشائعة لإظهارها وإخفائها ديناميكياً
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    { q: "كيف يمكنني إضافة منتج جديد؟", a: "يمكنك الذهاب إلى تبويب Products من القائمة الجانبية، ثم الضغط على زر Add New Product وملء بيانات المنتج." },
    { q: "كيف أقوم بتفعيل الـ Light Mode؟", a: "توجه إلى صفحة Settings، وستجد سويتش خاص بالتبديل بين الوضع الداكن والوضع الفاتح في أول قسم." },
    { q: "هل بيانات العملاء آمنة بالكامل؟", a: "نعم، لوحة التحكم مشفرة بالكامل وتستخدم بروتوكولات أمان حديثة لحماية كافة البيانات والطلبات." }
  ];

  return (
    <div className="space-y-6 w-full">
      
      {/* 1. قسم الأسئلة الشائعة (FAQs) */}
      <div className={`border ${isDarkMode ? "bg-zinc-900 border-emerald-800" : "bg-gray-200 border-emerald-200"} rounded-xl p-6 shadow-sm`}>
        <div className="flex items-center gap-3 mb-6">
          <HelpCircle className="text-emerald-400" size={22} />
          <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-zinc-800"}`}>Frequently Asked Questions (الأسئلة الشائعة)</h3>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-emerald-800 rounded-lg overflow-hidden bg-zinc-950/20">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-right hover:bg-zinc-800/30 transition-all"
              >
                <span className={`text-sm font-medium ${isDarkMode ? "text-white" : "text-zinc-800"}`}>{faq.q}</span>
                {openFaq === index ? <ChevronUp size={16} className="text-emerald-400" /> : <ChevronDown size={16} className="text-emerald-400" />}
              </button>
              {openFaq === index && (
                <div className="p-4 bg-zinc-950/40 border-t border-emerald-800/60 text-xs text-slate-400 leading-relaxed text-right">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 2. قسم تواصل معنا أو إرسال مشكلة */}
      <div className={` border ${isDarkMode ? "bg-zinc-900 border-emerald-800" : "bg-gray-200 border-emerald-200"} rounded-xl p-6 shadow-sm`}>
        <div className="flex items-center gap-3 mb-4">
          <MessageSquare className="text-emerald-400" size={22} />
          <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-zinc-800"}`}>Contact Support (الدعم الفني)</h3>
        </div>
        <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-zinc-800"} mb-4`}>تواجهكِ مشكلة برمجية أو تقنية؟ أرسلي لنا التفاصيل فوراً.</p>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className={`text-xs block mb-1.5 text-right ${isDarkMode ? "text-slate-400" : "text-zinc-800"}`}>عنوان المشكلة</label>
            <input type="text" placeholder="مثال: مشكلة في تحميل الجرافات" className="w-full bg-zinc-950/50 border border-emerald-800 rounded-lg px-3 py-2 text-sm text-slate-200 outline-none focus:border-emerald-500 text-right" />
          </div>
          <div>
            <label className={`text-xs block mb-1.5 text-right ${isDarkMode ? "text-slate-400" : "text-zinc-800"}`}>تفاصيل المشكلة</label>
            <textarea rows="4" placeholder="اشرحي لنا ما يحدث معكِ بالتفصيل..." className="w-full bg-zinc-950/50 border border-emerald-800 rounded-lg px-3 py-2 text-sm text-slate-200 outline-none focus:border-emerald-500 text-right resize-none"></textarea>
          </div>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium px-4 py-2 rounded-lg transition-all w-full sm:w-auto">
            إرسال التذكرة
          </button>
        </form>
      </div>

      {/* بطاقة التواصل عبر الإيميل باستخدام أيقونة Mail */}
      <div className={`flex items-center gap-4 p-4 border rounded-lg transition-all duration-300
        ${isDarkMode ? "bg-zinc-950/20 border-emerald-800" : "bg-gray-200 border-emerald-200"}`}
      >
        <div className="p-2 bg-zinc-500/10 text-emerald-400 rounded-lg">
          <Mail size={20} />
        </div>
        <div className="text-right flex-1">
          <span className={`text-xs block ${isDarkMode ? "text-slate-400" : "text-zinc-800"}`}>تواصلِ معنا مباشرة عبر البريد الإلكتروني</span>
          <a href="mailto:support@admin.com" className="text-sm font-medium text-emerald-400 hover:underline">support@admin.com</a>
        </div>
      </div>

    </div>
  );
}