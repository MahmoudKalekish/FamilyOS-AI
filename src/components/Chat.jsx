import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sparkles,
  Send,
  Bot,
  User,
  Wifi,
  WifiOff,
  ListChecks,
  ShoppingCart,
  CalendarDays,
  Wallet,
  Eraser,
} from "lucide-react";
import { cn } from "../utils/helpers.js";
import { SUGGESTIONS } from "../utils/prompts.js";

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-2 w-2 rounded-full bg-brand-400 animate-bounce-dot"
          style={{ animationDelay: `${i * 0.16}s` }}
        />
      ))}
    </div>
  );
}

function PlanRecap({ meta }) {
  if (!meta) return null;
  const pills = [
    { icon: ListChecks, n: meta.tasks, label: "tasks", cls: "text-brand-600 bg-brand-50" },
    { icon: ShoppingCart, n: meta.shopping, label: "items", cls: "text-emerald-600 bg-emerald-50" },
    { icon: CalendarDays, n: meta.events, label: "events", cls: "text-violet-600 bg-violet-50" },
  ].filter((p) => p.n > 0);
  if (!pills.length && !meta.budget) return null;

  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {pills.map((p) => (
        <span key={p.label} className={cn("chip font-semibold", p.cls)}>
          <p.icon size={12} /> +{p.n} {p.label}
        </span>
      ))}
      {meta.budget && (
        <span className="chip bg-amber-50 font-semibold text-amber-600">
          <Wallet size={12} /> {meta.budget}
        </span>
      )}
    </div>
  );
}

export function Chat({ messages = [], onSend, loading, source, hasKey, onClearChat }) {
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);
  const taRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const autoGrow = (el) => {
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  };

  const submit = () => {
    const text = input.trim();
    if (!text || loading) return;
    onSend(text);
    setInput("");
    requestAnimationFrame(() => autoGrow(taRef.current));
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const isEmpty = messages.length === 0;

  return (
    <div className="card flex h-full min-h-[560px] flex-col overflow-hidden lg:h-[calc(100vh-8.5rem)]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 bg-white/60 px-5 py-4 backdrop-blur">
        <div className="relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-600 text-white shadow-glow">
          <Bot size={22} strokeWidth={2.2} />
          <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">AI Assistant</h2>
            <Sparkles size={14} className="text-amber-400" />
          </div>
          <p className="truncate text-xs text-slate-400">Describe your week — I'll organize it all</p>
        </div>

        <span
          className={cn(
            "chip gap-1 font-semibold ring-1",
            hasKey && source !== "offline"
              ? "bg-emerald-50 text-emerald-600 ring-emerald-100"
              : "bg-amber-50 text-amber-600 ring-amber-100"
          )}
          title={hasKey ? "Connected to Google Gemini" : "Running on the offline demo brain — add a key to use Gemini"}
        >
          {hasKey && source !== "offline" ? <Wifi size={12} /> : <WifiOff size={12} />}
          {hasKey && source !== "offline" ? "Gemini" : "Demo mode"}
        </span>

        {messages.length > 0 && (
          <button
            onClick={onClearChat}
            title="Clear conversation"
            className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-rose-500"
          >
            <Eraser size={16} />
          </button>
        )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto scroll-thin px-4 py-5 sm:px-5">
        {isEmpty && (
          <div className="flex h-full flex-col items-center justify-center px-2 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-brand-500 to-indigo-600 text-white shadow-glow"
            >
              <Sparkles size={30} />
            </motion.div>
            <h3 className="mt-4 font-display text-lg font-bold text-slate-800">
              Hi! I'm your family assistant 👋
            </h3>
            <p className="mt-1 max-w-xs text-sm text-slate-500">
              Tell me what's happening and I'll build your tasks, shopping list, events and budget in seconds.
            </p>
            <div className="mt-5 grid w-full max-w-md gap-2 sm:grid-cols-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s.label}
                  onClick={() => onSend(s.text)}
                  className="group flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-3 text-left transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-50 text-lg transition group-hover:scale-110">
                    {s.icon}
                  </span>
                  <span className="text-sm font-semibold text-slate-600 group-hover:text-brand-700">
                    {s.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn("flex items-end gap-2.5", m.role === "user" ? "flex-row-reverse" : "flex-row")}
            >
              <div
                className={cn(
                  "grid h-8 w-8 shrink-0 place-items-center rounded-xl text-white shadow-sm",
                  m.role === "user"
                    ? "bg-gradient-to-br from-slate-600 to-slate-800"
                    : "bg-gradient-to-br from-brand-500 to-indigo-600"
                )}
              >
                {m.role === "user" ? <User size={15} /> : <Bot size={15} />}
              </div>
              <div
                className={cn(
                  "max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm",
                  m.role === "user"
                    ? "rounded-br-md bg-gradient-to-br from-brand-500 to-brand-600 text-white"
                    : "rounded-bl-md border border-slate-100 bg-white text-slate-700"
                )}
              >
                <p className="whitespace-pre-wrap">{m.text}</p>
                {m.role === "assistant" && <PlanRecap meta={m.meta} />}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-end gap-2.5">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-indigo-600 text-white shadow-sm">
              <Bot size={15} />
            </div>
            <div className="rounded-2xl rounded-bl-md border border-slate-100 bg-white px-4 py-3.5 shadow-sm">
              <TypingDots />
            </div>
          </motion.div>
        )}
      </div>

      {/* Composer */}
      <div className="border-t border-slate-100 bg-white/70 p-3 backdrop-blur sm:p-4">
        <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm transition focus-within:border-brand-300 focus-within:ring-2 focus-within:ring-brand-100">
          <textarea
            ref={taRef}
            rows={1}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              autoGrow(e.target);
            }}
            onKeyDown={onKeyDown}
            placeholder="e.g. We have 10 guests for dinner Saturday…"
            className="max-h-[120px] flex-1 resize-none bg-transparent px-3 py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
          <button
            onClick={submit}
            disabled={!input.trim() || loading}
            className="btn-primary h-10 w-10 shrink-0 rounded-xl p-0"
            aria-label="Send message"
          >
            <Send size={17} />
          </button>
        </div>
        <p className="mt-1.5 px-1 text-[11px] text-slate-400">
          Press <kbd className="rounded bg-slate-100 px-1 font-sans">Enter</kbd> to send ·{" "}
          <kbd className="rounded bg-slate-100 px-1 font-sans">Shift</kbd>+
          <kbd className="rounded bg-slate-100 px-1 font-sans">Enter</kbd> for a new line
        </p>
      </div>
    </div>
  );
}

export default Chat;
