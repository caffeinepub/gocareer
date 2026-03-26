import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Bell, ChevronDown, Search } from "lucide-react";
import type { AppPage } from "../../context/AppContext";

interface HeaderProps {
  userName: string;
  onNavigate: (page: AppPage) => void;
  onSignOut: () => void;
}

export function Header({ userName, onNavigate, onSignOut }: HeaderProps) {
  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-white border-b border-blue-100 z-30 flex items-center px-6 gap-4">
      {/* Search */}
      <div className="flex-1 max-w-md relative">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400"
        />
        <Input
          data-ocid="header.search_input"
          placeholder="Search jobs, companies…"
          className="pl-9 h-9 rounded-full bg-blue-50 border-blue-200 text-sm focus-visible:ring-blue-300"
        />
      </div>

      <div className="flex-1" />

      {/* Notifications */}
      <button
        type="button"
        data-ocid="header.notifications.button"
        className="relative p-2 rounded-full hover:bg-blue-50 transition-colors"
      >
        <Bell size={18} className="text-blue-600" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500" />
      </button>

      {/* User Avatar */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            data-ocid="header.user.dropdown"
            className="flex items-center gap-2.5 pl-3 pr-2 py-1.5 rounded-full hover:bg-blue-50 transition-colors"
          >
            <Avatar className="w-7 h-7">
              <AvatarFallback className="text-xs font-bold text-white bg-blue-500">
                {userName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium text-gray-800">
              {userName}
            </span>
            <ChevronDown size={14} className="text-gray-500" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem onClick={() => onNavigate("profile")}>
            My Profile
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onNavigate("settings")}>
            Settings
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onSignOut} className="text-destructive">
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
