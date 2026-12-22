// Eraser-style SVG diagrams for the web search post.
import fs from "node:fs";
const ICONS = new URL("./node_modules/@phosphor-icons/core/assets/regular/", import.meta.url);
const OUT = process.argv[2];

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
const save = (name, d, frame) => fs.writeFileSync(`${OUT}/${name}.svg`, d.svg(frame));

// 1. Before / after: the lookup
{
  const d = new D(728, 340);
  const xs = [32, 211, 390, 569], cw = 127 + 0, W = 127;
  // columns: 4 cards of 127 wide with arrows of 52
  d.text(32, 40, "BEFORE · A FIXED LIST OF SITES", { size: 11, weight: 600, fill: C.faint });
  d.card(32, 54, 160, 92, { icon: "chat-circle", title: "Athlete", lines: ["“2/3 of a party-", "size bag”"] });
  d.arrow([[192, 100], [216, 100]]);
  d.card(222, 54, 160, 92, { icon: "list-checks", title: "Known sites", lines: ["search only a", "fixed list"] });
  d.arrow([[382, 100], [526, 100]], { dashed: true });
  d.text(454, 92, "not listed", { size: 12, fill: C.faint, anchor: "middle" });
  d.card(536, 54, 160, 92, { icon: "x-circle", title: "No number", tone: "red", lines: ["the Coach can't", "price the bag"] });

  d.text(32, 186, "AFTER · ANY SITE, THEN CHECK THE PAGE", { size: 11, weight: 600, fill: C.faint });
  d.card(32, 200, 160, 92, { icon: "chat-circle", title: "Athlete", lines: ["same message"] });
  d.arrow([[192, 246], [216, 246]]);
  d.card(222, 200, 145, 92, { icon: "globe", title: "Any site", lines: ["web search", "finds the label"] });
  d.arrow([[367, 246], [383, 246]]);
  d.card(389, 200, 145, 92, { icon: "seal-check", title: "Check", emph: true, lines: ["does the page", "show it?"] });
  d.arrow([[534, 246], [550, 246]]);
  d.card(556, 200, 140, 92, { icon: "check-circle", title: "Priced", tone: "green", lines: ["per 100 g and", "per pack"] });
  d.arrow([[461, 292], [461, 312]], { dashed: true });
  d.text(470, 322, "no → keep the plain estimate", { size: 12, fill: C.faint });
  save("lookup", d);
}

// 2. The page check
{
  const d = new D(728, 380);
  d.card(32, 32, 190, 128, { icon: "magnifying-glass", title: "Search result", lines: ["the model's answer:", "pack sizes, per 100 g,", "and a source page"] });
  d.text(32, 196, "Each citation carries", { size: 12, fill: C.faint });
  d.text(32, 214, "an excerpt of the page", { size: 12, fill: C.faint });
  d.text(32, 232, "the search tool read.", { size: 12, fill: C.faint });
  const gates = [
    ["link", "Same page", "from the page the model named"],
    ["tag", "Right product", "names the brand or the dish"],
    ["barcode", "Real label", "kcal + 2 macros in one block"],
  ];
  gates.forEach(([ic, t, l], i) => {
    d.card(262, 32 + i * 92, 236, 76, { icon: ic, title: `${i + 1}. ${t}`, lines: [l] });
  });
  d.arrow([[222, 96], [256, 70]]);
  d.arrow([[380, 108], [380, 118]]);
  d.arrow([[380, 200], [380, 210]]);
  d.arrow([[498, 254], [546, 254]]);
  d.text(522, 246, "all", { size: 11, fill: C.faint, anchor: "middle" });
  d.card(552, 212, 144, 84, { icon: "check-circle", title: "Use it", tone: "green", lines: ["price the food"] });
  d.arrow([[498, 70], [546, 70]], { dashed: true });
  d.text(522, 62, "any no", { size: 11, fill: C.faint, anchor: "middle" });
  d.card(552, 28, 144, 100, { icon: "warning", title: "Keep estimate", tone: "amber", lines: ["with a reason:", "“page not this", "product”"] });
  // preference strip
  d.rect(32, 316, 664, 44, { fill: C.card });
  d.text(48, 343, "Several pages pass?", { size: 13, weight: 600, fill: C.text });
  d.use("factory", 210, 328, 18, C.accentT); d.text(234, 343, "Maker", { size: 13, fill: C.text });
  d.text(290, 343, ">", { size: 13, fill: C.faint });
  d.use("storefront", 308, 328, 18, C.accentT); d.text(332, 343, "Retailer", { size: 13, fill: C.text });
  d.text(404, 343, ">", { size: 13, fill: C.faint });
  d.use("database", 422, 328, 18, C.accentT); d.text(446, 343, "Food database", { size: 13, fill: C.text });
  save("page-check", d);
}

