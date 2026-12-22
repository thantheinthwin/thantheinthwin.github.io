// Shared kit for the LinkedIn carousels: drawn objects, tape, stickers, notes, and the 1080x1350 page.
import fs from "node:fs";
const ICONS = new URL("./node_modules/@phosphor-icons/core/assets/regular/", import.meta.url);
export const icon = (name, size = 40, color = "currentColor") =>
  fs.readFileSync(new URL(name + ".svg", ICONS), "utf8")
    .replace("<svg ", `<svg width="${size}" height="${size}" style="color:${color};flex:none" `);

// ---- illustration helpers (inline SVG scenes, 904×560) ----
export const ic = (name, x, y, s, color) =>
  icon(name, s, color).replace("<svg ", `<svg x="${x}" y="${y}" `);
export const SANS = `font-family="Inter"`, MONO = `font-family="JetBrains Mono"`, SERIF = `font-family="Instrument Serif" font-style="italic"`;
export const defs = `<defs>
  <filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="22" stdDeviation="20" flood-color="#000" flood-opacity=".55"/></filter>
  <filter id="sh2" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#000" flood-opacity=".45"/></filter>
  <linearGradient id="bag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2c27b"/><stop offset=".55" stop-color="#e0843a"/><stop offset="1" stop-color="#b4532a"/></linearGradient>
  <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="phone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a31"/><stop offset="1" stop-color="#16161a"/></linearGradient>
  <linearGradient id="chip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b8ef8"/><stop offset="1" stop-color="#5558e8"/></linearGradient>
  <linearGradient id="key" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7d49a"/><stop offset="1" stop-color="#c98a3a"/></linearGradient>
  <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fafafa"/><stop offset="1" stop-color="#e4e4e7"/></linearGradient>
</defs>`;

export const tape = (x, y, rot, w = 120) => `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M${-w/2},-17 l6,5 l-5,6 l6,6 l-5,6 l5,4 L${w/2},17 l-6,-5 l5,-6 l-6,-6 l5,-6 l-5,-4 Z" fill="#efe6cf" fill-opacity=".62"/><path d="M${-w/2+8},-9 H${w/2-8}" stroke="#fff" stroke-opacity=".25" stroke-width="3"/></g>`;
export const HAND = `font-family="Caveat" font-weight="700"`;
export const note = (x, y, rot, text, arrow) => `<g transform="translate(${x},${y}) rotate(${rot})"><text ${HAND} font-size="40" fill="#f2c27b">${text}</text></g>` +
  (arrow ? `<path d="${arrow.d}" fill="none" stroke="#f2c27b" stroke-width="3.5" stroke-linecap="round"/><path d="M-16,-9 L0,0 L-16,9" transform="translate(${arrow.x},${arrow.y}) rotate(${arrow.r})" fill="none" stroke="#f2c27b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>` : "");
export const orbit = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2e2e34" stroke-width="2"/>`;
export const dots = (d) => `<path d="${d}" fill="none" stroke="#71717a" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>`;
export const arrowHead = (x, y, rot) => `<path d="M-14,-10 L2,0 L-14,10" transform="translate(${x},${y}) rotate(${rot})" fill="none" stroke="#71717a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
export const sticker = (x, y, rot, text, { fill = "#f2c27b", color = "#18181b", w } = {}) => {
  const W = w || text.length * 13.5 + 36;
  return `<g transform="translate(${x},${y}) rotate(${rot})" filter="url(#sh2)"><rect x="${-W / 2 - 11}" y="-33" width="${W + 22}" height="66" rx="16" fill="#fff"/><rect x="${-W / 2}" y="-22" width="${W}" height="44" rx="8" fill="${fill}"/><text y="7" text-anchor="middle" ${MONO} font-size="21" font-weight="600" fill="${color}">${text}</text></g>`;
};
// phone frame; inner content is drawn in screen coords (0,0 = screen top-left, 252 wide)
export const phone = (x, y, rot, h, inner) => `<g transform="translate(${x},${y}) rotate(${rot})" filter="url(#sh)">
  <rect width="290" height="${h}" rx="46" fill="url(#phone)" stroke="#3f3f46" stroke-width="3"/>
  <rect x="14" y="14" width="262" height="${h - 28}" rx="34" fill="#0e0e10"/>
  <rect x="110" y="28" width="70" height="20" rx="10" fill="#1c1c21"/>
  <g transform="translate(19,70)">${inner}</g></g>`;
export const bubbleR = (y, lines) => { const h = lines.length * 28 + 26; return `<rect x="34" y="${y}" width="218" height="${h}" rx="20" fill="#6366f1"/>` + lines.map((l, i) => `<text x="50" y="${y + 38 + i * 28}" ${SANS} font-size="20" font-weight="600" fill="#fff">${l}</text>`).join(""); };
export const coachHead = `<circle cx="22" cy="0" r="16" fill="url(#chip)"/>${ic("sparkle", 11, -11, 22, "#fff")}<text x="48" y="7" ${MONO} font-size="18" fill="#a1a1aa">coach</text>`;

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

export const build = (OUT, SERIES, slides) => {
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
};
