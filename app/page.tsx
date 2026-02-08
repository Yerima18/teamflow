"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { OverviewPage } from "@/components/pages/overview";
import { TasksPage } from "@/components/pages/tasks";
import { NotesPage } from "@/components/pages/notes";
import { CalendarPage } from "@/components/pages/calendar";
import { TeamPage } from "@/components/pages/team";
import { AIPage } from "@/components/pages/ai-chat";

const PAGE_TITLES: Record<string, string> = {
  home: "Overview",
  tasks: "Tasks",
  notes: "Notes",
  calendar: "Calendar",
  team: "Team",
  ai: "AI Assistant",
};

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [page, setPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false); // closed by default on mobile
  const [tasks, setTasks] = useState<any[]>([]);
  const [notes, setNotes] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Open sidebar by default on desktop
  useEffect(() => {
    if (window.innerWidth >= 768) setSidebarOpen(true);
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  const fetchData = useCallback(async () => {
    try {
      const [tasksRes, notesRes, eventsRes, teamRes] = await Promise.all([
        fetch("/api/tasks"), fetch("/api/notes"), fetch("/api/events"), fetch("/api/team"),
      ]);
      if (tasksRes.ok) setTasks(await tasksRes.json());
      if (notesRes.ok) setNotes(await notesRes.json());
      if (eventsRes.ok) setEvents(await eventsRes.json());
      if (teamRes.ok) setMembers(await teamRes.json());
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status === "authenticated") fetchData();
  }, [status, fetchData]);

  if (status === "loading" || loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white dark:bg-dark-0">
        <div className="text-center">
          <h1 className="font-display text-2xl font-semibold tracking-tight mb-2">team<span className="text-brand-400">.</span>flow</h1>
          <div className="text-sm text-gray-400">Loading workspace...</div>
        </div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="h-screen flex bg-white dark:bg-dark-0 text-gray-900 dark:text-gray-100 transition-colors overflow-hidden font-body text-sm">
      <Sidebar page={page} onNavigate={setPage} open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <main className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Topbar
          title={PAGE_TITLES[page] || "Dashboard"}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onNavigate={setPage}
          searchData={{ tasks, notes, events, members }}
        />

        <div className="flex-1 overflow-y-auto p-4 md:p-7">
          {page === "home" && <OverviewPage tasks={tasks} events={events} members={members} />}
          {page === "tasks" && <TasksPage tasks={tasks} members={members} onRefresh={fetchData} />}
          {page === "notes" && <NotesPage notes={notes} onRefresh={fetchData} />}
          {page === "calendar" && <CalendarPage events={events} onRefresh={fetchData} />}
          {page === "team" && <TeamPage members={members} />}
          {page === "ai" && <AIPage tasks={tasks} members={members} />}
        </div>
      </main>
    </div>
  );
}
