import { motion } from "framer-motion";
import { Wallet, TrendingUp } from "lucide-react";
import { CardShell } from "./CardShell.jsx";

const num = (s) => parseFloat(String(s || "").replace(/[^0-9.]/g, "")) || 0;

export function BudgetCard({ budget }) {
  const total = budget?.total || "";
  const breakdown = (budget?.breakdown || []).filter((b) => b.label);
  const max = Math.max(1, ...breakdown.map((b) => num(b.amount)));
  const isEmpty = !total && breakdown.length === 0;

  return (
    <CardShell
      icon={Wallet}
      title="Budget Estimate"
      accent="amber"
      isEmpty={isEmpty}
      emptyIcon={Wallet}
      emptyText="A smart cost estimate for your plan will appear here."
    >
      <div className="flex flex-1 flex-col">
        <div className="mb-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 p-4 ring-1 ring-amber-100">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-600">
            <TrendingUp size={13} /> Estimated total
          </div>
          <div className="mt-1 font-display text-4xl font-extrabold tracking-tight text-slate-900">
            {total || "—"}
          </div>
        </div>

        {breakdown.length > 0 && (
          <ul className="space-y-3">
            {breakdown.map((b, idx) => {
              const w = Math.round((num(b.amount) / max) * 100);
              return (
                <li key={idx}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-600">{b.label}</span>
                    <span className="font-semibold tabular-nums text-slate-800">{b.amount}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${w}%` }}
                      transition={{ type: "spring", stiffness: 90, damping: 18, delay: idx * 0.05 }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </CardShell>
  );
}

export default BudgetCard;
