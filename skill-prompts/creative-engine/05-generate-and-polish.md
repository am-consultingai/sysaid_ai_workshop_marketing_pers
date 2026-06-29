# Prompt → `generate-and-polish` skill

- **Build:** Creative Engine · **Step 5 of 5**
- **Generates:** `generate-and-polish/SKILL.md`
- **Expects at run time:** the Make-UGC shoot sheet
- **Produces:** finished, on-brand UGC video variants, ready to test

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This is the last step of a flow that turns a campaign brief into ready-to-shoot
UGC videos. The step before it produced a *shoot sheet* — the script broken into
scenes, each with a spoken line, a visual note, and voice direction — ready for
the video tool. This step generates the videos from it and finishes them on brand.

**The routine I do today**

With the shoot sheet ready, I generate the video variants in **[Make-UGC]**, watch
them, and pick the strongest cuts. Then I add on-brand captions and a thumbnail,
and export the files in whatever format each channel needs.

**Turn that into a skill that:**

- **Goal:** generate the video variants from the shoot sheet, then pick the top
  cuts and add branded captions and thumbnails.
- **Input:** the **[Make-UGC]** shoot sheet.
- **Steps:**
  1. Render the variants in **[Make-UGC]**.
  2. Review and select the strongest cuts.
  3. Add on-brand captions and a thumbnail.
  4. Export ready-to-test files.
- **Output:** finished, on-brand UGC video variants, ready to test.
- **Rules:** keep captions on **[brand]**; export in the formats each channel
  needs.

**Skill setup**

- Name it `generate-and-polish`.
- Write a sharp one-line `description` — e.g. *"Render the UGC variants and finish
  them on brand."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
