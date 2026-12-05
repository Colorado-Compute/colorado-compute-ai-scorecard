// Builds everything that is generated from data/scorecard.json:
//   dist/index.html   the standalone interactive page
//   assets/map.svg    the picture at the top of the README
//   README.md         the ranking table between the two ranking markers
// Run: node scripts/build.mjs          (add --check to fail if a committed file is stale)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { bandLabel, esc, escAttr, load, longDate, ranked, rankedByPower, root } from "./lib.mjs";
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

const row = (c) => `<details class="row" id="${c.id}" data-op="${c.open}" data-pv="${c.private}" data-c="${c.color}" style="--o:${c.open};--p:${c.private};--c:${c.color}">
<summary><span class="rk">${c.rank}</span><span class="nm">${esc(c.name)}</span><span class="bar"><i class="op"></i><i class="pv"></i></span><span class="n">${c.open}</span><span class="n">${c.private}</span><span class="tt">${c.total}</span><i class="chev"></i></summary>
<div class="more"><p class="mi">${esc(c.mission)}</p>
<div class="whys">${why("ai", "i-open", "Open", c.open, "w2", c.open_why, c.sources.open)}
${why("ai", "i-laptop", "Private", c.private, "w3", c.private_why, c.sources.private)}</div></div>
</details>
`;

const key = (bands, cls) =>
  bands
    .map(([lo, hi, text]) => {
      const left = lo === hi ? Math.max(0, lo - 1.5) : lo, width = lo === hi ? 3 : hi - lo;
      return `<div class="kr"><span class="rng">${bandLabel([lo, hi])}</span><span class="kt ${cls}"><i style="left:${left}%;width:${width}%"></i></span><span class="kd">${esc(text)}</span></div>`;
    })
    .join("");

// Who decides: its own ranking, grouped by band, most shared power at the top.
const power = rankedByPower(data.companies);
const decides = data.scores.shared_power.bands
  .map((band, i) => ({ band, n: i + 1 }))
  .reverse()
  .map(({ band: [lo, hi, text], n }) => {
    const here = power.filter((c) => c.shared_power >= lo && c.shared_power <= hi);
    const head = `    <div class="rung r${n}"><i></i><div class="rl"><b>${bandLabel([lo, hi])}</b><span>${here.length || lo < 85 ? esc(text) : "The public decides"}</span></div>${here.length ? "" : "<em>No company yet</em>"}</div>\n`;
    const list = here
      .map(
        (c) => `    <details class="drow" data-id="${c.id}" style="--s:${c.shared_power};--c:${c.color}">
<summary><span class="rk">${c.rank}</span><span class="nm">${esc(c.name)}</span><span class="dbar"><i></i></span><span class="tt">${c.shared_power}</span><i class="chev"></i></summary>
<div class="more"><p class="w1">${esc(c.shared_power_why)}</p>${sources(c.sources.shared_power)}</div>
</details>\n`,
      )
      .join("");
    return head + list;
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
  DECIDES: decides,
  TOPNAME: esc(top.name),
  TOPTOT: String(top.total),
  TOPOP: String(top.open),
  TOPPV: String(top.private),
  TOPMI: esc(top.mission),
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

// 3. The two README tables.
const aiTable = [
  "| Rank | Company | Open | Private | Total |",
  "|---:|---|---:|---:|---:|",
  ...rows.map((c) => `| ${c.rank} | ${c.name} | ${c.open} | ${c.private} | **${c.total}** |`),
].join("\n");
const powerTable = ["| Rank | Company | Who decides |", "|---:|---|---:|", ...power.map((c) => `| ${c.rank} | ${c.name} | **${c.shared_power}** |`)].join("\n");
const readmePath = join(root, "README.md");
if (existsSync(readmePath)) {
  let readme = readFileSync(readmePath, "utf8");
  for (const [name, body] of [
    ["ranking", `_${rows.length} companies. Open plus Private, out of 200. Scores as of ${date}._\n\n${aiTable}`],
    ["decides", powerTable],
  ]) {
    const START = `<!-- ${name}:start -->`, END = `<!-- ${name}:end -->`;
    const i = readme.indexOf(START), j = readme.indexOf(END);
    if (i < 0 || j < i) throw new Error(`build: README.md is missing the ${name} markers`);
    readme = readme.slice(0, i) + `${START}\n${body}\n` + readme.slice(j);
  }
  write("README.md", readme);
}

if (check) {
  if (stale.length) {
    console.error("These files are out of date. Run `node scripts/build.mjs` and commit the result:\n  " + stale.join("\n  "));
    process.exit(1);
  }
  console.log("generated files are up to date");
}
