---
name: build-dashboard
description: Rebuild the daily-brief dashboard each morning to match a frozen reference design, populated with today's brief, and save it to a fixed local HTML file. No scripts — Claude renders the HTML directly. Runs on a schedule.
---

# Build Dashboard

## Goal
Rebuild the interactive dashboard each morning to match the frozen reference design,
populated with the day's brief, and save it to a fixed local file.

## Input
- The finished daily brief
- The frozen reference design (the local `dashboard.html` created once in the
  one-time design step)

## Steps
1. Read the frozen reference design to match its layout and styling.
2. Build the dashboard HTML fresh with today's brief — priorities, schedule, and
   per-meeting prep — keeping it interactive (checkable tasks, expandable meetings,
   and a filter for what's still open).
3. Save it over the fixed local file in the project folder, overwriting yesterday's.
4. Confirm the file is updated.

## Output
An interactive dashboard, refreshed each morning, at the same local file.

## Rules
- Match the frozen reference design.
- Produce a single self-contained HTML file — no separate scripts or dependencies.
- Overwrite the same local file each run so the path stays stable.
- Runs unattended on schedule; interactive, not a static page of text.
