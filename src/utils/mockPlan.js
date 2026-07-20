/**
 * Offline "demo brain".
 *
 * When there is no Gemini API key (or the network call fails), FamilyOS AI still
 * needs to feel alive on stage. This heuristic planner reads keywords from the
 * user's message and assembles a believable, well-structured plan so the demo
 * never breaks. It returns the same rich schema the real model uses.
 */

const money = (n) => `$${Math.round(n)}`;

function detectHeadcount(text) {
  const m = text.match(/(\d+)\s*(?:people|guests|persons|pax|of us|members|kids|adults)?/i);
  const n = m ? parseInt(m[1], 10) : NaN;
  if (!Number.isNaN(n) && n > 0 && n < 500) return n;
  return null;
}

export function mockGenerateFamilyPlan(message = "") {
  const t = message.toLowerCase();
  const has = (...words) => words.some((w) => t.includes(w));
  const people = detectHeadcount(message);

  const tasks = [];
  const shopping = [];
  const events = [];
  const recommendations = [];
  const budgetRows = [];
  const topics = [];

  // ── Hosting / dinner / guests ────────────────────────────────
  if (has("guest", "dinner", "host", "lunch", "gathering", "come over", "coming over")) {
    topics.push("hosting");
    const n = people || 8;
    tasks.push(
      { title: "Plan the menu and portions", priority: "high", category: "Hosting" },
      { title: "Clean and prepare the house", priority: "medium", category: "Home" },
      { title: "Set the table and seating", priority: "low", category: "Hosting" },
      { title: "Cook / prep the main dishes", priority: "high", category: "Cooking" }
    );
    shopping.push(
      { item: "Chicken / main protein", quantity: `${Math.ceil(n * 0.3)} kg`, category: "Groceries", price: money(n * 3) },
      { item: "Rice & sides", quantity: `${Math.ceil(n * 0.15)} kg`, category: "Groceries", price: money(n * 1.2) },
      { item: "Fresh vegetables & salad", quantity: "assorted", category: "Groceries", price: money(n * 1.5) },
      { item: "Soft drinks & water", quantity: `${Math.ceil(n / 2)} bottles`, category: "Groceries", price: money(n * 1) },
      { item: "Dessert", quantity: "1 large", category: "Groceries", price: "$18" }
    );
    events.push({ title: `Dinner with ${n} guests`, date: dayGuess(t), time: "7:00 PM", emoji: "🍽️" });
    budgetRows.push({ label: "Food & drinks", amount: money(n * 7 + 18) });
    recommendations.push("Prep what you can the night before so you can enjoy your guests.");
  }

  // ── Birthday / party ─────────────────────────────────────────
  if (has("birthday", "party", "celebrat")) {
    topics.push("party");
    const n = people || 15;
    tasks.push(
      { title: "Order or bake the birthday cake", priority: "high", category: "Party" },
      { title: "Buy decorations and balloons", priority: "medium", category: "Party" },
      { title: "Send invites / confirm guest count", priority: "medium", category: "Party" },
      { title: "Prepare music & activities", priority: "low", category: "Party" }
    );
    shopping.push(
      { item: "Birthday cake", quantity: "1 large", category: "Party", price: money(Math.max(25, n * 2)) },
      { item: "Balloons & decorations", quantity: "1 set", category: "Party", price: "$20" },
      { item: "Party snacks & drinks", quantity: `for ${n}`, category: "Party", price: money(n * 3) },
      { item: "Paper plates, cups & napkins", quantity: "1 pack", category: "Household", price: "$12" },
      { item: "Gift", quantity: "1", category: "Party", price: "$30" }
    );
    events.push({ title: "Birthday party", date: weekendGuess(t), time: "4:00 PM", emoji: "🎂" });
    budgetRows.push({ label: "Party & cake", amount: money(Math.max(25, n * 2) + 20 + n * 3 + 12 + 30) });
    recommendations.push("Set up decorations the morning of, so nothing feels rushed.");
  }

  // ── Travel / trip / flight ───────────────────────────────────
  if (has("travel", "trip", "flight", "fly", "vacation", "holiday", "abroad", "turkey", "airport")) {
    topics.push("travel");
    const dest = destGuess(message);
    tasks.push(
      { title: "Check passports & documents", priority: "high", category: "Travel" },
      { title: "Pack luggage for everyone", priority: "high", category: "Travel" },
      { title: "Arrange airport transport", priority: "medium", category: "Travel" },
      { title: "Pause deliveries & set out-of-office", priority: "low", category: "Travel" }
    );
    shopping.push(
      { item: "Travel-size toiletries", quantity: "1 kit", category: "Travel", price: "$15" },
      { item: "Snacks for the trip", quantity: "assorted", category: "Travel", price: "$12" },
      { item: "Universal power adapter", quantity: "1", category: "Travel", price: "$10" }
    );
    events.push({
      title: dest ? `Flight to ${dest}` : "Flight departure",
      date: nextDayGuess(t) || "Next Friday",
      time: "8:00 AM",
      emoji: "✈️",
    });
    budgetRows.push({ label: "Travel prep", amount: "$120" });
    recommendations.push("Do a passport & charger check the night before — the two things families forget most.");
  }

  // ── Groceries / weekly food ──────────────────────────────────
  if (has("grocer", "food for", "meals", "weekly", "cook for", "shopping list") && !topics.includes("party")) {
    topics.push("groceries");
    const n = people || 4;
    tasks.push(
      { title: "Plan meals for the week", priority: "medium", category: "Food" },
      { title: "Do the grocery run", priority: "high", category: "Food" }
    );
    shopping.push(
      { item: "Chicken & meat", quantity: `${n} kg`, category: "Groceries", price: money(n * 4) },
      { item: "Rice, pasta & grains", quantity: `${n} kg`, category: "Groceries", price: money(n * 2) },
      { item: "Vegetables & fruit", quantity: "assorted", category: "Groceries", price: money(n * 3) },
      { item: "Milk, eggs & dairy", quantity: `${Math.ceil(n / 2)} sets`, category: "Groceries", price: money(n * 2) },
      { item: "Bread & breakfast", quantity: "assorted", category: "Groceries", price: money(n * 1.5) }
    );
    budgetRows.push({ label: "Weekly groceries", amount: money(n * 12.5) });
    recommendations.push("Batch-cook one or two staples on Sunday to save time on weeknights.");
  }

  // ── Cleaning / chores (only if explicitly about home) ────────
  if (has("clean", "tidy", "chores", "laundry") && !topics.includes("hosting")) {
    topics.push("home");
    tasks.push(
      { title: "Deep clean living areas", priority: "medium", category: "Home" },
      { title: "Do the laundry", priority: "low", category: "Home" }
    );
    recommendations.push("Split chores between family members — assign one room each.");
  }

  // ── Fallback: generic helpful plan ───────────────────────────
  if (tasks.length === 0) {
    tasks.push(
      { title: "Break this down into clear steps", priority: "high", category: "General" },
      { title: "Add anything time-sensitive to the calendar", priority: "medium", category: "General" }
    );
    shopping.push({ item: "Anything you're running low on", quantity: "", category: "General", price: "" });
    recommendations.push("Tell me a bit more — headcount, dates, or budget — and I'll refine the plan.");
    budgetRows.push({ label: "Estimated", amount: "$50" });
  }

  const total = budgetRows.reduce((sum, r) => sum + (parseInt(r.amount.replace(/[^0-9]/g, ""), 10) || 0), 0);

  const message_ = buildSummary(topics, people);

  return {
    message: message_,
    tasks,
    shopping,
    events,
    budget: { total: money(total || 50), breakdown: budgetRows },
    recommendations,
  };
}

