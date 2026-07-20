import { useEffect, useState } from "react";
import { Sidebar } from "./components/Sidebar.jsx";
import { Dashboard } from "./components/Dashboard.jsx";
import { ProfileModal } from "./components/ProfileModal.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { generateFamilyPlan, hasApiKey } from "./services/gemini.js";
import { uid } from "./utils/helpers.js";

const KEY = hasApiKey();

/** Append items from `incoming` that aren't already present (by normalized key). */
function mergeUnique(prev, incoming, keyFn) {
  const seen = new Set(prev.map((x) => keyFn(x).toLowerCase()));
  const fresh = incoming.filter((x) => {
    const k = keyFn(x).toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  return [...prev, ...fresh];
}

export default function App() {
  const [profile, setProfile] = useLocalStorage("familyos.profile", null);
  const [tasks, setTasks] = useLocalStorage("familyos.tasks", []);
  const [shopping, setShopping] = useLocalStorage("familyos.shopping", []);
  const [events, setEvents] = useLocalStorage("familyos.events", []);
  const [budget, setBudget] = useLocalStorage("familyos.budget", { total: "", breakdown: [] });
  const [recommendations, setRecommendations] = useLocalStorage("familyos.recommendations", []);
  const [chat, setChat] = useLocalStorage("familyos.chat", []);
  const [seenWelcome, setSeenWelcome] = useLocalStorage("familyos.seenWelcome", false);

  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // First-run welcome
  useEffect(() => {
    if (!seenWelcome) setProfileOpen(true);
  }, [seenWelcome]);

  const closeProfile = () => {
    setProfileOpen(false);
    if (!seenWelcome) setSeenWelcome(true);
  };

  const saveProfile = (p) => {
    setProfile(p);
    if (!seenWelcome) setSeenWelcome(true);
  };

  // ── Core AI action ──────────────────────────────────────────
  const send = async (text) => {
    if (!text?.trim() || loading) return;

    setChat((c) => [...c, { id: uid(), role: "user", text: text.trim() }]);
    setLoading(true);

    try {
      const { plan, source: src } = await generateFamilyPlan(text, {
        profile,
        existing: { tasks, events, shopping },
      });

      setTasks((prev) => mergeUnique(prev, plan.tasks, (t) => t.title));
      setShopping((prev) => mergeUnique(prev, plan.shopping, (s) => s.item));
      setEvents((prev) => mergeUnique(prev, plan.events, (e) => `${e.title}|${e.date}`));

      if (plan.budget && (plan.budget.total || plan.budget.breakdown?.length)) {
        setBudget(plan.budget);
      }
      if (plan.recommendations?.length) setRecommendations(plan.recommendations);

      setSource(src);
      setChat((c) => [
        ...c,
        {
          id: uid(),
          role: "assistant",
          text: plan.message,
          meta: {
            tasks: plan.tasks.length,
            shopping: plan.shopping.length,
            events: plan.events.length,
            budget: plan.budget?.total || "",
          },
        },
      ]);
    } catch (err) {
      setChat((c) => [
        ...c,
        {
          id: uid(),
          role: "assistant",
          text: "Sorry — something went wrong while building your plan. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ── Item actions ────────────────────────────────────────────
  const toggleTask = (id) => setTasks((p) => p.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTask = (id) => setTasks((p) => p.filter((t) => t.id !== id));
  const toggleShopping = (id) => setShopping((p) => p.map((s) => (s.id === id ? { ...s, done: !s.done } : s)));
  const deleteShopping = (id) => setShopping((p) => p.filter((s) => s.id !== id));
  const deleteEvent = (id) => setEvents((p) => p.filter((e) => e.id !== id));
  const clearChat = () => setChat([]);

  const resetBoard = () => {
    if (!window.confirm("Reset your whole board? This clears tasks, shopping, events, budget and chat on this device.")) {
      return;
    }
    setTasks([]);
    setShopping([]);
    setEvents([]);
    setBudget({ total: "", breakdown: [] });
    setRecommendations([]);
    setChat([]);
    setSource(null);
  };

  const stats = { tasks: tasks.length, shopping: shopping.length, events: events.length };

  return (
    <div className="flex min-h-screen">
      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        profile={profile}
        stats={stats}
        onEditProfile={() => setProfileOpen(true)}
        onReset={resetBoard}
      />

      <main className="min-w-0 flex-1">
        <Dashboard
          profile={profile}
          tasks={tasks}
          shopping={shopping}
          events={events}
          budget={budget}
          recommendations={recommendations}
          chat={chat}
          loading={loading}
          source={source}
          hasKey={KEY}
          onOpenMenu={() => setMenuOpen(true)}
          actions={{
            send,
            toggleTask,
            deleteTask,
            toggleShopping,
            deleteShopping,
            deleteEvent,
            clearChat,
          }}
        />
      </main>

      <ProfileModal
        open={profileOpen}
        initial={profile}
        firstRun={!seenWelcome}
        onClose={closeProfile}
        onSave={saveProfile}
      />
    </div>
  );
}
