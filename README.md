<div align="center">

# 🏡 FamilyOS AI

### Your family's intelligent assistant — describe your week, get an organized life.

**Tell FamilyOS AI what's happening in plain language and it instantly builds your
tasks, shopping list, calendar events and a budget — one calm dashboard instead of
five different apps.**

`React` · `Vite` · `Tailwind CSS` · `Google Gemini` · `LocalStorage`

</div>

---

## ✨ What it does

FamilyOS AI is an **agentic** family-management assistant. Instead of juggling a
to-do app, a notes app, a shopping list and a calendar, you just *talk* to it:

> _"My family has a birthday party this weekend for 15 people, and we also need to
> travel next week."_

…and the AI agent reasons about the situation and fills your dashboard:

| | |
|---|---|
| ✅ **Tasks** | Buy decorations · Order cake · Pack luggage · Check passports |
| 🛒 **Shopping** | Cake · Balloons · Drinks · Gift · Travel toiletries |
| 📅 **Events** | 🎂 Birthday party — Saturday · ✈️ Flight — next Friday |
| 💰 **Budget** | Estimated **$250** with a category breakdown |
| 💡 **Recommendations** | Smart, situation-aware tips |

Everything is saved locally in your browser — **no account, no backend, no database.**

---

## 🚀 Features

- 🤖 **Agentic AI planner** — turns natural language into a structured, actionable plan
- 🧠 **Structured JSON output** — reliable, schema-forced Gemini responses with graceful parsing
- 💬 **Conversational assistant** — chat interface with suggestions, typing indicator & history
- 📊 **Live dashboard** — animated task, shopping, events, budget & recommendation cards
- ✅ **Interactive board** — check off tasks & groceries, remove items, track progress
- 💾 **Offline-first persistence** — everything is stored in `localStorage` and survives refresh
- 🛟 **Never breaks on stage** — a built-in offline "demo brain" responds even without an API key
- 🎨 **Premium, responsive UI** — glassmorphism, gradients, Framer Motion animations, mobile-ready
- 👨‍👩‍👧‍👦 **Personalization** — set your family name & size to tailor the assistant

---

## 🛠️ Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | **React 18 + Vite** |
| Styling | **Tailwind CSS** (custom design system) |
| Animation | **Framer Motion** |
| Icons | **lucide-react** |
| AI | **Google Gemini API** (`gemini-2.0-flash`) |
| Persistence | **Browser LocalStorage** |
| Deploy | **Docker + Nginx** / **Vercel** |

---

## 📦 Installation

> Requires **Node.js 18+** and npm.

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
cp .env.example .env

# 3. Start the dev server
npm run dev
```

Open **http://localhost:5173** 🎉

---

## 🔑 Environment setup (Gemini API key)

The app works **without** a key thanks to the offline demo brain — but adding a free
Gemini key unlocks real AI planning.

1. Go to **https://aistudio.google.com/**
2. Sign in with your Google account
3. Click **“Get API key” → “Create API key”**
4. Copy it into your `.env` file:

```env
VITE_GEMINI_API_KEY=your_key_here
```

5. Restart the dev server. The assistant's status badge will switch to **“Gemini”**. ✅

> 🔒 Your key and all family data never leave your machine. `.env` is git-ignored.

---

## 💻 Running locally

```bash
npm run dev       # start dev server (hot reload)
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

---

## 🐳 Deployment

### Option A — Docker (recommended)

```bash
# Build the image (optionally bake in your key)
docker build -t familyos-ai --build-arg VITE_GEMINI_API_KEY=your_key_here .

# Run it
docker run -p 8080:80 familyos-ai
```

…or with Docker Compose (reads `VITE_GEMINI_API_KEY` from your shell / `.env`):

```bash
docker compose up --build
```

Then open **http://localhost:8080**.

### Option B — Vercel

1. Push this repo to GitHub.
2. Import it at **vercel.com/new** — the framework auto-detects as **Vite**.
3. Add an environment variable **`VITE_GEMINI_API_KEY`** in project settings.
4. Deploy. `vercel.json` already handles SPA routing.

You can also one-shot it with the CLI:

```bash
npm i -g vercel
vercel --prod
```

---

## 📁 Project structure

```
familyos-ai/
├── src/
│   ├── components/       # Chat, Dashboard, Sidebar, cards, modal…
│   ├── services/
│   │   └── gemini.js     # AI service layer (Gemini + graceful fallback)
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   ├── prompts.js    # prompt engineering & suggestions
│   │   ├── helpers.js    # JSON parsing, normalization, formatting
│   │   ├── mockPlan.js   # offline "demo brain"
│   │   └── accents.js    # per-card color system
│   ├── App.jsx           # state + persistence orchestration
│   └── main.jsx
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── vercel.json
└── .env.example
```

---

## 🎬 Demo script

1. Open the app and (optionally) enter your family name.
2. In the assistant, tap a suggestion or type:
   > _"My family has a birthday party this weekend for 15 people, and we also need to travel next week."_
3. Watch the dashboard fill with tasks, shopping, events and a budget in real time.
4. Check off a few tasks, remove an item, refresh the page — **your data persists**. 💾

---

## 🧠 How the AI works

1. The user's message + a compact snapshot of the current board are wrapped in a
   carefully engineered prompt (`src/utils/prompts.js`).
2. Gemini is called with `responseMimeType: "application/json"` to **force structured output**.
3. The response is parsed and **normalized** into a stable schema
   (`normalizePlan` in `src/utils/helpers.js`) — tolerant of strings *or* rich objects.
4. If there's no key or the request fails, a keyword-driven **offline planner**
   (`src/utils/mockPlan.js`) produces a believable plan so the experience never stalls.

---

<div align="center">

Built with ❤️ for families. **No backend. No database. Just calm.**

</div>
