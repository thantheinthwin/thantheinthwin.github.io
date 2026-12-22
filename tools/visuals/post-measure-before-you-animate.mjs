// Diagrams for "Measure Before You Animate".
import fs from "node:fs";
import { D, C } from "./lib-d.mjs";
const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const save = (n, d, frame = true) => fs.writeFileSync(`${OUT}/${n}.svg`, d.svg(frame));

// phone outline with a label
const phone = (d, x, y, w, h, { label, tone, dashed, emph, sub } = {}) => {
  d.rect(x, y, w, h, { fill: tone ? C[tone] : emph ? C.hi : C.card, stroke: tone ? C[tone] : emph ? C.hiLine : C.cardLine, rx: 14,
    extra: (tone ? ' fill-opacity="0.08" stroke-opacity="0.7"' : "") + (dashed ? ' stroke-dasharray="5 4"' : "") });
  d.text(x + w / 2, y + 26, label, { size: 14, weight: 600, fill: tone ? C[tone + "T"] : C.text, anchor: "middle" });
  if (sub) sub.forEach((s, i) => d.text(x + w / 2, y + 48 + i * 17, s, { size: 12, fill: tone ? C[tone + "T"] : C.sub, anchor: "middle" }));
};


// 2. frame gap timeline
{
  const d = new D(960, 470);
  const x0 = 220, ms = 1.42; // px per ms, 0..480ms
  const X = (t) => x0 + t * ms;
  d.text(40, 46, "What the screen draws during a tab switch", { size: 18, weight: 700, fill: C.text });
  // axis
  [0, 100, 200, 300, 400].forEach((t) => { d.line(X(t), 70, X(t), 400, "#232328"); if (t) d.text(X(t), 418, `${t} ms`, { size: 12, fill: C.faint, anchor: "middle", mono: true }); });
  // rows
  const row = (y, label, sub) => { d.text(40, y + 20, label, { size: 14, weight: 600, fill: C.text }); if (sub) d.text(40, y + 38, sub, { size: 12, fill: C.faint }); };
  // row 1: frames
  row(80, "Screen", "frames drawn");
  for (let t = 0; t < 480; t += 16.7) {
    const gap = t >= 40 && t < 340;
    if (!gap) d.rect(X(t), 86, 18, 30, { fill: C.accent, stroke: C.accent, rx: 3, extra: ' fill-opacity="0.35" stroke-opacity="0.7"' });
  }
  d.rect(X(40), 86, (340 - 40) * ms, 30, { fill: C.red, stroke: C.red, rx: 6, extra: ' fill-opacity="0.08" stroke-opacity="0.6" stroke-dasharray="5 4"' });
  d.text(X(190), 106, "no frames: about 1/4 s once the switch begins", { size: 13, weight: 600, fill: C.redT, anchor: "middle" });
  // row 2: tap
  d.add(`<line x1="${X(0)}" y1="70" x2="${X(0)}" y2="400" stroke="${C.accentT}" stroke-width="1.5" stroke-dasharray="3 4"/>`);
  d.pill(X(0) - 22, 402, "tap", { tone: "accent", w: 44 });
  // row 3: glide
  row(160, "Glide, 220 ms", "starts at the tap");
  d.rect(X(0), 166, 220 * ms, 30, { fill: C.red, stroke: C.red, rx: 6, extra: ' fill-opacity="0.1" stroke-opacity="0.7"' });
  d.text(X(110), 186, "lands in the gap: stutters", { size: 13, weight: 600, fill: C.redT, anchor: "middle" });
  // row 4: delayed
  row(230, "Glide, switch delayed", "smooth, but tap feels late");
  d.rect(X(0), 236, 220 * ms, 30, { fill: C.amber, stroke: C.amber, rx: 6, extra: ' fill-opacity="0.1" stroke-opacity="0.7"' });
  d.text(X(110), 256, "smooth, ~17 ms a frame", { size: 13, weight: 600, fill: C.amberT, anchor: "middle" });
  d.rect(X(230), 236, 240 * ms - 4, 30, { fill: C.card, stroke: C.cardLine, rx: 6, extra: ' stroke-dasharray="5 4"' });
  d.text(X(350), 256, "screen arrives +230 ms late", { size: 13, fill: C.amberT, anchor: "middle" });
  // row 5: shipped
  row(310, "Shipped", "fits the frames");
  d.rect(X(0) - 6, 316, 70 * ms + 6, 30, { fill: C.green, stroke: C.green, rx: 6, extra: ' fill-opacity="0.12" stroke-opacity="0.8"' });
  d.text(X(0) + 50, 336, "press 70 ms", { size: 13, weight: 600, fill: C.greenT, anchor: "middle" });
  d.rect(X(340), 316, 18, 30, { fill: C.green, stroke: C.green, rx: 4, extra: ' fill-opacity="0.35" stroke-opacity="0.8"' });
  d.text(X(340) - 12, 336, "tab snaps with the screen, same frame", { size: 13, weight: 600, fill: C.greenT, anchor: "end" });
  d.text(40, 455, "Illustrative timeline. In the experiment the gap was 220–280 ms, on a Galaxy S8+.", { size: 12, fill: C.faint });
  save("frame-gap", d);
}


