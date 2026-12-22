// LinkedIn carousel for "Measure Before You Animate". Numbers are the measurements quoted in the post.
import { build, ic, defs, tape, note, orbit, dots, arrowHead, sticker, phone, bubbleR, coachHead, SANS, MONO, HAND } from "./lib-carousel.mjs";

const pol = (cx, cy, r, deg) => { const a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)].map((n) => n.toFixed(1)).join(","); };
const svg = (s) => `<svg width="868" height="538" viewBox="0 0 904 560">${defs}${s}</svg>`;

// stopwatch: one lap of the dial is 1.5 seconds
const stopwatch = (x, y, rot, r, label, sec, c, sub) => {
  const deg = sec / 1.5 * 360;
  return `<g transform="translate(${x},${y}) rotate(${rot})" filter="url(#sh)">
    <rect x="-17" y="${-r - 48}" width="34" height="42" rx="7" fill="#a1a1aa"/><rect x="-32" y="${-r - 62}" width="64" height="26" rx="9" fill="#d4d4d8"/>
    <g transform="rotate(42)"><rect x="-11" y="${-r - 32}" width="22" height="30" rx="6" fill="#a1a1aa"/></g>
    <circle r="${r}" fill="#3f3f46"/><circle r="${r - 5}" fill="none" stroke="#71717a" stroke-width="3"/><circle r="${r - 18}" fill="url(#paper)"/>
    <path d="M0,0 L${pol(0, 0, r - 26, 0)} A${r - 26},${r - 26} 0 ${deg > 180 ? 1 : 0} 1 ${pol(0, 0, r - 26, deg)} Z" fill="${c}" fill-opacity=".2"/>
    ${Array.from({ length: 30 }, (_, i) => `<path d="M${pol(0, 0, r - 26, i * 12)} L${pol(0, 0, r - (i % 5 ? 36 : 44), i * 12)}" stroke="#18181b" stroke-width="${i % 5 ? 2 : 4}"/>`).join("")}
    <path d="M0,0 L${pol(0, 0, r - 40, deg)}" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle r="11" fill="#18181b"/>
    <g transform="translate(0,${r * .38})"><rect x="-66" y="-31" width="132" height="56" rx="12" fill="#fafafa" stroke="#d4d4d8" stroke-width="2"/><text y="13" text-anchor="middle" ${SANS} font-size="42" font-weight="800" fill="${c}">${label}</text></g>
    ${sub ? `<text y="${r * .38 + 48}" text-anchor="middle" ${MONO} font-size="15" font-weight="600" fill="#52525b">${sub}</text>` : ""}</g>`;
};
// speedometer, 0 to 60 frames a second across 240 degrees
const gauge = (x, y, rot, r, v, c) => {
  const A = (n) => -120 + n / 60 * 240, R = r - 34;
  return `<g transform="translate(${x},${y}) rotate(${rot})" filter="url(#sh)"><circle r="${r}" fill="#3f3f46"/><circle r="${r - 9}" fill="#111114" stroke="#71717a" stroke-width="2"/>
    <path d="M${pol(0, 0, R, -120)} A${R},${R} 0 1 1 ${pol(0, 0, R, 120)}" fill="none" stroke="#2e2e34" stroke-width="16" stroke-linecap="round"/>
    <path d="M${pol(0, 0, R, -120)} A${R},${R} 0 ${A(v) + 120 > 180 ? 1 : 0} 1 ${pol(0, 0, R, A(v))}" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round"/>
    ${[0, 20, 40, 60].map((n) => { const [a, b] = pol(0, 0, R - 34, A(n)).split(","); return `<text x="${a}" y="${+b + 7}" text-anchor="middle" ${MONO} font-size="${r > 150 ? 21 : 17}" fill="#a1a1aa">${n}</text>`; }).join("")}
    <path d="M0,0 L${pol(0, 0, R - 14, A(v))}" stroke="#f4f4f5" stroke-width="8" stroke-linecap="round"/><circle r="15" fill="#f4f4f5"/>
    <text y="${r * .5}" text-anchor="middle" ${SANS} font-size="${r * .36}" font-weight="800" fill="${c}">${v}</text>
    <text y="${r * .5 + 25}" text-anchor="middle" ${MONO} font-size="${r > 150 ? 18 : 15}" fill="#a1a1aa">frames / s</text></g>`;
};
// polaroid of a suspect, crossed out
const suspect = (x, y, rot, icon, name) => `<g transform="translate(${x},${y}) rotate(${rot})" filter="url(#sh2)"><rect width="172" height="206" rx="6" fill="#fafafa"/><rect x="13" y="13" width="146" height="134" fill="#27272a"/>${ic(icon, 46, 40, 80, "#d4d4d8")}
  <text x="86" y="186" text-anchor="middle" ${HAND} font-size="33" fill="#18181b">${name}</text><path d="M26,26 L146,134 M146,26 L26,134" stroke="#e11d48" stroke-width="10" stroke-linecap="round" opacity=".92"/></g>`;
const bubbleL = (y, lines, fill = "#1c1c21") => { const h = lines.length * 28 + 26; return `<rect y="${y}" width="206" height="${h}" rx="20" fill="${fill}" stroke="#2e2e34" stroke-width="2"/>` + lines.map((l, i) => `<text x="18" y="${y + 38 + i * 28}" ${SANS} font-size="20" font-weight="600" fill="#e4e4e7">${l}</text>`).join(""); };
const day = (y, t) => `<text x="126" y="${y}" text-anchor="middle" ${MONO} font-size="16" fill="#71717a">${t}</text>`;

