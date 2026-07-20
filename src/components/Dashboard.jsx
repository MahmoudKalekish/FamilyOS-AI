import { Menu, Sparkles } from "lucide-react";
import { StatsRow } from "./StatsRow.jsx";
import { Chat } from "./Chat.jsx";
import { TaskCard } from "./TaskCard.jsx";
import { ShoppingCard } from "./ShoppingCard.jsx";
import { EventCard } from "./EventCard.jsx";
import { BudgetCard } from "./BudgetCard.jsx";
import { RecommendationsCard } from "./RecommendationsCard.jsx";
import { LogoMark } from "./Logo.jsx";
import { greeting, todayLabel } from "../utils/helpers.js";

export function Dashboard({
  profile,
  tasks,
  shopping,
  events,
  budget,
  recommendations,
  chat,
  loading,
  source,
  hasKey,
  actions,
  onOpenMenu,
}) {
  return (
    <div id="top" className="mx-auto max-w-[1440px] px-4 pb-10 pt-4 sm:px-6 lg:px-10 lg:pt-8">
      {/* Mobile top bar */}
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <div className="flex items-center gap-2.5">
          <LogoMark size="sm" />
          <span className="font-display text-base font-extrabold text-slate-900">
            Family<span className="gradient-text">OS</span>
          </span>
        </div>
        <button
          onClick={onOpenMenu}
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Greeting header */}
      <header className="mb-5 flex flex-col gap-1 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400">{todayLabel()}</p>
          <h1 className="mt-0.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {greeting(profile?.familyName)} <span className="inline-block animate-float-slow">👋</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here's your family's command center. What can I help you plan today?
          </p>
        </div>
        <div className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm sm:flex">
          <Sparkles size={16} className="text-amber-400" />
          <span className="text-sm font-semibold text-slate-600">Powered by Gemini AI</span>
        </div>
      </header>

      {/* Stat tiles */}
      <StatsRow tasks={tasks} shopping={shopping} events={events} budget={budget} />

      {/* Assistant + Board */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-12">
        <section id="assistant" className="lg:col-span-5 xl:col-span-4">
          <Chat
            messages={chat}
            onSend={actions.send}
            loading={loading}
            source={source}
            hasKey={hasKey}
            onClearChat={actions.clearChat}
          />
        </section>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:col-span-7 xl:col-span-8">
          <div id="tasks" className="scroll-mt-24">
            <TaskCard tasks={tasks} onToggle={actions.toggleTask} onDelete={actions.deleteTask} />
          </div>
          <div id="shopping" className="scroll-mt-24">
            <ShoppingCard items={shopping} onToggle={actions.toggleShopping} onDelete={actions.deleteShopping} />
          </div>
          <div id="events" className="scroll-mt-24">
            <EventCard events={events} onDelete={actions.deleteEvent} />
          </div>
          <div id="budget" className="scroll-mt-24">
            <BudgetCard budget={budget} />
          </div>
          <div className="scroll-mt-24 sm:col-span-2">
            <RecommendationsCard items={recommendations} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
