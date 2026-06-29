# Prompt → `angle-extraction` skill

- **Build:** Creative Engine · **Step 1 of 5**
- **Generates:** `angle-extraction/SKILL.md`
- **Expects at run time:** a campaign brief + brand voice guide
- **Hands off to:** Step 2 — `script-generation`

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This is the first step of a flow that turns a campaign brief into ready-to-shoot
UGC videos. It works straight from the raw inputs below; later steps build on its
output, so the output needs to be clean and structured.

**The routine I do today**

Every campaign starts the same way. I get a **[campaign brief]** and our
**[brand voice guide]**, and before any scripts get written I have to work out
*who* we're talking to and *what* to say. I pick one target persona, figure out
their top three pains, then come up with three creative angles — one per pain —
each with its own call-to-action. Everything stays in our brand voice, and I
never invent product claims that aren't in the brief.

**Turn that into a skill that:**

- **Goal:** read the campaign brief + brand voice guide and produce a structured
  brief — one target persona, their top three pain points, three distinct
  creative angles (one per pain), and a call-to-action for each.
- **Input:** the raw campaign brief; the brand voice guidelines.
- **Steps:**
  1. Identify the single primary persona.
  2. List their top three pain points, most acute first.
  3. Propose three creative angles, one per pain point.
  4. Write one clear call-to-action for each angle.
- **Output:** a structured brief — persona, three pain points, three angles,
  three CTAs.
- **Rules:** stay in the **[brand voice]** at all times; do not invent product
  claims that aren't in the brief.

**Skill setup**

- Name it `angle-extraction`.
- Write a sharp one-line `description` so you know exactly when to reach for it —
  e.g. *"From a campaign brief, extract the persona, pain points, creative
  angles, and CTAs."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
