"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Modal, ModalField, inputClass } from "@/components/ui/modal";
import toast from "react-hot-toast";

interface CalendarPageProps {
  events: any[];
  onRefresh: () => void;
}

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_NAMES_SHORT = ["S", "M", "T", "W", "T", "F", "S"];

export function CalendarPage({ events, onRefresh }: CalendarPageProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showAddEvent, setShowAddEvent] = useState(false);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();

  const days: { day: number; other: boolean }[] = [];
  for (let i = firstDay - 1; i >= 0; i--) days.push({ day: daysInPrev - i, other: true });
  for (let i = 1; i <= daysInMonth; i++) days.push({ day: i, other: false });
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) days.push({ day: i, other: true });

  const today = new Date();
  const isToday = (d: { day: number; other: boolean }) =>
    !d.other && d.day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  const getEventsForDay = (d: { day: number; other: boolean }) => {
    if (d.other) return [];
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;
    return events.filter((e) => e.date?.slice(0, 10) === dateStr);
  };

  const monthEvents = events.filter((e) => {
    const d = new Date(e.date);
    return d.getMonth() === month && d.getFullYear() === year;
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const deleteEvent = async (id: string) => {
    try {
      await fetch(`/api/events?id=${id}`, { method: "DELETE" });
      onRefresh();
      toast.success("Event deleted");
    } catch {
      toast.error("Failed to delete event");
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <h3 className="font-display text-lg md:text-xl font-medium">
          {MONTH_NAMES[month]} {year}
        </h3>
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))} className="px-3 py-1.5 text-sm rounded-md border border-surface-200 dark:border-dark-150 text-gray-500 hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors">←</button>
          <button onClick={() => setCurrentDate(new Date())} className="px-3 py-1.5 text-sm rounded-md border border-surface-200 dark:border-dark-150 text-gray-500 hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors">Today</button>
          <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))} className="px-3 py-1.5 text-sm rounded-md border border-surface-200 dark:border-dark-150 text-gray-500 hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors">→</button>
          <button onClick={() => setShowAddEvent(true)} className="px-3 py-1.5 text-sm rounded-md bg-brand-400 hover:bg-brand-500 text-white font-medium flex items-center gap-1 transition-colors">
            <Plus size={14} /> Event
          </button>
        </div>
      </div>

      {/* Desktop: full calendar grid */}
      <div className="hidden md:block">
        <div className="grid grid-cols-7 gap-px bg-surface-200 dark:bg-dark-150 border border-surface-200 dark:border-dark-150 rounded-xl overflow-hidden">
          {DAY_NAMES.map((d) => (
            <div key={d} className="bg-surface-100 dark:bg-dark-100 py-2.5 text-center text-xs font-semibold uppercase tracking-wide text-gray-400">{d}</div>
          ))}
          {days.map((d, i) => {
            const dayEvents = getEventsForDay(d);
            return (
              <div key={i} className={`bg-white dark:bg-dark-0 min-h-[100px] p-2 transition-colors hover:bg-surface-50 dark:hover:bg-dark-50 ${d.other ? "opacity-30" : ""} ${isToday(d) ? "!bg-brand-400/5" : ""}`}>
                <div className={`text-[13px] font-medium mb-1 ${isToday(d) ? "text-brand-400 font-bold" : "text-gray-500 dark:text-gray-400"}`}>{d.day}</div>
                {dayEvents.map((ev) => (
                  <div key={ev.id} className="group flex items-center gap-0.5 text-[11px] px-1.5 py-0.5 rounded mb-0.5 font-medium" style={{ background: ev.color + "22", color: ev.color, borderLeft: `3px solid ${ev.color}` }}>
                    <span className="truncate flex-1">{ev.time} {ev.title}</span>
                    <button onClick={() => deleteEvent(ev.id)} className="opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all shrink-0 ml-0.5">×</button>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile: compact calendar + event list */}
      <div className="md:hidden">
        <div className="grid grid-cols-7 gap-px bg-surface-200 dark:bg-dark-150 border border-surface-200 dark:border-dark-150 rounded-xl overflow-hidden mb-5">
          {DAY_NAMES_SHORT.map((d, i) => (
            <div key={i} className="bg-surface-100 dark:bg-dark-100 py-2 text-center text-[10px] font-semibold uppercase tracking-wide text-gray-400">{d}</div>
          ))}
          {days.map((d, i) => {
            const dayEvents = getEventsForDay(d);
            const hasEvents = dayEvents.length > 0;
            return (
              <div key={i} className={`bg-white dark:bg-dark-0 py-2 text-center relative ${d.other ? "opacity-30" : ""} ${isToday(d) ? "!bg-brand-400/5" : ""}`}>
                <div className={`text-[13px] ${isToday(d) ? "text-brand-400 font-bold" : "text-gray-500 dark:text-gray-400"}`}>{d.day}</div>
                {hasEvents && (
                  <div className="flex justify-center gap-0.5 mt-0.5">
                    {dayEvents.slice(0, 3).map((ev, j) => (
                      <div key={j} className="w-1 h-1 rounded-full" style={{ background: ev.color }} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-3">Events this month</h4>
          {monthEvents.length === 0 ? (
            <div className="text-center py-8 text-sm text-gray-400">No events this month</div>
          ) : (
            <div className="space-y-2">
              {monthEvents.map((ev) => (
                <div key={ev.id} className="flex items-center gap-3 bg-white dark:bg-dark-50 border border-surface-200 dark:border-dark-150 rounded-lg px-3 py-3">
                  <div className="w-1 h-10 rounded-full shrink-0" style={{ background: ev.color }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-semibold truncate">{ev.title}</div>
                    <div className="text-[11px] text-gray-400">{ev.date?.slice(0, 10)} · {ev.time}</div>
                  </div>
                  <button onClick={() => deleteEvent(ev.id)} className="text-gray-300 hover:text-red-400 transition-colors shrink-0 p-1">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showAddEvent && <AddEventModal onClose={() => setShowAddEvent(false)} onAdd={onRefresh} />}
    </div>
  );
}

function AddEventModal({ onClose, onAdd }: { onClose: () => void; onAdd: () => void }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [color, setColor] = useState("#D4A574");
  const [loading, setLoading] = useState(false);
  const colors = ["#E8A87C", "#85CDCA", "#D4A5A5", "#C9B1FF", "#F6C9A0", "#A8D8A8"];

  const handleSubmit = async () => {
    if (!title.trim() || !date) return;
    setLoading(true);
    try {
      const res = await fetch("/api/events", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: title.trim(), date, time, color }) });
      if (res.ok) { toast.success("Event created"); onAdd(); onClose(); }
    } catch { toast.error("Failed to create event"); } finally { setLoading(false); }
  };

  return (
    <Modal open={true} onClose={onClose} title="New Event">
      <ModalField label="Title"><input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Event title..." autoFocus /></ModalField>
      <div className="grid grid-cols-2 gap-3">
        <ModalField label="Date"><input type="date" className={inputClass} value={date} onChange={(e) => setDate(e.target.value)} /></ModalField>
        <ModalField label="Time"><input type="time" className={inputClass} value={time} onChange={(e) => setTime(e.target.value)} /></ModalField>
      </div>
      <ModalField label="Color">
        <div className="flex gap-2">
          {colors.map((c) => (<button key={c} onClick={() => setColor(c)} className={`w-7 h-7 rounded-full transition-all ${color === c ? "ring-2 ring-offset-2 ring-brand-400" : ""}`} style={{ background: c }} />))}
        </div>
      </ModalField>
      <div className="flex justify-end gap-2 mt-5">
        <button onClick={onClose} className="px-4 py-2 rounded-lg border border-surface-200 dark:border-dark-150 text-sm font-medium text-gray-500 hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors">Cancel</button>
        <button onClick={handleSubmit} disabled={loading || !title.trim() || !date} className="px-4 py-2 rounded-lg bg-brand-400 hover:bg-brand-500 text-white text-sm font-medium transition-colors disabled:opacity-50">{loading ? "Creating..." : "Add Event"}</button>
      </div>
    </Modal>
  );
}