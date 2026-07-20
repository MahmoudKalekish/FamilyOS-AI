/**
 * Per-section accent palettes. Every string here is a COMPLETE Tailwind class
 * so the JIT compiler can see and keep them (no dynamic `from-${x}` strings).
 */
export const ACCENTS = {
  blue: {
    grad: "from-brand-500 to-indigo-500",
    soft: "bg-brand-50",
    softText: "text-brand-700",
    text: "text-brand-600",
    ring: "ring-brand-100",
    dot: "bg-brand-500",
    bar: "bg-brand-500",
  },
  emerald: {
    grad: "from-emerald-500 to-teal-500",
    soft: "bg-emerald-50",
    softText: "text-emerald-700",
    text: "text-emerald-600",
    ring: "ring-emerald-100",
    dot: "bg-emerald-500",
    bar: "bg-emerald-500",
  },
  violet: {
    grad: "from-violet-500 to-fuchsia-500",
    soft: "bg-violet-50",
    softText: "text-violet-700",
    text: "text-violet-600",
    ring: "ring-violet-100",
    dot: "bg-violet-500",
    bar: "bg-violet-500",
  },
  amber: {
    grad: "from-amber-500 to-orange-500",
    soft: "bg-amber-50",
    softText: "text-amber-700",
    text: "text-amber-600",
    ring: "ring-amber-100",
    dot: "bg-amber-500",
    bar: "bg-amber-500",
  },
  sky: {
    grad: "from-sky-500 to-cyan-500",
    soft: "bg-sky-50",
    softText: "text-sky-700",
    text: "text-sky-600",
    ring: "ring-sky-100",
    dot: "bg-sky-500",
    bar: "bg-sky-500",
  },
  rose: {
    grad: "from-rose-500 to-pink-500",
    soft: "bg-rose-50",
    softText: "text-rose-700",
    text: "text-rose-600",
    ring: "ring-rose-100",
    dot: "bg-rose-500",
    bar: "bg-rose-500",
  },
};

export const accent = (key) => ACCENTS[key] || ACCENTS.blue;
