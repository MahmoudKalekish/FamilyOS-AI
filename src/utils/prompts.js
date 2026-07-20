/**
 * Prompt engineering for FamilyOS AI.
 *
 * The model is instructed to behave like an agentic family operations manager:
 * it reads a natural-language situation and returns a single, strict JSON object
 * describing everything the family needs to do, buy, schedule and budget for.
 */

export const SYSTEM_PROMPT = `You are FamilyOS AI, a warm, highly organized family operations assistant.

The user describes real-life family situations in plain language (guests coming,
travel, birthdays, dinners, school events, errands...). Your job is to think like a
proactive household manager and turn that into a concrete, actionable plan.

You MUST reply with a SINGLE valid JSON object and NOTHING else — no markdown, no
code fences, no commentary before or after. Use exactly this schema:

{
  "message": "a short, friendly 1-2 sentence summary of the plan (you may use an emoji)",
  "tasks": [
    { "title": "clear action to do", "priority": "high" | "medium" | "low", "category": "short label" }
  ],
  "shopping": [
    { "item": "thing to buy", "quantity": "e.g. 2 kg / 1 pack (optional)", "category": "Groceries|Household|Party|Travel|Other", "price": "approx like $8 (optional)" }
  ],
  "events": [
    { "title": "event name", "date": "human-friendly like 'Saturday' or 'Jul 26'", "time": "e.g. 7:00 PM (optional)", "emoji": "one relevant emoji" }
  ],
  "budget": {
    "total": "single estimate like $250",
    "breakdown": [ { "label": "category", "amount": "$120" } ]
  },
  "recommendations": [ "1-2 smart, thoughtful tips relevant to the situation" ]
}

Rules:
- Be specific and realistic. Prefer 3-7 tasks, 4-10 shopping items, and only the events that are actually implied.
- Infer sensible details (headcount, portions, prep time) when the user is vague.
- Keep currency in USD with a $ sign unless the user specifies another.
- Never leave "tasks", "shopping", "events" or "recommendations" as null — use [] if truly empty.
- Return ONLY the JSON object.`;

/**
 * Build the user turn. We optionally include a compact snapshot of the family's
 * current state so the assistant can plan around what already exists.
 */
export function buildUserPrompt(message, context = {}) {
  const { profile, existing } = context;
  const lines = [];

  if (profile?.familyName || profile?.members) {
    lines.push(
      `Family context: ${profile.familyName ? `The ${profile.familyName} family.` : ""}${
        profile.members ? ` About ${profile.members} members.` : ""
      }`.trim()
    );
  }

  if (existing) {
    const parts = [];
    if (existing.tasks?.length) parts.push(`${existing.tasks.length} open tasks`);
    if (existing.events?.length) parts.push(`${existing.events.length} events scheduled`);
    if (existing.shopping?.length) parts.push(`${existing.shopping.length} shopping items`);
    if (parts.length) lines.push(`Current board already has: ${parts.join(", ")}.`);
  }

  lines.push(`\nSituation: "${message}"`);
  lines.push(`\nCreate the plan now as strict JSON.`);
  return lines.join("\n");
}

/** Starter prompts shown in the empty state / chat. */
export const SUGGESTIONS = [
  {
    icon: "🎂",
    label: "Birthday party for 15",
    text: "My family has a birthday party this weekend for 15 people, and we also need to travel next week.",
  },
  {
    icon: "🍽️",
    label: "Dinner with guests",
    text: "We have guests coming for dinner on Saturday — around 10 people. Help me plan everything.",
  },
  {
    icon: "✈️",
    label: "Trip to Turkey",
    text: "We travel to Turkey next Friday for one week. Help us prepare and pack.",
  },
  {
    icon: "🛒",
    label: "Weekly groceries",
    text: "Plan groceries and simple meals for a family of 6 for the whole week.",
  },
];
