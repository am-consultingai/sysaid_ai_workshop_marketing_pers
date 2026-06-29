---
name: calendar-sweep
description: Read today's Google Calendar and pull every meeting with its time, attendees, agenda, and any attached docs. Use at the start of a daily briefing.
---

# Calendar Sweep

## Goal
Read today's Google Calendar and produce a structured list of every meeting with its
time, attendees, agenda, and any attached docs.

## Input
- Today's Google Calendar

## Steps
1. List today's meetings in time order.
2. Capture the attendees for each.
3. Pull the agenda and any attached docs.
4. Flag anything missing a clear purpose.

## Output
A structured list of today's meetings.

## Rules
- Today only.
- Keep times in the user's timezone.
