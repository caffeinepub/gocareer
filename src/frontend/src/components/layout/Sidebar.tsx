import { cn } from "@/lib/utils";
import {
  Briefcase,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Settings,
  Sparkles,
  User,
} from "lucide-react";
import type { AppPage } from "../../context/AppContext";

interface NavItem {
  id: AppPage;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { id: "explore", label: "Explore Jobs", icon: <Briefcase size={18} /> },
  {
    id: "applications",
    label: "My Applications",
    icon: <ClipboardList size={18} />,
  },
  { id: "messages", label: "Messages", icon: <MessageSquare size={18} /> },
  { id: "profile", label: "Profile", icon: <User size={18} /> },
  { id: "settings", label: "Settings", icon: <Settings size={18} /> },
];

interface SidebarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  onSignOut: () => void;
  userName: string;
}

export function Sidebar({
  currentPage,
  onNavigate,
  onSignOut,
  userName,
}: SidebarProps) {
  return (
    <aside
      className="fixed left-0 top-0 h-full w-64 flex flex-col z-40"
      style={{
        background: "linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%)",
        boxShadow: "4px 0 20px rgba(30, 64, 175, 0.3)",
      }}
    >
      {/* Brand */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-blue-400">
            <Sparkles size={18} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white tracking-tight">
              GoCareer
            </h1>
            <p className="text-xs text-blue-200">Find your dream job</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              type="button"
              key={item.id}
              data-ocid={`nav.${item.id}.link`}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-white/20 text-white"
                  : "text-white/80 hover:text-white hover:bg-white/10",
              )}
            >
              <span className={cn(isActive ? "text-white" : "text-white/80")}>
                {item.icon}
              </span>
              <span>{item.label}</span>
              {item.id === "messages" && (
                <span className="ml-auto text-xs font-semibold px-1.5 py-0.5 rounded-full bg-orange-500 text-white">
                  3
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User + Sign Out */}
      <div className="px-3 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-4 py-2 mb-2">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white bg-blue-400">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {userName}
            </p>
            <p className="text-xs text-blue-200">Candidate</p>
          </div>
        </div>
        <button
          type="button"
          data-ocid="nav.sign_out.button"
          onClick={onSignOut}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all duration-150"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
