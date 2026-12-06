// Draws the quadrant map as a static SVG for the README.
// The live page draws its own map in the browser. This one needs no browser.
import { esc } from "./lib.mjs";

const COLORS = { hi: "#FFF3C4", mid: "#CDD3DE", lo: "#1E2430", inkDark: "#14171C", inkLight: "#EEF0F4", page: "#FFFFFF", axis: "#5B6370" };
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

// Rough width of bold sans text. Good enough to keep labels from colliding.
function textWidth(text, size) {
  let w = 0;
  for (const ch of text) w += /[ijl.,' ]/.test(ch) ? 3.6 : /[mwMW]/.test(ch) ? 10.4 : /[A-Z]/.test(ch) ? 8.4 : 7;
  return (w * size) / 12.5;
}
const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

// One mark per kind of company, centered on (x, y), about r across.
export function shapePath(shape, x, y, r) {
  const f = (n) => n.toFixed(1), pts = (list) => list.map(([a, b]) => `${f(x + a * r)},${f(y + b * r)}`).join(" ");
  if (shape === "square") return { tag: "rect", attrs: `x="${f(x - r * 0.9)}" y="${f(y - r * 0.9)}" width="${f(r * 1.8)}" height="${f(r * 1.8)}" rx="1.5"` };
  if (shape === "triangle") return { tag: "polygon", attrs: `points="${pts([[0, -1.2], [1.15, 0.85], [-1.15, 0.85]])}"` };
  if (shape === "diamond") return { tag: "polygon", attrs: `points="${pts([[0, -1.3], [1.3, 0], [0, 1.3], [-1.3, 0]])}"` };
  return { tag: "circle", attrs: `cx="${f(x)}" cy="${f(y)}" r="${r}"` };
}

export function mapSvg(companies, kinds, { width = 880, height = 640 } = {}) {
  const W = width, H = height, m = { l: 40, r: 16, t: 34, b: 44 };
  const pw = W - m.l - m.r, ph = H - m.t - m.b, r = 7, fs = 12.5, gap = 1;
  const X = (n) => m.l + (n / 100) * pw, Y = (n) => m.t + (1 - n / 100) * ph;
  const X5 = X(50), Y5 = Y(50), R = m.l + pw, B = m.t + ph;
  const zone = (x, y) => (x >= X5 ? (y <= Y5 ? "hi" : "mid") : y <= Y5 ? "mid" : "lo");
  const ink = (z) => (z === "lo" ? COLORS.inkLight : COLORS.inkDark);
  const mixed = (b) => {
    const z = [zone(b.x, b.y), zone(b.x + b.w, b.y), zone(b.x, b.y + b.h), zone(b.x + b.w, b.y + b.h)];
    return z.some((q) => ink(q) !== ink(z[0]));
  };
  const out = [];
  const add = (s) => out.push(s);

  add(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Quadrant map of ${companies.length} AI companies. Right means more open. Up means more private. The lighter the corner, the better. The goal ring is the top right corner. Each kind of company has its own shape.">`);
  add(`<style>text{font-family:${FONT}}.lab{font-weight:600;font-size:${fs}px}.cap{font-weight:600;font-size:12px;opacity:.72}.tick{font-size:11px;fill:${COLORS.axis}}.axt{font-weight:600;font-size:12.5px;fill:${COLORS.inkDark}}</style>`);
  add(`<rect width="${W}" height="${H}" fill="${COLORS.page}"/>`);
  for (const [q, x, y, w, h] of [
    ["mid", m.l, m.t, X5 - gap - m.l, Y5 - gap - m.t],
    ["hi", X5 + gap, m.t, R - X5 - gap, Y5 - gap - m.t],
    ["lo", m.l, Y5 + gap, X5 - gap - m.l, B - Y5 - gap],
    ["mid", X5 + gap, Y5 + gap, R - X5 - gap, B - Y5 - gap],
  ]) add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${COLORS[q]}"/>`);
  for (const n of [0, 25, 50, 75, 100]) {
    add(`<text class="tick" x="${X(n)}" y="${B + 17}" text-anchor="middle">${n}</text>`);
    add(`<text class="tick" x="${m.l - 8}" y="${Y(n) + 4}" text-anchor="end">${n}</text>`);
  }
  add(`<text class="axt" x="${m.l}" y="18">Private ↑</text>`);
  add(`<text class="axt" x="${R}" y="${H - 8}" text-anchor="end">Open →</text>`);
  // The goal: fully open and fully private, at the top right corner.
  add(`<circle cx="${X(100)}" cy="${Y(100)}" r="10" fill="none" stroke="${COLORS.inkDark}" stroke-width="2" stroke-dasharray="3 3"><title>Goal: Open 90 or more, Private 85 or more</title></circle>`);
  add(`<text class="axt" x="${X(100) - 16}" y="${Y(100) - 10}" text-anchor="end">Goal</text>`);

  // Dots. Companies with the same two scores sit side by side.
  const groups = {};
  for (const c of companies) (groups[`${c.open}|${c.private}`] ??= []).push(c);
  const pts = companies.map((c) => {
    const g = groups[`${c.open}|${c.private}`], i = g.indexOf(c);
    return { c, x: X(c.open) + (i - (g.length - 1) / 2) * (2 * r + 3), y: Y(c.private) };
  });
  const dots = pts.map((p) => ({ x: p.x - r - 2, y: p.y - r - 2, w: 2 * r + 4, h: 2 * r + 4, p }));
  const placed = [], blocked = [{ x: X(100) - 12, y: Y(100) - 12, w: 24, h: 24 }];

  // Corner captions, moved toward the middle if a dot is in the way.
  for (const [text, right, bottom, z] of [
    ["Sealed", 0, 0, "mid"],
    ["Yours", 1, 0, "hi"],
    ["Locked", 0, 1, "lo"],
    ["Exposed", 1, 1, "mid"],
  ]) {
    const w = textWidth(text, 12), y = bottom ? B - 12 : m.t + 20;
    for (const inner of [0, 1]) {
      const x0 = inner ? (right ? X5 + 10 : X5 - 10 - w) : right ? R - 10 - w : m.l + 10;
      const box = { x: x0 - 3, y: y - 13, w: w + 6, h: 18 };
      if (dots.some((o) => hit(box, o))) continue;
      add(`<text class="cap" x="${x0}" y="${y}" fill="${ink(z)}">${esc(text)}</text>`);
      blocked.push(box);
      break;
    }
  }

  // Labels. Crowded dots choose first. A label that has to sit far away gets a thin leader line.
  const near = (p) => pts.filter((q) => q !== p && Math.hypot(q.x - p.x, q.y - p.y) < 70).length;
  for (const p of pts.slice().sort((a, b) => near(b) - near(a))) {
    const w = textWidth(p.c.name, fs) + 3, h = fs + 3;
    let pick = null;
    search: for (const far of [0, 1, 2, 3]) {
      const g = r + 5 + far * 16;
      const cand = [
        [p.x + g, p.y - h / 2], [p.x - g - w, p.y - h / 2], [p.x - w / 2, p.y - g - h + 1], [p.x - w / 2, p.y + g - 1],
        [p.x + g - 3, p.y - g - h + 4], [p.x - g - w + 3, p.y - g - h + 4], [p.x + g - 3, p.y + g - 4], [p.x - g - w + 3, p.y + g - 4],
      ];
      for (const strict of [1, 0]) {
        for (const [x, y] of cand) {
          const b = { x, y, w, h };
          if (x < m.l + 1 || x + w > W - 1 || y < m.t + 1 || y + h > B - 1) continue;
          if (dots.some((o) => o.p !== p && hit(b, o)) || placed.some((o) => hit(b, o)) || blocked.some((o) => hit(b, o))) continue;
          if (mixed(b)) continue;
          if (strict && far === 0 && zone(x, y) !== zone(p.x, p.y)) continue;
          pick = { ...b, far };
          break search;
        }
      }
    }
    if (pick) {
      placed.push(pick);
      p.label = pick;
    }
  }

  for (const p of pts) {
    if (p.label?.far) {
      const lx = p.label.x + p.label.w / 2, ly = p.label.y + p.label.h / 2;
      add(`<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="${ink(zone(lx, ly))}" stroke-width="1" opacity=".45"/>`);
    }
  }
  for (const p of pts) {
    const s = shapePath(kinds[p.c.kind].shape, p.x, p.y, r);
    add(`<${s.tag} ${s.attrs} fill="${p.c.color}" stroke="#FFFFFF" stroke-width="2"><title>${esc(p.c.name)}, ${esc(kinds[p.c.kind].label.toLowerCase())}: open ${p.c.open}, private ${p.c.private}</title></${s.tag}>`);
  }
  for (const p of pts) {
    if (!p.label) continue;
    const b = p.label, z = zone(b.x + b.w / 2, b.y + b.h / 2);
    if (b.far) add(`<rect x="${(b.x - 2).toFixed(1)}" y="${b.y.toFixed(1)}" width="${(b.w + 2).toFixed(1)}" height="${b.h}" rx="3" fill="${COLORS[z]}"/>`);
    add(`<text class="lab" x="${(b.x + 1).toFixed(1)}" y="${(b.y + b.h - 4).toFixed(1)}" fill="${ink(z)}">${esc(p.c.name)}</text>`);
  }
  add(`</svg>`);
  return { svg: out.join("\n") + "\n", unlabeled: pts.filter((p) => !p.label).map((p) => p.c.name) };
}
