---
name: route-to-asana
description: Create a co-marketing campaign's tasks on the Asana board with owners and due dates aligned to the plan, so the team can track it to completion.
---

# Route to Asana

## Goal
Hand the campaign work to the team by creating its tasks on the Asana board, mirroring
the plan.

## Input
- The campaign plan from `campaign-plan` (assets, owners, run window, review date)

## Steps
1. Create or open the campaign project or section on the Asana board.
2. Add a task per asset — approve, schedule, publish — with the owner from the sheet.
3. Set due dates aligned to the run window.
4. Add a task for the partner review on the review date.

## Output
The campaign's tasks added to the Asana board, with owners and due dates set.

## Rules
- Mirror the campaign sheet — keep one source of truth.
- Assign an owner to every task.
- Keep due dates within the run window; the review task lands on the review date.