// bar chart helper: rows of [label, sub, before, after, beforeLabel, afterLabel]
const bars = (d, rows, { y0 = 90, gap = 84, bx = 320, W = 440 } = {}) => rows.forEach(([a, b, before, after, bl, al], i) => {
  const y = y0 + i * gap, max = Math.max(before, after);
  d.text(40, y + 16, a, { size: 15, weight: 600, fill: C.text });
  d.text(40, y + 36, b, { size: 13, fill: C.faint });
  const w1 = Math.max(W * before / max, 4), w2 = Math.max(W * after / max, 4);
  d.rect(bx, y, w1, 22, { fill: C.red, stroke: C.red, rx: 5, extra: ' fill-opacity="0.12" stroke-opacity="0.6"' });
  d.text(bx + w1 + 10, y + 16, bl, { size: 13, weight: 600, fill: C.redT });
  d.rect(bx, y + 30, w2, 22, { fill: C.green, stroke: C.green, rx: 5, extra: ' fill-opacity="0.15" stroke-opacity="0.7"' });
  d.text(bx + w2 + 10, y + 46, al, { size: 13, weight: 600, fill: C.greenT });
});
const legend = (d, y, a, b) => { d.pill(320, y, a, { tone: "red", w: a.length * 7 + 24 }); d.pill(320 + a.length * 7 + 34, y, b, { tone: "green", w: b.length * 7 + 24 }); };

// 4. results: original app vs final build
{
  const d = new D(960, 440);
  d.text(40, 50, "Switching to the chat on a 2017 Galaxy S8+", { size: 18, weight: 700, fill: C.text });
  bars(d, [
    ["JavaScript work", "per switch, 3 s window", 1220, 400, "1.13–1.31 s", "0.31–0.49 s"],
    ["Chat on screen", "after the tap", 1300, 420, "~1.3 s, oldest first", "0.35–0.49 s, latest"],
    ["Worst frames", "99th percentile", 625, 95, "0.40–0.85 s", "0.04–0.15 s"],
    ["UI thread at idle", "chat open, per 8 s", 5700, 1320, "5.7 s", "1.3 s"],
  ], { gap: 80 });
  legend(d, 408, "original app", "final build");
  save("results", d);
}

// 5. blur: with vs without
{
  const d = new D(960, 380);
  d.text(40, 50, "The redesign, same scripted routine, with and without the blur", { size: 18, weight: 700, fill: C.text });
  bars(d, [
    ["Typical frame", "median", 97, 18, "93–101 ms (~10 fps)", "17–19 ms (~55 fps)"],
    ["Worst frames", "99th percentile", 225, 65, "200–250 ms", "48–81 ms"],
    ["Janky frames", "share of all frames", 100, 56, "100%", "51–61%"],
  ]);
  legend(d, 346, "with blur", "without blur");
  d.text(560, 362, "GPU load not measured. The blur ran on the CPU.", { size: 12, fill: C.faint });
  save("blur", d);
}

