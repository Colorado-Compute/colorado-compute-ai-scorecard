// Checks data/scorecard.json. Run: node scripts/validate.mjs
// Every rule here is also written in plain words in METHOD.md and CONTRIBUTING.md.
import { load, bandOf, TICKS, TICK_VALUES } from "./lib.mjs";

const data = load();
const errors = [];
const fail = (who, msg) => errors.push(`${who}: ${msg}`);

const MAX_WORDS = 35;
const SENTENCES = ["mission", "open_why", "private_why", "votes_why", "serves_why"];
const SCORES = ["open", "private", "votes", "serves"];
const NULLABLE = new Set(["votes"]); // null means the facts are not public; the page shows "?"
const SHAPES = ["circle", "square", "triangle", "diamond"];

function sentence(who, key, t) {
  if (typeof t !== "string" || !t.trim()) return fail(who, `${key} is missing`);
  const words = t.trim().split(/\s+/).length;
  if (words > MAX_WORDS) fail(who, `${key} is ${words} words. The limit is ${MAX_WORDS}.`);
  if (!/[.]$/.test(t)) fail(who, `${key} must end with a period`);
  if (/[‒-―]/.test(t) || /\s-\s/.test(t)) fail(who, `${key} has a dash. Use a comma or a period.`);
  if (/[.!?]\s+[A-Z]/.test(t.replace(/\b[A-Z]\.[a-z]/g, "")) || t.includes(";")) fail(who, `${key} must be one sentence`);
}

function sourced(who, key, list) {
  if (!Array.isArray(list) || !list.length) return fail(who, `${key} needs at least one source`);
  for (const s of list) {
    if (!s.publisher || !s.title) fail(who, `a ${key} source is missing its publisher or title`);
    if (!/^https:\/\/[^\s]+$/.test(s.url ?? "")) fail(who, `a ${key} source needs an https link`);
  }
}

if (!/^\d{4}-\d{2}-\d{2}$/.test(data.updated ?? "")) fail("file", "updated must be a date like 2026-12-05");
for (const [k, v] of Object.entries(data.kinds ?? {})) {
  if (!v?.label) fail("file", `kinds.${k} needs a label`);
  if (!SHAPES.includes(v?.shape)) fail("file", `kinds.${k}.shape must be one of ${SHAPES.join(", ")}`);
}
if (!Object.keys(data.kinds ?? {}).length) fail("file", "kinds is missing");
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
  if (!data.kinds?.[c.kind]) fail(who, `kind must be one of ${Object.keys(data.kinds ?? {}).join(", ")}`);

  for (const key of SCORES) {
    const n = c[key], bands = data.scores?.[key]?.bands ?? [];
    const max = Math.max(...bands.map((b) => b[1]));
    if (n === null && NULLABLE.has(key)) {
      // Unknown still needs its sentence and a source that shows why it is unknown.
    } else if (!Number.isInteger(n) || n < 0 || n > max) {
      fail(who, `${key} must be a whole number from 0 to ${max}${NULLABLE.has(key) ? ", or null when the facts are not public" : ""}`);
      continue;
    } else if (!bandOf(bands, n)) fail(who, `${key} ${n} falls between two bands in the key. Pick a number inside a band.`);
    sourced(who, key, c.sources?.[key]);
  }

  for (const key of TICKS) {
    const v = c[key];
    if (v === null) continue; // no model of its own
    if (!TICK_VALUES.includes(v)) fail(who, `${key} must be ${TICK_VALUES.join(", ")} or null`);
    else sourced(who, key, c.sources?.[key]);
  }

  for (const key of SENTENCES) sentence(who, key, c[key]);
}

for (const t of data.ties ?? []) {
  if (!ids.has(t.id)) fail("ties", `${t.id} is not a company in the file`);
  sentence(`ties ${t.id}`, "tie", t.tie);
}

if ((data.companies ?? []).length === 0) fail("file", "no companies");

if (errors.length) {
  console.error(`${errors.length} problem${errors.length === 1 ? "" : "s"} in data/scorecard.json\n`);
  for (const e of errors) console.error("  " + e);
  process.exit(1);
}
console.log(`data/scorecard.json is valid: ${data.companies.length} companies, updated ${data.updated}`);
