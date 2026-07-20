import clsx from "clsx";

/** Tailwind-friendly conditional class join. */
export const cn = (...args) => clsx(...args);

/** Small unique id generator (good enough for local state). */
export const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

/** Time-of-day greeting. */
export function greeting(name) {
  const h = new Date().getHours();
  const part = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  return name ? `${part}, ${name}` : part;
}

/** e.g. "Sunday, July 20" */
export function todayLabel() {
  return new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

const PRIORITIES = ["high", "medium", "low"];

/**
 * Extract a JSON object from a raw model response. Handles:
 *  - clean JSON
 *  - ```json ... ``` fenced blocks
 *  - leading/trailing prose around the object
 */
export function parseJsonLoose(raw) {
  if (!raw) return null;
  if (typeof raw === "object") return raw;

  let text = String(raw).trim();

  // Strip markdown code fences if present.
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) text = fence[1].trim();

  try {
    return JSON.parse(text);
  } catch {
    // Fall back to grabbing the outermost { ... } block.
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start !== -1 && end !== -1 && end > start) {
      try {
        return JSON.parse(text.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

const asText = (v, ...keys) => {
  if (v == null) return "";
  if (typeof v === "string") return v.trim();
  if (typeof v === "number") return String(v);
  if (typeof v === "object") {
    for (const k of keys) {
      if (v[k] != null && String(v[k]).trim()) return String(v[k]).trim();
    }
    // last resort: first stringy value
    const first = Object.values(v).find((x) => typeof x === "string");
    return first ? first.trim() : "";
  }
  return String(v).trim();
};

const normPriority = (p) => {
  const s = String(p || "").toLowerCase();
  return PRIORITIES.includes(s) ? s : "medium";
};

/**
 * Coerce whatever the model returns into a stable shape the UI can rely on.
 * Every list item is tolerant of both plain strings and rich objects.
 */
export function normalizePlan(input) {
  const raw = parseJsonLoose(input) || {};

  const tasks = toArray(raw.tasks).map((t) => ({
    id: uid(),
    title: asText(t, "title", "task", "name", "text"),
    priority: normPriority(t?.priority),
    category: asText(t?.category ? { category: t.category } : "", "category"),
    done: Boolean(t?.done),
  })).filter((t) => t.title);

  const shopping = toArray(raw.shopping).map((s) => ({
    id: uid(),
    item: asText(s, "item", "name", "title", "text"),
    quantity: asText(s?.quantity ? { q: s.quantity } : "", "q"),
    category: asText(s?.category ? { c: s.category } : "", "c") || "General",
    price: asText(s?.price ?? s?.cost ? { p: s.price ?? s.cost } : "", "p"),
    done: Boolean(s?.done),
  })).filter((s) => s.item);

  const events = toArray(raw.events).map((e) => ({
    id: uid(),
    title: asText(e, "title", "name", "event", "text"),
    date: asText(e?.date ? { d: e.date } : "", "d"),
    time: asText(e?.time ? { t: e.time } : "", "t"),
    emoji: pickEmoji(asText(e, "title", "name", "event", "text"), e?.emoji || e?.icon),
  })).filter((e) => e.title);

  const budget = normalizeBudget(raw.budget);

  const recommendations = toArray(raw.recommendations)
    .map((r) => asText(r, "text", "title", "tip"))
    .filter(Boolean);

  const message =
    asText(raw.message ?? raw.reply ?? raw.summary, "message", "reply", "summary") ||
    "Here's a plan I put together for your family. ✨";

  return { message, tasks, shopping, events, budget, recommendations };
}

function toArray(v) {
  if (Array.isArray(v)) return v;
  if (v == null || v === "") return [];
  return [v];
}

function normalizeBudget(b) {
  if (b == null) return { total: "", breakdown: [] };

  if (typeof b === "string" || typeof b === "number") {
    return { total: String(b).trim(), breakdown: [] };
  }

  const total = asText(b, "total", "estimate", "amount", "estimated", "sum");
  let breakdown = toArray(b.breakdown ?? b.items ?? b.categories).map((row) => ({
    label: asText(row, "label", "name", "category", "item"),
    amount: asText(
      typeof row === "object" ? { a: row.amount ?? row.cost ?? row.price ?? row.value } : row,
      "a"
    ),
  })).filter((r) => r.label);

  return { total, breakdown };
}

const EMOJI_MAP = [
  [/(flight|fly|plane|airport|travel|trip|vacation|holiday)/i, "✈️"],
  [/(birthday|cake)/i, "🎂"],
  [/(party|celebrat)/i, "🎉"],
  [/(dinner|lunch|meal|cook|food|guest|host)/i, "🍽️"],
  [/(school|class|exam|study|homework)/i, "🎒"],
  [/(doctor|dentist|clinic|appoint|health|medic)/i, "🩺"],
  [/(meeting|work|office|call)/i, "💼"],
  [/(shop|grocer|market|mall)/i, "🛒"],
  [/(clean|laundry|chore|tidy)/i, "🧹"],
  [/(gym|run|workout|sport|match|game)/i, "🏃"],
  [/(movie|cinema|film)/i, "🎬"],
  [/(wedding|engag)/i, "💍"],
  [/(car|drive|garage|mechanic)/i, "🚗"],
  [/(gift|present)/i, "🎁"],
];

export function pickEmoji(text = "", provided) {
  if (provided && /\p{Emoji}/u.test(provided)) return provided;
  for (const [re, emoji] of EMOJI_MAP) if (re.test(text)) return emoji;
  return "📌";
}

export const priorityStyles = {
  high: "bg-rose-100 text-rose-700 ring-1 ring-rose-200",
  medium: "bg-amber-100 text-amber-700 ring-1 ring-amber-200",
  low: "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200",
};
