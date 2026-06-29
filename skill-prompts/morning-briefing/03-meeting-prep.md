# Prompt → `meeting-prep` skill

- **Build:** Morning Briefing · **Step 3 of 5**
- **Generates:** `meeting-prep/SKILL.md`
- **Expects at run time:** today's meetings + related Asana tasks
- **Hands off to:** Step 4 — `brief-synthesis`

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This skill is one step in a scheduled morning agent that preps my day into a
dashboard. Earlier steps produced a *structured list of today's meetings* (times,
attendees, agendas, attached docs) and a *prioritized task list* from Asana. This
step uses both.

**The routine I do today**

For each meeting today I write a short prep: what it's for, who's attending and
why, the latest status of any related work, and two or three talking points or
decisions I need to drive. I work from today's meetings and the related
**[Asana]** tasks. Each prep is only a few lines, and I make sure to surface
anything that needs a decision from me.

**Turn that into a skill that:**

- **Goal:** for each meeting, summarize the purpose, who's attending, the status
  of related work, and two or three talking points or decisions needed.
- **Input:** today's meetings; related Asana tasks.
- **Steps:**
  1. For each meeting, state the purpose.
  2. Note who's attending and why.
  3. Pull the latest on related work.
  4. List two or three talking points.
- **Output:** per-meeting prep notes.
- **Rules:** keep each prep to a few lines; surface decisions that need the user.

**Skill setup**

- Name it `meeting-prep`.
- Write a sharp one-line `description` — e.g. *"Prepare a short brief for each
  meeting on the calendar."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