// 6. cpu per thread, switching to each tab
{
  const d = new D(960, 470);
  d.text(40, 50, "CPU time in the 3 s after switching to each tab", { size: 18, weight: 700, fill: C.text });
  d.text(40, 74, "Midpoint of each measured range. Original app → final build.", { size: 13, fill: C.faint });
  const tabs = [["Chat", 1220, 400, 2205, 1355], ["Home", 590, 435, 1430, 1540], ["Plan", 610, 350, 1510, 1655], ["Food", 850, 675, 975, 610], ["History", 940, 310, 1300, 490]];
  const max = 2420, H = 250, base = 380, colW = 168;
  [0, 500, 1000, 1500, 2000].forEach((v) => { const y = base - H * v / max; d.line(100, y, 920, y, "#232328"); d.text(90, y + 4, `${v / 1000} s`, { size: 11, fill: C.faint, anchor: "end", mono: true }); });
  tabs.forEach(([t, jo, jf, uo, uf], i) => {
    const x = 120 + i * colW;
    const bar = (bx, v, tone, faded) => d.rect(bx, base - H * v / max, 30, H * v / max, { fill: C[tone], stroke: C[tone], rx: 4, extra: faded ? ' fill-opacity="0.12" stroke-opacity="0.6"' : ' fill-opacity="0.35" stroke-opacity="0.8"' });
    bar(x, jo, "accent", true); bar(x + 34, jf, "accent", false);
    bar(x + 76, uo, "amber", true); bar(x + 110, uf, "amber", false);
    d.text(x + 70, base + 24, t, { size: 14, weight: 600, fill: C.text, anchor: "middle" });
  });
  d.pill(120, 430, "JavaScript: original, final", { tone: "accent", w: 200 });
  d.pill(330, 430, "UI thread: original, final", { tone: "amber", w: 196 });
  d.text(540, 446, "Lighter bar = original. Brighter bar = final.", { size: 12, fill: C.faint });
  save("cpu", d);
}

// 7. suspects
{
  const d = new D(960, 600);
  d.text(40, 50, "Narrowing it down, one suspect at a time", { size: 18, weight: 700, fill: C.text });
  const rows = [
    ["database", "Old data?", "messages correct; chat started at the top, then jumped", "out", "red"],
    ["arrows-clockwise", "Rebuilding?", "every tap rebuilt the screen: ~1,300 views for the chat", "in", "green"],
    ["pulse", "Always drawing?", "~310 frames per 5 s, only on tabs with a pulsing dot", "likely", "amber"],
    ["infinity", "Code loops, or a missing library?", "JavaScript nearly silent at idle", "out", "red"],
    ["stack", "Keep tabs alive", "flash gone, but the chat still took ~1.1 s", "not enough", "amber"],
    ["gauge", "Profile the JavaScript", "views 300–400 ms, tab component 125–206 ms, tab checks 50–124 ms", "clue", "accent"],
    ["swap", "Replace the tab component", "1,095 → 1,059 ms: barely moved", "dead end", "red"],
    ["repeat", "Logging build", "each switch drew the new screen 3 times; compiler skipped 4 of 5 tabs", "found it", "green"],
  ];
  rows.forEach(([ic, t, sub, verdict, tone], i) => {
    const y = 76 + i * 62;
    d.rect(40, y, 880, 50, { fill: C.card, stroke: C.cardLine, rx: 10 });
    d.text(62, y + 31, String(i + 1), { size: 14, weight: 700, fill: C.faint, mono: true });
    d.use(ic, 88, y + 14, 22, C.accentT);
    d.text(122, y + 31, t, { size: 15, weight: 600, fill: C.text });
    d.text(122 + t.length * 8.4 + 16, y + 31, sub, { size: 13, fill: C.sub });
    d.pill(920 - 12 - (verdict.length * 7 + 22), y + 14, verdict, { tone, w: verdict.length * 7 + 22 });
  });
  save("suspects", d);
}


