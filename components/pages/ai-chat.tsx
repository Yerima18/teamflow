"use client";

import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";

interface AIPageProps {
  tasks: any[];
  members: any[];
}

const SYSTEM_RESPONSES = [
  (tasks: any[]) => {
    const inProg = tasks.filter((t) => t.column === "inProgress");
    const high = inProg.filter((t) => t.priority === "high");
    return `You have ${inProg.length} task${inProg.length !== 1 ? "s" : ""} in progress${high.length > 0 ? `, ${high.length} high priority` : ""}. ${high.map((t: any) => `"${t.title}"`).join(" and ")} ${high.length > 0 ? (high.length === 1 ? "needs" : "need") + " attention." : ""}`;
  },
  (tasks: any[]) => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.column === "done").length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return `Summary: ${total} tasks, ${done} done (${pct}%), ${tasks.filter((t) => t.column === "inProgress").length} in progress, ${tasks.filter((t) => t.column === "review").length} in review, ${tasks.filter((t) => t.column === "backlog").length} in backlog. ${pct > 50 ? "Great progress!" : "Consider prioritizing high-priority items."}`;
  },
  (_tasks: any[], members: any[]) => {
    const online = members.filter((m: any) => m.status === "online");
    return `Team: ${online.length}/${members.length} online (${online.map((m: any) => m.name.split(" ")[0]).join(", ")}). ${members.filter((m: any) => m.status === "away").length > 0 ? `${members.filter((m: any) => m.status === "away").map((m: any) => m.name.split(" ")[0]).join(", ")} away.` : ""}`;
  },
  (tasks: any[]) => {
    const backlog = tasks.filter((t) => t.column === "backlog");
    if (backlog.length === 0) return "Backlog is clear — nice! Consider planning next sprint.";
    return `${backlog.length} in backlog: ${backlog.map((t: any) => `"${t.title}"`).join(", ")}. Suggest starting with "${backlog[0]?.title}".`;
  },
  (tasks: any[]) => {
    const review = tasks.filter((t) => t.column === "review");
    if (review.length === 0) return "No items pending review. Pipeline is flowing.";
    return `${review.length} in review: ${review.map((t: any) => `"${t.title}"`).join(", ")}. Schedule a review session to keep momentum.`;
  },
];

export function AIPage({ tasks, members }: AIPageProps) {
  const [messages, setMessages] = useState([
    { id: "1", role: "ai", content: "Hey! I'm your team assistant. Ask me about tasks, sprint status, or team updates." },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, isTyping]);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { id: Date.now().toString(), role: "user", content: input.trim() }]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      const fn = SYSTEM_RESPONSES[Math.floor(Math.random() * SYSTEM_RESPONSES.length)];
      setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), role: "ai", content: fn(tasks, members) }]);
      setIsTyping(false);
    }, 800 + Math.random() * 800);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      <div ref={chatRef} className="flex-1 overflow-y-auto py-2 space-y-3 md:space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-2.5 md:gap-3 max-w-full md:max-w-[680px] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}>
            {msg.role === "ai" && (
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs md:text-sm shrink-0">✦</div>
            )}
            <div className={`rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-[13px] md:text-sm leading-relaxed max-w-[85%] md:max-w-none break-words ${
              msg.role === "user" ? "bg-brand-400/8 border border-brand-400/20" : "bg-white dark:bg-dark-50 border border-surface-200 dark:border-dark-150"
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-2.5 max-w-full">
            <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs md:text-sm shrink-0">✦</div>
            <div className="bg-white dark:bg-dark-50 border border-surface-200 dark:border-dark-150 rounded-xl px-4 py-3 text-sm text-gray-400">
              <span className="inline-flex gap-1">
                <span className="animate-bounce" style={{ animationDelay: "0ms" }}>·</span>
                <span className="animate-bounce" style={{ animationDelay: "150ms" }}>·</span>
                <span className="animate-bounce" style={{ animationDelay: "300ms" }}>·</span>
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2 pt-3 md:pt-4 border-t border-surface-200 dark:border-dark-150 mt-2">
        <input
          className="flex-1 bg-surface-100 dark:bg-dark-100 border border-surface-200 dark:border-dark-150 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 outline-none transition-all focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage} disabled={!input.trim()} className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-brand-400 hover:bg-brand-500 text-white flex items-center justify-center transition-all disabled:opacity-40 shrink-0">
          <Send size={15} />
        </button>
      </div>
    </div>
  );
}
