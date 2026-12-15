---
name: local-ios-build
description: Use when an iOS or TestFlight build is needed for an Expo app, to give the owner copy-paste Mac terminal steps for eas build --local and eas submit instead of CI or the EAS cloud.
---

# Build on your own Mac

Builds run in the owner's own Mac terminal with `eas build --local`, then `eas submit`. No CI minutes, no cloud build queue.

## Steps to give the owner (copy-paste, one block per step)

1. A fresh checkout in a separate folder, so their working folder is never touched:
   `cd ~ && (cd <name>-build 2>/dev/null && git pull || git clone <repo-url> <name>-build) && cd ~/<name>-build/<app-dir> && npm ci`
2. Check the tools:
   `xcode-select -p && (which fastlane || brew install fastlane) && (which pod || brew install cocoapods)`
3. Export the build's environment values. Fill in the public ones yourself; the owner pastes secret ones from where they keep them. Never ask for a secret in chat.
4. `npx eas-cli@latest login`
5. `npx eas-cli@latest build --platform ios --profile production --local --output ~/app.ipa`
6. `npx eas-cli@latest submit --platform ios --path ~/app.ipa`

## Prompts they will see

- Apple team: pick the team that owns the app, not a personal team.
- Push notifications: Yes. If the offered push key belongs to another team, generate a new one.

## Rules

- Before a build, make sure merges don't trigger an over-the-air update by accident.
- Ask for a screenshot of any error and answer with the single next command.
