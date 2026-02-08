"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Sun, Moon, PanelLeft, X } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";

interface TopbarProps {
  title: string;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onNavigate: (page: string) => void;
  searchData?: { tasks: any[]; notes: any[]; events: any[]; members: any[] };
}

export function Topbar({ title, sidebarOpen, onToggleSidebar, onNavigate, searchData }: TopbarProps) {
  const { theme, toggle } = useTheme();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (mobileSearchOpen) mobileInputRef.current?.focus();
  }, [mobileSearchOpen]);

  const results: { type: string; name: string; sub: string; page: string }[] = [];
  if (query.trim() && searchData) {
    const q = query.toLowerCase();
    const colLabels: Record<string, string> = { backlog: "Backlog", inProgress: "In Progress", review: "Review", done: "Done" };
    searchData.tasks?.forEach((t: any) => {
      if (t.title.toLowerCase().includes(q) || t.tags?.some((tag: string) => tag.includes(q)))
        results.push({ type: "task", name: t.title, sub: colLabels[t.column] || t.column, page: "tasks" });
    });
    searchData.members?.forEach((m: any) => {
      if (m.name.toLowerCase().includes(q) || m.role?.toLowerCase().includes(q))
        results.push({ type: "member", name: m.name, sub: m.role, page: "team" });
    });
    searchData.events?.forEach((e: any) => {
      if (e.title.toLowerCase().includes(q))
        results.push({ type: "event", name: e.title, sub: `${e.date?.slice(0, 10)} ${e.time}`, page: "calendar" });
    });
    searchData.notes?.forEach((n: any) => {
      if (n.title.toLowerCase().includes(q) || n.content?.toLowerCase().includes(q))
        results.push({ type: "note", name: n.title, sub: n.updatedAt?.slice(0, 10) || "", page: "notes" });
    });
  }

  const handleSelect = (page: string) => {
    onNavigate(page);
    setQuery("");
    setFocused(false);
    setMobileSearchOpen(false);
  };

  const SearchResults = () => {
    if (!query.trim()) return null;
    return (
      <div className="absolute top-full left-0 right-0 md:left-auto md:right-0 mt-1 md:w-[380px] max-h-[400px] overflow-y-auto bg-white dark:bg-dark-0 border border-surface-200 dark:border-dark-150 rounded-xl shadow-lg z-50 p-2">
        {results.length === 0 ? (
          <div className="py-4 text-center text-sm text-gray-400">No results for &ldquo;{query}&rdquo;</div>
        ) : (
          results.slice(0, 8).map((r, i) => (
            <button key={i} onClick={() => handleSelect(r.page)} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors text-left">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 bg-surface-100 dark:bg-dark-150 px-1.5 py-0.5 rounded shrink-0">{r.type}</span>
              <span className="text-[13px] font-medium flex-1 truncate">{r.name}</span>
              <span className="text-[11px] text-gray-400 whitespace-nowrap hidden sm:block">{r.sub}</span>
            </button>
          ))
        )}
      </div>
    );
  };

  return (
    <header className="h-[52px] min-h-[52px] border-b border-surface-200 dark:border-dark-150 flex items-center px-3 md:px-5 gap-2 md:gap-3 bg-white dark:bg-dark-0 transition-colors relative">
      {/* Sidebar toggle — always visible on mobile */}
      <button onClick={onToggleSidebar} className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors md:hidden">
        <PanelLeft size={18} />
      </button>
      {!sidebarOpen && (
        <button onClick={onToggleSidebar} className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors hidden md:flex">
          <PanelLeft size={18} />
        </button>
      )}

      <h2 className="font-display text-base md:text-lg font-medium flex-1 tracking-tight truncate">{title}</h2>

      {/* Desktop search */}
      <div className="relative hidden md:block">
        <div className={`flex items-center gap-2 bg-surface-100 dark:bg-dark-100 border rounded-lg px-3 py-1.5 transition-all ${focused ? "w-[300px] border-brand-400 ring-2 ring-brand-400/20" : "w-[220px] border-surface-200 dark:border-dark-150"}`}>
          <Search size={15} className="text-gray-400 shrink-0" />
          <input ref={inputRef} type="text" placeholder="Search... ⌘K" value={query} onChange={(e) => setQuery(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setTimeout(() => setFocused(false), 200)} className="bg-transparent border-none outline-none text-[13px] text-gray-900 dark:text-gray-100 placeholder:text-gray-400 w-full ring-0" />
          {query && <button onClick={() => setQuery("")} className="text-gray-400 hover:text-gray-600"><X size={14} /></button>}
        </div>
        {focused && query.trim() && <SearchResults />}
      </div>

      {/* Mobile search button */}
      <button onClick={() => setMobileSearchOpen(true)} className="md:hidden p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
        <Search size={18} />
      </button>

      {/* Mobile search overlay */}
      {mobileSearchOpen && (
        <div className="md:hidden fixed inset-0 bg-white dark:bg-dark-0 z-50 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex-1 flex items-center gap-2 bg-surface-100 dark:bg-dark-100 border border-surface-200 dark:border-dark-150 rounded-lg px-3 py-2.5">
              <Search size={15} className="text-gray-400 shrink-0" />
              <input ref={mobileInputRef} type="text" placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} className="bg-transparent border-none outline-none text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 w-full ring-0" />
            </div>
            <button onClick={() => { setMobileSearchOpen(false); setQuery(""); }} className="text-sm text-gray-500 font-medium px-2">Cancel</button>
          </div>
          {query.trim() && (
            <div className="space-y-1">
              {results.length === 0 ? (
                <div className="py-8 text-center text-sm text-gray-400">No results</div>
              ) : (
                results.slice(0, 8).map((r, i) => (
                  <button key={i} onClick={() => handleSelect(r.page)} className="w-full flex items-center gap-2.5 px-3 py-3 rounded-lg hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors text-left">
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 bg-surface-100 dark:bg-dark-150 px-1.5 py-0.5 rounded">{r.type}</span>
                    <span className="text-[13px] font-medium flex-1 truncate">{r.name}</span>
                    <span className="text-[11px] text-gray-400">{r.sub}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}

      {/* Theme toggle */}
      <button onClick={toggle} className="p-2 rounded-lg border border-surface-200 dark:border-dark-150 bg-surface-50 dark:bg-dark-50 text-gray-500 dark:text-gray-400 hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors">
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </header>
  );
}
