---
name: campaign-intake
description: Read a partner's campaign-launch email and pull the call transcript it links to in Google Drive into one clean source pack. Use at the start of a co-marketing campaign launch.
---

# Campaign Intake

## Goal
Read the partner's email and fetch the call transcript it links to in Google Drive,
producing one clean source pack that the rest of the campaign flow builds on.

## Input
- The partner email (contains a Google Drive link to the call transcript or notes)

## Steps
1. Read the email; capture the partner, the campaign ask, and any dates mentioned.
2. Open the Google Drive link and retrieve the full call transcript.
3. Clean the transcript: strip filler, fix names and product terms, keep the speakers.
4. Assemble a source pack: the ask, the clean transcript, and metadata (partner, contacts, date).

## Output
A source pack: the partner's ask plus the clean call transcript and metadata.

## Rules
- Work only from the email and the transcript; do not assume details that aren't there.
- If the Drive link is missing or unreadable, stop and flag it rather than guessing.
- Preserve the speakers' own words in the transcript; do not paraphrase.
