# Skills — Partner Campaign Launch (ready to install)

These are the **actual Claude Skills** for the Partner Campaign Launch build — real
`SKILL.md` files, not the prompts that generate them. (The generator prompts live in
`../skill-prompts/`.)

## Install in Cowork

Copy each skill folder into your Cowork / Claude skills directory — personal
(`~/.claude/skills/`) or your team's project (`.claude/skills/`). Each folder holds
one `SKILL.md`. Claude loads the name + description up front and reads the rest when
a task matches.

## The flow

1. `campaign-intake` → 2. `brief-extraction` → 3. `campaign-plan` →
[4. `copy-and-content` · 5. `hooks-and-social` · 6. `tool-scripts`] →
7. `package-and-launch` → 8. `book-review` → 9. `route-to-asana`

Steps 4–6 fan out off the brief. **Connectors:** Gmail · Google Drive · Google
Sheets · Google Calendar · Asana · Claude.

> **Launch = drafts + scheduled holds only** — nothing auto-sends or auto-publishes.

## Try it (demo inputs)

`partner-campaign-launch/demo/` has a sample **trigger email** and the **call
transcript** it links to — everything the nine skills need to run end to end. Kick
it off in Cowork with the email, e.g. *"Run the partner campaign launch on this
email."*
