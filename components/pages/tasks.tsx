"use client";

import { useState } from "react";
import { X, Plus } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Modal, ModalField, inputClass, selectClass } from "@/components/ui/modal";
import toast from "react-hot-toast";

const COLUMNS = [
  { key: "backlog", label: "Backlog", icon: "○" },
  { key: "inProgress", label: "In Progress", icon: "◐" },
  { key: "review", label: "Review", icon: "◑" },
  { key: "done", label: "Done", icon: "●" },
];

const PRIORITY_STYLES: Record<string, string> = {
  high: "bg-red-50 text-red-500 border-red-200 dark:bg-red-950/30 dark:border-red-800/30",
  medium: "bg-orange-50 text-orange-500 border-orange-200 dark:bg-orange-950/30 dark:border-orange-800/30",
  low: "bg-green-50 text-green-500 border-green-200 dark:bg-green-950/30 dark:border-green-800/30",
};

interface TasksPageProps {
  tasks: any[];
  members: any[];
  onRefresh: () => void;
}

export function TasksPage({ tasks, members, onRefresh }: TasksPageProps) {
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [dragItem, setDragItem] = useState<any>(null);
  const [dragSource, setDragSource] = useState<string | null>(null);

  const tasksByColumn: Record<string, any[]> = { backlog: [], inProgress: [], review: [], done: [] };
  tasks.forEach((t) => { if (tasksByColumn[t.column]) tasksByColumn[t.column].push(t); });

  const moveTask = async (taskId: string, targetColumn: string) => {
    try {
      await fetch("/api/tasks", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: taskId, column: targetColumn }) });
      onRefresh();
    } catch { toast.error("Failed to move task"); }
  };

  const deleteTask = async (taskId: string) => {
    try {
      await fetch(`/api/tasks?id=${taskId}`, { method: "DELETE" });
      onRefresh();
      toast.success("Task deleted");
    } catch { toast.error("Failed to delete task"); }
  };

  const handleDrop = (targetCol: string) => {
    if (dragItem && dragSource && dragSource !== targetCol) moveTask(dragItem.id, targetCol);
    setDragItem(null);
    setDragSource(null);
  };

  return (
    <>
      <div className="flex gap-3 md:gap-4 h-[calc(100vh-140px)] overflow-x-auto pb-4 -mx-4 px-4 md:mx-0 md:px-0 snap-x snap-mandatory md:snap-none">
        {COLUMNS.map((col) => (
          <div
            key={col.key}
            className="min-w-[260px] md:min-w-[280px] w-[260px] md:w-[280px] bg-surface-50 dark:bg-dark-50 rounded-xl p-2.5 md:p-3 flex flex-col max-h-full shrink-0 snap-center"
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(col.key)}
          >
            <div className="flex items-center justify-between px-1 pb-2.5 md:pb-3">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-gray-500 dark:text-gray-400">
                <span>{col.icon}</span>
                <span className="truncate">{col.label}</span>
                <span className="text-xs text-gray-400 bg-surface-150 dark:bg-dark-100 rounded-full px-2 py-0.5 font-medium">{tasksByColumn[col.key].length}</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2">
              {tasksByColumn[col.key].map((task) => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={() => { setDragItem(task); setDragSource(col.key); }}
                  className={`bg-white dark:bg-dark-100 border border-surface-200 dark:border-dark-150 rounded-lg p-2.5 md:p-3 cursor-grab active:cursor-grabbing hover:shadow-md hover:border-brand-400 transition-all ${dragItem?.id === task.id ? "opacity-40" : ""}`}
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <div className="text-[13px] font-medium leading-snug pr-2 line-clamp-2">{task.title}</div>
                    <button onClick={() => deleteTask(task.id)} className="text-gray-300 hover:text-red-400 transition-colors shrink-0 mt-0.5"><X size={13} /></button>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-2">
                    {task.tags?.map((tag: string) => (
                      <span key={tag} className="text-[10px] md:text-[11px] px-1.5 md:px-2 py-0.5 rounded bg-surface-100 dark:bg-dark-150 text-gray-500 dark:text-gray-400 font-medium">{tag}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-surface-200 dark:border-dark-150">
                    <div className="flex items-center gap-1.5">
                      {task.assignee && <Avatar name={task.assignee.name} color={task.assignee.color} size="sm" />}
                      <span className="text-[10px] md:text-[11px] text-gray-400">{task.dueDate?.slice(0, 10) || task.createdAt?.slice(0, 10)}</span>
                    </div>
                    <span className={`text-[9px] md:text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded border ${PRIORITY_STYLES[task.priority] || ""}`}>{task.priority}</span>
                  </div>
                </div>
              ))}

              <button onClick={() => setAddingTo(col.key)} className="w-full flex items-center gap-1.5 px-2 py-2 rounded-md text-[13px] text-gray-400 hover:bg-surface-150 dark:hover:bg-dark-100 hover:text-gray-500 transition-colors">
                <Plus size={14} /> Add task
              </button>
            </div>
          </div>
        ))}
      </div>

      {addingTo && <AddTaskModal column={addingTo} members={members} onClose={() => setAddingTo(null)} onAdd={onRefresh} />}
    </>
  );
}

function AddTaskModal({ column, members, onClose, onAdd }: { column: string; members: any[]; onClose: () => void; onAdd: () => void }) {
  const [title, setTitle] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [priority, setPriority] = useState("medium");
  const [tag, setTag] = useState("frontend");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/tasks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: title.trim(), column, priority, tags: [tag], assigneeId: assigneeId || null }) });
      if (res.ok) { toast.success("Task created"); onAdd(); onClose(); } else { toast.error("Failed to create task"); }
    } catch { toast.error("Something went wrong"); } finally { setLoading(false); }
  };

  return (
    <Modal open={true} onClose={onClose} title="New Task">
      <ModalField label="Title"><input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title..." autoFocus onKeyDown={(e) => e.key === "Enter" && handleSubmit()} /></ModalField>
      <ModalField label="Assignee">
        <select className={selectClass} value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)}>
          <option value="">Unassigned</option>
          {members.map((m) => (<option key={m.id} value={m.id}>{m.name}</option>))}
        </select>
      </ModalField>
      <div className="grid grid-cols-2 gap-3">
        <ModalField label="Priority">
          <select className={selectClass} value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option>
          </select>
        </ModalField>
        <ModalField label="Tag">
          <select className={selectClass} value={tag} onChange={(e) => setTag(e.target.value)}>
            {["frontend", "backend", "design", "devops", "planning", "ux", "auth"].map((t) => (<option key={t} value={t}>{t}</option>))}
          </select>
        </ModalField>
      </div>
      <div className="flex justify-end gap-2 mt-5">
        <button onClick={onClose} className="px-4 py-2 rounded-lg border border-surface-200 dark:border-dark-150 text-sm font-medium text-gray-500 hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors">Cancel</button>
        <button onClick={handleSubmit} disabled={loading || !title.trim()} className="px-4 py-2 rounded-lg bg-brand-400 hover:bg-brand-500 text-white text-sm font-medium transition-colors disabled:opacity-50">{loading ? "Adding..." : "Add Task"}</button>
      </div>
    </Modal>
  );
}