// 3. Where BYOK can still bill
{
  const d = new D(728, 372);
  d.card(32, 32, 300, 76, { icon: "key", title: "The model runs on my key", emph: true, lines: ["Anthropic bills me directly"] });
  d.arrow([[332, 70], [390, 70]]);
  d.text(361, 62, "so…", { size: 11, fill: C.faint, anchor: "middle" });
  d.card(396, 32, 300, 76, { icon: "currency-dollar", title: "OpenRouter charges $0?", lines: ["what I expected"], dashed: true });
  d.text(32, 144, "FOUR WAYS IT CAN STILL COST YOU", { size: 11, weight: 600, fill: C.faint });
  const cards = [
    ["magnifying-glass", "A paid search tool", ["our web searches were billed", "to OpenRouter credits"], "amber"],
    ["receipt", "A fee past the allowance", ["free up to a monthly limit,", "then 5% of list price"], undefined],
    ["arrows-clockwise", "Shared-capacity fallback", ["on by default: if my key fails,", "OpenRouter's own key steps in"], undefined],
    ["warning", "A negative balance", ["about $0.20 below zero, and", "the Coach got 402 errors"], "red"],
  ];
  cards.forEach(([ic, t, lines, tone], i) => {
    const x = 32 + (i % 2) * 336, y = 158 + Math.floor(i / 2) * 100;
    d.card(x, y, 328, 88, { icon: ic, title: t, lines, tone });
  });
  save("byok", d);
}

// 4. The guard
{
  const d = new D(728, 360);
  d.card(32, 40, 150, 84, { icon: "robot", title: "Coach", lines: ["any request", "to the router"] });
  d.arrow([[182, 82], [206, 82]]);
  d.rect(212, 24, 240, 150, { fill: C.hi, stroke: C.hiLine });
  d.use("shield-check", 226, 41, 20, C.text);
  d.text(254, 57, "No-charge guard", { size: 15, weight: 600, fill: C.text });
  [["model is anthropic/…"], ["no :online suffix"], ["every tool is a function,"], ["  or native web search"]].forEach(([l], i) => {
    if (!l.startsWith("  ")) d.use("check", 228, 74 + i * 22, 14, C.greenT);
    d.text(250, 86 + i * 22, l.trim(), { size: 13, fill: C.sub, mono: true });
  });
  d.arrow([[452, 82], [476, 82]]);
  d.card(482, 40, 214, 84, { icon: "lock", title: "Pinned provider", lines: ["only Anthropic,", "no fallbacks"] });
  d.arrow([[332, 174], [332, 214]], { dashed: true });
  d.text(342, 198, "any check fails", { size: 12, fill: C.faint });
  d.card(212, 220, 240, 100, { icon: "prohibit", title: "Refused", tone: "red", lines: ["before anything is sent:", "no HTTP call, no ledger row"] });
  d.arrow([[589, 124], [589, 214]]);
  d.text(599, 174, "response", { size: 12, fill: C.faint });
  d.card(482, 220, 214, 100, { icon: "warning", title: "Still charged?", tone: "amber", lines: ["a cost or a non-BYOK", "call is logged as an error"] });
  save("guard", d);
}

