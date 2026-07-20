import { motion } from "framer-motion";
import { ListChecks, ShoppingCart, CalendarDays, Wallet } from "lucide-react";
import { cn } from "../utils/helpers.js";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 160, damping: 20 } },
};

function Tile({ icon: Icon, label, value, sub, grad, text }) {
  return (
    <motion.div
      variants={item}
      className="card relative overflow-hidden p-4 sm:p-5"
    >
      <div className={cn("pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-10 blur-xl", grad, "bg-gradient-to-br")} />
      <div className={cn("mb-3 grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-sm", grad)}>
        <Icon size={18} strokeWidth={2.3} />
      </div>
      <div className="font-display text-2xl font-extrabold tabular-nums text-slate-900 sm:text-3xl">
        {value}
      </div>
      <div className="mt-0.5 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500">{label}</span>
        {sub && <span className={cn("text-[11px] font-medium", text)}>{sub}</span>}
      </div>
    </motion.div>
  );
}

export function StatsRow({ tasks = [], shopping = [], events = [], budget }) {
  const openTasks = tasks.filter((t) => !t.done).length;
  const toBuy = shopping.filter((s) => !s.done).length;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
    >
      <Tile
        icon={ListChecks}
        label="Open tasks"
        value={openTasks}
        sub={tasks.length ? `${tasks.length} total` : "all clear"}
        grad="from-brand-500 to-indigo-500"
        text="text-brand-600"
      />
      <Tile
        icon={ShoppingCart}
        label="To buy"
        value={toBuy}
        sub={shopping.length ? `${shopping.length} items` : "empty"}
        grad="from-emerald-500 to-teal-500"
        text="text-emerald-600"
      />
      <Tile
        icon={CalendarDays}
        label="Events"
        value={events.length}
        sub="upcoming"
        grad="from-violet-500 to-fuchsia-500"
        text="text-violet-600"
      />
      <Tile
        icon={Wallet}
        label="Budget"
        value={budget?.total || "$0"}
        sub="estimated"
        grad="from-amber-500 to-orange-500"
        text="text-amber-600"
      />
    </motion.div>
  );
}

export default StatsRow;