// 8. memory: how many tabs each build keeps alive, and what it costs
{
  const d = new D(960, 470);
  d.text(40, 54, "Five tabs alive, in less memory than one used to take", { size: 20, weight: 700, fill: C.text });
  d.text(40, 80, "Whole app, on a 2017 Galaxy S8+ with 4 GB of RAM", { size: 13, fill: C.faint });
  const icons = ["house", "calendar-blank", "chat-circle", "fork-knife", "clock-counter-clockwise"];
  const rows = [
    ["Original app", "1 tab alive, the rest thrown away", [2], 675, "668–681 MB", "1,296 views, for the chat alone", "red"],
    ["Tabs kept alive, first try", "5 tabs alive, but heavier", [0, 1, 2, 3, 4], 714, "714 MB", "2,584 views, for all five", "amber"],
    ["Final build", "5 tabs alive, and lighter", [0, 1, 2, 3, 4], 612, "612 MB", "1,693 views, for all five", "green"],
  ];
  rows.forEach(([t, sub, alive, mb, label, views, tone], i) => {
    const y = 108 + i * 108;
    d.rect(40, y, 880, 94, { fill: i === 2 ? C.hi : C.card, stroke: i === 2 ? C.green : C.cardLine, rx: 12 });
    d.text(62, y + 40, t, { size: 16, weight: 600, fill: C.text });
    d.text(62, y + 62, sub, { size: 13, fill: C.sub });
    icons.forEach((ic, k) => {
      const x = 306 + k * 46, on = alive.includes(k);
      d.rect(x, y + 28, 38, 38, { fill: on ? C[tone] : "none", stroke: on ? C[tone] : C.cardLine, rx: 9, extra: on ? ' fill-opacity="0.16" stroke-opacity="0.8"' : ' stroke-dasharray="4 4"' });
      d.use(ic, x + 9, y + 37, 20, on ? C[tone + "T"] : "#3f3f46");
    });
    const w = 230 * mb / 714;
    d.rect(560, y + 24, w, 22, { fill: C[tone], stroke: C[tone], rx: 5, extra: ' fill-opacity="0.18" stroke-opacity="0.7"' });
    d.text(560 + w + 12, y + 40, label, { size: 15, weight: 700, fill: C[tone + "T"] });
    d.text(560, y + 68, views, { size: 13, fill: C.sub });
  });
  d.text(40, 450, "Memory shifts a little between runs. Views are the on-screen pieces Android has to keep track of.", { size: 12, fill: C.faint });
  save("memory", d);
}

