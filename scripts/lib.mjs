// Shared helpers for the scorecard scripts. No dependencies.
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const load = () => JSON.parse(readFileSync(join(root, "data", "scorecard.json"), "utf8"));

// AI for all, out of 200, adds the two access scores. Who decides is ranked on its own.
export const total = (c) => c.open + c.private;

// Highest first, ties in name order. Tied values share a rank.
function rankBy(companies, value) {
  const rows = companies.slice().sort((a, b) => value(b) - value(a) || a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
  return rows.map((c) => ({ ...c, rank: 1 + rows.filter((o) => value(o) > value(c)).length }));
}
export const ranked = (companies) => rankBy(companies, total).map((c) => ({ ...c, total: total(c) }));
export const rankedByPower = (companies) => rankBy(companies, (c) => c.shared_power);

export function longDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const escAttr = (s) => esc(s).replace(/"/g, "&quot;");

export const bandLabel = ([lo, hi]) => (lo === hi ? String(lo) : `${lo} to ${hi}`);
export const bandOf = (bands, n) => bands.find(([lo, hi]) => n >= lo && n <= hi);
