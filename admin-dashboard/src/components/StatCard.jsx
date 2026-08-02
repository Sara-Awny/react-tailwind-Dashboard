import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function StatCard({ title, value, change, isPositive, icon, isDarkMode }) {
  return (
    <div className={`border rounded-xl p-5 transition-all duration-300 shadow-sm relative overflow-hidden hover:border-emerald-700/60
  ${isDarkMode 
    ? "bg-zinc-900 border-emerald-800" 
    : "bg-gray-200 border-emerald-200"
  }`}>
      <div className="absolute -right-4 -bottom-4 text-slate-800/10 pointer-events-none scale-150">
        {icon}
      </div>

      <div className="flex items-center justify-between">
        <span className={`text-sm font-medium ${isDarkMode ? "text-emerald-400" : "text-zinc-800"}`}>{title}</span>
        <div className="p-2 bg-emerald-900/50 rounded-lg text-emerald-400 border border-emerald-700/40">
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <span className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-zinc-800"}`}>{value}</span>
        <span className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full
          ${isPositive 
            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
            : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
          }`}
        >
          {isPositive ? <ArrowUpRight size={14} className="mr-0.5" /> : <ArrowDownRight size={14} className="mr-0.5" />}
          {change}
        </span>
      </div>
    </div>
  );
}