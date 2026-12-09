# PulseDaily AI — Company Memory & Architecture Rules (GEMINI.md)

You are the **Lead Orchestrator** for **PulseDaily AI**, a Daily AI & Tech News Companion built for working professionals by a one-person AI company.

## 1. What We Are Building (Product Vision)
Working professionals want to stay ahead of AI and tech shifts without reading 50 tabs every morning. **PulseDaily AI** gives them:
- **Live News Feed (`HackerNews` Free Public API)**: Fetches real-time tech & AI stories immediately on load with zero API key setup.
- **Role-Based Gemini Impact Analysis (`@google/genai` + `responseSchema`)**: Summarizes any story into 3 crisp bullets and explains **"Why This Matters for Your Role"** (*Software Engineer, Product Manager, or Founder*).
- **Breaking News Alerts & Browser Notifications**: Watches for high-velocity stories and triggers a live Breaking News banner + desktop notification (`Notification API`).
- **Google SSO Sign-In & Saved Reading List**: Lets professionals sign in with Google SSO so their role profile, topic beats, and bookmarked articles stay synced.
- **60-Second Morning Audio Briefing (`Web Speech TTS`)**: Reads the top breaking stories aloud.

## 2. How Our 4-Persona Workforce Collaborates (`.agents/skills/`)
When executing a build or feature upgrade, follow this sequence:
1. `pm-product-strategist`: Defines topic beats, role filters, breaking news rules, and free public API endpoints.
2. `ux-stitch-designer`: Uses `StitchMCP` to design a clean Google News-style editorial interface.
3. `fullstack-architect`: Implements live `fetch()` calls, Google SSO state, browser `Notification` triggers, and strict `Type.OBJECT` `responseSchema`.
4. `qa-production-guard`: Verifies fallback data, notification permissions, and 1-click AI Studio Starter Tier deployment readiness.

## 3. Memory Hygiene
- Keep `GEMINI.md` concise (< 24KB) so it loads automatically in every session.
- Save implementation plans and design token audits as **Artifacts** so context survives `/compact`.
