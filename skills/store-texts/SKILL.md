---
name: store-texts
description: Use when writing or updating App Store texts (name, subtitle, promotional text, description, keywords, what's new) in one or many languages, within Apple's limits.
---

# Store texts in many languages

Write the store page once in English from real facts, then write each language as a native speaker would, inside Apple's limits, and prove it with the checker.

## Apple's limits (App Store Connect Help, checked 15 Dec 2026)

| Field | Limit |
| --- | --- |
| Name | 2 to 30 characters |
| Subtitle | 30 characters |
| Promotional text | 170 characters (you can change it without a new build) |
| Description | 4,000 characters |
| Keywords | 100 bytes, comma-separated, each keyword longer than two characters |
| What's new | 4,000 characters |

Keywords count bytes, not characters: "ã" takes two bytes, a Japanese character takes three. Recheck the limits page before a big release; Apple changes it.

## Steps

1. **Facts first.** List what the app really does from the PRD, the release notes and the app itself. No number, award or ranking unless the owner gave it.
2. **English.** Name and subtitle say what it does, not a slogan. The description opens with the one problem it solves, then features as short lines, then any honest limit ("starts with three beaches").
3. **Each language.** Write it, don't translate it word for word:
   - Follow the language's style rules if the project has them (for example `store/style/pt-PT.md`: formal or informal address, how to write numbers and dates).
   - Choose keywords people search in that language. Don't translate the English list.
   - Don't repeat words from the name or subtitle in keywords; Apple indexes those already.
   - No spaces after commas in keywords; they waste bytes.
4. **Save** everything in one file shaped like `templates/store-texts.json`.
5. **Check:** run `node scripts/check-store-texts.mjs store-texts.json`. Fix every error. Read every warning and fix the ones that waste space.
6. **Show** the owner a table: language, name, subtitle, and any line you weren't sure about.

## Never

- A claim the app can't back up ("the best", "#1", "trusted by thousands") without a source the owner gave.
- Another company's trademark in keywords.
- Uploading to App Store Connect. The owner pastes or uploads after reading.

## Self-check

- The checker prints OK.
- Every language has all six fields, or the owner chose to leave one empty.
