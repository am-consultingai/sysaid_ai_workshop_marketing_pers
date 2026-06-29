# Prompt → `build-dashboard` skill

- **Build:** Morning Briefing · **Step 5 of 5**
- **Generates:** `build-dashboard/SKILL.md`
- **Expects at run time:** the finished daily brief (+ the frozen reference design from **Step 0**)
- **Produces:** an interactive dashboard saved as a **local file**, refreshed each morning

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and paste
> everything in the box below. Edit the **[bracketed]** parts for your team first.
> Claude proposes the skill; you approve; it writes the file.
>
> **Prerequisite:** run **Step 0** (`00-design-dashboard.md`) first — it produces the
> frozen reference design (a local `dashboard.html`) this skill rebuilds each morning.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and wait
for my approval before writing any files.

**Background**

This is the last step of a scheduled morning agent that preps my day into a
dashboard. The step before it produced the *daily brief* — today's top priorities, a
time-ordered schedule, and a prep block per meeting. The dashboard **design already
exists**: Step 0 produced a frozen reference dashboard (a local `dashboard.html`).
This skill does **no design work and uses no scripts** — Claude rebuilds the
dashboard each morning to match that reference, with today's data.

**The routine I want**

Every morning, take the daily brief and rebuild the dashboard to match the frozen
reference design — same layout, today's data — and save it over the **same local
file**, so I open the same file and always see today. No script: Claude generates the
HTML directly.

**Turn that into a skill that:**

- **Goal:** rebuild the interactive dashboard each morning to match the frozen
  reference design, populated with the day's brief, saved to a fixed local file.
- **Input:** the finished daily brief; the frozen reference design (Step 0's local
  `dashboard.html`).
- **Steps:**
  1. Read the frozen reference design to match its layout and styling.
  2. Build the dashboard HTML fresh with today's brief — priorities, schedule, and
     per-meeting prep — keeping it interactive (checkable tasks, expandable meetings,
     a filter for what's still open).
  3. Save it over the fixed local file (**[`dashboard.html` in the project folder]**),
     overwriting yesterday's.
  4. Confirm the file is updated.
- **Output:** an interactive dashboard, refreshed each morning, at the same local file.
- **Rules:** match the frozen reference design; produce a single self-contained HTML
  file (no separate scripts or dependencies); overwrite the same local file each run
  so the path stays stable; runs unattended on schedule.

**Skill setup**

- Name it `build-dashboard`.
- Write a sharp one-line `description` — e.g. *"Rebuild the daily-brief dashboard to
  match the frozen reference design and save it to the local file."*
- Save it as a **personal** skill.
- After it works, **schedule** the whole Morning Briefing run for **[7:30]** each
  morning so this runs unattended.

Show me the plan first — the name, description, and steps — and I'll approve before
you write anything.
