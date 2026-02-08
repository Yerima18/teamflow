"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Plus, Trash2, ChevronLeft } from "lucide-react";
import toast from "react-hot-toast";

interface NotesPageProps {
  notes: any[];
  onRefresh: () => void;
}

export function NotesPage({ notes, onRefresh }: NotesPageProps) {
  const [selectedId, setSelectedId] = useState(notes[0]?.id || null);
  const [mobileView, setMobileView] = useState<"list" | "editor">("list");
  const activeNote = notes.find((n) => n.id === selectedId);
  const saveTimerRef = useRef<any>(null);

  const saveNote = useCallback(
    async (id: string, data: { title?: string; content?: string }) => {
      try {
        await fetch("/api/notes", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, ...data }),
        });
      } catch {}
    },
    []
  );

  const debouncedSave = useCallback(
    (id: string, data: { title?: string; content?: string }) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => {
        saveNote(id, data);
        onRefresh();
      }, 800);
    },
    [saveNote, onRefresh]
  );

  const createNote = async () => {
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Untitled", content: "", emoji: "📄" }),
      });
      if (res.ok) {
        const note = await res.json();
        onRefresh();
        setSelectedId(note.id);
        setMobileView("editor");
        toast.success("Note created");
      }
    } catch {
      toast.error("Failed to create note");
    }
  };

  const deleteNote = async (id: string) => {
    try {
      await fetch(`/api/notes?id=${id}`, { method: "DELETE" });
      onRefresh();
      if (selectedId === id) {
        const remaining = notes.filter((n) => n.id !== id);
        setSelectedId(remaining[0]?.id || null);
        setMobileView("list");
      }
      toast.success("Note deleted");
    } catch {
      toast.error("Failed to delete note");
    }
  };

  const selectNote = (id: string) => {
    setSelectedId(id);
    setMobileView("editor");
  };

  useEffect(() => {
    if (!selectedId && notes.length > 0) setSelectedId(notes[0].id);
  }, [notes, selectedId]);

  return (
    <div className="h-[calc(100vh-140px)] md:grid md:grid-cols-[260px_1fr] md:gap-6">
      {/* Notes list — full width on mobile, sidebar on desktop */}
      <div className={`${mobileView === "editor" ? "hidden md:block" : "block"}`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Notes</span>
          <button onClick={createNote} className="p-1.5 rounded-md border border-surface-200 dark:border-dark-150 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-surface-150 dark:hover:bg-dark-100 transition-colors">
            <Plus size={14} />
          </button>
        </div>
        <div className="space-y-1.5 overflow-y-auto max-h-[calc(100vh-200px)] pr-1">
          {notes.map((note) => (
            <div key={note.id} className="relative group">
              <button
                onClick={() => selectNote(note.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg transition-all ${selectedId === note.id ? "bg-brand-400/8 border border-brand-400/30" : "border border-transparent hover:bg-surface-150 dark:hover:bg-dark-100"}`}
              >
                <div className="text-[13px] font-semibold flex items-center gap-1.5 truncate">
                  <span>{note.emoji}</span> {note.title}
                </div>
                <div className="text-[11px] text-gray-400 mt-0.5">{note.updatedAt?.slice(0, 10)}</div>
                <div className="text-[12px] text-gray-400 truncate mt-0.5">{note.content?.split("\n")[0]}</div>
              </button>
              {notes.length > 1 && (
                <button onClick={() => deleteNote(note.id)} className="absolute top-2.5 right-2.5 p-1 rounded text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Editor — full width on mobile, right panel on desktop */}
      <div className={`${mobileView === "list" ? "hidden md:flex" : "flex"} flex-col bg-white dark:bg-dark-50 border border-surface-200 dark:border-dark-150 rounded-xl p-5 md:p-7 overflow-y-auto h-full`}>
        {activeNote ? (
          <>
            {/* Mobile back button */}
            <button
              onClick={() => setMobileView("list")}
              className="md:hidden flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 mb-3 -ml-1"
            >
              <ChevronLeft size={16} /> Back to notes
            </button>

            <input
              className="font-display text-xl md:text-[28px] font-medium tracking-tight border-none outline-none bg-transparent text-gray-900 dark:text-gray-100 mb-1 w-full ring-0"
              value={activeNote.title}
              onChange={(e) => {
                activeNote.title = e.target.value;
                debouncedSave(activeNote.id, { title: e.target.value });
              }}
            />
            <div className="text-xs text-gray-400 mb-4 md:mb-5">
              Last edited {activeNote.updatedAt?.slice(0, 10)} · {activeNote.author?.name}
            </div>
            <textarea
              className="flex-1 border-none outline-none bg-transparent text-gray-900 dark:text-gray-100 text-sm leading-7 resize-none w-full ring-0 min-h-[200px] font-body break-words overflow-wrap-anywhere"
              value={activeNote.content}
              onChange={(e) => {
                activeNote.content = e.target.value;
                debouncedSave(activeNote.id, { content: e.target.value });
              }}
              placeholder="Start writing..."
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="text-3xl mb-2">📝</div>
              <div className="text-sm">Select or create a note</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
