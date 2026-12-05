// Checks data/scorecard.json. Run: node scripts/validate.mjs
// Every rule here is also written in plain words in METHOD.md and CONTRIBUTING.md.
import { load, bandOf } from "./lib.mjs";

const data = load();
const errors = [];
const fail = (who, msg) => errors.push(`${who}: ${msg}`);

const MAX_WORDS = 35;
const SENTENCES = ["mission", "open_why", "private_why", "shared_power_why"];
const SCORES = ["open", "private", "shared_power"];

if (!/^\d{4}-\d{2}-\d{2}$/.test(data.updated ?? "")) fail("file", "updated must be a date like 2026-12-05");
for (const key of SCORES) {
  const bands = data.scores?.[key]?.bands;
  if (!Array.isArray(bands) || !bands.length) fail("file", `scores.${key}.bands is missing`);
}

const ids = new Set();
for (const c of data.companies ?? []) {
  const who = c.id ?? c.name ?? "(no id)";
  if (!/^[a-z0-9]+$/.test(c.id ?? "")) fail(who, "id must be lowercase letters and digits");
  if (ids.has(c.id)) fail(who, "id is used twice");
  ids.add(c.id);
  if (!c.name) fail(who, "name is missing");
  if (!/^#[0-9A-Fa-f]{6}$/.test(c.color ?? "")) fail(who, "color must be a hex color like #1E3A8A");

  for (const key of SCORES) {
    const n = c[key];
    if (!Number.isInteger(n) || n < 0 || n > 100) {
      fail(who, `${key} must be a whole number from 0 to 100`);
      continue;
    }
    if (!bandOf(data.scores[key].bands, n)) fail(who, `${key} ${n} falls between two bands in the key. Pick a number inside a band.`);
    const list = c.sources?.[key];
    if (!Array.isArray(list) || !list.length) {
      fail(who, `${key} needs at least one source`);
      continue;
    }
    for (const s of list) {
      if (!s.publisher || !s.title) fail(who, `a ${key} source is missing its publisher or title`);
      if (!/^https:\/\/[^\s]+$/.test(s.url ?? "")) fail(who, `a ${key} source needs an https link`);
    }
  }

  for (const key of SENTENCES) {
    const t = c[key];
    if (typeof t !== "string" || !t.trim()) {
      fail(who, `${key} is missing`);
      continue;
    }
    const words = t.trim().split(/\s+/).length;
    if (words > MAX_WORDS) fail(who, `${key} is ${words} words. The limit is ${MAX_WORDS}.`);
    if (!/[.]$/.test(t)) fail(who, `${key} must end with a period`);
    if (/[‒-―]/.test(t) || /\s-\s/.test(t)) fail(who, `${key} has a dash. Use a comma or a period.`);
    if (/[.!?]\s+[A-Z]/.test(t.replace(/\b[A-Z]\.[a-z]/g, ""))) fail(who, `${key} must be one sentence`);
  }
}

if ((data.companies ?? []).length === 0) fail("file", "no companies");

if (errors.length) {
  console.error(`${errors.length} problem${errors.length === 1 ? "" : "s"} in data/scorecard.json\n`);
  for (const e of errors) console.error("  " + e);
  process.exit(1);
}
console.log(`data/scorecard.json is valid: ${data.companies.length} companies, updated ${data.updated}`);
