// Shared helpers for the scorecard scripts. No dependencies.
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const load = () => JSON.parse(readFileSync(join(root, "data", "scorecard.json"), "utf8"));

// AI for all is the average of the two access scores, halves rounded up.
export const aiForAll = (c) => Math.floor((c.open + c.private) / 2 + 0.5);
// The total, out of 200, is AI for all plus Who decides.
export const total = (c) => c.shared_power + aiForAll(c);

// Highest total first, ties in name order. Tied totals share a rank.
export function ranked(companies) {
  const rows = companies
    .slice()
    .sort((a, b) => total(b) - total(a) || a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
  return rows.map((c) => ({ ...c, ai_for_all: aiForAll(c), total: total(c), rank: 1 + rows.filter((o) => total(o) > total(c)).length }));
}

export function longDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const escAttr = (s) => esc(s).replace(/"/g, "&quot;");

export const bandLabel = ([lo, hi]) => (lo === hi ? String(lo) : `${lo} to ${hi}`);
export const bandOf = (bands, n) => bands.find(([lo, hi]) => n >= lo && n <= hi);
