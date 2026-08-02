import { useState } from "react";
import { Edit2, Trash2, UserCheck, UserX } from "lucide-react";

const initialUsers = [
  { id: 1, name: "Ahmed Ali", email: "ahmed@example.com", role: "Admin", status: "Active", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120" },
  { id: 2, name: "Sarah Taylor", email: "sarah@example.com", role: "Moderator", status: "Active", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120" },
  { id: 3, name: "Mohamed Hassan", email: "mohamed@example.com", role: "User", status: "Inactive", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120" },
  { id: 4, name: "Amira Omar", email: "amira@example.com", role: "User", status: "Active", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=120" },
  { id: 5, name: "Omar Khaled", email: "omar@example.com", role: "User", status: "Inactive", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=120" },
];

export default function UsersTable({ isDarkMode }) {
  // تفعيل الـ setUsers لتعديل المصفوفة
  const [users, setUsers] = useState(initialUsers);

  // 1. دالة إضافة مستخدم جديد ببيانات افتراضية سريعة
  const handleAddUser = () => {
    const names = ["Youssef Karim", "Fatma Nour", "Ziad Mahmoud", "Layla Hany"];
    const emails = ["youssef@example.com", "fatma@example.com", "ziad@example.com", "layla@example.com"];
    const roles = ["User", "Moderator"];
    
    const randomIdx = Math.floor(Math.random() * names.length);

    const newUser = {
      id: Date.now(), // ID فريد يعتمد على الوقت الحقيقي
      name: names[randomIdx],
      email: emails[randomIdx],
      role: roles[Math.floor(Math.random() * roles.length)],
      status: "Active",
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000)}?q=80&w=120`
    };

    setUsers([newUser, ...users]); // إضافة المستخدم الجديد في أول الجدول
  };

  // 2. دالة حذف مستخدم
  const handleDeleteUser = (id) => {
    if (confirm("هل أنتِ متأكدة من حذف هذا المستخدم؟")) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  // 3. دالة تبديل حالة المستخدم (نشط / غير نشط) عند الضغط عليها
  const toggleStatus = (id) => {
    setUsers(users.map(user => 
      user.id === id 
        ? { ...user, status: user.status === "Active" ? "Inactive" : "Active" } 
        : user
    ));
  };

  return (
    <div className={`border ${isDarkMode ? "bg-zinc-900 border-emerald-800" : "bg-gray-200 border-emerald-200"} rounded-xl p-6 shadow-sm overflow-hidden`}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 gap-4">
        <div>
          <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-zinc-800"}`}>All Users</h3>
          <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"} mt-0.5`}>إدارة صلاحيات المستخدمين وحساباتهم.</p>
        </div>
        {/* ربط دالة الإضافة بالزر */}
        <button 
          onClick={handleAddUser}
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all shadow-md active:scale-95"
        >
          Add New User
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-emerald-800 text-emerald-400 text-sm font-medium">
              <th className="pb-3">User</th>
              <th className="pb-3">Email</th>
              <th className="pb-3">Role</th>
              <th className="pb-3">Status</th>
              <th className="pb-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className={`divide-y text-sm ${isDarkMode ? "divide-zinc-800 text-slate-300" : "divide-slate-300 text-zinc-700"}`}>
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-emerald-600/5 transition-all group">
                <td className={`py-3.5 font-medium flex items-center gap-3 ${isDarkMode ? "text-white" : "text-zinc-800"}`}>
                  <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover border border-slate-700" />
                  <span>{user.name}</span>
                </td>
                <td className={`py-3.5 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>{user.email}</td>
                <td className="py-3.5">
                  <span className={`px-2.5 py-0.5 rounded-md text-xs font-medium 
                    ${user.role === 'Admin' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 
                      user.role === 'Moderator' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                      'bg-slate-500/10 text-slate-400 border border-slate-500/20'}`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="py-3.5">
                  {/* جعل زر الحالة قابلاً للضغط للتبديل السريع */}
                  <button 
                    onClick={() => toggleStatus(user.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-all hover:scale-105 active:scale-95
                      ${user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}
                  >
                    {user.status === 'Active' ? <UserCheck size={12} /> : <UserX size={12} />}
                    {user.status}
                  </button>
                </td>
                <td className="py-3.5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-emerald-800/30 rounded-md transition-all">
                      <Edit2 size={16} />
                    </button>
                    {/* ربط دالة الحذف بالزر وتمرير الـ id الخاص بالمستخدم */}
                    <button 
                      onClick={() => handleDeleteUser(user.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-800/30 rounded-md transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {users.length === 0 && (
          <div className="text-center py-8 text-slate-500">
            لا يوجد مستخدمين حالياً. اضغطي على Add New User لإضافة مستخدم.
          </div>
        )}
      </div>
    </div>
  );
}