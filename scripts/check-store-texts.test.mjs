// Run with: node --test (from the repo root)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { charCount, byteCount, checkLocale, checkFile } from "./check-store-texts.mjs";

test("counts characters the way people see them", () => {
  assert.equal(charCount("café"), 4);
  assert.equal(charCount("🙂🙂"), 2);
});

test("counts keyword bytes, so non-Latin keywords use more", () => {
  assert.equal(byteCount("swim"), 4);
  assert.equal(byteCount("natação"), 9);
});

test("a name over 30 characters is an error", () => {
  const { errors } = checkLocale("en-US", { name: "Tidepool: swim windows for every beach" });
  assert.equal(errors.length, 1);
  assert.match(errors[0], /name: 38 characters, limit 30/);
});

test("keywords over 100 bytes are an error", () => {
  const keywords = Array.from({ length: 20 }, (_, i) => `swim${i}`).join(",");
  const { errors } = checkLocale("en-US", { name: "Tidepool", keywords });
  assert.ok(errors.some((line) => line.includes("keywords") && line.includes("limit 100")));
});

test("a two-letter keyword is an error", () => {
  const { errors } = checkLocale("en-US", { name: "Tidepool", keywords: "tide,uv,surf" });
  assert.ok(errors.some((line) => line.includes('"uv"')));
});

test("spaces after commas, repeats and name words are warnings, not errors", () => {
  const { errors, warnings } = checkLocale("en-US", {
    name: "Tidepool",
    subtitle: "Swim windows",
    keywords: "tide, surf,surf,swim",
  });
  assert.equal(errors.length, 0);
  assert.ok(warnings.some((line) => line.includes("spaces after commas")));
  assert.ok(warnings.some((line) => line.includes('"surf" is listed twice')));
  assert.ok(warnings.some((line) => line.includes('"swim" is already in the name')));
});

test("a missing name is an error", () => {
  const { errors } = checkLocale("pt-PT", { subtitle: "Janelas de banho" });
  assert.ok(errors.some((line) => line.includes("name: missing")));
});

test("the Tidepool example passes", () => {
  const data = JSON.parse(
    readFileSync(new URL("../examples/tidepool/store-texts.json", import.meta.url), "utf8"),
  );
  const { errors } = checkFile(data);
  assert.deepEqual(errors, []);
});