// 5. Skip vs allow
{
  const d = new D(728, 330);
  const cols = [32, 300, 516];
  d.text(cols[0], 44, "TOOL TYPE SENT", { size: 11, weight: 600, fill: C.faint });
  d.text(cols[1], 44, "FIRST VERSION", { size: 11, weight: 600, fill: C.faint });
  d.text(cols[1], 62, "skip what looks safe", { size: 12, fill: C.sub });
  d.text(cols[2], 44, "AFTER REVIEW", { size: 11, weight: 600, fill: C.faint });
  d.text(cols[2], 62, "allow only what's known safe", { size: 12, fill: C.sub });
  const rows = [
    ["function", "skipped", "ok", "allowed", "ok"],
    ["openrouter:web_search (native)", "checked", "ok", "allowed", "ok"],
    ["web_search", "slipped through", "bad", "refused", "ok"],
    ["OpenRouter:datetime", "slipped through", "bad", "refused", "ok"],
    ['"" (empty)', "slipped through", "bad", "refused", "ok"],
  ];
  rows.forEach(([t, a, at, b, bt], i) => {
    const y = 80 + i * 46;
    d.rect(24, y, 680, 40, { fill: i >= 2 ? C.hi : C.card, stroke: C.cardLine });
    d.text(cols[0] + 8, y + 25, t, { size: 13, fill: C.text, mono: true });
    const mark = (x, label, tone) => {
      const ok = tone === "ok";
      d.use(ok ? "check-circle" : "x-circle", x, y + 11, 18, ok ? C.greenT : C.redT);
      d.text(x + 26, y + 25, label, { size: 13, fill: ok ? C.text : C.redT });
    };
    mark(cols[1], a, at);
    mark(cols[2], b, bt);
  });
  save("allow-list", d);
}

// covers
const cover = (name, l1, l2, label, steps) => {
  const d = new D(1200, 630);
  d.text(80, 160, l1, { size: 72, weight: 700, fill: C.text });
  d.text(80, 248, l2, { size: 72, weight: 700, fill: C.accentT });
  d.add(`<rect x="80" y="330" width="1040" height="230" rx="18" fill="${C.accent}" fill-opacity="0.06" stroke="${C.accent}" stroke-opacity="0.35" stroke-width="1.5"/>`);
  d.text(108, 370, label, { size: 22, weight: 600, fill: C.accentT });
  steps.forEach(([ic, a, b], i) => {
    const x = 112 + i * 336;
    d.rect(x, 400, 300, 128, { fill: i === 2 ? C.hi : C.card, stroke: i === 2 ? C.hiLine : C.cardLine, rx: 12 });
    d.use(ic, x + 24, 426, 34, i === 2 ? C.text : C.accentT);
    d.text(x + 72, 454, a, { size: 30, weight: 700, fill: C.text });
    d.text(x + 24, 500, b, { size: 22, fill: C.sub });
    if (i < 2) d.arrow([[x + 300, 464], [x + 332, 464]]);
  });
  save(name, d, false);
};
cover("cover-1", "Web Search", "Without the Bill", "Web Search for My AI Coach · Part 1 of 2",
  [["globe", "Router", "web search"], ["shield-check", "Guard", "charge nothing"], ["magnifying-glass", "Native", "search"]]);
cover("cover-2", "Teaching My Coach", "to Read the Page", "Web Search for My AI Coach · Part 2 of 2",
  [["file-text", "fetch_page", "our own tool"], ["text-align-left", "Page text", "like a browser"], ["seal-check", "Verified", "the label"]]);
