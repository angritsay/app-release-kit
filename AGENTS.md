# Rules for agents working in this repo

- This repo is a set of Claude skills, templates, one prompt and one Node script. Keep every skill self-contained: a `SKILL.md` with `name` and `description` front matter, plain steps, a self-check.
- Write in plain English: short sentences, no jargon a designer wouldn't use.
- Examples use the made-up app Tidepool only. Never add real app names, real review notes, keys or tokens.
- The script uses Node's standard library only. No dependencies, no build step.
- Run `node --test` after changing `scripts/`. No GitHub Actions workflows.
- Apple's limits live in two places: `LIMITS` in `scripts/check-store-texts.mjs` and the table in `skills/store-texts/SKILL.md`. Change both together, with the date you checked Apple's page.
