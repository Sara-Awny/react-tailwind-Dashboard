export default function OrdersTable({ isDarkMode }) {
  const orders = [
    { id: "#ORD-0012", customer: "Sarah Ahmed", date: "2026-06-24", total: "$120.00", status: "Delivered" },
    { id: "#ORD-0013", customer: "Mohamed Ali", date: "2026-06-25", total: "$85.50", status: "Processing" },
    { id: "#ORD-0014", customer: "Fatma Omar", date: "2026-06-25", total: "$210.00", status: "Delivered" },
    { id: "#ORD-0015", customer: "Khaled Mansour", date: "2026-06-26", total: "$45.00", status: "Pending" },
    { id: "#ORD-0016", customer: "Amr Hassan", date: "2026-06-26", total: "$320.15", status: "Delivered" },
    { id: "#ORD-0017", customer: "Aya Youssef", date: "2026-06-26", total: "$15.99", status: "Cancelled" },
    { id: "#ORD-0018", customer: "Nour Ibrahim", date: "2026-06-26", total: "$99.00", status: "Processing" },
    { id: "#ORD-0019", customer: "Hassan Mahmoud", date: "2026-06-26", total: "$185.00", status: "Delivered" },
    { id: "#ORD-0020", customer: "Mariam Mostafa", date: "2026-06-26", total: "$65.40", status: "Pending" },
    { id: "#ORD-0021", customer: "Ziad Tarek", date: "2026-06-26", total: "$140.00", status: "Delivered" },
  ];

  return (
    <div className={`border ${isDarkMode ? "bg-zinc-900 border-emerald-800" : "bg-gray-200 border-emerald-200"} rounded-xl p-6 shadow-sm`}>
      <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-zinc-800"} mb-4`}>Recent Orders</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-emerald-800 text-emerald-400 text-sm font-medium">
              <th className="pb-3">Order ID</th>
              <th className="pb-3">Customer</th>
              <th className="pb-3">Total</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-800/60 text-sm text-slate-300">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-emerald-800/20 transition-all">
                <td className={`py-3.5 font-medium ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>{order.id}</td>
                <td className={`py-3.5 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>{order.customer}</td>
                <td className={`py-3.5 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>{order.total}</td>
                <td className="py-3.5">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${order.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}