// Builds everything that is generated from data/scorecard.json:
//   dist/index.html   the standalone interactive page
//   assets/map.svg    the picture at the top of the README
//   README.md         the ranking table between the two ranking markers
// Run: node scripts/build.mjs          (add --check to fail if a committed file is stale)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { bandLabel, esc, escAttr, load, longDate, ranked, rankedByPower, root, TICKS } from "./lib.mjs";
import { mapSvg } from "./map-svg.mjs";

const check = process.argv.includes("--check");
const data = load();
const rows = ranked(data.companies);
const date = longDate(data.updated);
const stale = [];
const shapeOf = (c) => data.kinds[c.kind].shape;
const GLYPH = { circle: "●", square: "■", triangle: "▲", diamond: "◆" };
const TICK = { yes: "✓", partly: "◐", no: "✗" };
const TICK_WORD = { yes: "open", partly: "partly open", no: "closed" };
const top = (key) => data.scores[key].bands.at(-1)[0];
const yours = data.companies.filter((c) => c.open >= 50 && c.private >= 50).length;
const atGoal = data.companies.filter((c) => c.open >= top("open") && c.private >= top("private")).length;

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

const ticks = (c) =>
  TICKS.map((k) => {
    const v = c[k], label = (k === "weights" ? "Weights " : "Training data ") + (v ? TICK_WORD[v] : "not scored, no model of its own");
    return `<span class="tk${v ? " t-" + v : ""}" role="img" aria-label="${label}" title="${label}">${v ? TICK[v] : "·"}</span>`;
  }).join("");
const row = (c) => `<details class="row" id="${c.id}" data-op="${c.open}" data-pv="${c.private}" data-c="${c.color}" data-k="${c.kind}" style="--o:${c.open};--p:${c.private};--c:${c.color}">
<summary><span class="rk">${c.rank}</span><span class="nm s-${shapeOf(c)}">${esc(c.name)}</span><span class="bar"><i class="op"></i><i class="pv"></i></span><span class="n"><span class="visually-hidden">Open </span>${c.open}</span><span class="n"><span class="visually-hidden">Private </span>${c.private}</span><span class="tt"><span class="visually-hidden">Total </span>${c.total}</span><span class="tks">${ticks(c)}</span><i class="chev"></i></summary>
<div class="more"><p class="mi">${esc(c.mission)}</p>
<div class="whys">${why("ai", "i-open", "Open", c.open, "w2", c.open_why, c.sources.open)}
${why("ai", "i-laptop", "Private", c.private, "w3", c.private_why, c.sources.private)}</div></div>
</details>
`;

const key = (bands, cls, max = 100) =>
  bands
    .map(([lo, hi, text]) => {
      const f = 100 / max, left = lo === hi ? Math.max(0, lo * f - 1.5) : lo * f, width = lo === hi ? 3 : (hi - lo) * f;
      return `<div class="kr"><span class="rng">${bandLabel([lo, hi])}</span><span class="kt ${cls}"><i style="left:${left}%;width:${width}%"></i></span><span class="kd">${esc(text)}</span></div>`;
    })
    .join("");

// Who decides: its own ranking, Votes plus Serves, one two-part bar per company. Unknown votes show "?" and sort last.
const power = rankedByPower(data.companies);
const decides = power
  .map((c) => {
    const v = c.votes == null ? "?" : c.votes;
    return `    <details class="drow" data-id="${c.id}" style="--v:${c.votes ?? 0};--s:${c.serves};--c:${c.color}">
<summary><span class="rk">${c.rank ?? "?"}</span><span class="nm s-${shapeOf(c)}">${esc(c.name)}</span><span class="dbar${c.votes == null ? " unk" : ""}"><i class="vo"></i><i class="se"></i></span><span class="n"><span class="visually-hidden">Votes </span>${v}</span><span class="n"><span class="visually-hidden">Serves </span>${c.serves}</span><span class="tt"><span class="visually-hidden">Who decides </span>${c.decides ?? "?"}</span><i class="chev"></i></summary>
<div class="more"><div class="whys">${why("sp", "i-crown", "Votes", v, "w1", c.votes_why, c.sources.votes)}
${why("sp", "i-many", "Serves", c.serves, "w4", c.serves_why, c.sources.serves)}</div></div>
</details>\n`;
  })
  .join("");

