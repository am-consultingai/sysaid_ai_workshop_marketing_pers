# Prompt → `task-pull` skill

- **Build:** Morning Briefing · **Step 2 of 5**
- **Generates:** `task-pull/SKILL.md`
- **Expects at run time:** the user's Asana tasks
- **Hands off to:** Step 3 — `meeting-prep`

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This is one of the first steps of a scheduled morning agent that preps my day into
a dashboard. It works straight from Asana; later steps build on its output, so the
output needs to be clean and structured.

**The routine I do today**

I check **[Asana]** for everything due today plus anything overdue. For each task
I capture the project, priority, and due time, then sort by priority. Only my own
tasks, and I flag anything that's blocked.

**Turn that into a skill that:**

- **Goal:** read Asana and pull the tasks due today and any overdue, with
  project, priority, and status.
- **Input:** the user's Asana tasks.
- **Steps:**
  1. Pull the tasks due today.
  2. Add any overdue tasks.
  3. Capture project, priority, and due time.
  4. Sort by priority.
- **Output:** a prioritized task list for today.
- **Rules:** only the user's own tasks; flag anything blocked.

**Skill setup**

- Name it `task-pull`.
- Write a sharp one-line `description` — e.g. *"Pull the day's due and overdue
  tasks from Asana."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
