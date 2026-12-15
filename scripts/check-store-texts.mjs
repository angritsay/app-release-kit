#!/usr/bin/env node
// Checks App Store texts against Apple's length rules, in every language.
// Usage: node scripts/check-store-texts.mjs path/to/store-texts.json
// Exit code 1 when any field breaks a hard limit; warnings never fail.
//
// Limits come from App Store Connect Help (checked 15 Dec 2026):
// name 2-30 characters, subtitle 30, promotional text 170, description 4000,
// keywords 100 bytes with each keyword longer than two characters,
// what's new 4000.

import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const LIMITS = {
  name: { max: 30, min: 2, unit: "characters" },
  subtitle: { max: 30, unit: "characters" },
  promotionalText: { max: 170, unit: "characters" },
  description: { max: 4000, unit: "characters" },
  keywords: { max: 100, unit: "bytes" },
  whatsNew: { max: 4000, unit: "characters" },
};

// Characters as people count them: "é" and "🙂" each count once.
export function charCount(text) {
  return [...text].length;
}

export function byteCount(text) {
  return Buffer.byteLength(text, "utf8");
}

function words(text) {
  return text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

// Returns { errors: string[], warnings: string[] } for one language.
export function checkLocale(locale, fields) {
  const errors = [];
  const warnings = [];

  for (const [field, rule] of Object.entries(LIMITS)) {
    const value = fields[field];
    if (value === undefined || value === null) continue;
    if (typeof value !== "string") {
      errors.push(`${locale} ${field}: must be text`);
      continue;
    }
    const size = rule.unit === "bytes" ? byteCount(value) : charCount(value);
    if (size > rule.max) {
      errors.push(`${locale} ${field}: ${size} ${rule.unit}, limit ${rule.max}`);
    }
    if (rule.min && size < rule.min) {
      errors.push(`${locale} ${field}: ${size} ${rule.unit}, needs at least ${rule.min}`);
    }
  }

  if (fields.name === undefined) {
    errors.push(`${locale} name: missing`);
  }

  if (typeof fields.keywords === "string" && fields.keywords.length > 0) {
    const list = fields.keywords.split(",");
    for (const raw of list) {
      const keyword = raw.trim();
      if (charCount(keyword) <= 2) {
        errors.push(`${locale} keywords: "${keyword}" must be longer than two characters`);
      }
    }
    if (/,\s/.test(fields.keywords)) {
      warnings.push(`${locale} keywords: spaces after commas use bytes for nothing`);
    }
    const seen = new Set();
    for (const raw of list) {
      const keyword = raw.trim().toLowerCase();
      if (seen.has(keyword)) warnings.push(`${locale} keywords: "${keyword}" is listed twice`);
      seen.add(keyword);
    }
    const nameWords = new Set(words(`${fields.name ?? ""} ${fields.subtitle ?? ""}`));
    for (const word of words(fields.keywords)) {
      if (nameWords.has(word)) {
        warnings.push(`${locale} keywords: "${word}" is already in the name or subtitle`);
      }
    }
  }

  return { errors, warnings };
}

export function checkFile(data) {
  const errors = [];
  const warnings = [];
  if (!data || typeof data !== "object" || typeof data.locales !== "object") {
    return { errors: ['the file needs a "locales" object'], warnings };
  }
  for (const [locale, fields] of Object.entries(data.locales)) {
    const result = checkLocale(locale, fields ?? {});
    errors.push(...result.errors);
    warnings.push(...result.warnings);
  }
  return { errors, warnings };
}

function main() {
  const path = process.argv[2];
  if (!path) {
    console.error("Usage: node scripts/check-store-texts.mjs store-texts.json");
    process.exit(2);
  }
  const data = JSON.parse(readFileSync(path, "utf8"));
  const { errors, warnings } = checkFile(data);
  for (const line of warnings) console.log(`warning  ${line}`);
  for (const line of errors) console.log(`error    ${line}`);
  const count = Object.keys(data.locales ?? {}).length;
  console.log(
    errors.length === 0
      ? `OK: ${count} languages fit Apple's limits.`
      : `${errors.length} problem(s) to fix before upload.`,
  );
  process.exit(errors.length === 0 ? 0 : 1);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main();
}
