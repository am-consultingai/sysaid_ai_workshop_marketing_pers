# Prompt → `brief-extraction` skill

- **Build:** Partner Campaign Launch · **Step 2 of 9**
- **Generates:** `brief-extraction/SKILL.md`
- **Expects at run time:** the source pack (ask + clean transcript)
- **Hands off to:** Step 3 — `campaign-plan` (and the content fan-out, Steps 4–6)

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This is Step 2 of **Partner Campaign Launch** (turn a partner's "let's launch"
email into a week-long co-marketing campaign). The step before it produced a
*source pack* — the partner's ask plus the clean call transcript. This step turns
that into the brief everything else is built from, so it has to be sharp.

**The routine I do today**

From the partner's ask and the call transcript, I work out the actual campaign:
what we're trying to achieve, who it's for, the key messages and the offer, which
channels we'll use, the timeline (including a roughly one-week run), the success
metrics, what the partner specifically wants, and the brand rules for both sides.

**Turn that into a skill that:**

- **Goal:** produce a structured campaign brief from the email + transcript.
- **Input:** the source pack (the ask + the clean transcript).
- **Steps:**
  1. State the campaign objective and the single target audience.
  2. Pull the key messages and the offer.
  3. List the channels and the timeline — including the one-week run window and a
     review date.
  4. Capture the success metrics, the partner's specific asks, and the brand rules
     for **[both brands]**.
- **Output:** a structured campaign brief — objective, audience, key messages,
  offer, channels, timeline, KPIs, partner asks, brand rules.
- **Rules:** only include what's grounded in the email/transcript; flag any gaps to
  confirm with the partner; respect both brands' voice.

**Skill setup**

- Name it `brief-extraction`.
- Write a sharp one-line `description` — e.g. *"Turn the partner email and call
  transcript into a structured campaign brief."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