// 0. The journey
{
  const steps = [
    ["list-checks", "An allow-list", "a fixed list of nutrition sites", ["any other product fails", "the same way"], "red"],
    ["magnifying-glass", "OpenRouter's web search", "the Exa engine, on router credits", ["a surprise bill: $0.20", "below zero, then 402s"], "red"],
    ["plug", "Native search, chat endpoint", "Anthropic's search, $0 on the router", ["no citations and", "no page text to check"], "red"],
    ["plug", "Native search, Messages", "same search, Anthropic's format", ["kept: search results", "with page text"], "green"],
    ["prohibit", "Anthropic's web_fetch", "read the whole page", ["long Thai addresses,", "strict rules, use limits"], "red"],
    ["file-text", "Our own fetch_page", "a plain tool my server runs", ["kept: the label verified,", "$0 on the router"], "green"],
  ];
  const d = new D(728, 40 + steps.length * 72 + 8);
  d.text(72, 32, "WHAT WE TRIED", { size: 11, weight: 600, fill: C.faint });
  d.text(424, 32, "WHY WE MOVED ON, OR KEPT IT", { size: 11, weight: 600, fill: C.faint });
  d.add(`<line x1="46" y1="62" x2="46" y2="${40 + (steps.length - 1) * 72 + 30}" stroke="${C.cardLine}" stroke-width="2"/>`);
  steps.forEach(([ic, title, sub, why, tone], i) => {
    const y = 44 + i * 72;
    const last = i === steps.length - 1;
    d.add(`<circle cx="46" cy="${y + 28}" r="13" fill="${last ? C.hi : C.card}" stroke="${last ? C.hiLine : C.cardLine}" stroke-width="1.5"/>`);
    d.text(46, y + 33, String(i + 1), { size: 12, weight: 600, fill: C.text, anchor: "middle" });
    d.rect(72, y, 328, 58, { fill: last ? C.hi : C.card, stroke: last ? C.hiLine : C.cardLine });
    d.use(ic, 86, y + 11, 18, last ? C.text : C.accentT);
    d.text(112, y + 25, title, { size: 14, weight: 600, fill: C.text });
    d.text(86, y + 46, sub, { size: 12, fill: C.sub });
    d.arrow([[400, y + 29], [418, y + 29]], { dashed: tone === "red" });
    d.use(tone === "green" ? "check-circle" : "x-circle", 424, y + 10, 18, C[tone + "T"]);
    why.forEach((l, j) => d.text(450, y + 24 + j * 18, l, { size: 13, fill: j === 0 ? C[tone + "T"] : C.sub }));
  });
  save("journey", d);
}

// 6. Same native search, two endpoints
{
  const d = new D(728, 300);
  d.card(32, 102, 180, 96, { icon: "magnifying-glass", title: "Native search", emph: true, lines: ["on my Anthropic key,", "$0 on OpenRouter"] });
  d.arrow([[212, 140], [230, 140], [230, 84], [250, 84]]);
  d.arrow([[212, 160], [230, 160], [230, 216], [250, 216]]);
  d.card(256, 40, 200, 88, { icon: "plug", title: "Chat completions", lines: ["OpenRouter's usual", "endpoint"] });
  d.arrow([[456, 84], [484, 84]]);
  d.card(490, 40, 206, 88, { icon: "x-circle", title: "Nothing to check", tone: "red", lines: ["no citations,", "no page text"] });
  d.card(256, 172, 200, 88, { icon: "plug", title: "Messages", lines: ["Anthropic's format,", "also on OpenRouter"] });
  d.arrow([[456, 216], [484, 216]]);
  d.card(490, 172, 206, 88, { icon: "check-circle", title: "Page text", tone: "green", lines: ["search results, fetched", "pages and citations"] });
  save("endpoints", d);
}

// 7. The fetch_page loop
{
  const d = new D(728, 372);
  d.card(32, 104, 170, 96, { icon: "robot", title: "Model", emph: true, lines: ["searches, then", "asks for a page"] });
  d.arrow([[202, 136], [226, 136], [226, 84], [250, 84]]);
  d.arrow([[202, 168], [226, 168], [226, 220], [250, 220]]);
  d.card(256, 40, 200, 88, { icon: "magnifying-glass", title: "web_search", lines: ["Anthropic's search,", "on my key"] });
  d.card(256, 176, 190, 88, { icon: "file-text", title: "fetch_page", emph: true, lines: ["my own tool, run", "by my server"] });
  d.card(504, 40, 192, 88, { icon: "prohibit", title: "web_fetch", tone: "red", dashed: true, lines: ["Anthropic's fetch:", "refused by the guard"] });
  d.arrow([[446, 220], [498, 220]]);
  d.text(472, 210, "same text", { size: 11, fill: C.faint, anchor: "middle" });
  d.card(504, 176, 192, 88, { icon: "seal-check", title: "Verifier", lines: ["checks the exact", "text the model read"] });
  d.rect(32, 292, 664, 52, { fill: C.card });
  const rules = ["≤ 4 rounds", "≤ 2 fetches", "one deadline", "only pages the search found", "a charge stops it"];
  let x = 46;
  rules.forEach((r) => { const w = r.length * 6.4 + 20; d.pill(x, 307, r, { w }); x += w + 8; });
  save("fetch-loop", d);
}

