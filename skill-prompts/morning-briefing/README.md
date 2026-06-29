# Morning Briefing — skill prompts

A scheduled agent that preps your day, ending in an interactive dashboard — plus a
one-time setup step that designs that dashboard.

**Setup — run once (a prompt, not a skill):**

| Step | Prompt | Produces |
|------|--------|----------|
| 0 | `00-design-dashboard.md` | a frozen `dashboard.html` **reference design**, saved locally (no script) |

**The daily chain — five skills:**

| # | Skill | Turns… | …into |
|---|-------|--------|-------|
| 1 | `calendar-sweep` | today's calendar | meetings |
| 2 | `task-pull` | Asana | task list |
| 3 | `meeting-prep` | meetings + tasks | prep notes |
| 4 | `brief-synthesis` | tasks + prep | daily brief |
| 5 | `build-dashboard` | daily brief | interactive dashboard (local file, rebuilt to match the reference) |

The chain runs **unattended on a Cowork schedule** (~7:30am). Generate each skill
with the matching prompt file (plan mode on, `Shift+Tab`).

> **Why a Step 0, and why no script?** Designing the dashboard is a one-time job, so
> it's a plain **prompt**, not a skill — you run it once, review the look, and freeze
> it as a local `dashboard.html`. The `build-dashboard` skill (Step 5) then **rebuilds
> the dashboard each morning to match that frozen reference**, with the day's data,
> and saves it over the same local file. No scripts, no code to run or debug —
> **Claude does the rendering** — which is what makes it safe for a non-technical
> owner to run unattended.
