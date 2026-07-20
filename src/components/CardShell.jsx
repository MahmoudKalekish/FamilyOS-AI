import { motion } from "framer-motion";
import { cn } from "../utils/helpers.js";
import { accent as getAccent } from "../utils/accents.js";

/**
 * Consistent shell for every dashboard card: gradient icon badge, title, live
 * count, optional header action, and a graceful empty state.
 */
export function CardShell({
  icon: Icon,
  title,
  accent = "blue",
  count,
  action,
  children,
  isEmpty,
  emptyIcon: EmptyIcon,
  emptyText,
  className,
}) {
  const a = getAccent(accent);
  return (
    <motion.section
      layout
      className={cn(
        "card group flex flex-col overflow-hidden p-5 sm:p-6 transition-shadow duration-300 hover:shadow-soft",
        className
      )}
    >
      <header className="mb-4 flex items-center gap-3">
        <div
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-sm",
            a.grad
          )}
        >
          {Icon && <Icon size={19} strokeWidth={2.3} />}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[15px] font-bold text-slate-900">{title}</h3>
        </div>
        {typeof count === "number" && (
          <span
            className={cn(
              "chip tabular-nums",
              a.soft,
              a.softText,
              "ring-1",
              a.ring
            )}
          >
            {count}
          </span>
        )}
        {action}
      </header>

      {isEmpty ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 py-8 text-center">
          {EmptyIcon && (
            <div className={cn("grid h-9 w-9 place-items-center rounded-xl", a.soft, a.text)}>
              <EmptyIcon size={18} />
            </div>
          )}
          <p className="max-w-[80%] text-xs text-slate-400">{emptyText}</p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col">{children}</div>
      )}
    </motion.section>
  );
}

export default CardShell;
