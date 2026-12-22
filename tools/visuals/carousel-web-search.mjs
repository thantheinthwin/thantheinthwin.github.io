// LinkedIn carousel for "Web Search for My AI Coach": 1080×1350 slides → HTML → PNGs + PDF.
import fs from "node:fs";
const OUT = process.argv[2];
const ICONS = new URL("./node_modules/@phosphor-icons/core/assets/regular/", import.meta.url);
const icon = (name, size = 40, color = "currentColor") =>
  fs.readFileSync(new URL(name + ".svg", ICONS), "utf8")
    .replace("<svg ", `<svg width="${size}" height="${size}" style="color:${color};flex:none" `);

const SERIES = "Web search for my AI coach";
// ---- illustration helpers (inline SVG scenes, 904×560) ----
const ic = (name, x, y, s, color) =>
  icon(name, s, color).replace("<svg ", `<svg x="${x}" y="${y}" `);
const SANS = `font-family="Inter"`, MONO = `font-family="JetBrains Mono"`, SERIF = `font-family="Instrument Serif" font-style="italic"`;
const defs = `<defs>
  <filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="22" stdDeviation="20" flood-color="#000" flood-opacity=".55"/></filter>
  <filter id="sh2" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#000" flood-opacity=".45"/></filter>
  <linearGradient id="bag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2c27b"/><stop offset=".55" stop-color="#e0843a"/><stop offset="1" stop-color="#b4532a"/></linearGradient>
  <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="phone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a31"/><stop offset="1" stop-color="#16161a"/></linearGradient>
  <linearGradient id="chip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b8ef8"/><stop offset="1" stop-color="#5558e8"/></linearGradient>
  <linearGradient id="key" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7d49a"/><stop offset="1" stop-color="#c98a3a"/></linearGradient>
  <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fafafa"/><stop offset="1" stop-color="#e4e4e7"/></linearGradient>
</defs>`;

const tape = (x, y, rot, w = 120) => `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M${-w/2},-17 l6,5 l-5,6 l6,6 l-5,6 l5,4 L${w/2},17 l-6,-5 l5,-6 l-6,-6 l5,-6 l-5,-4 Z" fill="#efe6cf" fill-opacity=".62"/><path d="M${-w/2+8},-9 H${w/2-8}" stroke="#fff" stroke-opacity=".25" stroke-width="3"/></g>`;
const HAND = `font-family="Caveat" font-weight="700"`;
const note = (x, y, rot, text, arrow) => `<g transform="translate(${x},${y}) rotate(${rot})"><text ${HAND} font-size="40" fill="#f2c27b">${text}</text></g>` +
  (arrow ? `<path d="${arrow.d}" fill="none" stroke="#f2c27b" stroke-width="3.5" stroke-linecap="round"/><path d="M-16,-9 L0,0 L-16,9" transform="translate(${arrow.x},${arrow.y}) rotate(${arrow.r})" fill="none" stroke="#f2c27b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>` : "");