const slides = [
  {
    tag: "The slowdown", h1: "I gave my app", band: "a new look.",
    cap: `Then every tap <em>started to drag.</em>`,
    vis: svg(`${orbit(452, 290, 262)}
      ${phone(90, 26, -5, 490, `${coachHead}${day(52, "the oldest message")}${bubbleR(68, ["hi coach!"])}${bubbleL(138, ["Hi! What's", "your goal?"])}${bubbleR(236, ["get stronger"])}${bubbleL(306, ["Let's start."])}`)}
      ${dots("M420,250 C450,210 480,205 520,222")}${arrowHead(520, 222, 28)}
      ${stopwatch(680, 300, 6, 172, "1.3 s", 1.3, "#e11d48", "to open chat")}
      ${sticker(350, 70, 8, "new look!")}${tape(150, 36, -34, 120)}
      ${note(395, 535, -4, "and it opened at the top!", { d: "M405,496 C392,470 384,440 372,420", x: 372, y: 420, r: -118 })}`),
  },
  {
    tag: "The glass", h1: "Frosted glass:", band: "10 frames a second.",
    cap: `Blurred on the CPU, <em>before every frame.</em>`,
    vis: svg(`${orbit(452, 290, 262)}
      ${gauge(270, 292, -4, 214, 10, "#fb7185")}
      ${gauge(712, 330, 5, 148, 55, "#4ade80")}
      ${dots("M500,220 C540,170 590,160 640,176")}${arrowHead(640, 176, 24)}
      ${sticker(150, 80, -8, "with the blur", { fill: "#fb7185" })}${sticker(740, 168, 6, "blur removed", { fill: "#4ade80" })}
      ${note(500, 535, -4, "60 is smooth", { d: "M690,512 C740,500 800,480 812,430", x: 812, y: 430, r: -80 })}`),
  },
  {
    tag: "The culprit", h1: "Every tap drew", band: "the screen 3 times.",
    cap: `Old data, loops, a missing library? <em>All innocent.</em>`,
    vis: svg(`${orbit(452, 290, 262)}
      <path d="M130,80 L330,110 L200,320 L560,210" fill="none" stroke="#e11d48" stroke-width="4" opacity=".8"/>
      ${suspect(44, 62, -6, "database", "old data?")}${suspect(244, 90, 5, "infinity", "loops?")}${suspect(116, 310, -3, "puzzle-piece", "a library?")}
      ${[0, 1, 2].map((i) => `<g transform="translate(${510 + i * 62},${22 + i * 44}) rotate(3)" filter="url(#sh)"><rect width="230" height="384" rx="36" fill="url(#phone)" stroke="${i === 2 ? "#818cf8" : "#52525b"}" stroke-width="3"/><rect x="12" y="12" width="206" height="360" rx="26" fill="#0e0e10"/>
        <rect x="28" y="${40}" width="130" height="40" rx="14" fill="#1c1c21" stroke="#2e2e34" stroke-width="2"/><rect x="72" y="94" width="130" height="40" rx="14" fill="#6366f1"/><rect x="28" y="148" width="150" height="58" rx="14" fill="#1c1c21" stroke="#2e2e34" stroke-width="2"/><rect x="92" y="220" width="110" height="40" rx="14" fill="#6366f1"/><rect x="28" y="274" width="126" height="40" rx="14" fill="#1c1c21" stroke="#2e2e34" stroke-width="2"/>
        <text x="${i === 2 ? 30 : 28}" y="354" ${SANS} font-size="30" font-weight="800" fill="${i === 2 ? "#a5b4fc" : "#a1a1aa"}">${i + 1}</text></g>`).join("")}
      ${sticker(800, 92, 8, "found it")}${tape(130, 66, -8, 100)}${tape(336, 92, 6, 100)}${tape(200, 312, -4, 100)}
      ${note(330, 530, -5, "one tap, three draws", { d: "M560,480 C590,462 600,450 622,436", x: 622, y: 436, r: -28 })}`),
  },
  {
    tag: "The result", h1: "1.3 s to 0.4 s.", band: "Same 2017 phone.",
    cap: `The full story <em>is on my blog →</em>`,
    vis: svg(`${orbit(452, 290, 262)}
      ${stopwatch(230, 270, -6, 172, "0.4 s", 0.42, "#16a34a", "to open chat")}
      ${dots("M420,230 C460,190 500,190 545,214")}${arrowHead(545, 214, 30)}
      ${phone(570, 26, 4, 490, `${coachHead}${bubbleL(36, ["How did leg", "day go?"])}${bubbleR(134, ["new record!"])}${bubbleL(204, ["Love it. Rest", "up tomorrow."])}${day(326, "the latest message")}`)}
      <g transform="translate(838,72) rotate(10)" filter="url(#sh2)"><circle r="54" fill="#fff"/><circle r="45" fill="#16a34a"/>${ic("check", -23, -23, 46, "#fff")}</g>
      ${sticker(300, 498, -4, "5 screens in less memory than 1", { fill: "#4ade80", w: 440 })}${tape(690, 30, 3, 130)}
      ${note(338, 54, -4, "about 3x faster", { d: "M400,76 C390,100 382,112 366,128", x: 366, y: 128, r: 135 })}`),
  },
];

build(process.argv[2], "Measure before you animate", slides);
