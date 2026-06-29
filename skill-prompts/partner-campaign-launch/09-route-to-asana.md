# Prompt → `route-to-asana` skill

- **Build:** Partner Campaign Launch · **Step 9 of 9**
- **Generates:** `route-to-asana/SKILL.md`
- **Expects at run time:** the campaign plan (assets, owners, run window, review date)
- **Produces:** the campaign's tasks on the Asana board, owners + due dates set

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This is the last step of **Partner Campaign Launch**. The *campaign plan* (Step 3)
and the staged assets (Step 7) exist; the review is booked (Step 8). This step
hands the work to the team so the campaign is tracked to completion on the board.

**The routine I do today**

I push the campaign's work onto our **[Asana]** board — a task for each asset to
approve, schedule, and publish, plus the partner review — each with an owner and a
due date that lines up with the run window and the review date. The board becomes
how the team tracks the campaign to done.

**Turn that into a skill that:**

- **Goal:** create the campaign's tasks on the Asana board, with owners and due dates
  aligned to the plan.
- **Input:** the campaign plan (assets, owners, run window, review date).
- **Steps:**
  1. Create or open the campaign project/section on the **[Asana]** board.
  2. Add a task per asset — approve, schedule, publish — with the owner from the sheet.
  3. Set due dates aligned to the run window.
  4. Add a task for the partner review on the review date.
- **Output:** the campaign's tasks added to the Asana board, owners + due dates set.
- **Rules:** mirror the sheet (one source of truth); assign an owner to every task;
  keep due dates within the run window.

**Skill setup**

- Name it `route-to-asana`.
- Write a sharp one-line `description` — e.g. *"Add the campaign's tasks to the Asana
  board with owners and due dates."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
