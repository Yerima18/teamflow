"use client";

import { useSession, signOut } from "next-auth/react";
import { LayoutDashboard, CheckSquare, FileText, Calendar, Users, Sparkles, Settings, LogOut, PanelLeftClose, X } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";

interface SidebarProps {
  page: string;
  onNavigate: (page: string) => void;
  open: boolean;
  onToggle: () => void;
}

const navItems = [
  { key: "home", icon: LayoutDashboard, label: "Overview" },
  { key: "tasks", icon: CheckSquare, label: "Tasks" },
  { key: "notes", icon: FileText, label: "Notes" },
  { key: "calendar", icon: Calendar, label: "Calendar" },
  { key: "team", icon: Users, label: "Team" },
  { key: "ai", icon: Sparkles, label: "AI Assistant" },
];

export function Sidebar({ page, onNavigate, open, onToggle }: SidebarProps) {
  const { data: session } = useSession();

  const handleNavigate = (key: string) => {
    onNavigate(key);
    // Close sidebar on mobile after navigation
    if (window.innerWidth < 768) onToggle();
  };

  return (
    <>
      {/* Mobile overlay backdrop */}
      {open && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-20 animate-fade-in"
          onClick={onToggle}
        />
      )}

      <aside
        className={`
          fixed md:relative z-30 md:z-10
          h-full bg-surface-50 dark:bg-dark-50 border-r border-surface-200 dark:border-dark-150
          flex flex-col transition-all duration-300 ease-in-out overflow-hidden
          ${open ? "w-[260px] min-w-[260px] translate-x-0" : "w-0 min-w-0 -translate-x-full md:translate-x-0 border-r-0"}
        `}
      >
        <div className="px-4 pt-5 pb-3 flex items-center justify-between">
          <h1 className="font-display text-xl font-semibold tracking-tight whitespace-nowrap">
            team<span className="text-brand-400">.</span>flow
          </h1>
          <button onClick={onToggle} className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors">
            <span className="hidden md:block"><PanelLeftClose size={16} /></span>
            <span className="md:hidden"><X size={16} /></span>
          </button>
        </div>

        <nav className="flex-1 px-2 overflow-y-auto">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-3 pt-4 pb-1.5">Workspace</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = page === item.key;
            return (
              <button
                key={item.key}
                onClick={() => handleNavigate(item.key)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  active ? "bg-brand-400/8 text-brand-400" : "text-gray-500 dark:text-gray-400 hover:bg-surface-150 dark:hover:bg-dark-100 hover:text-gray-700 dark:hover:text-gray-200"
                }`}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
          <div className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-3 pt-5 pb-1.5">Settings</div>
          <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-surface-150 dark:hover:bg-dark-100 hover:text-gray-700 dark:hover:text-gray-200 transition-all">
            <Settings size={18} strokeWidth={1.8} />
            <span className="whitespace-nowrap">Preferences</span>
          </button>
        </nav>

        <div className="px-3 py-3 border-t border-surface-200 dark:border-dark-150">
          <div className="flex items-center gap-2.5">
            <Avatar name={session?.user?.name || "User"} color="#E8A87C" size="md" />
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-semibold truncate">{session?.user?.name || "User"}</div>
              <div className="text-[11px] text-gray-400 dark:text-gray-500 truncate">{session?.user?.email}</div>
            </div>
            <button onClick={() => signOut({ callbackUrl: "/login" })} className="p-1.5 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors" title="Sign out">
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
