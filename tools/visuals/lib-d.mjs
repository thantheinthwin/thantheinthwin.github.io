// Eraser-style SVG diagrams for the web search post.
import fs from "node:fs";
const ICONS = new URL("./node_modules/@phosphor-icons/core/assets/regular/", import.meta.url);


const C = {
  bg: "#0e0e10", dot: "#26262b", edge: "#202024",
  card: "#17171b", cardLine: "#2e2e34", hi: "#1c1c21", hiLine: "#d4d4d8",
  text: "#f4f4f5", sub: "#a1a1aa", faint: "#8b8b94", arrow: "#63636b",
  green: "#4ade80", greenT: "#86efac", red: "#fb7185", redT: "#fda4af",
  amber: "#e0a85a", amberT: "#f2c27b", accent: "#818cf8", accentT: "#a5b4fc",
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function icon(name) {
  const svg = fs.readFileSync(new URL(name + ".svg", ICONS), "utf8");
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<rect width="256" height="256" fill="none"\/>/, "");
  return `    <symbol id="i-${name}" viewBox="0 0 256 256"><g fill="currentColor">${inner.trim()}</g></symbol>`;
}

class D {
  constructor(w, h) { this.w = w; this.h = h; this.icons = new Set(); this.body = []; }
  add(s) { this.body.push("  " + s); return this; }
  text(x, y, s, { size = 13, weight = 400, fill = C.sub, anchor = "start", mono = false } = {}) {
    const f = mono ? ` font-family="ui-monospace, SFMono-Regular, Menlo, monospace"` : "";
    return this.add(`<text x="${x}" y="${y}" font-size="${size}"${weight !== 400 ? ` font-weight="${weight}"` : ""} fill="${fill}"${anchor !== "start" ? ` text-anchor="${anchor}"` : ""}${f}>${esc(s)}</text>`);
  }
  use(name, x, y, size, color) { this.icons.add(name); return this.add(`<use href="#i-${name}" x="${x}" y="${y}" width="${size}" height="${size}" color="${color}"/>`); }
  // card with icon + title + lines
  card(x, y, w, h, { icon: ic, title, lines = [], emph = false, tone, dashed = false, titleFill } = {}) {
    const stroke = tone ? C[tone] : emph ? C.hiLine : C.cardLine;
    const fill = tone ? C[tone] : emph ? C.hi : C.card;
    const op = tone ? ` fill-opacity="0.08" stroke-opacity="0.7"` : "";
    this.add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="1.5"${op}${dashed ? ' stroke-dasharray="5 4"' : ""}/>`);
    const iconColor = tone ? C[tone + "T"] : emph ? C.text : C.accentT;
    let ty = y + 33;
    if (ic) { this.use(ic, x + 14, y + 17, 20, iconColor); this.text(x + 42, ty, title, { size: 15, weight: 600, fill: titleFill || C.text }); }
    else if (title) this.text(x + 14, ty, title, { size: 15, weight: 600, fill: titleFill || C.text });
    lines.forEach((l, i) => this.text(x + 14, y + 56 + i * 18, l, { size: 13, fill: tone ? C[tone + "T"] : C.sub }));
    return this;
  }
  arrow(points, { dashed = false, color = C.arrow } = {}) {
    return this.add(`<polyline points="${points.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${color}" stroke-width="1.5"${dashed ? ' stroke-dasharray="4 4"' : ""} marker-end="url(#arrow)"/>`);
  }
  pill(x, y, label, { tone = "accent", w } = {}) {
    const width = w || label.length * 7 + 20;
    this.add(`<rect x="${x}" y="${y}" width="${width}" height="22" rx="11" fill="${C[tone]}" fill-opacity="0.1" stroke="${C[tone]}" stroke-opacity="0.5"/>`);
    return this.text(x + width / 2, y + 15, label, { size: 12, weight: 500, fill: C[tone + "T"], anchor: "middle" });
  }
  rect(x, y, w, h, { fill = C.card, stroke = C.cardLine, rx = 9, extra = "" } = {}) {
    return this.add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"${extra}/>`);
  }
  line(x1, y1, x2, y2, color = C.cardLine) { return this.add(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1"/>`); }
  svg(frame = true) {
    const { w, h } = this;
    const head = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif">
  <!-- Icons: Phosphor Icons (https://phosphoricons.com), MIT License, Copyright (c) 2023 Phosphor Icons -->
  <defs>
    <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${C.dot}"/>
    </pattern>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="${C.arrow}"/>
    </marker>
${[...this.icons].map(icon).join("\n")}
  </defs>
`;
    const bg = frame
      ? `  <rect width="${w}" height="${h}" rx="14" fill="${C.bg}"/>\n  <rect width="${w}" height="${h}" rx="14" fill="url(#dots)"/>\n  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="14" fill="none" stroke="${C.edge}"/>\n`
      : `  <rect width="${w}" height="${h}" fill="${C.bg}"/>\n  <rect width="${w}" height="${h}" fill="url(#dots)"/>\n`;
    return head + bg + this.body.join("\n") + "\n</svg>\n";
  }
}



export { D, C };
