import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";

const stats = [
  {
    label: "Sales",
    value: "$152k",
    change: "+12.5% this month",
    positive: true,
    icon: DollarSign,
    bg: "bg-rose-50",
    iconColor: "text-rose-400",
  },
  {
    label: "Cost",
    value: "$99.7k",
    change: "+4.2% this month",
    positive: true,
    icon: TrendingUp,
    bg: "bg-amber-50",
    iconColor: "text-amber-400",
  },
  {
    label: "Profit",
    value: "$32.1k",
    change: "-2.1% this month",
    positive: false,
    icon: TrendingDown,
    bg: "bg-emerald-50",
    iconColor: "text-emerald-400",
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className={`${stat.bg} rounded-xl p-4 flex items-center gap-4`}>
            <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <Icon className={`w-5 h-5 ${stat.iconColor}`} />
            </div>
            <div>
              <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wide">{stat.label}</p>
              <p className="text-xl font-bold text-gray-800 leading-tight">{stat.value}</p>
              <p className={`text-[11px] mt-0.5 ${stat.positive ? "text-emerald-500" : "text-rose-500"}`}>
                {stat.change}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}