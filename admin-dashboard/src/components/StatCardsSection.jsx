import { DollarSign, Users, Package, TrendingUp } from "lucide-react";
import StatCard from "./StatCard";

export default function StatCardsSection({ isDarkMode }) {
  const cardData = [
    { title: "Total Sales", value: "$12,400", change: "+12%", isPositive: true, icon: <DollarSign size={20} /> },
    { title: "New Users", value: "345", change: "+5%", isPositive: true, icon: <Users size={20} /> },
    { title: "New Products", value: "28", change: "+2%", isPositive: true, icon: <Package size={20} /> },
    { title: "Conversion Rate", value: "8.2%", change: "-1%", isPositive: false, icon: <TrendingUp size={20} /> },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cardData.map((card, index) => (
        <StatCard
          key={index}
          title={card.title}
          value={card.value}
          change={card.change}
          isPositive={card.isPositive}
          icon={card.icon}
          isDarkMode={isDarkMode}
        />
      ))}
    </div>
  );
}