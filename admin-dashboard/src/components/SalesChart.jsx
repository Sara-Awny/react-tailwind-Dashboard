import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const salesData = [
  { name: "Jan", sales: 4000 },
  { name: "Feb", sales: 3000 },
  { name: "Mar", sales: 5000 },
  { name: "Apr", sales: 4500 },
  { name: "May", sales: 6000 },
  { name: "Jun", sales: 5500 },
];

export default function SalesChart({ isDarkMode }) {
  return (
    <div  className={` border rounded-xl p-6 shadow-sm ${isDarkMode ? "bg-zinc-900 border-emerald-800 text-emerald-100" : "bg-gray-200 border-emerald-200 text-emerald-100"}`}>
      <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? "text-white" : "text-zinc-800"}`}>Sales Overview</h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" h="100%">
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="name" stroke="#4a4d4c" fontSize={12} />
            <YAxis stroke="#4a4d4c" fontSize={12} />
            <Tooltip 
              contentStyle={{ backgroundColor: "#0b3d2666", borderColor: "white" }}
              labelStyle={{ color: "#fff" }}
            />
            <Line type="monotone" dataKey="sales" stroke="#4ade80" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}