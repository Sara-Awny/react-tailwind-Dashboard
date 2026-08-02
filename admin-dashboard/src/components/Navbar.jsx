import { Search, Bell, MessageSquare } from "lucide-react";

export default function Navbar({ isDarkMode, activePanel, setActivePanel }) {
  return (
    // تم تغيير الـ z-index هنا إلى z-50 ليبقى فوق الضباب دائماً
    <header className={`backdrop-blur-md border-b px-6 py-4 flex items-center justify-between sticky top-0 z-50 ${isDarkMode ? "bg-zinc-900/50 text-white border-emerald-800" : "bg-gray-300/50 text-zinc-800 border-emerald-500"}`}>
      
      {/* جزء البحث (يسار) */}
      <div className={`flex items-center gap-2 w-full max-w-md rounded-lg px-3 py-1.5 border transition-all duration-300
        ${isDarkMode ? "bg-zinc-950/40 border-emerald-800" : "bg-emerald-500/50 border-emerald-200"}`}
      >
        <Search className="text-slate-400 mr-2" size={18} />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent text-sm text-slate-200 outline-none w-full placeholder:text-slate-500"
        />
      </div>

      {/* الأيقونات والبروفايل (يمين) */}
      <div className="flex items-center gap-4">
        
        {/* أيقونة الرسائل */}
        <button 
          onClick={() => setActivePanel(activePanel === 'messages' ? null : 'messages')}
          className={`p-2 rounded-lg transition-all relative ${
            activePanel === 'messages' 
              ? 'bg-emerald-500 text-white' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-emerald-500/20'
          }`}
        >
          <MessageSquare size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full"></span>
        </button>

        {/* أيقونة التنبيهات */}
        <button 
          onClick={() => setActivePanel(activePanel === 'notifications' ? null : 'notifications')}
          className={`p-2 rounded-lg transition-all relative ${
            activePanel === 'notifications' 
              ? 'bg-emerald-500 text-white' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-emerald-500/20'
          }`}
        >
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full"></span>
        </button>

        {/* خط فاصل صغير */}
        <div className="w-px h-6 bg-slate-800"></div>

        {/* اسم الأدمن */}
        <div className="text-left hidden sm:flex flex-row items-center gap-2">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
            alt="Admin Profile"
            className="w-10 h-10 rounded-full object-cover border border-emerald-700"
          />
          <div className="flex flex-col">
            <h5 className={`text-sm font-medium ${isDarkMode ? "text-white" : "text-zinc-800"}`}>Alex Chen</h5>
            <span className={`text-xs ${isDarkMode ? "text-slate-500" : "text-zinc-600"}`}>Admin</span>
          </div>
        </div>

      </div>
    </header>
  );
}