// ── tiny natural-language guessers ─────────────────────────────
function dayGuess(t) {
  const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const found = days.find((d) => t.includes(d));
  if (found) return cap(found);
  if (t.includes("tomorrow")) return "Tomorrow";
  if (t.includes("tonight")) return "Tonight";
  return "This weekend";
}
function weekendGuess(t) {
  if (t.includes("saturday")) return "Saturday";
  if (t.includes("sunday")) return "Sunday";
  return "Saturday";
}
function nextDayGuess(t) {
  const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const found = days.find((d) => t.includes(d));
  return found ? `Next ${cap(found)}` : null;
}
function destGuess(msg) {
  const m = msg.match(/\bto\s+([A-Z][a-zA-Z]+)/);
  if (m) return m[1];
  const known = ["Turkey", "Dubai", "London", "Paris", "Egypt", "Italy", "Spain", "Japan"];
  return known.find((k) => msg.toLowerCase().includes(k.toLowerCase())) || null;
}
function buildSummary(topics, people) {
  const labels = {
    hosting: "hosting your guests",
    party: "the party",
    travel: "your trip",
    groceries: "the groceries",
    home: "the house",
  };
  const named = topics.map((x) => labels[x]).filter(Boolean);
  const list =
    named.length > 1 ? named.slice(0, -1).join(", ") + " and " + named.slice(-1) : named[0] || "your plan";
  const who = people ? ` for ${people}` : "";
  return `All set! I organized everything for ${list}${who} — tasks, shopping, events and a budget are on your board. ✨`;
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
