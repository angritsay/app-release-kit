---
name: ship-ready-check
description: Use before a TestFlight or App Store build, or when asked to find edge cases, App Review risks, or stability and security gaps in an iPhone app.
---

# Ship-ready check

Find what will crash, leak, or get rejected before the build goes out. Report only real findings, most serious first.

## 1. The project's own rules come first

Read `AGENTS.md`, `CLAUDE.md` and any release notes in the repo before the sweep. They win over this skill. Before you report something as missing, check that it isn't already there (an error boundary, a rate limit, an account deletion screen).

## 2. Safety rules

- Never run installs, dev servers or downloaded scripts on the owner's computer. If something must run there, say what and ask.
- In a cloud container, run the repo's own checks (typecheck, tests, lint).
- Don't add packages on your own. Name them and wait for a yes.
- Never print, copy or commit a secret you find. Report the file and line and recommend rotating the key.

## 3. Edge cases (go through each, report only what breaks)

- Network: offline launch, airplane mode mid-flow, slow connection, timeout, rate limit, retry that submits twice.
- Lifecycle: app backgrounded, killed, phone call, lock screen mid-flow. Resume restores state or ends cleanly with a clear message.
- Time: streaks or schedules across time zones, daylight saving, a travelling user, a clock changed by hand. Use server time and the user's stored time zone.
- Data: first launch with nothing, empty lists, very long names in every language, emoji, content deleted on the server, migration from the previous app version.
- Purchases: trial, active, expired, billing grace period, refund, Family Sharing, restore, purchase on another device, offline during purchase.
- Account: Sign in with Apple, sign-out, account deletion inside the app, guest to account without losing progress, reinstall, two devices.
- Device: smallest and largest iPhone, notch and Dynamic Island, VoiceOver, Dynamic Type, Reduce Motion, Low Power Mode, low storage.
- Permissions: notifications denied, then asked again only from a Settings link.

## 4. Security

- No API keys in the app bundle. Anything in the app can be read. Keys live on the server.
- Every server endpoint checks who is asking; users read and write only their own rows; queries are parameterised; every input is validated.
- Results that matter (scores, purchases, rewards) are decided on the server.
- Tokens live in the Keychain, never in plain storage or logs.
- Deep links are validated; a link never triggers a purchase or account change without the user confirming.
- Dependencies: flag unmaintained packages, packages with install scripts, and anything unpinned. The lockfile is committed.
- Privacy labels in App Store Connect match what the app actually collects.

## 5. App Review risks

Open the current App Review Guidelines (developer.apple.com/app-store/review/guidelines) and cite numbers from that page, not from memory. Check at least:

- App completeness: no placeholder text or images, no broken links, a working demo account in the review notes (2.1).
- Purchases: digital goods use in-app purchase, a Restore Purchases button exists, odds are shown for paid random rewards (3.1.1).
- Subscriptions: price, period and what is included are shown before the user pays (3.1.2).
- Sign-in: if you offer a third-party sign-in, check the login services rule (4.8).
- Account deletion: an app that creates accounts lets users delete them inside the app (5.1.1).
- Anything in the project's rejection log (`templates/rejection-log.md`): each past rejection is a check now.

## 6. Stability

- An error boundary around every screen, with a friendly message in the user's language.
- A rollback plan for over-the-air updates, written as a command the owner can run.
- A release ladder: internal TestFlight, external TestFlight, phased App Store release over 7 days. Widen only while crash-free sessions stay at or above 99.5%.

## Output

A list in three groups:

- **P0**: crash, data loss, security hole, likely rejection.
- **P1**: a bad experience a user will notice.
- **P2**: polish.

Each line: what breaks, where (file or screen), the fix. No list of things that passed.

## Self-check

- Every P0 names a file or screen.
- Every guideline number came from the page you opened today.
- No secret appears in your output.
