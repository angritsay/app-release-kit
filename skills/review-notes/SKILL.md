---
name: review-notes
description: Use when submitting an iPhone app build to App Review, to write the review notes that get a reviewer to every feature on the first try.
---

# App Review notes

A reviewer spends minutes, not hours. The notes tell them what the app does, how to reach every feature they must check, and why anything unusual is there.

## Steps

1. Read what changed in this build (release notes, merged PRs, the PRD) and the ship-ready-check report if there is one.
2. Fill `templates/review-notes.md`:
   - **What the app does**: two sentences, plain words.
   - **How to reach each feature**: numbered taps from launch, one line each, for every paid, gated or new feature.
   - **Demo account**: write "See the Sign-in Information fields". The owner types the real account into App Store Connect. Never put a password in the notes file or the repo.
   - **Purchases**: what each product unlocks and where the Restore button is.
   - **Things that might look wrong**: anything a reviewer could flag (location in the background, a web link, user content and how it is moderated, a feature that needs hardware), each with one line on why it is there.
   - **Contact**: the owner's name and the email in App Store Connect.
3. Check it against the rejection log. If a past rejection could repeat, say in the notes how this build handles it.
4. Keep it under 4,000 characters. App Store Connect cuts longer notes.

## Never

- A real password, token or personal phone number in the file.
- A promise about a feature that isn't in this build.
- Arguing with the guidelines. Explain, don't plead.

## Self-check

- A reviewer with no context can reach every new feature from launch by following the numbered taps.
- Every product in App Store Connect is named with what it unlocks.
