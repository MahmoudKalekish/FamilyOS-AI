import { motion } from "framer-motion";
import { Lightbulb, Sparkles } from "lucide-react";
import { CardShell } from "./CardShell.jsx";

export function RecommendationsCard({ items = [] }) {
  return (
    <CardShell
      icon={Lightbulb}
      title="Smart Recommendations"
      accent="sky"
      count={items.length || undefined}
      isEmpty={items.length === 0}
      emptyIcon={Sparkles}
      emptyText="Thoughtful tips tailored to your plan will appear here."
    >
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {items.map((tip, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            className="flex items-start gap-3 rounded-2xl bg-gradient-to-br from-sky-50 to-cyan-50 p-3.5 ring-1 ring-sky-100"
          >
            <div className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-white text-sky-500 shadow-sm">
              <Sparkles size={14} />
            </div>
            <p className="text-sm leading-snug text-slate-600">{tip}</p>
          </motion.li>
        ))}
      </ul>
    </CardShell>
  );
}

export default RecommendationsCard;
