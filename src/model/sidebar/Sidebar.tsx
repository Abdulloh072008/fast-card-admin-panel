import { LayoutDashboard, ShoppingCart, Package, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Orders",    icon: ShoppingCart,    path: "/orders",    badge: 16 },
  { label: "Products",  icon: Package,          path: "/products" },
  { label: "Others",    icon: Layers,           path: "/others" },
];

export default function Sidebar() {
  return (
    <aside className="w-[220px] min-h-[calc(100vh-64px)] bg-[#1C2536] flex flex-col ">

      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all",
                  isActive
                    ? "bg-white/10 text-white font-medium"
                    : "text-white/50 hover:text-white/80 hover:bg-white/5"
                )
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <Badge className="bg-[#DB4444] text-white text-[10px] px-1.5 py-0 h-4 rounded-full">
                  {item.badge}
                </Badge>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}