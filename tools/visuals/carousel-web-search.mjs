// LinkedIn carousel for "Web Search for My AI Coach": 1080×1350 slides → HTML → PNGs + PDF.
import { build, ic, defs, tape, note, orbit, dots, arrowHead, sticker, phone, bubbleR, coachHead, SANS, MONO, SERIF } from "./lib-carousel.mjs";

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

build(process.argv[2], "Web search for my AI coach", slides);
