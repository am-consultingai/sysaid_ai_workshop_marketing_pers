# Prompt → `campaign-intake` skill

- **Build:** Partner Campaign Launch · **Step 1 of 9**
- **Generates:** `campaign-intake/SKILL.md`
- **Expects at run time:** the partner email (with a Drive link to the call transcript)
- **Hands off to:** Step 2 — `brief-extraction`

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This is the first step of **Partner Campaign Launch** — a flow that turns a
partner's "let's launch" email into a week-long co-marketing campaign. It works
straight from the raw email; every later step builds on its output, so the output
needs to be clean and complete.

**The routine I do today**

A partner emails to kick off a co-marketing campaign we discussed on a call. The
email links to the call transcript or notes in **[Google Drive]**. I read the
email to see exactly what they're asking for, then open the Drive link and pull
the transcript so everything's in one place before I start.

**Turn that into a skill that:**

- **Goal:** read the partner email and fetch the linked call transcript from Drive,
  producing one clean source pack.
- **Input:** the partner email (contains a Google Drive link to the call transcript).
- **Steps:**
  1. Read the email; capture the partner, the ask, and any dates.
  2. Open the Drive link and pull the call transcript.
  3. Clean the transcript — strip filler, fix names.
  4. Assemble a source pack: the ask + the clean transcript + metadata.
- **Output:** a source pack — the partner's ask plus the clean call transcript.
- **Rules:** don't act on anything beyond what's in the email and transcript; if the
  Drive link is missing or unreadable, flag it rather than guessing.

**Skill setup**

- Name it `campaign-intake`.
- Write a sharp one-line `description` — e.g. *"Read the partner email and pull the
  linked call transcript from Drive."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
