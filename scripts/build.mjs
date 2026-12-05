// Builds everything that is generated from data/scorecard.json:
//   dist/index.html   the standalone interactive page
//   assets/map.svg    the picture at the top of the README
//   README.md         the ranking table between the two ranking markers
// Run: node scripts/build.mjs          (add --check to fail if a committed file is stale)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { bandLabel, esc, escAttr, load, longDate, ranked, root } from "./lib.mjs";
import { mapSvg } from "./map-svg.mjs";

const check = process.argv.includes("--check");
const data = load();
const rows = ranked(data.companies);
const date = longDate(data.updated);
const stale = [];

function write(rel, text, { committed = true } = {}) {
  const path = join(root, rel);
  if (check && committed) {
    if (!existsSync(path) || readFileSync(path, "utf8") !== text) stale.push(rel);
    return;
  }
  if (check) return;
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, text);
  console.log("wrote " + rel);
}

// 1. The standalone page.
// One link per source. When one publisher is cited twice, number the links so their names differ.
const sources = (list) => {
  const unique = list.filter((s, i) => list.findIndex((o) => o.url === s.url) === i);
  const label = (s) => {
    const same = unique.filter((o) => o.publisher === s.publisher);
    return same.length > 1 ? `${s.publisher} (${same.indexOf(s) + 1})` : s.publisher;
  };
  return `<p class="src">Sources: ${unique
    .map((s) => `<a href="${escAttr(s.url)}" target="_blank" rel="noopener noreferrer">${esc(label(s))}</a>`)
    .join(", ")}</p>`;
};

const why = (cls, icon, label, n, w, text, list) =>
  `<div><h3><svg class="ic ${cls}"><use href="#${icon}"/></svg>${label} <b>${n}</b></h3><p class="${w}">${esc(text)}</p>${sources(list)}</div>`;

const row = (c) => `<details class="row" id="${c.id}" data-sp="${c.shared_power}" data-op="${c.open}" data-pv="${c.private}" data-c="${c.color}" style="--s:${c.shared_power};--a:${c.ai_for_all};--c:${c.color}">
<summary><span class="rk">${c.rank}</span><span class="nm">${esc(c.name)}</span><span class="bar"><i class="sp"></i><i class="ai"></i></span><span class="n">${c.open}</span><span class="n">${c.private}</span><span class="n">${c.shared_power}</span><span class="tt">${c.total}</span><i class="chev"></i></summary>
<div class="more"><p class="mi">${esc(c.mission)}</p>
<div class="whys">${why("ai", "i-open", "Open", c.open, "w2", c.open_why, c.sources.open)}
${why("ai", "i-laptop", "Private", c.private, "w3", c.private_why, c.sources.private)}
${why("sp", "i-many", "Who decides", c.shared_power, "w1", c.shared_power_why, c.sources.shared_power)}</div></div>
</details>
`;

const key = (bands, cls) =>
  bands
    .map(([lo, hi, text]) => {
      const left = lo === hi ? Math.max(0, lo - 1.5) : lo, width = lo === hi ? 3 : hi - lo;
      return `<div class="kr"><span class="rng">${bandLabel([lo, hi])}</span><span class="kt ${cls}"><i style="left:${left}%;width:${width}%"></i></span><span class="kd">${esc(text)}</span></div>`;
    })
    .join("");

// The Who decides ladder: one rung per band, most shared power at the top.
const spBands = data.scores.shared_power.bands;
const ladder = spBands
  .map((band, i) => ({ band, n: i + 1 }))
  .reverse()
  .map(({ band: [lo, hi, text], n }) => {
    const here = rows.filter((c) => c.shared_power >= lo && c.shared_power <= hi).sort((a, b) => b.shared_power - a.shared_power || a.name.localeCompare(b.name));
    const chips = here.length
      ? here.map((c) => `<button type="button" class="cb" data-id="${c.id}" style="--c:${c.color}"><i></i>${esc(c.name)}<b>${c.shared_power}</b></button>`).join("")
      : "<em>No company yet</em>";
    const label = here.length || lo < 85 ? esc(text) : "The public decides";
    return `    <div class="rung r${n}"><i></i><div class="rl"><b>${bandLabel([lo, hi])}</b><span>${label}</span></div><div class="rc">${chips}</div></div>
`;
  })
  .join("");

const top = rows[0];
const fill = {
  ROWS: rows.map(row).join(""),
  N: String(rows.length),
  DATE: date,
  KSP: key(data.scores.shared_power.bands, "sp"),
  KOP: key(data.scores.open.bands, "ai"),
  KPV: key(data.scores.private.bands, "ai"),
  LADDER: ladder,
  TOPNAME: esc(top.name),
  TOPTOT: String(top.total),
  TOPSP: String(top.shared_power),
  TOPAI: String(top.ai_for_all),
  TOPOP: String(top.open),
  TOPPV: String(top.private),
  TOPMI: esc(top.mission),
  TOPW1: esc(top.shared_power_why),
  TOPW2: esc(top.open_why),
  TOPW3: esc(top.private_why),
  TOPID: top.id,
  TOPC: top.color,
};
let page = readFileSync(join(root, "src", "template.html"), "utf8");
for (const [k, v] of Object.entries(fill)) page = page.replaceAll(`%%${k}%%`, v);
if (page.includes("%%")) throw new Error("build: a %%PLACEHOLDER%% in src/template.html was not filled");
write("dist/index.html", page, { committed: false });

// 2. The README picture.
const map = mapSvg(data.companies);
if (map.unlabeled.length) throw new Error("build: no room on the map to label " + map.unlabeled.join(", "));
write("assets/map.svg", map.svg);

// 3. The README ranking table.
const table = [
  "| Rank | Company | Open | Private | AI for all | Who decides | Total |",
  "|---:|---|---:|---:|---:|---:|---:|",
  ...rows.map((c) => `| ${c.rank} | ${c.name} | ${c.open} | ${c.private} | ${c.ai_for_all} | ${c.shared_power} | **${c.total}** |`),
].join("\n");
const START = "<!-- ranking:start -->", END = "<!-- ranking:end -->";
const readmePath = join(root, "README.md");
if (existsSync(readmePath)) {
  const readme = readFileSync(readmePath, "utf8");
  const i = readme.indexOf(START), j = readme.indexOf(END);
  if (i < 0 || j < i) throw new Error("build: README.md is missing the ranking markers");
  const block = `${START}\n_${rows.length} companies. Scores as of ${date}._\n\n${table}\n`;
  write("README.md", readme.slice(0, i) + block + readme.slice(j));
}

if (check) {
  if (stale.length) {
    console.error("These files are out of date. Run `node scripts/build.mjs` and commit the result:\n  " + stale.join("\n  "));
    process.exit(1);
  }
  console.log("generated files are up to date");
}