const kinds = Object.entries(data.kinds)
  .map(([k, v]) => `<button type="button" data-kind="${k}" aria-pressed="false"><i class="sh s-${v.shape}" aria-hidden="true"></i>${esc(v.label)}</button>`)
  .join("");
const ties = (data.ties ?? [])
  .map((t) => {
    const c = data.companies.find((o) => o.id === t.id);
    return `<li class="tie" style="--c:${c.color}"><b class="s-${shapeOf(c)}">${esc(c.name)}</b>${esc(t.tie)}</li>`;
  })
  .join("");

const lead = rows[0];
const fill = {
  ROWS: rows.map(row).join(""),
  N: String(rows.length),
  DATE: date,
  KVO: key(data.scores.votes.bands, "sp", 50),
  KSE: key(data.scores.serves.bands, "sp", 50),
  KINDS: kinds,
  SHAPES: JSON.stringify(Object.fromEntries(Object.entries(data.kinds).map(([k, v]) => [k, v.shape]))),
  TIES: ties,
  YOURS: String(yours),
  GOAL: String(atGoal),
  KOP: key(data.scores.open.bands, "ai"),
  KPV: key(data.scores.private.bands, "ai"),
  DECIDES: decides,
  TOPNAME: esc(lead.name),
  TOPTOT: String(lead.total),
  TOPOP: String(lead.open),
  TOPPV: String(lead.private),
  TOPMI: esc(lead.mission),
  TOPW2: esc(lead.open_why),
  TOPW3: esc(lead.private_why),
  TOPID: lead.id,
  TOPC: lead.color,
};
let page = readFileSync(join(root, "src", "template.html"), "utf8");
for (const [k, v] of Object.entries(fill)) page = page.replaceAll(`%%${k}%%`, v);
if (page.includes("%%")) throw new Error("build: a %%PLACEHOLDER%% in src/template.html was not filled");
write("dist/index.html", page, { committed: false });

// 2. The README picture.
const map = mapSvg(data.companies, data.kinds);
if (map.unlabeled.length) throw new Error("build: no room on the map to label " + map.unlabeled.join(", "));
write("assets/map.svg", map.svg);

// 3. The README tables.
const tick = (v) => (v ? TICK[v] : "·");
const aiTable = [
  "| Rank | Company | Kind | Open | Private | Total | Weights | Data |",
  "|---:|---|---|---:|---:|---:|:---:|:---:|",
  ...rows.map((c) => `| ${c.rank} | ${c.name} | ${GLYPH[shapeOf(c)]} ${data.kinds[c.kind].label} | ${c.open} | ${c.private} | **${c.total}** | ${tick(c.weights)} | ${tick(c.training_data)} |`),
].join("\n");
const legend = `${Object.values(data.kinds).map((k) => `${GLYPH[k.shape]} ${k.label}`).join(" · ")}. Weights and Data: ✓ open, ◐ partly, ✗ closed, · no model of its own.`;
const powerTable = [
  "| Rank | Company | Votes | Serves | Who decides |",
  "|---:|---|---:|---:|---:|",
  ...power.map((c) => `| ${c.rank ?? "?"} | ${c.name} | ${c.votes ?? "?"} | ${c.serves} | **${c.decides ?? "?"}** |`),
].join("\n");
const tieTable = ["| Company | Our tie |", "|---|---|", ...(data.ties ?? []).map((t) => `| ${data.companies.find((c) => c.id === t.id).name} | ${t.tie} |`)].join("\n");
const readmePath = join(root, "README.md");
if (existsSync(readmePath)) {
  let readme = readFileSync(readmePath, "utf8");
  for (const [name, body] of [
    ["ranking", `_${rows.length} companies. Open plus Private, out of 200. Scores as of ${date}. ${yours} of ${rows.length} in Yours, ${atGoal} at the goal._\n\n${aiTable}\n\n${legend}`],
    ["decides", `_Votes plus Serves, out of 100. "?" means who holds the votes is not public._\n\n${powerTable}`],
    ["ties", tieTable],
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