// 8. HTML to text
{
  const d = new D(728, 336);
  const panel = (x, title, tone, lines, foot) => {
    d.rect(x, 32, 324, 272, { fill: C.card, stroke: C[tone], extra: ` stroke-opacity="0.6"` });
    d.text(x + 18, 60, title, { size: 13, weight: 600, fill: C.text });
    lines.forEach((l, i) => d.text(x + 18, 96 + i * 21, l, { size: 12, fill: l === "…" ? C.faint : C.sub, mono: true }));
    d.use(tone === "red" ? "x-circle" : "check-circle", x + 18, 268, 18, C[tone + "T"]);
    d.text(x + 44, 282, foot, { size: 13, fill: C[tone + "T"] });
  };
  panel(32, "Before: the page's own line breaks", "red",
    ["Energy", "", "2,326 kJ", "(538 kcal)", "", "Fat", "", "34.6 g", "…"],
    "about 3,000 tiny blocks");
  panel(372, "After: laid out like a browser", "green",
    ["| Energy | 2,326 kJ (538 kcal) |", "| Fat | 34.6 g |", "| Carbohydrates | 53.8 g |", "| Proteins | 7.7 g |"],
    "the label is one block");
  save("page-text", d);
}

// 9. Two label traps
{
  const d = new D(728, 360);
  const box = (x, title, sub) => {
    d.rect(x, 32, 324, 296, { fill: C.card });
    d.text(x + 18, 60, title, { size: 15, weight: 600, fill: C.text });
    d.text(x + 18, 80, sub, { size: 12, fill: C.faint });
  };
  // left: Thai heading in the middle
  box(32, "A heading in the middle", "Thai labels, translated");
  const rowsL = [["Energy", "538 kcal", 0], ["% of daily value", "", 1], ["Fat", "34.6 g", 0], ["Protein", "7.7 g", 0]];
  rowsL.forEach(([a, b, furn], i) => {
    const y = 100 + i * 38;
    d.rect(50, y, 288, 30, { fill: furn ? C.amber : C.hi, stroke: furn ? C.amber : C.cardLine, rx: 6, extra: furn ? ` fill-opacity="0.08" stroke-opacity="0.6" stroke-dasharray="4 3"` : "" });
    d.text(62, y + 20, a, { size: 13, fill: furn ? C.amberT : C.text });
    if (b) d.text(326, y + 20, b, { size: 13, fill: C.text, anchor: "end" });
  });
  d.use("arrows-merge", 50, 268, 18, C.greenT);
  d.text(76, 282, "join across one short title", { size: 13, fill: C.greenT });
  d.text(76, 302, "with no digits on the line", { size: 13, fill: C.greenT });
  // right: category average column
  box(372, "A column that isn't this bag", "a food database's comparison");
  const cols = [390, 468, 560];
  d.text(cols[0], 116, "", {});
  d.text(cols[1], 116, "This bag", { size: 12, weight: 600, fill: C.text });
  d.add(`<rect x="550" y="98" width="140" height="160" rx="6" fill="${C.red}" fill-opacity="0.07" stroke="${C.red}" stroke-opacity="0.5" stroke-dasharray="4 3"/>`);
  d.text(560, 116, "Compared to:", { size: 12, weight: 600, fill: C.redT });
  d.text(560, 132, "salty snacks", { size: 12, fill: C.redT });
  [["Energy", "538 kcal"], ["Fat", "34.6 g"], ["Carbs", "53.8 g"], ["Protein", "7.7 g"]].forEach(([a, b], i) => {
    const y = 162 + i * 26;
    d.text(cols[0], y, a, { size: 13, fill: C.sub });
    d.text(cols[1], y, b, { size: 13, fill: C.text });
    d.text(cols[2], y, "… (±%)", { size: 13, fill: C.redT });
  });
  d.use("scissors", 390, 268, 18, C.greenT);
  d.text(416, 282, "dropped before anyone reads it", { size: 13, fill: C.greenT });
  d.text(416, 302, "“Average values per 100 g” stays", { size: 13, fill: C.sub });
  save("label-traps", d);
}
console.log("ok");
