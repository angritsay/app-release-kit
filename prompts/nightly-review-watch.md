# Nightly App Review watch

A prompt for a scheduled task (Claude Code scheduled task or a claude.ai project task) that runs once a night. It only reads and reports.

---

Read the current App Review Guidelines at https://developer.apple.com/app-store/review/guidelines/ and Apple's developer news at https://developer.apple.com/news/ for anything posted since yesterday.

Then read `templates/rejection-log.md` (or the project's copy) and the app's feature list in the README.

1. List any guideline that is new or changed since yesterday. Quote the changed sentence and give its number.
2. For each one, say in one line whether it touches this app and which feature.
3. If one touches the app, add a row to the risk list in `docs/review-risks.md` with the date, the guideline, the feature and the check to run before the next build.
4. Post a three-line summary: changes found, changes that touch the app, the one thing to check first.

If nothing changed, post one line: "No App Review changes today."

Never change app code. Never contact Apple.
