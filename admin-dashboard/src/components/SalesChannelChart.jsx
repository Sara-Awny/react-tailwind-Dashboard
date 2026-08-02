import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const channelData = [
  { name: "Website", value: 5400 },
  { name: "Mobile App", value: 3200 },
  { name: "Social Media", value: 2100 },
];

export default function SalesChannelChart({ isDarkMode }) {
  return (
    <div className={`border ${isDarkMode ? "bg-zinc-900 border-emerald-800" : "bg-gray-200 border-emerald-200"} rounded-xl p-6 shadow-sm`}>
      <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-zinc-800"} mb-4`}>Sales by Channel</h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" h="100%">
          <BarChart data={channelData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip contentStyle={{backgroundColor: "#0b3d26c5", borderColor: "white"}} />
            <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}