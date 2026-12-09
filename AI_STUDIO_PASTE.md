# PulseDaily AI — AI Studio Build Mode Paste Guide

> **TL;DR**: Copy the entire `src/App.tsx` file → paste into **one file** in AI Studio Build Mode → set `API_KEY` → Run.

---

## ✅ Pre-flight Checklist

| Check | Status |
|---|---|
| `npm run build` passes | ✅ 0 TypeScript errors |
| Single-file merge | ✅ All types, data, services, and components in `src/App.tsx` |
| Works without API key | ✅ Live HackerNews API + grounded editorial fallback |
| Works with API key | ✅ Live Gemini 2.5 Flash story analysis |

---

## Step-by-Step: Paste into Google AI Studio Build Mode

### 1. Open AI Studio Build Mode
Go to → **[ai.studio/build](https://ai.studio/build)**

### 2. Start a new React project
- Click **"New project"** → choose **React + TypeScript**
- AI Studio will scaffold a basic `App.tsx`

### 3. Replace `App.tsx` with our file
- Open the `App.tsx` file in the AI Studio editor
- **Select All** (`Cmd+A` / `Ctrl+A`) → **Delete**
- Copy the entire contents of `src/App.tsx` from this project
- **Paste** into the editor

### 4. Set your Gemini API Key
In AI Studio Build Mode, click the **"API Key"** or **"Environment"** panel and set:

```
API_KEY=your_gemini_api_key_here
```

> **Note**: AI Studio injects the key as `process.env.API_KEY` — our app already handles this automatically. You do NOT need `VITE_GEMINI_API_KEY` in AI Studio.

### 5. Run the app
Click **"Run"** or **"Preview"** — the app will:
1. Immediately load **live HackerNews stories** via the public Firebase API
2. Display the full **4-Zone Google News Material Design 3** layout
3. Enable **Gemini 2.5 Flash story analysis** (3-bullet TL;DR + role impact) once your API key is set

---

## What's Inside `src/App.tsx` (993 lines, single file)

```
src/App.tsx (993 lines)
├── TYPES          — UserRole, TopicBeat, Story, StoryAnalysis, etc.
├── CONSTANTS      — TABS, ROLES, fallback stories (4 rich stories × 3 beats)
├── SCHEMA         — Gemini Type.OBJECT responseSchema (strict structured output)
├── SERVICE        — analyzeStoryWithGemini() — dual key (process.env + import.meta)
├── DATA LAYER     — fetchHackerNewsStories() — live HackerNews Firebase API
├── HOOKS          — useHackerNews, useBreakingAlert, useAudioBrief
└── COMPONENTS
    ├── GoogleDotsLogo   — Official 4-color Google G-mark SVG
    ├── AppBar           — Row 1: Logo + Search + Role Lens + Bell + Avatar
    ├── TabBar           — Row 2: Google Blue active tab indicator
    ├── BriefingHeader   — Zone 3: "Your briefing" + Live badge + audio button
    ├── StoryCard        — Headline + TL;DR bullets + tonal callout + pills
    ├── TopStoriesPanel  — Left 8-col: All story cards with divide-y rows
    ├── BreakingRadar    — Right sidebar: Breaking Alert Radar card
    ├── AudioBriefCard   — Right sidebar: 60-Second Executive Audio Brief
    ├── SavedListCard    — Right sidebar: Saved Reading List
    └── App (default)    — Root: orchestrates all zones + HackerNews + Gemini
```

---

## Layout Reference (4-Zone Google News MD3)

```
┌─────────────────────────────────────────────────────────────────┐
│ ROW 1 — APP BAR (h-16 bg-white)                                 │
│ [G● PulseDaily]  [🔍 Search AI topics...]  [Role▾] [🔔] [Alex] │
├─────────────────────────────────────────────────────────────────┤
│ ROW 2 — TAB BAR (bg-white border-b)                             │
│  For you  │  Following  │  Agentic AI  │  Cloud & Infra  │ ...  │
│           ___________                                            │
├─────────────────────────────────────────────────────────────────┤
│ ZONE 3 — BRIEFING HEADER                                         │
│ Your briefing        Oct 25, 2026 ● Live  [Refresh] [🔊 Brief]  │
├──────────────────────────────┬──────────────────────────────────┤
│ ZONE 4 — LEFT 8 COLS         │ RIGHT 4 COLS                     │
│ ┌──────────────────────────┐ │ ┌──────────────────────────────┐ │
│ │ Top stories              │ │ │ 🚨 Breaking Alert Radar      │ │
│ │ ─────────────────────── │ │ └──────────────────────────────┘ │
│ │ [Publisher] ✓ Grounded   │ │ ┌──────────────────────────────┐ │
│ │ Bold Headline            │ │ │ 🎙 60-Second Audio Brief     │ │
│ │ • TL;DR bullet 1         │ │ └──────────────────────────────┘ │
│ │ • TL;DR bullet 2         │ │ ┌──────────────────────────────┐ │
│ │ • TL;DR bullet 3         │ │ │ 🔖 Saved Reading List        │ │
│ │ ✨ Why this matters...   │ │ └──────────────────────────────┘ │
│ │ [Save] [Full coverage ↗] │ │                                  │
│ └──────────────────────────┘ │                                  │
└──────────────────────────────┴──────────────────────────────────┘
```

---

## Design Tokens (exact MD3 values from Google Stitch)

| Token | Value | Usage |
|---|---|---|
| Canvas | `#F8F9FA` | `body` background |
| Card surface | `#FFFFFF` | All cards, app bar, tab bar |
| Border | `#DADCE0` | 1px card borders, tab bar bottom |
| Primary | `#1A73E8` | Active tab indicator, CTA buttons |
| Tonal surface | `#E8F0FE` | "Why this matters" callout boxes |
| Headline text | `#202124` | Story headlines, section titles |
| Body text | `#3C4043` | Description, bullets |
| Muted text | `#5F6368` | Publisher, timestamps, labels |
| Border radius | `16px` | Cards (`rounded-2xl`) |
| Breaking red | `#D93025` | Breaking news accent |
| Grounded green | `#137333` | "✓ Grounded" pill |

---

## Zero-Config Guarantees (works without API key)

- **Live feed**: HackerNews Public Firebase API — no key needed, loads immediately
- **Story analysis**: When no API key → shows `✓ Grounded` editorial fallback with pre-written TL;DR bullets and role impacts
- **4 rich fallback stories** pre-populated (covers all 3 topic beats)
- **Breaking banner**: Falls back to in-app banner if browser notifications blocked
- **Audio brief**: Uses browser Web Speech API (zero external dependency)

---

## Local Development

```bash
cd /Users/vikram/.gemini/antigravity/scratch/pulsedaily-ai

# Install dependencies (already done)
npm install

# Start dev server
npm run dev
# → http://localhost:5173/

# Production build
npm run build
# → dist/ (604 kB JS, 20 kB CSS)
```

Set your key in `.env`:
```
VITE_GEMINI_API_KEY=your_key_here
```

---

*Built by PulseDaily AI — 4-Persona Workforce (PM + UX + Architect + QA)*
*Google Stitch Project: 3360603568781230502 | Design System: Editorial Intelligence Canvas*
