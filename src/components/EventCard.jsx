import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Clock, Trash2 } from "lucide-react";
import { CardShell } from "./CardShell.jsx";

export function EventCard({ events = [], onDelete }) {
  return (
    <CardShell
      icon={CalendarDays}
      title="Upcoming Events"
      accent="violet"
      count={events.length}
      isEmpty={events.length === 0}
      emptyIcon={CalendarDays}
      emptyText="Important dates the assistant detects will show on this timeline."
    >
      <ul className="flex-1 space-y-2.5 overflow-y-auto scroll-thin pr-1" style={{ maxHeight: 320 }}>
        <AnimatePresence initial={false}>
          {events.map((e) => (
            <motion.li
              key={e.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -8, transition: { duration: 0.15 } }}
              className="group/item flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-2.5 transition hover:border-violet-200 hover:shadow-sm"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-50 to-fuchsia-50 text-xl ring-1 ring-violet-100">
                <span aria-hidden>{e.emoji || "📌"}</span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800">{e.title}</p>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                  {e.date && <span className="font-medium text-violet-600">{e.date}</span>}
                  {e.time && (
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} /> {e.time}
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={() => onDelete?.(e.id)}
                title="Remove"
                className="shrink-0 rounded-lg p-1 text-slate-300 opacity-0 transition hover:bg-rose-50 hover:text-rose-500 group-hover/item:opacity-100"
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

export default EventCard;
