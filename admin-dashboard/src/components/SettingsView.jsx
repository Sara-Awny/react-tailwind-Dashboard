import { User, Shield, Bell, Sun, Moon } from "lucide-react";

export default function SettingsView({ isDarkMode, setIsDarkMode }) {
  return (
    <div className="space-y-6 grid grid-cols-2 gap-6">
      
      {/* 1. قسم المظهر والـ Theme */}
      <div className={`h-50 border rounded-xl p-6 shadow-sm transition-all duration-300
  ${isDarkMode ? "bg-zinc-900 border-emerald-800 text-white" : "bg-white border-emerald-200 text-emerald-800"}`}
    >
  {/* الهيدر والأيقونة */}
  <div className="flex items-center gap-3 mb-4">
    {isDarkMode ? <Moon className="text-emerald-400" size={22} /> : <Sun className="text-emerald-500" size={22} />}
    <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-slate-800"}`}>
      Appearance (المظهر)
    </h3>
  </div>
  <p className={`text-sm mb-4 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
    اختر مظهر لوحة التحكم المفضل لديك.
  </p>
  {/* الجزء الداخلي المخصص للسويتش */}
  <div className={`flex items-center justify-between p-4 border rounded-lg transition-all duration-300
    ${isDarkMode 
      ? "bg-zinc-950/40 border-emerald-800" 
      : "bg-slate-50 border-slate-200"}`}
  >
    <span className={`text-sm font-medium ${isDarkMode ? "text-slate-200" : "text-slate-700"}`}>
      {isDarkMode ? "الوضع الداكن (Dark Mode)" : "الوضع الفاتح (Light Mode)"}
    </span>
    <button
      onClick={() => setIsDarkMode(!isDarkMode)}
      className={`w-14 h-7 flex items-center rounded-full p-1 transition-all duration-300 ${
        isDarkMode ? "bg-emerald-600 justify-end" : "bg-emerald-300 justify-start"
      }`}
    >
      <div className="w-5 h-5 bg-white rounded-full shadow-md transform transition-all duration-300 flex items-center justify-center text-[10px]">
        {isDarkMode ? "🌙" : "☀️"}
      </div>
    </button>
  </div>
</div>

      {/* 2. قسم الملف الشخصي */}
<div className={`h-50 border rounded-xl p-6 shadow-sm transition-all duration-300
  ${isDarkMode ? "bg-zinc-900 border-emerald-800 text-emerald-100" : "bg-white border-emerald-200 text-[#14221F]"}`}
>
  <div className="flex items-center gap-3 mb-4">
    {/* لون الأيقونة يتغير حسب المود */}
    <User className={isDarkMode ? "text-emerald-400" : "text-emerald-600"} size={22} />
    <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-[#14221F]"}`}>
      Profile Settings
    </h3>
  </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    {/* الحقل الأول: الاسم */}
    <div>
      <label className={`text-xs block mb-1.5 ${isDarkMode ? "text-emerald-300/60" : "text-slate-500"}`}>
        Admin Name
      </label>
      <input 
        type="text" 
        defaultValue="Sara Awny" 
        className={`w-full border rounded-lg px-3 py-2 text-sm outline-none transition-all
          ${isDarkMode 
            ? "bg-[#0B1311]/50 border-[#1F3530] text-slate-200 focus:border-emerald-500" 
            : "bg-[#F4F7F6] border-[#E1E8E6] text-[#14221F] focus:border-emerald-600"}`} 
      />
    </div>
    {/* الحقل الثاني: الإيميل */}
    <div>
      <label className={`text-xs block mb-1.5 ${isDarkMode ? "text-emerald-300/60" : "text-slate-500"}`}>
        Email Address
      </label>
      <input 
        type="email" 
        defaultValue="sara@admin.com" 
        className={`w-full border rounded-lg px-3 py-2 text-sm outline-none transition-all
          ${isDarkMode 
            ? "bg-[#0B1311]/50 border-[#1F3530] text-slate-200 focus:border-emerald-500" 
            : "bg-[#F4F7F6] border-[#E1E8E6] text-[#14221F] focus:border-emerald-600"}`} 
      />
    </div>
  </div>
  {/* زر الحفظ الفخم */}
  <button className="mt-5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-all shadow-sm">
    Save Changes
  </button>
</div>

      {/* 3. قسم الأمان */}
<div className={`h-50 border rounded-xl p-6 shadow-sm transition-all duration-300
  ${isDarkMode ? "bg-zinc-900 border-emerald-800 text-emerald-100" : "bg-white border-emerald-200 text-[#14221F]"}`}
>
  <div className="flex items-center gap-3 mb-4">
    <Shield className={isDarkMode ? "text-emerald-400" : "text-emerald-600"} size={22} />
    <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-[#14221F]"}`}>
      Security
    </h3>
  </div>
  {/* الجزء الداخلي الخاص بالتفعيل */}
  <div className={`flex items-center justify-between p-3 border rounded-lg transition-all duration-300
    ${isDarkMode 
      ? "bg-zinc-950/40 border-emerald-800" 
      : "bg-slate-50 border-slate-200"}`}
  >
    <div>
      <span className={`text-sm font-medium block ${isDarkMode ? "text-slate-200" : "text-[#14221F]"}`}>
        Two-Factor Authentication
      </span>
      <span className={`text-xs ${isDarkMode ? "text-emerald-300/60" : "text-slate-500"}`}>
        تأمين الحساب بخطوتين عبر الهاتف.
      </span>
    </div>
    {/* شارة التفعيل الجاهزة (Enabled) */}
    <span className={`text-xs px-2 py-1 rounded font-medium transition-all
      ${isDarkMode 
        ? "bg-emerald-500/10 text-emerald-400" 
        : "bg-emerald-100 text-emerald-700"}`}
    >
      Enabled
    </span>
  </div>
</div>

      {/* 4. قسم الإشعارات (استخدام أيقونة Bell) */}
<div className={`h-50 border rounded-xl p-6 shadow-sm transition-all duration-300
  ${isDarkMode ? "bg-zinc-900 border-emerald-800 text-emerald-100" : "bg-white border-emerald-200 text-[#14221F]"}`}
>
  <div className="flex items-center gap-3 mb-4">
    <Bell className={isDarkMode ? "text-emerald-400" : "text-emerald-600"} size={22} />
    <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-[#14221F]"}`}>
      Notifications (الإشعارات)
    </h3>
  </div>
  {/* الإطار الداخلي لخيار التشغيل */}
  <div className={`flex items-center justify-between p-3 border rounded-lg transition-all duration-300
    ${isDarkMode 
      ? "bg-zinc-950/40 border-emerald-800" 
      : "bg-slate-50 border-slate-200"}`}
  >
    <span className={`text-sm font-medium ${isDarkMode ? "text-slate-200" : "text-[#14221F]"}`}>
      تلقي تنبيهات عند حدوث مبيعات جديدة
    </span>
    
    {/* الـ Checkbox الذكي */}
    <input 
      type="checkbox" 
      defaultChecked 
      className={`w-4 h-4 accent-emerald-600 cursor-pointer rounded focus:ring-emerald-500 transition-all
        ${isDarkMode 
          ? "bg-zinc-950 border-emerald-800" 
          : "bg-white border-slate-300"}`} 
    />
  </div>
</div>
    </div>
  );
}