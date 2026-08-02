import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatCardsSection from "./components/StatCardsSection";
import SalesChart from "./components/SalesChart";
import CategoryDistributionChart from "./components/CategoryDistributionChart";
import SalesChannelChart from "./components/SalesChannelChart";
import ProductsTable from "./components/ProductsTable";
import OrdersTable from "./components/OrdersTable";
import UsersTable from "./components/UsersTable";
import SettingsView from "./components/SettingsView";
import HelpView from "./components/HelpView";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // 1. إضافة الـ State الخاص بالقائمة الجانبية (الرسائل والتنبيهات)
  const [activePanel, setActivePanel] = useState(null); 

  // دالة عرض المحتوى بناءً على التبويب المختار مع تمرير الـ isDarkMode
  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <>
            {/* 1. صف الكروت الإحصائية الأربعة */}
            <StatCardsSection isDarkMode={isDarkMode} />
            
            {/* 2. صف الرسوم البيانية الكبيرة */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <SalesChart isDarkMode={isDarkMode} />
              </div>
              <div>
                <CategoryDistributionChart isDarkMode={isDarkMode} />
              </div>
            </div>

            {/* 3. صف جدول المنتجات وقنوات البيع */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ProductsTable isDarkMode={isDarkMode} />
              </div>
              <div>
                <SalesChannelChart isDarkMode={isDarkMode} />
              </div>
            </div>

            {/* 4. صف جدول الطلبات الأخيرة */}
            <OrdersTable isDarkMode={isDarkMode} />
          </>
        );
      case "sales":
        return (
          <div className="space-y-6">
            <SalesChart isDarkMode={isDarkMode} />
            <SalesChannelChart isDarkMode={isDarkMode} />
          </div>
        );
      case "products":
        return (
          <div className="space-y-6">
            <ProductsTable isDarkMode={isDarkMode} />
          </div>
        );
      case "users":
        return (
          <div className="space-y-8 ">
            {/* كروت سريعة خاصة بقسم المستخدمين تتأثر بالمود الحقيقي */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className={`border rounded-xl p-5 shadow-sm transition-all duration-300
                ${isDarkMode ? "bg-zinc-900 border-emerald-800 text-white" : "bg-white border-slate-200 text-slate-800"}`}>
                <span className={`text-xs font-medium block ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Total Users</span>
                <span className="text-2xl font-bold block mt-2">1,245</span>
              </div>
              <div className={`border rounded-xl p-5 shadow-sm transition-all duration-300
                ${isDarkMode ? "bg-zinc-900 border-emerald-800 text-white" : "bg-white border-slate-200 text-slate-800"}`}>
                <span className={`text-xs font-medium block ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Active Users</span>
                <span className="text-2xl font-bold text-emerald-400 block mt-2">1,180</span>
              </div>
              <div className={`border rounded-xl p-5 shadow-sm transition-all duration-300
                ${isDarkMode ? "bg-zinc-900 border-emerald-800 text-white" : "bg-white border-slate-200 text-slate-800"}`}>
                <span className={`text-xs font-medium block ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>New Today</span>
                <span className="text-2xl font-bold text-emerald-400 block mt-2">+12</span>
              </div>
              <div className={`border rounded-xl p-5 shadow-sm transition-all duration-300
                ${isDarkMode ? "bg-zinc-900 border-emerald-800 text-white" : "bg-white border-slate-200 text-slate-800"}`}>
                <span className={`text-xs font-medium block ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Churn Rate</span>
                <span className="text-2xl font-bold text-rose-400 block mt-2">2.4%</span>
              </div>
            </div>

            {/* جدول المستخدمين الفعلي */}
            <UsersTable isDarkMode={isDarkMode} />
          </div>
        );
      case "settings":
        return <SettingsView isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />;

      case "help":
        return <HelpView isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />;
      default:
        return <div className={`text-center py-10 ${isDarkMode ? "text-white" : "text-slate-800"}`}>الصفحة غير موجودة</div>;
    }
  };
  return (
    <div className={`flex h-screen overflow-hidden font-sans transition-colors duration-300 relative
      ${isDarkMode ? "bg-zinc-800 text-slate-100" : "bg-slate-50 text-slate-900"}`}
    >
      {/* تمرير الـ state للسايدبار */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isDarkMode={isDarkMode} />
      <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden relative">
        {/* 2. تمرير الـ Props الجديدة للـ Navbar هنا */}
        <Navbar isDarkMode={isDarkMode} activePanel={activePanel} setActivePanel={setActivePanel} />
        {/* 3. طبقة الضباب (Overlay) - تبدأ من تحت النافبار مباشرة وتغطي الـ main والـ sidebar الأساسي */}
        {activePanel && (
          <div 
            onClick={() => setActivePanel(null)} // عند الضغط برة تقفل اللوحة
            className="fixed inset-0 top-[73px] bg-black/20 backdrop-blur-md z-40 transition-all duration-300"
          />
        )}
        {/* 4. اللوحة الجانبية اليمنى لعرض الرسائل والتنبيهات (بدون صور) */}
        <div className={`fixed top-[73px] right-0 bottom-0 w-80 shadow-2xl z-45 transform transition-transform duration-300 ease-in-out border-l
          ${activePanel ? "translate-x-0" : "translate-x-full"}
          ${isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-slate-200 text-zinc-800"}`}
        >
          <div className="p-6">
            {/* عرض محتوى الرسائل */}
            {activePanel === 'messages' && (
              <div className="transition-opacity duration-300">
                <h3 className="text-md font-bold border-b pb-3 border-emerald-600/30 flex items-center gap-2">
                   صندوق الرسائل
                </h3>
                <div className="mt-16 text-center text-slate-400 dark:text-zinc-500 py-8">
                  <p className="text-4xl mb-3">✉️</p>
                  <p className="text-sm font-medium">لا توجد رسائل جديدة إلى الآن</p>
                </div>
              </div>
            )}
            {/* عرض محتوى التنبيهات */}
            {activePanel === 'notifications' && (
              <div className="transition-opacity duration-300">
                <h3 className="text-md font-bold border-b pb-3 border-emerald-600/30 flex items-center gap-2">
                  التنبيهات الحالية
                </h3>
                <div className="mt-16 text-center text-slate-400 dark:text-zinc-500 py-8">
                  <p className="text-4xl mb-3">📭</p>
                  <p className="text-sm font-medium">لا توجد تنبيهات جديدة حالياً</p>
                </div>
              </div>
            )}
          </div>
        </div>
        {/* محتوى لوحة التحكم الأصلي */}
        <main className="p-6 max-w-7xl w-full mx-auto space-y-8 bg-zinc-850">
          <div>
            <h1 className={`text-2xl font-bold capitalize tracking-wide ${isDarkMode ? "text-white" : "text-slate-800"}`}>
              {activeTab} Overview
            </h1>
            <p className={`text-sm mt-1 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
              مرحباً بكِ مجدداً في لوحة التحكم الخاصة بكِ.
            </p>
          </div>
          {/* استدعاء المحتوى الفعلي */}
          {renderContent()}
        </main>
      </div>
    </div>
  );
}