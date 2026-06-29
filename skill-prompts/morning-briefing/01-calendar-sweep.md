# Prompt → `calendar-sweep` skill

- **Build:** Morning Briefing · **Step 1 of 5**
- **Generates:** `calendar-sweep/SKILL.md`
- **Expects at run time:** today's Google Calendar
- **Hands off to:** Step 3 — `meeting-prep`

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This is the first step of a scheduled morning agent that preps my day into a
dashboard. It works straight from my calendar; later steps build on its output,
so the output needs to be clean and structured.

**The routine I do today**

First thing each morning I open my **[Google Calendar]** and go through today. I
list every meeting in time order, note who's attending, pull the agenda and any
attached docs, and flag anything that doesn't have a clear purpose. Today only,
in my timezone.

**Turn that into a skill that:**

- **Goal:** read today's Google Calendar and pull every meeting with its time,
  attendees, agenda, and any attached docs.
- **Input:** today's Google Calendar.
- **Steps:**
  1. List today's meetings in time order.
  2. Capture the attendees for each.
  3. Pull the agenda and attached docs.
  4. Flag anything missing a clear purpose.
- **Output:** a structured list of today's meetings.
- **Rules:** today only; keep times in the user's timezone.

**Skill setup**

- Name it `calendar-sweep`.
- Write a sharp one-line `description` — e.g. *"Read today's calendar and pull the
  meetings."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
