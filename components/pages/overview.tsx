"use client";

import { Avatar, StatusDot } from "@/components/ui/avatar";

interface OverviewPageProps {
  tasks: any[];
  events: any[];
  members: any[];
}

export function OverviewPage({ tasks, events, members }: OverviewPageProps) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.column === "done").length;
  const inProgress = tasks.filter((t) => t.column === "inProgress").length;
  const highPri = tasks.filter((t) => t.priority === "high" && t.column !== "done").length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const stats = [
    { label: "Total Tasks", value: total, sub: "across all columns", color: "" },
    { label: "Completed", value: done, sub: `${pct}% completion`, color: "text-green-500" },
    { label: "In Progress", value: inProgress, sub: "active items", color: "text-brand-400" },
    { label: "High Priority", value: highPri, sub: "need attention", color: "text-red-500" },
  ];

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  const upcomingEvents = events.slice(0, 4);

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white dark:bg-dark-50 border border-surface-200 dark:border-dark-150 rounded-xl p-4 md:p-5 hover:shadow-md transition-all">
            <div className="text-[10px] md:text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1.5">{s.label}</div>
            <div className={`font-display text-2xl md:text-3xl font-semibold tracking-tight ${s.color}`}>{s.value}</div>
            <div className="text-[11px] text-gray-400 mt-1">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        <div>
          <h3 className="font-display text-base md:text-lg font-medium mb-3">Recent Tasks</h3>
          <div className="bg-white dark:bg-dark-50 border border-surface-200 dark:border-dark-150 rounded-xl px-3 md:px-4 divide-y divide-surface-200 dark:divide-dark-150">
            {recentTasks.map((task) => {
              const colLabels: Record<string, string> = { backlog: "Backlog", inProgress: "In Progress", review: "Review", done: "Done" };
              return (
                <div key={task.id} className="flex items-center gap-2.5 py-3">
                  {task.assignee && <Avatar name={task.assignee.name} color={task.assignee.color} size="sm" />}
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium truncate">{task.title}</div>
                    <div className="text-[11px] text-gray-400">{colLabels[task.column]}</div>
                  </div>
                  <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded shrink-0 ${task.priority === "high" ? "bg-red-50 text-red-500 dark:bg-red-950/30" : task.priority === "medium" ? "bg-orange-50 text-orange-500 dark:bg-orange-950/30" : "bg-green-50 text-green-500 dark:bg-green-950/30"}`}>
                    {task.priority}
                  </span>
                </div>
              );
            })}
            {recentTasks.length === 0 && <div className="py-8 text-center text-sm text-gray-400">No tasks yet</div>}
          </div>
        </div>

        <div>
          <h3 className="font-display text-base md:text-lg font-medium mb-3">Upcoming</h3>
          <div className="bg-white dark:bg-dark-50 border border-surface-200 dark:border-dark-150 rounded-xl px-3 md:px-4 divide-y divide-surface-200 dark:divide-dark-150">
            {upcomingEvents.map((ev) => (
              <div key={ev.id} className="flex items-center gap-3 py-3">
                <div className="w-1 h-8 rounded-full shrink-0" style={{ background: ev.color }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold truncate">{ev.title}</div>
                  <div className="text-[11px] text-gray-400">{ev.date?.slice(0, 10)} · {ev.time}</div>
                </div>
              </div>
            ))}
            {upcomingEvents.length === 0 && <div className="py-8 text-center text-sm text-gray-400">No upcoming events</div>}
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display text-base md:text-lg font-medium mb-3">Team</h3>
        <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-1 px-1">
          {members.map((m) => (
            <div key={m.id} className="flex items-center gap-2 px-3 py-2.5 bg-white dark:bg-dark-50 border border-surface-200 dark:border-dark-150 rounded-xl min-w-[150px] shrink-0">
              <Avatar name={m.name} color={m.color} />
              <div className="min-w-0">
                <div className="text-[13px] font-semibold truncate">{m.name}</div>
                <div className="text-[11px] text-gray-400 flex items-center gap-1"><StatusDot status={m.status} /> {m.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
