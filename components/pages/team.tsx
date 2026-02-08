"use client";

import { Avatar, StatusDot } from "@/components/ui/avatar";

interface TeamPageProps {
  members: any[];
}

export function TeamPage({ members }: TeamPageProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display text-lg md:text-xl font-medium">Team Members</h3>
        <span className="text-sm text-gray-400">{members.length} members</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
        {members.map((m) => (
          <div key={m.id} className="bg-white dark:bg-dark-50 border border-surface-200 dark:border-dark-150 rounded-xl p-5 md:p-6 text-center hover:shadow-md transition-all">
            <div className="flex justify-center">
              <Avatar name={m.name} color={m.color} size="xl" />
            </div>
            <div className="text-[15px] font-semibold mt-3">{m.name}</div>
            <div className="text-[13px] text-gray-400 mt-0.5">{m.role}</div>
            <div className="inline-flex items-center gap-1.5 text-xs text-gray-400 mt-3 px-3 py-1 bg-surface-100 dark:bg-dark-100 rounded-full">
              <StatusDot status={m.status} /> {m.status}
            </div>
            <div className="flex gap-2 justify-center mt-4">
              <button className="px-3 py-1.5 text-xs rounded-md border border-surface-200 dark:border-dark-150 text-gray-500 hover:bg-surface-150 dark:hover:bg-dark-100 font-medium transition-colors">Message</button>
              <button className="px-3 py-1.5 text-xs rounded-md border border-surface-200 dark:border-dark-150 text-gray-500 hover:bg-surface-150 dark:hover:bg-dark-100 font-medium transition-colors">Profile</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