const orbit = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2e2e34" stroke-width="2"/>`;
const dots = (d) => `<path d="${d}" fill="none" stroke="#71717a" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>`;
const arrowHead = (x, y, rot) => `<path d="M-14,-10 L2,0 L-14,10" transform="translate(${x},${y}) rotate(${rot})" fill="none" stroke="#71717a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const sticker = (x, y, rot, text, { fill = "#f2c27b", color = "#18181b", w } = {}) => {
  const W = w || text.length * 13.5 + 36;
  return `<g transform="translate(${x},${y}) rotate(${rot})" filter="url(#sh2)"><rect x="${-W / 2 - 11}" y="-33" width="${W + 22}" height="66" rx="16" fill="#fff"/><rect x="${-W / 2}" y="-22" width="${W}" height="44" rx="8" fill="${fill}"/><text y="7" text-anchor="middle" ${MONO} font-size="21" font-weight="600" fill="${color}">${text}</text></g>`;
};
// phone frame; inner content is drawn in screen coords (0,0 = screen top-left, 252 wide)
const phone = (x, y, rot, h, inner) => `<g transform="translate(${x},${y}) rotate(${rot})" filter="url(#sh)">
  <rect width="290" height="${h}" rx="46" fill="url(#phone)" stroke="#3f3f46" stroke-width="3"/>
  <rect x="14" y="14" width="262" height="${h - 28}" rx="34" fill="#0e0e10"/>
  <rect x="110" y="28" width="70" height="20" rx="10" fill="#1c1c21"/>
  <g transform="translate(19,70)">${inner}</g></g>`;
const bubbleR = (y, lines) => { const h = lines.length * 28 + 26; return `<rect x="34" y="${y}" width="218" height="${h}" rx="20" fill="#6366f1"/>` + lines.map((l, i) => `<text x="50" y="${y + 38 + i * 28}" ${SANS} font-size="20" font-weight="600" fill="#fff">${l}</text>`).join(""); };
const coachHead = `<circle cx="22" cy="0" r="16" fill="url(#chip)"/>${ic("sparkle", 11, -11, 22, "#fff")}<text x="48" y="7" ${MONO} font-size="18" fill="#a1a1aa">coach</text>`;

const slides = [
  {
    tag: "The question", h1: "Two-thirds of a bag.", band: "No answer.", small: true,
    cap: `So I taught my AI coach <em>to search the web.</em>`,
    vis: `<svg width="868" height="538" viewBox="0 0 904 560">${defs}
      ${orbit(452, 300, 262)}
      <!-- chip bag -->
      <g transform="translate(70,70) rotate(-9 140 200)" filter="url(#sh)">
        <path d="M14,34 Q140,14 266,34 L280,366 Q140,392 0,366 Z" fill="url(#bag)"/>
        <path d="M14,34 L22,18 L34,34 L46,18 L58,34 L70,18 L82,34 L94,18 L106,34 L118,18 L130,34 L142,18 L154,34 L166,18 L178,34 L190,18 L202,34 L214,18 L226,34 L238,18 L250,34 L262,18 L266,34 Z" fill="#c2410c"/>
        <path d="M0,366 L10,384 L22,368 L34,386 L46,370 L58,388 L70,372 L82,390 L94,374 L106,390 L118,376 L130,392 L142,378 L154,392 L166,378 L178,392 L190,376 L202,390 L214,374 L226,388 L238,372 L250,386 L262,370 L274,384 L280,366 Z" fill="#9a3412"/>
        <rect x="40" y="40" width="70" height="320" fill="url(#gloss)"/>
        <text x="140" y="150" text-anchor="middle" ${SERIF} font-size="92" fill="#fff">BBQ</text>
        <text x="140" y="190" text-anchor="middle" ${MONO} font-size="20" font-weight="600" fill="#fff" letter-spacing="3">PARTY SIZE</text>
        <ellipse cx="140" cy="270" rx="70" ry="44" fill="#fde7b0" transform="rotate(-12 140 270)"/>
        <ellipse cx="128" cy="262" rx="36" ry="14" fill="#f6c870" transform="rotate(-12 140 270)"/>
        <path d="M4,216 L276,216" stroke="#fff" stroke-width="3" stroke-dasharray="10 9" opacity=".9"/>
      </g>
      ${sticker(250, 82, 8, "⅔ gone")}
      <!-- the missing label -->
      <g transform="translate(270,360) rotate(6)" filter="url(#sh2)">
        <rect width="150" height="110" rx="10" fill="#f4f4f5"/>
        <text x="16" y="30" ${SANS} font-size="17" font-weight="800" fill="#18181b">Nutrition</text>
        <rect x="16" y="44" width="118" height="8" rx="4" fill="#d4d4d8"/><rect x="16" y="62" width="90" height="8" rx="4" fill="#d4d4d8"/><rect x="16" y="80" width="104" height="8" rx="4" fill="#d4d4d8"/>
        <text x="118" y="96" text-anchor="middle" ${SANS} font-size="64" font-weight="800" fill="#fb7185">?</text>
      </g>
      ${dots("M420,250 C470,190 520,200 560,230")}${arrowHead(560, 230, 40)}
      ${phone(580, 40, 4, 480, `
        ${coachHead}
        ${bubbleR(36, ["ate 2/3 of a", "party-size bag", "of BBQ chips"])}
        <rect x="0" y="176" width="200" height="140" rx="20" fill="#1c1c21" stroke="#2e2e34" stroke-width="2"/>
        <text x="20" y="214" ${MONO} font-size="17" fill="#71717a">estimate</text>
        <text x="20" y="282" ${SANS} font-size="58" font-weight="800" fill="#fda4af">? kcal</text>
        <circle cx="26" cy="350" r="7" fill="#52525b"/><circle cx="48" cy="350" r="7" fill="#71717a"/><circle cx="70" cy="350" r="7" fill="#a1a1aa"/>`)}
      ${tape(110, 70, -32, 110)}${tape(735, 44, 6, 120)}${note(400, 548, -5, "no label online?", {d:"M410,512 C380,500 372,486 384,468", x:384, y:468, r:-70})}
    </svg>`,
  },
  {
    tag: "The surprise", h1: "Then the coach", band: "stopped answering.",
    cap: `I used my own key. <em>The search still sent a bill.</em>`,
    vis: `<svg width="868" height="538" viewBox="0 0 904 560">${defs}
      ${orbit(470, 290, 262)}
      <!-- key -->
      <g transform="translate(40,130) rotate(-24 120 60)" filter="url(#sh)">
        <circle cx="62" cy="62" r="62" fill="url(#key)"/><circle cx="50" cy="62" r="20" fill="#0e0e10"/>
        <rect x="112" y="48" width="196" height="28" rx="8" fill="url(#key)"/>
        <rect x="250" y="70" width="22" height="34" rx="4" fill="#c98a3a"/><rect x="280" y="70" width="22" height="24" rx="4" fill="#c98a3a"/>
      </g>
            <g transform="translate(50,290) rotate(-6)" filter="url(#sh2)">
        <path d="M0,10 L20,0 L230,0 L230,62 L20,62 L0,52 Z" fill="#f4f4f5"/><circle cx="18" cy="31" r="6" fill="#0e0e10"/>
        ${ic("check-circle", 36, 14, 34, "#16a34a")}<text x="80" y="40" ${MONO} font-size="20" font-weight="600" fill="#18181b">my own key</text>
      </g>
      ${dots("M250,200 C300,170 340,170 380,190")}${arrowHead(380, 190, 25)}
      <!-- receipt -->
      <g transform="translate(400,20) rotate(4 170 250)" filter="url(#sh)">
        <path d="M0,0 H350 V470 l-17.5,16 l-17.5,-16 l-17.5,16 l-17.5,-16 l-17.5,16 l-17.5,-16 l-17.5,16 l-17.5,-16 l-17.5,16 l-17.5,-16 l-17.5,16 l-17.5,-16 l-17.5,16 l-17.5,-16 l-17.5,16 l-17.5,-16 l-17.5,16 l-17.5,-16 l-17.5,16 l-17.5,-16 l-17.5,16 Z" fill="url(#paper)"/>
        <text x="175" y="56" text-anchor="middle" ${MONO} font-size="24" font-weight="600" fill="#18181b" letter-spacing="4">RECEIPT</text>
        <text x="175" y="86" text-anchor="middle" ${MONO} font-size="16" fill="#71717a">one food question</text>
        <path d="M30,112 H320" stroke="#a1a1aa" stroke-width="2" stroke-dasharray="6 6"/>
        <text x="30" y="160" ${MONO} font-size="22" fill="#18181b">AI model</text><text x="320" y="160" text-anchor="end" ${MONO} font-size="22" font-weight="600" fill="#16a34a">$0.00</text>
        <text x="30" y="188" ${MONO} font-size="16" fill="#71717a">on my own key</text>
        <text x="30" y="246" ${MONO} font-size="22" fill="#18181b">web search</text><text x="320" y="246" text-anchor="end" ${MONO} font-size="22" font-weight="600" fill="#e11d48">$0.20</text>
        <text x="30" y="274" ${MONO} font-size="16" fill="#71717a">on router credits</text>
        <path d="M30,304 H320" stroke="#a1a1aa" stroke-width="2" stroke-dasharray="6 6"/>
        <text x="30" y="350" ${MONO} font-size="24" font-weight="600" fill="#18181b">credits</text><text x="320" y="350" text-anchor="end" ${SANS} font-size="40" font-weight="800" fill="#e11d48">−$0.20</text>
        <g transform="translate(190,428) rotate(-8) scale(.85)">
          <rect x="-138" y="-46" width="276" height="92" rx="12" fill="none" stroke="#e11d48" stroke-width="6"/>
          <text y="2" text-anchor="middle" ${SANS} font-size="44" font-weight="800" fill="#e11d48" letter-spacing="4">402</text>
          <text y="30" text-anchor="middle" ${MONO} font-size="16" font-weight="600" fill="#e11d48" letter-spacing="2">PAYMENT REQUIRED</text>
        </g>
      </g>
      <!-- silent coach -->
      <g transform="translate(60,430)" filter="url(#sh2)">
        <rect width="220" height="86" rx="24" fill="#1c1c21" stroke="#3f3f46" stroke-width="2"/>
        ${coachHead.replace(/cx="22" cy="0"/, 'cx="40" cy="43"').replace('x="11" y="-11"', 'x="29" y="32"').replace('<text x="48" y="7"', '<text x="66" y="50"')}
        <circle cx="150" cy="43" r="6" fill="#52525b"/><circle cx="170" cy="43" r="6" fill="#52525b"/><circle cx="190" cy="43" r="6" fill="#52525b"/>
      </g>
      ${sticker(250, 424, 6, "no reply", { fill: "#fb7185", color: "#18181b" })}
      ${tape(575, 24, -3, 140)}${note(170, 52, -6, "wait… what?", {d:"M330,40 C390,40 400,180 428,234", x:428, y:234, r:62})}
    </svg>`,
  },
  {
    tag: "The fix", h1: "So we built", band: "our own reader.",
    cap: `One that costs nothing <em>and reads the real label.</em>`,
    vis: `<svg width="868" height="538" viewBox="0 0 904 560">${defs}
      ${orbit(452, 290, 262)}
      <!-- back window -->
      <g transform="translate(70,40) rotate(4 230 200)" opacity=".55" filter="url(#sh2)"><rect width="460" height="380" rx="20" fill="#17171b" stroke="#2e2e34" stroke-width="2"/></g>
      <!-- browser -->
      <g transform="translate(30,60) rotate(-3 230 200)" filter="url(#sh)">
        <rect width="470" height="400" rx="20" fill="#f4f4f5"/>
        <path d="M0,20 Q0,0 20,0 H450 Q470,0 470,20 V54 H0 Z" fill="#27272a"/>
        <circle cx="28" cy="27" r="7" fill="#52525b"/><circle cx="50" cy="27" r="7" fill="#52525b"/><circle cx="72" cy="27" r="7" fill="#52525b"/>
        <rect x="100" y="13" width="340" height="28" rx="14" fill="#3f3f46"/><text x="118" y="33" ${MONO} font-size="16" fill="#d4d4d8">maker's page / bbq chips</text>
        <rect x="28" y="80" width="140" height="150" rx="14" fill="url(#bag)"/><text x="98" y="168" text-anchor="middle" ${SERIF} font-size="44" fill="#fff">BBQ</text>
        <rect x="190" y="92" width="240" height="18" rx="9" fill="#27272a"/><rect x="190" y="126" width="200" height="12" rx="6" fill="#d4d4d8"/><rect x="190" y="150" width="220" height="12" rx="6" fill="#d4d4d8"/><rect x="190" y="174" width="150" height="12" rx="6" fill="#d4d4d8"/>
        <rect x="28" y="252" width="414" height="128" rx="12" fill="#fff" stroke="#18181b" stroke-width="3"/>
        <text x="46" y="284" ${SANS} font-size="20" font-weight="800" fill="#18181b">Nutrition · per 100 g</text>
        <rect x="40" y="296" width="390" height="34" rx="6" fill="#e0e7ff"/>
        <text x="46" y="320" ${MONO} font-size="18" font-weight="600" fill="#18181b">Energy</text><text x="424" y="320" text-anchor="end" ${MONO} font-size="18" font-weight="600" fill="#4f46e5">538 kcal</text>
        <text x="46" y="356" ${SANS} font-size="18" fill="#52525b">Protein 7.7 g   Carbs 53.8 g   Fat 34.6 g</text>
      </g>
      <!-- magnifier -->
      <g transform="translate(400,180) rotate(-30)" filter="url(#sh)">
        <rect x="56" y="-12" width="120" height="24" rx="12" fill="#3f3f46"/>
        <circle r="70" fill="#a5b4fc" fill-opacity=".16" stroke="#e4e4e7" stroke-width="12"/>
      </g>
      <!-- cable to coach -->
      <path d="M498,250 C600,250 600,330 690,330" fill="none" stroke="#e4e4e7" stroke-width="8" stroke-linecap="round"/>
      ${sticker(598, 252, -8, "fetch_page", { fill: "#18181b", color: "#a5b4fc", w: 190 })}
      <g transform="translate(690,250)" filter="url(#sh)">
        <rect width="170" height="170" rx="36" fill="url(#chip)"/><rect x="8" y="8" width="154" height="70" rx="28" fill="#fff" opacity=".12"/>
        ${ic("sparkle", 45, 40, 80, "#fff")}
        <text x="85" y="150" text-anchor="middle" ${MONO} font-size="20" font-weight="600" fill="#fff">coach</text>
      </g>
      <!-- no paid extras -->
      <g transform="translate(770,120)" filter="url(#sh2)">
        <circle r="66" fill="#fff"/><circle r="56" fill="#fde7b0"/><text y="22" text-anchor="middle" ${SANS} font-size="64" font-weight="800" fill="#18181b">$</text>
        <circle r="50" fill="none" stroke="#e11d48" stroke-width="10"/><path d="M-35,-35 L35,35" stroke="#e11d48" stroke-width="10" stroke-linecap="round"/>
      </g>
      <text x="770" y="222" text-anchor="middle" ${MONO} font-size="18" fill="#a1a1aa">no paid extras</text>
      ${tape(60, 70, -38, 110)}${tape(490, 52, 32, 110)}${note(540, 540, -4, "reads the real page", {d:"M560,500 C540,470 520,462 492,452", x:492, y:452, r:200})}
    </svg>`,
  },
  {
    tag: "The answer", h1: "538 kcal.", band: "$0 on the router.",
    cap: `The full story and the code <em>are on my blog →</em>`,
    vis: `<svg width="868" height="538" viewBox="0 0 904 560">${defs}
      ${orbit(452, 290, 262)}
      <!-- nutrition label -->
      <g transform="translate(60,24) rotate(-4 200 240)" filter="url(#sh)">
        <rect width="400" height="470" rx="8" fill="#fafafa"/>
        <rect x="16" y="16" width="368" height="438" fill="none" stroke="#18181b" stroke-width="3"/>
        <text x="32" y="74" ${SANS} font-size="44" font-weight="800" fill="#18181b" letter-spacing="-1">Nutrition Facts</text>
        <text x="32" y="106" ${SANS} font-size="20" fill="#3f3f46">BBQ chips · per 100 g</text>
        <rect x="32" y="122" width="336" height="14" fill="#18181b"/>
        <text x="32" y="186" ${SANS} font-size="34" font-weight="800" fill="#18181b">Calories</text><text x="368" y="190" text-anchor="end" ${SANS} font-size="56" font-weight="800" fill="#18181b">538</text>
        <rect x="32" y="210" width="336" height="7" fill="#18181b"/>
        ${[["Protein", "7.7 g"], ["Carbohydrate", "53.8 g"], ["Fat", "34.6 g"]].map(([k, v], i) => `<text x="32" y="${262 + i * 54}" ${SANS} font-size="24" font-weight="700" fill="#18181b">${k}</text><text x="368" y="${262 + i * 54}" text-anchor="end" ${SANS} font-size="24" fill="#18181b">${v}</text><path d="M32,${280 + i * 54} H368" stroke="#18181b" stroke-width="1.5"/>`).join("")}
        <text x="32" y="430" ${MONO} font-size="16" fill="#52525b">read from the maker's page</text>
      </g>
      <!-- verified seal -->
      <g transform="translate(470,48) rotate(10)" filter="url(#sh2)">
        <circle r="70" fill="#fff"/><circle r="58" fill="#16a34a"/><circle r="48" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 5" opacity=".7"/>
        ${ic("check", -28, -28, 56, "#fff")}
      </g>
      ${dots("M470,300 C520,250 560,250 600,270")}${arrowHead(600, 270, 30)}
      ${phone(600, 40, 4, 470, `
        ${coachHead}
        ${bubbleR(36, ["ate 2/3 of a", "party-size bag"])}
        <rect x="0" y="150" width="232" height="190" rx="20" fill="#1c1c21" stroke="#2e2e34" stroke-width="2"/>
        <text x="20" y="186" ${MONO} font-size="17" fill="#71717a">per 100 g</text>
        <text x="20" y="246" ${SANS} font-size="56" font-weight="800" fill="#86efac">538</text>
        <text x="138" y="246" ${SANS} font-size="24" font-weight="700" fill="#86efac">kcal</text>
        ${ic("check-circle", 20, 270, 26, "#86efac")}<text x="54" y="291" ${SANS} font-size="18" font-weight="600" fill="#d4d4d8">from the label</text>
        <rect x="20" y="304" width="74" height="26" rx="13" fill="#6366f1" opacity=".25"/><text x="57" y="323" text-anchor="middle" ${MONO} font-size="16" font-weight="600" fill="#a5b4fc">$0</text>`)}
      ${tape(250, 22, 4, 130)}${note(330, 552, -4, "from the real label!", {d:"M560,520 C590,500 600,480 596,456", x:596, y:456, r:-80})}
    </svg>`,
  },
];

const css = `
:root{--bg:#0e0e10;--dot:#232328;--card:#17171b;--line:#2e2e34;--hi:#1c1c21;--hiLine:#d4d4d8;--text:#f4f4f5;--sub:#a1a1aa;--faint:#71717a;
--accent:#6366f1;--accentT:#a5b4fc;--green:#4ade80;--greenT:#86efac;--red:#fb7185;--redT:#fda4af}
*{box-sizing:border-box;margin:0}
body{background:#000;font-family:Inter,sans-serif;color:var(--text)}
@page{size:1080px 1350px;margin:0}
.slide{width:1080px;height:1350px;position:relative;overflow:hidden;background:var(--bg);
 background-image:radial-gradient(var(--dot) 1.6px,transparent 1.6px);background-size:36px 36px;padding:96px 88px;break-after:page;display:flex;flex-direction:column}
.slide::before{content:"";position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");opacity:.07;mix-blend-mode:overlay;pointer-events:none;z-index:2}
.slide::after{content:"";position:absolute;inset:0;background:radial-gradient(900px 700px at 70% 45%,rgba(99,102,241,.10),transparent 70%);pointer-events:none}
.top{display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace}
.top small{display:block;font-size:20px;letter-spacing:.2em;color:var(--faint);margin-bottom:14px}
.top .idx{font-size:26px;font-weight:600}.top .idx b{color:var(--accentT);margin-right:18px}.top .idx i{color:var(--accent);font-style:normal;margin-left:10px}
.top .count{font-size:26px;color:var(--faint)}.top .count b{color:var(--text)}
h1{margin-top:118px;font-size:112px;line-height:1;font-weight:800;letter-spacing:-.045em}
.small h1{font-size:92px}
.band{display:inline-block;margin:22px 0 0 -14px;padding:6px 34px 20px 30px;background:var(--accent);transform:rotate(-1.2deg);
 clip-path:polygon(0 6%,3% 0,22% 4%,41% 0,63% 5%,82% 1%,100% 4%,98% 30%,100% 58%,99% 100%,78% 96%,55% 100%,33% 95%,12% 100%,1% 96%,2% 62%,0 34%);
 box-shadow:0 18px 40px rgba(0,0,0,.4)}
.band span{font-family:'Instrument Serif',serif;font-style:italic;font-size:124px;line-height:1.05;color:#fff;letter-spacing:-.01em}
.vis{flex:1;padding-top:18px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:40px;position:relative;z-index:1}
.cap{margin-top:22px;font-size:42px;font-weight:600;letter-spacing:-.025em;line-height:1.25;position:relative;z-index:1}
.cap em{font-family:'Instrument Serif',serif;font-weight:400;font-size:50px;color:var(--accentT);letter-spacing:0}
.foot-line{margin-top:44px;font-family:'JetBrains Mono',monospace;font-size:19px;letter-spacing:.18em;color:#52525b;text-transform:uppercase}
.mono{font-family:'JetBrains Mono',monospace}.faint{color:var(--faint)}
.row{display:flex;align-items:center}.col{display:flex;flex-direction:column}.center{justify-content:center}.between{justify-content:space-between}
.stretch{align-items:stretch}.gap16{gap:16px}.gap24{gap:24px}.gap32{gap:32px}.wide{width:100%}
.card{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:30px 34px;box-shadow:0 24px 50px rgba(0,0,0,.45)}
.bubble{display:flex;gap:18px;align-items:flex-start;background:var(--hi);border:2px solid var(--hiLine);border-radius:26px 26px 26px 6px;padding:28px 32px;font-size:32px;line-height:1.3;box-shadow:0 24px 50px rgba(0,0,0,.45)}
.arrow{width:70px;height:2px;background:var(--faint);position:relative}.arrow::after{content:"";position:absolute;right:-2px;top:-8px;border:9px solid transparent;border-left:14px solid var(--faint)}
.big-q{display:flex;flex-direction:column;gap:6px;align-items:flex-start}.big-q span{font-size:22px}.big-q b{font-size:64px;color:var(--redT)}
.steps{display:flex;align-items:center;gap:0}.steps span{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--line);background:var(--card);font:600 24px 'JetBrains Mono'}
.steps span.on{border-color:var(--accent);background:var(--accent)}.steps i{width:34px;height:2px;background:var(--line)}
.list{display:flex;flex-direction:column;gap:18px;width:100%}
.li{display:flex;align-items:center;gap:20px;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:24px 28px;font-size:32px;font-weight:600}
.li span:nth-of-type(2){margin-left:auto;font-size:22px;font-weight:400}
.li.bad{border:2px dashed var(--red);background:rgba(251,113,133,.07)}.li.bad span:nth-of-type(2){color:var(--redT)}
.money{display:flex;flex-direction:column;gap:20px;align-items:flex-start;border-color:rgba(251,113,133,.6)}.money b{font-size:110px;letter-spacing:-.04em;color:var(--redT)}
.pill{font-size:21px;padding:8px 16px;border-radius:999px;border:1.5px solid}.pill.red{color:var(--redT);border-color:rgba(251,113,133,.6);background:rgba(251,113,133,.08)}
.guard{width:100%;display:flex;flex-direction:column;gap:20px;position:relative;border-color:var(--hiLine);background:var(--hi)}.guard>.row b{font-size:36px}
.check{display:flex;align-items:center;gap:18px;font-size:30px;color:var(--sub)}
.stamp{position:absolute;right:40px;top:36px;transform:rotate(8deg);border:5px solid var(--red);color:var(--red);font:800 52px Inter;letter-spacing:.06em;padding:6px 22px;border-radius:10px;opacity:.9}
.term{background:var(--card);border:2px solid var(--line);border-radius:20px;overflow:hidden}.term.on{border-color:var(--hiLine)}
.bar{display:flex;align-items:center;gap:10px;background:#111114;padding:16px 22px;border-bottom:2px solid var(--line)}.bar i{width:14px;height:14px;border-radius:50%;background:#3f3f46}
.bar span{margin-left:auto;font:600 24px 'JetBrains Mono'}.out{display:flex;align-items:center;gap:16px;padding:30px 28px;font-size:32px;font-weight:600}
.out.red{color:var(--redT)}.out.green{color:var(--greenT)}
.keys{display:flex;gap:30px}.key{width:250px;height:230px;border-radius:30px;background:linear-gradient(#202026,#17171b);border:2px solid var(--line);
 box-shadow:0 14px 0 #0a0a0c,0 30px 50px rgba(0,0,0,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;color:var(--accentT);position:relative}
.key span{font-size:26px;color:var(--text)}.key.on{background:linear-gradient(#7174f5,#5558e8);border-color:#8b8ef8;color:#fff;transform:translateY(-6px)}
.key.off{border-color:rgba(251,113,133,.5)}.key.off svg,.key.off span:not(.refused){opacity:.4}.key .refused{font-size:20px;color:var(--redT);margin-top:-8px}.key .x{position:absolute;left:84px;right:84px;top:44px;height:56px}.key .x::before,.key .x::after{content:"";position:absolute;left:50%;top:50%;width:130%;height:7px;background:var(--red);border-radius:6px;transform:translate(-50%,-50%) rotate(40deg)}.key .x::after{transform:translate(-50%,-50%) rotate(-40deg)}
.note{font-size:28px;color:var(--sub)}
.pages{display:flex;gap:26px}.page{width:280px;height:330px;border-radius:20px;background:var(--card);border:2px solid var(--line);padding:34px 28px;display:flex;flex-direction:column;gap:18px;box-shadow:0 24px 50px rgba(0,0,0,.45)}
.page b{font-size:32px}.page span{font-size:22px;margin-top:auto}.page.ok{border-color:rgba(74,222,128,.6)}.page.ok span{color:var(--greenT)}.page.bad{border:2px dashed var(--red);background:rgba(251,113,133,.06);transform:rotate(-2deg)}.page.bad span{color:var(--redT)}
.panel{flex:1;background:var(--card);border:2px solid;border-radius:20px;padding:26px 28px;display:flex;flex-direction:column;gap:16px;min-height:380px}
.panel.red{border-color:rgba(251,113,133,.6)}.panel.green{border-color:rgba(74,222,128,.6)}
.lbl{font-size:26px;font-weight:700}pre{font:24px/1.55 'JetBrains Mono';color:var(--sub);flex:1}
.foot{display:flex;align-items:center;gap:12px;font-size:26px;font-weight:600}.panel.red .foot{color:var(--redT)}.panel.green .foot{color:var(--greenT)}
.label{width:100%;display:flex;flex-direction:column;gap:30px;border-color:rgba(74,222,128,.6)}.label>.row b{font-size:36px}.label .mono{font-size:23px}
.macros{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.macros div{background:var(--hi);border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:6px}
.macros b{font-size:44px;letter-spacing:-.03em}.macros span{font-size:22px;color:var(--sub)}
.url{font-size:30px;color:var(--accentT)}
`;

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Instrument+Serif:ital@0;1&family=Caveat:wght@700&family=JetBrains+Mono:wght@400;600&display=block" rel="stylesheet">
<style>${css}</style></head><body>
${slides.map((s, i) => `<section class="slide${s.small ? " small" : ""}">
  <div class="top"><div><small>INDEX</small><div class="idx"><b>${String(i + 1).padStart(2, "0")}</b>${s.tag}<i>●</i></div></div>
  <div class="count"><b>${String(i + 1).padStart(2, "0")}</b> / ${String(slides.length).padStart(2, "0")}</div></div>
  <h1>${s.h1}</h1>
  <div><div class="band"><span>${s.band}</span></div></div>
  <div class="vis">${s.vis}</div>
  <p class="cap">${s.cap}</p>
  <p class="foot-line">${SERIES} · Thant Hein Thwin</p>
</section>`).join("\n")}
</body></html>`;
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(`${OUT}/carousel.html`, html);
console.log(slides.length, "slides");
