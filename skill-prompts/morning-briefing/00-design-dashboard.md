# Prompt → design the dashboard (Step 0 · one-time setup)

- **Build:** Morning Briefing · **Step 0 · one-time setup — NOT a skill**
- **Produces:** one finished dashboard saved as a **local file** — the frozen *reference design*
- **Used by:** Step 5 — the `build-dashboard` skill, which re-creates it each morning to match

> **How to use:** run this **once** to design the dashboard. It's a plain prompt, not
> a skill — you iterate on the look with Claude until you like it, then freeze it.
> After this, the `build-dashboard` skill rebuilds it every morning to match, with
> that day's data. **No scripts, no code to run** — Claude does the rendering. Plan
> mode (`Shift+Tab`) is handy so you can review the layout before Claude writes it.

---

I want to design a dashboard once, as a finished reference I can freeze. This is a
**one-time job — not a skill, and no script of any kind**. Just build me one good
dashboard file I can open, look at, and approve.

**Background**

This is the setup step for a scheduled morning agent that preps my day. Every morning
the agent produces a *daily brief* — top priorities, a time-ordered schedule, and a
prep block per meeting. I want that shown as an interactive dashboard. The **design**
is the same every day; only the **data** changes. So I want to lock the design here,
once.

**What the dashboard shows**

Today at a glance — top priorities, the schedule in time order, and a prep block per
meeting. It must be interactive: **checkable tasks**, **expandable meetings**, and a
**filter for what's still open**. Keep it on **[brand]**.

**Build it as**

- A single **self-contained HTML file** — everything inline, no separate scripts, no
  build step, no dependencies to install. I should be able to double-click it and
  have it just work in a browser.
- Filled with a realistic **example day** so I can see the finished look and approve it.

**Save it**

- Save the file **locally in my project folder** as `dashboard.html` (not to Drive).
- This file is the frozen **reference design**. Step 5 reads it each morning and
  rebuilds a copy in the same place with the real data — so the look stays identical
  and only the content changes.

Show me the layout plan first; I'll approve, then you create the file. I'll open it,
review the look, and freeze it — after that, Step 5 just re-renders it daily.
