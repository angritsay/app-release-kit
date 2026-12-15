# app-release-kit

**Agents can build an iPhone app in weeks. The release is still on you.**

App Review reads your review notes, opens every paid screen and checks your privacy answers. Your store texts have to fit Apple's limits in every language. After launch, your site, posts and screenshots still describe the old version. These five Claude skills and one small checker do that release work with you, build after build, on your own computer, so they spend no CI minutes.

For designers, PMs and founders who ship an iOS app with Claude Code or claude.ai and do the release themselves.

```
rejection-log ──▶ ship-ready-check ──▶ review-notes ──┐
                                                       ├──▶ submit ──▶ release-sweep
                     store-texts (every language) ─────┘
```

See it work first: [`examples/tidepool`](examples/tidepool) has a made-up swim app's ship-ready report, review notes, store texts in two languages and a release sweep.

## Start in two minutes

1. **Claude Code:** copy `skills/*` into `~/.claude/skills/` (or into your project's `.claude/skills/`).
   **claude.ai:** zip each folder in `skills/` and upload it as a skill in your claude.ai settings.
2. Copy `templates/rejection-log.md` and `templates/surfaces.md` into your app's repo and fill in what you know.
3. Ask: *"Run the ship-ready check on this build."* Then: *"Write the review notes."*

The store text checker needs Node 18 or later and nothing else:

```
node scripts/check-store-texts.mjs store-texts.json
node --test
```

## Where things are

| Path | What |
| --- | --- |
| `skills/ship-ready-check` | Edge cases, security, stability and App Review risks before a build, sorted P0 to P2 |
| `skills/review-notes` | Notes that get a reviewer to every feature on the first try |
| `skills/store-texts` | Store texts in every language, inside Apple's limits, checked by the script |
| `skills/release-sweep` | After a release: every page, post and screenshot that still describes the old version, with fixes drafted |
| `skills/local-ios-build` | Copy-paste steps to build and submit from your own Mac with `eas build --local` |
| `scripts/check-store-texts.mjs` | Checks name, subtitle, promotional text, description, keywords (bytes) and what's new in every language |
| `prompts/nightly-review-watch.md` | A scheduled task that reads App Review guideline changes each night and flags the ones that touch your app |
| `templates/` | Review notes, store texts, rejection log, surfaces list, build notes |
| `examples/tidepool` | A made-up swim app: store texts in two languages, review notes, a ship-ready report, a release sweep |

## What it never does

- Submits a build, uploads store texts or publishes a page. You do, after reading.
- Puts a password, token or key in a file. Demo accounts go straight into App Store Connect.
- Claims a number, award or ranking you didn't give it.
- Cites a guideline number from memory. It opens the current guidelines first.

## Credits

Made by [Nastia Gritsay](https://github.com/angritsay), a product designer who builds with AI agents. It grew out of the release work on an iPhone app that agents wrote most of. The rejection log is the habit that makes it repeatable: a reason written down once becomes a check on every build.

If it gets one release through faster, a ⭐ helps other makers find it. More kits like this: [my GitHub](https://github.com/angritsay).

Code under MIT, written method under CC BY 4.0. See `LICENSE` and `LICENSE-docs.md`.
