import { AnimatePresence, motion } from "framer-motion";
import { Check, ListChecks, Trash2, Plus } from "lucide-react";
import { CardShell } from "./CardShell.jsx";
import { cn, priorityStyles } from "../utils/helpers.js";

export function TaskCard({ tasks = [], onToggle, onDelete, onAdd }) {
  const done = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <CardShell
      icon={ListChecks}
      title="Tasks"
      accent="blue"
      count={tasks.length}
      isEmpty={tasks.length === 0}
      emptyIcon={ListChecks}
      emptyText="Tasks the assistant creates will appear here, ready to check off."
      action={
        onAdd && (
          <button
            onClick={onAdd}
            title="Add task"
            className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-brand-600"
          >
            <Plus size={17} />
          </button>
        )
      }
    >
      {tasks.length > 0 && (
        <div className="mb-3">
          <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>
              {done} of {tasks.length} done
            </span>
            <span className="tabular-nums text-brand-600">{pct}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-indigo-500"
              initial={false}
              animate={{ width: `${pct}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>
        </div>
      )}

      <ul className="-mx-1 flex-1 space-y-1 overflow-y-auto scroll-thin pr-1" style={{ maxHeight: 340 }}>
        <AnimatePresence initial={false}>
          {tasks.map((t) => (
            <motion.li
              key={t.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -8, transition: { duration: 0.15 } }}
              className="group/item flex items-start gap-3 rounded-2xl px-2 py-2 transition hover:bg-slate-50"
            >
              <button
                onClick={() => onToggle?.(t.id)}
                className={cn(
                  "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 transition-all",
                  t.done
                    ? "border-brand-500 bg-brand-500 text-white"
                    : "border-slate-300 text-transparent hover:border-brand-400"
                )}
                aria-pressed={t.done}
                aria-label={t.done ? "Mark as not done" : "Mark as done"}
              >
                <Check size={13} strokeWidth={3.5} />
              </button>

              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "text-sm leading-snug transition",
                    t.done ? "text-slate-400 line-through" : "text-slate-700"
                  )}
                >
                  {t.title}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className={cn("chip capitalize", priorityStyles[t.priority] || priorityStyles.medium)}>
                    {t.priority}
                  </span>
                  {t.category && (
                    <span className="chip bg-slate-100 text-slate-500">{t.category}</span>
                  )}
                </div>
              </div>

              <button
                onClick={() => onDelete?.(t.id)}
                title="Remove"
                className="mt-0.5 shrink-0 rounded-lg p-1 text-slate-300 opacity-0 transition hover:bg-rose-50 hover:text-rose-500 group-hover/item:opacity-100"
              >
                <Trash2 size={15} />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </CardShell>
  );
}

export default TaskCard;
