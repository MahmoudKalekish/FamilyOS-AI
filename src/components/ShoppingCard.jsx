import { AnimatePresence, motion } from "framer-motion";
import { ShoppingCart, Check, Trash2 } from "lucide-react";
import { CardShell } from "./CardShell.jsx";
import { cn } from "../utils/helpers.js";

const num = (s) => parseFloat(String(s || "").replace(/[^0-9.]/g, "")) || 0;

export function ShoppingCard({ items = [], onToggle, onDelete }) {
  const bought = items.filter((i) => i.done).length;
  const estimate = items.reduce((sum, i) => sum + num(i.price), 0);

  return (
    <CardShell
      icon={ShoppingCart}
      title="Shopping List"
      accent="emerald"
      count={items.length}
      isEmpty={items.length === 0}
      emptyIcon={ShoppingCart}
      emptyText="Ingredients and supplies the assistant suggests will land here."
    >
      <ul className="-mx-1 flex-1 space-y-1 overflow-y-auto scroll-thin pr-1" style={{ maxHeight: 320 }}>
        <AnimatePresence initial={false}>
          {items.map((i) => (
            <motion.li
              key={i.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -8, transition: { duration: 0.15 } }}
              className="group/item flex items-center gap-3 rounded-2xl px-2 py-2 transition hover:bg-slate-50"
            >
              <button
                onClick={() => onToggle?.(i.id)}
                className={cn(
                  "grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-all",
                  i.done
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : "border-slate-300 text-transparent hover:border-emerald-400"
                )}
                aria-label={i.done ? "Mark as not bought" : "Mark as bought"}
              >
                <Check size={12} strokeWidth={3.5} />
              </button>

              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "truncate text-sm font-medium transition",
                    i.done ? "text-slate-400 line-through" : "text-slate-700"
                  )}
                >
                  {i.item}
                </p>
                {(i.quantity || i.category) && (
                  <p className="truncate text-xs text-slate-400">
                    {[i.quantity, i.category].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>

              {i.price && (
                <span className="shrink-0 text-sm font-semibold tabular-nums text-emerald-600">
                  {i.price}
                </span>
              )}

              <button
                onClick={() => onDelete?.(i.id)}
                title="Remove"
                className="shrink-0 rounded-lg p-1 text-slate-300 opacity-0 transition hover:bg-rose-50 hover:text-rose-500 group-hover/item:opacity-100"
              >
                <Trash2 size={15} />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {items.length > 0 && (
        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
          <span className="font-medium text-slate-500">
            {bought}/{items.length} in the cart
          </span>
          {estimate > 0 && (
            <span className="font-bold text-slate-700">
              ~${estimate.toFixed(0)}
            </span>
          )}
        </div>
      )}
    </CardShell>
  );
}

export default ShoppingCard;
