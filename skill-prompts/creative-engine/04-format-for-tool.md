# Prompt → `format-for-tool` skill

- **Build:** Creative Engine · **Step 4 of 5**
- **Generates:** `format-for-tool/SKILL.md`
- **Expects at run time:** the final script + chosen hook
- **Hands off to:** Step 5 — `generate-and-polish`

> **How to use:** open Claude Cowork, turn on **plan mode** (`Shift+Tab`), and
> paste everything in the box below. Edit the **[bracketed]** parts for your team
> first. Claude proposes the skill; you approve; it writes the file.

---

I want to create a Claude Skill. Stay in **plan mode** — propose the skill and
wait for my approval before writing any files.

**Background**

This skill is one step in a flow that turns a campaign brief into ready-to-shoot
UGC videos. By now I have a final ~20-second script and a *chosen hook* (the first
three seconds, picked from five A/B variants). This step packages those two into a
sheet the video tool can generate from.

**The routine I do today**

When the script and hook are locked, I turn them into a shoot sheet our video
tool (**[Make-UGC]**) can actually generate from. I break the script into scenes,
write the spoken line for each, add a short visual note, and give voice direction
— tone and pace. I don't change the script's words; I just lay them out in the
fields the tool expects.

**Turn that into a skill that:**

- **Goal:** convert the final script and chosen hook into a **[Make-UGC]**-ready
  shoot sheet — scene-by-scene lines, visual notes, and voice direction.
- **Input:** the final script; the chosen hook.
- **Steps:**
  1. Break the script into scenes.
  2. Write the spoken line for each scene.
  3. Add a short visual note per scene.
  4. Add voice direction (tone, pace).
- **Output:** a **[Make-UGC]** shoot sheet, ready to generate from.
- **Rules:** match **[Make-UGC]**'s expected fields; do not change the script's
  words.

**Skill setup**

- Name it `format-for-tool`.
- Write a sharp one-line `description` — e.g. *"Reformat a script and hook into a
  Make-UGC shoot sheet."*
- Save it as a **personal** skill.

Show me the plan first — the name, description, and steps — and I'll approve
before you write anything.