// 9. stack: isometric, animated layers (plays inside an <img>)
{
const d = new D(960, 636);
const cx = 268, A = 188, B = 94, T = 14, gap = 100, y0 = 166;
const L = [
  { ic: "code", t: "JavaScript thread", s: "runs the app's logic", v: "1.1–1.3 s", tone: "accent" },
  { ic: "layout", t: "UI thread", s: "lays out and draws the views", v: "2.0–2.4 s", tone: "red" },
  { ic: "paint-brush", t: "Render thread", s: "prepares the drawing for the GPU", v: "0.9–1.5 s", tone: "amber" },
  { ic: "graphics-card", t: "GPU", s: "puts the pixels on the screen", v: "not measured", tone: null },
];
d.add(`<style>
  .p{animation:float 6s ease-in-out infinite}
  .g{opacity:0;animation:pass 6s ease-in-out infinite}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  @keyframes pass{0%,22%,100%{opacity:0}8%,14%{opacity:1}}
  @media (prefers-reduced-motion:reduce){.p,.g{animation:none}}
</style>
<defs><filter id="blur" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="16"/></filter></defs>`);
d.text(40, 50, "Where the time goes, layer by layer", { size: 18, weight: 700, fill: C.text });
d.text(40, 73, "CPU time in the 3 s after opening the chat, original app", { size: 13, fill: C.faint });
const top = (y) => `M${cx},${y - B} L${cx + A},${y} L${cx},${y + B} L${cx - A},${y} Z`;
[...L.keys()].reverse().forEach((i) => {
  const { ic, tone } = L[i], y = y0 + i * gap + 22, c = tone ? C[tone] : C.faint, dl = `animation-delay:${(i * 0.7).toFixed(1)}s`;
  d.add(`<g class="p" style="${dl}">`);
  d.add(`<path class="g" style="${dl}" d="${top(y)}" fill="${c}" fill-opacity=".55" filter="url(#blur)"/>`);
  d.add(`<path d="M${cx - A},${y} L${cx},${y + B} L${cx},${y + B + T} L${cx - A},${y + T} Z" fill="${C.bg}"/><path d="M${cx - A},${y} L${cx},${y + B} L${cx},${y + B + T} L${cx - A},${y + T} Z" fill="${c}" fill-opacity=".38"/>`);
  d.add(`<path d="M${cx + A},${y} L${cx},${y + B} L${cx},${y + B + T} L${cx + A},${y + T} Z" fill="${C.bg}"/><path d="M${cx + A},${y} L${cx},${y + B} L${cx},${y + B + T} L${cx + A},${y + T} Z" fill="${c}" fill-opacity=".2"/>`);
  d.add(`<path d="${top(y)}" fill="#131317" fill-opacity=".86"/><path d="${top(y)}" fill="${c}" fill-opacity=".13" stroke="${c}" stroke-opacity=".9" stroke-width="1.6" stroke-linejoin="round"${tone ? "" : ' stroke-dasharray="6 5"'}/>`);
  // surface grid
  for (const k of [-.5, 0, .5]) d.add(`<path d="M${cx + k * A - A / 2},${y + k * B + B / 2} L${cx + k * A + A / 2},${y + k * B - B / 2} M${cx + k * A - A / 2},${y - k * B - B / 2} L${cx + k * A + A / 2},${y - k * B + B / 2}" stroke="${c}" stroke-opacity=".16" fill="none"/>`);
  // icon lying on the plate, near the front corner so it stays visible
  d.add(`<g transform="matrix(.9,.45,-.9,.45,${cx},${y + B * .56})">`); d.use(ic, -21, -21, 42, tone ? C[tone + "T"] : C.sub); d.add(`</g></g>`);
});
L.forEach(({ t, s, v, tone }, i) => {
  const y = y0 + i * gap + 22, c = tone ? C[tone] : C.faint;
  d.add(`<path d="M${cx + A + 8},${y} H524" stroke="${c}" stroke-opacity=".6" stroke-width="1.5" stroke-dasharray="2 5" stroke-linecap="round"/><circle cx="528" cy="${y}" r="3.5" fill="${c}"/>`);
  d.text(546, y - 2, t, { size: 17, weight: 600, fill: C.text });
  d.text(546, y + 20, s, { size: 13, fill: C.sub });
  d.text(920, y + 6, v, { size: tone ? 20 : 15, weight: 700, fill: tone ? C[tone + "T"] : C.faint, anchor: "end" });
});
fs.writeFileSync(`${OUT}/stack.svg`, d.svg());
}

// cover
{
const d = new D(1200, 630);
d.text(80, 160, "Measure Before", { size: 72, weight: 700, fill: C.text });
d.text(80, 248, "You Animate", { size: 72, weight: 700, fill: C.accentT });
d.add(`<rect x="80" y="330" width="1040" height="230" rx="18" fill="${C.accent}" fill-opacity="0.06" stroke="${C.accent}" stroke-opacity="0.35" stroke-width="1.5"/>`);
d.text(108, 370, "Profiling a React Native app on a 2017 Galaxy S8+", { size: 22, weight: 600, fill: C.accentT });
[["pulse", "Profiler", "1,095 ms of JS"], ["film-strip", "Frames", "10 → 55 fps"], ["cpu", "CPU", "1.2 → 0.4 s"], ["memory", "RAM", "675 → 612 MB"]].forEach(([ic, a, b], i) => {
  const x = 108 + i * 250;
  d.rect(x, 400, 234, 128, { fill: i === 0 ? C.hi : C.card, stroke: i === 0 ? C.hiLine : C.cardLine, rx: 12 });
  d.use(ic, x + 22, 426, 34, i === 0 ? C.text : C.accentT);
  d.text(x + 68, 454, a, { size: 30, weight: 700, fill: C.text });
  d.text(x + 22, 501, b, { size: 21, fill: C.sub, mono: true });
});
fs.writeFileSync(`${OUT}/cover.svg`, d.svg(false));
}
