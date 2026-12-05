// Shared helpers for the scorecard scripts. No dependencies.
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const load = () => JSON.parse(readFileSync(join(root, "data", "scorecard.json"), "utf8"));

// The freedom formula, out of 200, adds the two access scores.
export const total = (c) => c.open + c.private;
// Who decides, out of 100, adds its two halves: Votes and Serves. Unknown votes make it unknown (null).
export const decides = (c) => (c.votes == null ? null : c.votes + c.serves);
// The policy ticks: does a company with a model of its own open its weights and its training data?
export const TICKS = ["weights", "training_data"];
export const TICK_VALUES = ["yes", "partly", "no"];

// Highest first, ties in name order. Tied values share a rank.
function rankBy(companies, value) {
  const rows = companies.slice().sort((a, b) => value(b) - value(a) || a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
  return rows.map((c) => ({ ...c, rank: 1 + rows.filter((o) => value(o) > value(c)).length }));
}
export const ranked = (companies) => rankBy(companies, total).map((c) => ({ ...c, total: total(c) }));
// Known scores are ranked; an unknown one has no rank and sorts last, in name order.
export const rankedByPower = (companies) => {
  const known = companies.filter((c) => decides(c) != null), unknown = companies.filter((c) => decides(c) == null);
  return [
    ...rankBy(known, decides).map((c) => ({ ...c, decides: decides(c) })),
    ...rankBy(unknown, () => 0).map((c) => ({ ...c, decides: null, rank: null })),
  ];
};

export function longDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const escAttr = (s) => esc(s).replace(/"/g, "&quot;");

export const bandLabel = ([lo, hi]) => (lo === hi ? String(lo) : `${lo} to ${hi}`);
export const bandOf = (bands, n) => bands.find(([lo, hi]) => n >= lo && n <= hi);
