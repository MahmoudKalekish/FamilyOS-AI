import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  ListChecks,
  ShoppingCart,
  CalendarDays,
  Wallet,
  MessageSquareText,
  ShieldCheck,
  RotateCcw,
  X,
  Users,
  Pencil,
} from "lucide-react";
import { Logo } from "./Logo.jsx";
import { cn } from "../utils/helpers.js";

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard", href: "#top" },
  { icon: MessageSquareText, label: "Assistant", href: "#assistant" },
  { icon: ListChecks, label: "Tasks", href: "#tasks" },
  { icon: ShoppingCart, label: "Shopping", href: "#shopping" },
  { icon: CalendarDays, label: "Calendar", href: "#events" },
  { icon: Wallet, label: "Budget", href: "#budget" },
];

function SidebarBody({ profile, stats, onEditProfile, onReset, onNavigate }) {
  return (
    <div className="flex h-full flex-col gap-6 p-5">
      <Logo />

      {/* Family profile */}
      <button
        onClick={onEditProfile}
        className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-3 text-left transition hover:border-brand-200 hover:shadow-sm"
      >
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-indigo-600 text-white">
          <Users size={18} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-slate-800">
            {profile?.familyName ? `The ${profile.familyName}s` : "Your Family"}
          </p>
          <p className="truncate text-xs text-slate-400">
            {profile?.members ? `${profile.members} members` : "Tap to personalize"}
          </p>
        </div>
        <Pencil size={14} className="text-slate-300 transition group-hover:text-brand-500" />
      </button>

      {/* Nav */}
      <nav className="flex flex-col gap-1">
        <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Menu
        </p>
        {NAV.map((item, i) => (
          <a
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
              i === 0
                ? "bg-brand-50 text-brand-700"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            )}
          >
            <item.icon size={18} strokeWidth={2.1} />
            {item.label}
          </a>
        ))}
      </nav>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Tasks", value: stats.tasks, cls: "text-brand-600" },
          { label: "Items", value: stats.shopping, cls: "text-emerald-600" },
          { label: "Events", value: stats.events, cls: "text-violet-600" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-slate-50 p-2.5 text-center">
            <div className={cn("font-display text-lg font-extrabold tabular-nums", s.cls)}>
              {s.value}
            </div>
            <div className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto space-y-3">
        <button
          onClick={onReset}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
        >
          <RotateCcw size={15} /> Reset board
        </button>
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-700">
          <ShieldCheck size={16} className="shrink-0" />
          <span>Everything is saved privately on this device.</span>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ open, onClose, profile, stats, onEditProfile, onReset }) {
  return (
    <>
      {/* Desktop */}
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-slate-200/70 bg-white/70 backdrop-blur-xl lg:block">
        <SidebarBody
          profile={profile}
          stats={stats}
          onEditProfile={onEditProfile}
          onReset={onReset}
          onNavigate={() => {}}
        />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div key="mobile-drawer" className="lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 w-[86%] max-w-xs border-r border-slate-200 bg-white shadow-2xl lg:hidden"
            >
              <button
                onClick={onClose}
                className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-xl text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
              <SidebarBody
                profile={profile}
                stats={stats}
                onEditProfile={() => {
                  onClose?.();
                  onEditProfile?.();
                }}
                onReset={onReset}
                onNavigate={onClose}
              />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;
