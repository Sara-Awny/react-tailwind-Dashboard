export default function ProductsTable({ isDarkMode }) {
  const products = [
    { id: 1, name: "Wireless Headphones", category: "Electronics", price: "$99.00", stock: 45 },
    { id: 2, name: "Running Shoes", category: "Clothing", price: "$75.00", stock: 12 },
    { id: 3, name: "Coffee Maker", category: "Home", price: "$49.99", stock: 8 },
    { id: 4, name: "Smart Watch", category: "Electronics", price: "$199.50", stock: 22 },
    { id: 5, name: "Leather Wallet", category: "Clothing", price: "$35.00", stock: 60 },
    { id: 6, name: "Blender Pro", category: "Home", price: "$85.00", stock: 15 },
    { id: 7, name: "Gaming Mouse", category: "Electronics", price: "$45.99", stock: 30 },
    { id: 8, name: "Winter Jacket", category: "Clothing", price: "$120.00", stock: 5 },
    { id: 9, name: "Desk Lamp", category: "Home", price: "$29.99", stock: 50 },
    { id: 10, name: "Mechanical Keyboard", category: "Electronics", price: "$129.00", stock: 18 },
    { id: 11, name: "Yoga Mat", category: "Fitness", price: "$25.00", stock: 40 },
    { id: 12, name: "Sunscreen SPF 50", category: "Beauty", price: "$18.50", stock: 85 },
    { id: 13, name: "Water Bottle", category: "Fitness", price: "$15.99", stock: 100 },
    { id: 14, name: "Backpack Pro", category: "Clothing", price: "$65.00", stock: 25 },
    { id: 15, name: "Air Purifier", category: "Home", price: "$149.00", stock: 7 }
  ];

  return (
    <div className={`border ${isDarkMode ? "bg-zinc-900 border-emerald-800" : "bg-gray-200 border-emerald-200"} rounded-xl p-6 shadow-sm overflow-hidden`}>
      <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-zinc-800"} mb-4`}>Top Products</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-emerald-800 text-emerald-400 text-sm font-medium">
              <th className="pb-3">Product Name</th>
              <th className="pb-3">Category</th>
              <th className="pb-3">Price</th>
              <th className="pb-3">Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-sm text-slate-300">
            {products.map((prod) => (
              <tr key={prod.id} className="hover:bg-slate-800/30 transition-all">
                <td className={`py-3.5 font-medium ${isDarkMode ? "text-white" : "text-zinc-800"}`}>{prod.name}</td>
                <td className={`py-3.5 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>{prod.category}</td>
                <td className={`py-3.5 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>{prod.price}</td>
                <td className="py-3.5">
                  <span className={`px-2 py-0.5 rounded text-xs ${prod.stock > 10 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                    {prod.stock} left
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