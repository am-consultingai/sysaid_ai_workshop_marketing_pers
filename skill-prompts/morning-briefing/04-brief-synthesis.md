# Prompt → `brief-synthesis` skill

- **Build:** Morning Briefing · **Step 4 of 5**
- **Generates:** `brief-synthesis/SKILL.md`
- **Expects at run time:** the prioritized task list + per-meeting prep notes
- **Hands off to:** Step 5 — `build-dashboard`

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This skill is one step in a scheduled morning agent that preps my day into a
dashboard. Earlier steps produced a *prioritized task list* for today and
*per-meeting prep notes* (purpose, attendees, status of related work, talking
points). This step combines them into one brief.

**The routine I do today**

I pull the task list and the per-meeting prep into one tight daily brief — top
three priorities first, then the schedule in time order, with each meeting's prep
block attached. The whole thing has to fit on one screen and stay skimmable.

**Turn that into a skill that:**

- **Goal:** write a tight daily brief — today's top priorities, a time-ordered
  schedule, and a prep block for each meeting.
- **Input:** the prioritized task list; the per-meeting prep notes.
- **Steps:**
  1. Lead with today's top three priorities.
  2. Lay out the schedule in time order.
  3. Attach the prep block to each meeting.
  4. Keep the whole thing skimmable.
- **Output:** a daily brief — priorities, schedule, and meeting prep.
- **Rules:** one screen, skimmable; priorities first.

**Skill setup**

- Name it `brief-synthesis`.
- Write a sharp one-line `description` — e.g. *"Combine tasks and meeting prep
  into one daily brief."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
