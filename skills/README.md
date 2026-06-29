# Skills — AI for Marketing workshop

The **actual Claude Skills** for the workshop builds — real skill files you install
in Cowork. (The plain-English **prompts that generate** these skills live in
[`../skill-prompts/`](../skill-prompts/).)

## What's here

| Folder | Build | Skills |
|--------|-------|--------|
| [`morning-briefing/`](morning-briefing/) | A scheduled agent that preps your day into a dashboard | 5 |
| [`partner-campaign-launch/`](partner-campaign-launch/) | A partner email → a launched, week-long co-marketing campaign | 9 |

Each skill is one `<name>.md` file with YAML frontmatter (`name` + `description`)
and the skill body (Goal · Input · Steps · Output · Rules).

### morning-briefing
`calendar-sweep` → `task-pull` → `meeting-prep` → `brief-synthesis` → `build-dashboard`

Reads your Calendar + Asana and renders a daily dashboard. The dashboard is
**agent-rendered** to a local file (no scripts) — see the one-time design prompt in
`../skill-prompts/morning-briefing/00-design-dashboard.md`. A ready-to-paste trigger
is in `morning-briefing/trigger_prompt.txt`.

### partner-campaign-launch
`campaign-intake` → `brief-extraction` → `campaign-plan` → `copy-and-content` ·
`hooks-and-social` · `tool-scripts` → `package-and-launch` → `book-review` →
`route-to-asana`

Turns a partner's "let's launch" email (with a Drive-linked call transcript) into a
full campaign. **Launch = drafts + scheduled holds only** — nothing auto-sends.
Demo inputs to run it end to end: `partner-campaign-launch/trigger-email.md` and
`call-transcript.md`. See that folder's `README.md` for the full chain.

## Install in Cowork

Each skill goes in its own folder containing a `SKILL.md`, placed in your Cowork /
Claude skills directory — personal (`~/.claude/skills/` on Mac/Linux,
`C:\Users\<you>\.claude\skills\` on Windows) or your team's project
(`.claude/skills/`). Cowork reads each skill's `name` + `description` up front and
loads the rest when a task matches. After adding skills, **restart Cowork** so it
rescans.

> The files here are kept as flat `<name>.md` for easy review and upload. If your
> install needs the folder form, drop each into its own `<name>/SKILL.md`.

**Connectors used:** Gmail · Google Calendar · Google Drive · Google Sheets · Asana.
