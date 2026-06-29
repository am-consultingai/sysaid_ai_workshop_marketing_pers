# Prompt → `hook-multiplication` skill

- **Build:** Creative Engine · **Step 3 of 5**
- **Generates:** `hook-multiplication/SKILL.md`
- **Expects at run time:** the chosen UGC script
- **Hands off to:** Step 4 — `format-for-tool`

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This skill is one step in a flow that turns a campaign brief into ready-to-shoot
UGC videos. The step before it produced three ~20-second spoken-word UGC scripts,
and I pick one *chosen script* to run with. This skill works only on that one
script.

**The routine I do today**

Once a script is chosen, I write five different opening hooks for it — just the
first three seconds. The rest of the script stays exactly the same; I'm only
swapping the opening so we can A/B test what grabs attention. I deliberately vary
the type of hook — a question, a stat, a bold claim, a quick story, a
pattern-break — but every hook has to fit the same script.

**Turn that into a skill that:**

- **Goal:** take a chosen UGC script and produce five alternative opening hooks —
  the first three seconds — for A/B testing.
- **Input:** the chosen UGC script.
- **Steps:**
  1. Identify the script's core promise.
  2. Write five distinct opening hooks.
  3. Vary the angle: question, stat, bold claim, story, pattern-break.
  4. Keep each under three seconds to read.
- **Output:** five opening hook variants for the script — e.g. *"Still building
  reports by hand?"* / *"6 hours of work. Now it takes 6 minutes."*
- **Rules:** first three seconds only — no full rewrite; each hook must fit the
  same script.

**Skill setup**

- Name it `hook-multiplication`.
- Write a sharp one-line `description` — e.g. *"Generate alternative opening hooks
  for a chosen script to A/B test."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
