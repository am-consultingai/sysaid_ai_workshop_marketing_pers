---
name: campaign-plan
description: Write a co-marketing campaign and its content calendar to a Google Sheet so the sheet becomes the single source of truth for the whole flow.
---

# Campaign Plan

## Goal
Turn the campaign brief into a content calendar in a Google Sheet that the rest of
the flow, the team, and the partner all work from.

## Input
- The campaign brief from `brief-extraction`

## Steps
1. Create or open the campaign's Google Sheet.
2. Add one row per planned asset: channel, asset type, owner, due date, status = Planned.
3. Record the launch date, the one-week run window, and the review date.
4. Add a summary tab: objective, audience, KPIs, partner, and links.

## Output
A campaign plan in Google Sheets: a content calendar plus the run window and review date.

## Rules
- One sheet per campaign.
- This sheet is the source of truth — later steps read from it and write status back to it.
- Keep statuses current as assets move from Planned to Ready.
