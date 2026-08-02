import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const categoryData = [
  { name: "Electronics", value: 4500 },
  { name: "Clothing", value: 3000 },
  { name: "Home & Kitchen", value: 2000 },
  { name: "Books", value: 1500 },
];

const COLORS = ["#0c7d5c", "#6f2636", "#a38743", "#f3a465"];

export default function CategoryDistributionChart({ isDarkMode }) {
  return (
    <div className={`border ${isDarkMode ? "bg-zinc-900 border-emerald-800" : "bg-gray-200 border-emerald-200"} rounded-xl p-6 shadow-sm`}>
      <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-zinc-800"} mb-4`}>Category Distribution</h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" h="100%">
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: "#e7efecc5", borderColor: "green"}} />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}