import { LayoutDashboard, ShoppingBag, Users, Settings, HelpCircle, BarChart2 } from "lucide-react";

export default function Sidebar({ activeTab, setActiveTab, isDarkMode }) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { id: "sales", label: "Sales", icon: <BarChart2 size={20} /> },
    { id: "products", label: "Products", icon: <ShoppingBag size={20} /> },
    { id: "users", label: "Users", icon: <Users size={20} /> },
    { id: "settings", label: "Settings", icon: <Settings size={20} /> },
    { id: "help", label: "Help", icon: <HelpCircle size={20} /> },
  ];

  return (
    <aside className={`w-64 ${isDarkMode ? "bg-zinc-900" : "bg-gray-200"} flex flex-col justify-between h-full z-20 rounded-br-10 rounded-tr-10 overflow-x-hidden`}>
      <div>
        {/* اللوجو الخاص بالـ Admin */}
        <div className="p-6 flex items-center gap-1">
          <span className="text-5xl font-bold text-emerald-500">E</span>
          <h1 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-zinc-800"} underline`}>lysian Store</h1>
        </div>

        {/* قائمة التبويبات الحية */}
        <nav className="pl-4 pt-4 space-y-1.5 overflow-visible border-t border-emerald-500">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-l-full text-sm font-medium transition-all group relative hover:cursor-pointer
  ${isActive 
    ? isDarkMode
      ? "bg-zinc-800 text-emerald-400 shadow-lg shadow-emerald-600/20 " + 
        "before:content-[''] before:absolute before:w-8 before:h-8 before:-top-8 before:left-53 before:rounded-br-full before:shadow-[0_15px_0_0_#27272a] " +
        "after:content-[''] after:absolute after:w-8 after:h-8 after:-bottom-8 after:left-53 after:rounded-tr-full after:shadow-[0_-15px_0_0_#27272a] "
      : "bg-slate-50 text-emerald-600 shadow-sm " + // هنا قلبنا الزرار لـ bg-slate-50 في الفاتح
        "before:content-[''] before:absolute before:w-8 before:h-8 before:-top-8 before:left-53 before:rounded-br-full before:shadow-[0_15px_0_0_#f8fafc] " + // الحفرة الفوقانية بلون slate-50
        "after:content-[''] after:absolute after:w-8 after:h-8 after:-bottom-8 after:left-53 after:rounded-tr-full after:shadow-[0_-15px_0_0_#f8fafc] "   // الحفرة التحتانية بلون slate-50
    : isDarkMode ? "text-slate-400 " : "text-slate-600 " // التابات غير النشطة حسب المود
  }`}
              >
                <div className={`${isActive ? "text-zinc-400" : "text-slate-400 group-hover:text-emerald-400"}`}>
                  {item.icon}
                </div>
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* الجزء السفلي (معلومات الأدمن) */}
      <div className={`p-4 border-t border-emerald-500/60 ${isDarkMode ? "bg-slate-950/20" : "bg-gray-300"}`}>
        <div className="flex items-center gap-3 p-2 bg-emerald-900/10 border border-emerald-500/40 rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
            alt="Admin Profile"
            className="w-10 h-10 rounded-full object-cover border border-emerald-500"
          />
          <div className="overflow-hidden">
            <h4 className={`text-sm font-semibold ${isDarkMode ? "text-white" : "text-zinc-800"} truncate`}>Alex Chen</h4>
            <p className={`text-xs ${isDarkMode ? "text-slate-500" : "text-slate-600"} truncate`}>Manager, NY</p>
          </div>
        </div>
      </div>
    </aside>
  );
}