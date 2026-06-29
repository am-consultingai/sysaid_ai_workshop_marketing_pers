# Prompt → `book-review` skill

- **Build:** Partner Campaign Launch · **Step 8 of 9**
- **Generates:** `book-review/SKILL.md`
- **Expects at run time:** the campaign plan (launch date + run window + partner contact)
- **Hands off to:** Step 9 — `route-to-asana`

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This is Step 8 of **Partner Campaign Launch**. The *campaign plan* (Step 3) sets the
launch date and the one-week run window. This step closes the loop with the partner
by booking the results review for after the campaign has run.

**The routine I do today**

I set up the results-review meeting with the partner for about a week after launch
— once the campaign has run its course — with a short agenda, and I flag the review
date on the sheet.

**Turn that into a skill that:**

- **Goal:** book a results-review meeting with the partner ~1 week after launch, with
  an agenda.
- **Input:** the campaign plan (launch date + run window + partner contact).
- **Steps:**
  1. Find a slot ~1 week after launch, **after** the run window ends.
  2. Create the meeting with the partner; send the invite as a **draft/hold**.
  3. Add a short agenda: results, learnings, next steps.
  4. Flag the review date on the sheet.
- **Output:** a results-review meeting booked with the partner, with an agenda.
- **Rules:** schedule only after the full run window; invite as a hold for approval;
  keep the agenda short.

**Skill setup**

- Name it `book-review`.
- Write a sharp one-line `description` — e.g. *"Book the partner results-review
  meeting about a week after launch."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
