# Prompt → `package-and-launch` skill

- **Build:** Partner Campaign Launch · **Step 7 of 9**
- **Generates:** `package-and-launch/SKILL.md`
- **Expects at run time:** all the campaign assets (copy, social posts, scripts) + the content calendar
- **Hands off to:** Step 8 — `book-review`

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This is Step 7 of **Partner Campaign Launch**. The content steps (4–6) produced the
*copy*, *social posts*, and *scripts*; Step 3's *Google Sheet* is the content
calendar. This step stages everything for launch — but **nothing goes out
automatically**: every send and post is a draft or a hold for a human to approve.

**The routine I do today**

I file all the assets in the campaign's **[Drive]** folder, schedule the week's
posts as calendar holds across the run window, and create the email drafts — the
partner confirmation and the list announcement. Then I mark everything Ready on the
sheet. A human approves before anything actually sends or publishes.

**Turn that into a skill that:**

- **Goal:** stage the campaign for launch — assets filed, posts scheduled as holds,
  emails drafted — all pending human approval.
- **Input:** all the campaign assets + the content calendar (the Sheet).
- **Steps:**
  1. File every asset in the campaign **[Drive]** folder, linked from the sheet.
  2. Schedule the week's posts as **calendar holds** across the run window.
  3. Create the **email drafts**: partner confirmation + list announcement.
  4. Update the sheet statuses to Ready.
- **Output:** assets in Drive, posts scheduled as holds, and email drafts created —
  all pending approval.
- **Rules:** **drafts and holds only — never auto-send or auto-publish**; everything
  links back to the sheet.

**Skill setup**

- Name it `package-and-launch`.
- Write a sharp one-line `description` — e.g. *"File assets, schedule the week's
  posts as holds, and create the email drafts."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
