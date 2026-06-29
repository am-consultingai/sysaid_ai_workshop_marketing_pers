# Prompt → `campaign-plan` skill

- **Build:** Partner Campaign Launch · **Step 3 of 9**
- **Generates:** `campaign-plan/SKILL.md`
- **Expects at run time:** the campaign brief
- **Hands off to:** the content fan-out (Steps 4–6) and, later, Steps 7–9

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This is Step 3 of **Partner Campaign Launch**. The step before it produced the
structured *campaign brief* — objective, audience, messages, offer, channels,
timeline, KPIs. This step writes the plan down so the **Google Sheet becomes the
single source of truth** the rest of the flow, the team, and the partner work from.

**The routine I do today**

I turn the brief into a content calendar in a **[Google Sheet]** — every asset
we'll make, which channel it's for, who owns it, the launch date, the one-week run
window, and the review date, each with a status column.

**Turn that into a skill that:**

- **Goal:** write the campaign + content calendar to a Google Sheet as the single
  source of truth.
- **Input:** the campaign brief.
- **Steps:**
  1. Create or open the campaign's Google Sheet.
  2. Add a row per planned asset: channel, asset type, owner, due date, status = Planned.
  3. Record the launch date, the one-week run window, and the review date.
  4. Add a summary tab: objective, audience, KPIs, partner.
- **Output:** a campaign plan in Google Sheets — content calendar + run window +
  review date.
- **Rules:** one sheet per campaign; keep statuses current; this sheet is the source
  of truth every later step reads from and writes back to.

**Skill setup**

- Name it `campaign-plan`.
- Write a sharp one-line `description` — e.g. *"Log the campaign and content
  calendar to a Google Sheet."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
