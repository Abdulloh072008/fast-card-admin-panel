import { Search, Bell, ChevronDown, User, Settings, LogOut, HelpCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import logo from "../../assets/img/Group 1116606595-4.png"

export default function Header() {
  return (
    <header className="h-[60px] bg-[#1C2536]  flex items-center px-6 gap-4 shrink-0">
      <img src={logo} alt="" />
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search..."
          className="pl-9 h-9 bg-gray-50 border-gray-200 text-sm focus-visible:ring-1 focus-visible:ring-[#DB4444]/30"
        />
      </div>
      <div className="flex items-center gap-3 ml-auto">
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-gray-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#DB4444] rounded-full" />
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-[#DB4444] text-white text-xs font-semibold">RK</AvatarFallback>
              </Avatar>
              <div className="text-left hidden sm:block">
                <p className="text-sm font-medium text-white leading-none">Randhir kumar</p>
                <p className="text-xs text-gray-400 mt-0.5">Admin</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel className="text-xs text-gray-400 font-normal">My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 text-sm cursor-pointer">
              <User className="w-4 h-4 text-gray-400" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2 text-sm cursor-pointer">
              <Settings className="w-4 h-4 text-gray-400" /> Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2 text-sm cursor-pointer">
              <HelpCircle className="w-4 h-4 text-gray-400" /> Help & Support
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 text-sm cursor-pointer text-[#DB4444] focus:text-[#DB4444]">
              <LogOut className="w-4 h-4" /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}