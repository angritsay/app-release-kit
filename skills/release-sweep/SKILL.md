---
name: release-sweep
description: Use after a build is released, to find every page, post and screenshot that still describes the old version and draft the fixes.
---

# Release sweep

After a release, the app changes in one place and its story lives in twenty. The sweep finds every surface that is now wrong and drafts the fix.

## Steps

1. **What changed.** Read the release notes or what's new: new features, removed features, new prices, renamed things, new languages.
2. **List the surfaces.** Use the project's `surfaces.md` (shaped like `templates/surfaces.md`). If there isn't one, build it and ask the owner to confirm. Typical surfaces:
   - App Store page in every language: texts, screenshots, preview video
   - Website and landing pages, including localised ones
   - Help centre and FAQ
   - Onboarding and paywall copy inside the app
   - Social bios, pinned posts, link-in-bio pages
   - Press kit, pitch deck, email templates
3. **Check each surface.** Open it (or read its source) and look for: a removed feature still promised, an old price, an old screenshot, a missing new feature that matters, a language that wasn't updated.
4. **Report** a table: surface, what is wrong (exact quote), the fix, who can change it.
5. **Draft** the new copy for each fix, inside that surface's limits.

## Never

- Publish, post or upload anything. The owner does, or says yes to each change.
- Change a price or offer in copy before it is live in the store.

## Self-check

- Every surface in `surfaces.md` has a row, even when it says "up to date".
- Every "what is wrong" cell quotes the surface exactly.
