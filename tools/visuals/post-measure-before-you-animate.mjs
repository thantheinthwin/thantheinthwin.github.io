// Pictures for "Measure Before You Animate". Numbers are the measurements quoted in the post.
import fs from "node:fs";
import { D, C } from "./lib-d.mjs";
import { iso, head, mid, table, licence, LINE, DET, BODY, DECK } from "./lib-iso.mjs";
const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const save = (n, d, frame = true) => fs.writeFileSync(`${OUT}/${n}.svg`, d.svg(frame));
const saveIso = (n, d, isoGlow = true) => fs.writeFileSync(`${OUT}/${n}.svg`, licence(d, d.svg(), isoGlow));

const css=(d,s)=>d.add(`<style>${s} @media (prefers-reduced-motion:reduce){.m{animation:none!important}}</style>`);
// standing phone; draw(sw,sh) returns the screen's contents
const phone=(d,cx,top,w,h,c,id,draw)=>{const dp=14,K=iso(d,cx-(w-dp)/2*.866,top+h);K.plate(w,dp,c,16);K.box(0,0,0,w,dp,h,{line:"#8a8a94"});
  const sw=w-14,sh=h-14;K.G(K.FRONT(0,dp,h),`<clipPath id="${id}"><rect width="${sw}" height="${sh}" rx="9"/></clipPath><g transform="translate(7 7)"><rect width="${sw}" height="${sh}" rx="9" fill="#09090b" stroke="${c}" stroke-width="1.4"/><g clip-path="url(#${id})">${draw(sw,sh)}</g></g>`);};

{ // blur: the same scroll at the measured frame rates
  const d=new D(760,800); head(d,"The same scroll, with and without the blur","Both phones scroll at the same speed. Watch how they move.");
  css(d,`.s{animation:s 2s infinite}.r{animation-timing-function:steps(20,end)}.g{animation-timing-function:linear}@keyframes s{to{transform:translateY(-240px)}}`);
  [["Choppy","With the blur","about 10 frames a second","red","r"],["Smooth","Without the blur","about 55 frames a second","green","g"]].forEach(([big,t,l,tone,k],q)=>{
    const cx=200+q*360,c=C[tone],hi=C[tone+"T"];
    phone(d,cx,112,176,316,c,"b"+q,(sw)=>{let s="";for(let i=0;i<10;i++){const y=8+i*60,v=i%4;s+=`<g transform="translate(9 ${y})"><rect width="${sw-18}" height="50" rx="8" fill="${c}" fill-opacity="${v===1?.34:.13}" stroke="${c}" stroke-opacity=".6"/><circle cx="24" cy="25" r="12" fill="${c}" fill-opacity=".7"/><rect x="46" y="14" width="${[78,56,86,64][v]}" height="8" rx="4" fill="${hi}" fill-opacity=".85"/><rect x="46" y="29" width="${[50,72,42,60][v]}" height="7" rx="3.5" fill="${hi}" fill-opacity=".4"/></g>`;}return `<g class="m s ${k}">${s}</g>`;});
    mid(d,cx,582,big,{size:26,weight:700,fill:hi});mid(d,cx,609,t,{size:19,weight:600,fill:C.text});mid(d,cx,633,l,{size:17});});
  [["Typical frame","93–101 ms","17–19 ms"],["Worst frames","200–250 ms","48–81 ms"],["Janky frames","100%","51–61%"]].forEach(([l,a,b],i)=>table(d,680+i*34,l,a,b));
  d.text(36,782,"Typical: median. Worst: 99th percentile. The blur ran on the CPU; GPU not measured.",{size:16,fill:C.faint});
  saveIso("blur",d);
}

{ // gap: one tap, three versions. 7 s loop = about 8x slower than life; pct(ms after tap)
  const d=new D(760,628),p=ms=>+(4+ms*.11).toFixed(1); head(d,"One tap, three versions","Tapping the right-hand tab, slowed down about 8 times.");
  const kf=(n,show,at)=>`@keyframes ${n}{0%,${at}%{opacity:${1-show}}${at+.1}%,96%{opacity:${show}}100%{opacity:${1-show}}}`;
  css(d,`.m{animation-duration:7s;animation-iteration-count:infinite;animation-timing-function:linear}
   .tap{animation-name:tap}@keyframes tap{0%,3%{opacity:0;transform:scale(1.5)}4%,9%{opacity:1;transform:scale(1)}16%,100%{opacity:0;transform:scale(1)}}
   ${[340,570,340].map((t,i)=>`.o${i}{animation-name:o${i}}.n${i}{animation-name:n${i}}${kf("o"+i,0,p(t))}${kf("n"+i,1,p(t))}`).join("")}
   .h0{animation-name:h0}.h1{animation-name:h1}.h2{animation-name:h2}.f{animation-name:f}
   @keyframes h0{0%,4%{transform:translateX(0)}${p(40)}%,${p(340)}%{transform:translateX(34px)}${p(340)+.1}%,96%{transform:translateX(84px)}100%{transform:translateX(0)}}
   @keyframes h1{0%,4%{transform:translateX(0)}${p(220)}%,96%{transform:translateX(84px)}100%{transform:translateX(0)}}
   @keyframes h2{0%,${p(340)}%{transform:translateX(0)}${p(340)+.1}%,96%{transform:translateX(84px)}100%{transform:translateX(0)}}
   @keyframes f{0%,4%{opacity:0}${p(70)}%,96%{opacity:1}100%{opacity:0}}`);
  // still = the telling moment of each version
  [["Stuck halfway","The highlight glides,","then freezes and jumps","glide: 220 ms","red",34,0],["Screen comes late","The glide is smooth, but","the screen waits for it","screen: 230 ms later","amber",84,0],["Feels instant","The tab lights up, then","both change together","light-up: 70 ms","green",84,1]].forEach(([big,a,b,tm,tone,hx,nw],q)=>{
    const cx=134+q*246,c=C[tone],hi=C[tone+"T"];
    phone(d,cx,116,146,262,c,"p"+q,(sw,sh)=>{const by=sh-42;
      const old=[0,1,2,3].map(i=>`<rect x="9" y="${10+i*48}" width="${sw-18}" height="39" rx="7" fill="#1d1d22" stroke="#4a4a53"/><rect x="20" y="${25+i*48}" width="${[70,52,78,60][i]}" height="8" rx="4" fill="#5b5b64"/>`).join("");
      const nu=[[9,78],[43,80],[9,62],[53,70],[9,84]].map(([x,w],i)=>`<rect x="${x}" y="${10+i*39}" width="${w}" height="30" rx="10" fill="${c}" fill-opacity="${x>9?.6:.25}" stroke="${c}"/>`).join("");
      return `<g class="m o${q}" opacity="${1-nw}">${old}</g><g class="m n${q}" opacity="${nw}">${nu}</g><rect y="${by}" width="${sw}" height="42" fill="#141417"/><path d="M0,${by} H${sw}" stroke="#4a4a53"/>`+
      (q===2?`<rect class="m f" x="90" y="${by+5}" width="36" height="32" rx="9" fill="${c}" fill-opacity=".35"/>`:"")+
      `<g class="m h${q}" style="transform:translateX(${hx}px)"><rect x="6" y="${by+5}" width="36" height="32" rx="9" fill="${c}" fill-opacity=".75" stroke="${hi}"/></g>`+
      [24,66,108].map(x=>`<circle cx="${x}" cy="${by+21}" r="6" fill="none" stroke="#f4f4f5" stroke-width="2"/>`).join("")+
      `<g transform="translate(108 ${by+21})"><circle class="m tap" r="19" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="2" opacity="0"/></g>`;});
    mid(d,cx,504,big,{size:21,weight:700,fill:hi});mid(d,cx,530,a,{size:16.5,fill:C.text});mid(d,cx,551,b,{size:16.5,fill:C.text});mid(d,cx,575,tm,{size:16});});
  mid(d,380,610,"While screens switch, the phone draws nothing for 220–280 ms.",{size:16,fill:C.faint});
  saveIso("frame-gap",d);
}

{ // results: timers
  const d=new D(760,590); head(d,"From tap to chat","How long the chat took to appear, on a 2017 phone.");
  [["Original app","1.3s","about 1.3 s, oldest message first","red"],["Final build","0.4s","0.35–0.49 s, latest message","green"]].forEach(([t,v,sub,tone],q)=>{
    const cx=196+q*368,c=C[tone],hi=C[tone+"T"],w=190,dp=92,h=96,K=iso(d,cx-(w-dp)/2*.866,216); K.plate(w,dp,c,12); K.box(0,0,0,w,dp,h);
    K.G(K.TOP(0,0,h),`<rect x="6" y="6" width="${w-12}" height="${dp-12}" rx="4" fill="none" stroke="${DET}"/>`+Array.from({length:16},(_,i)=>`<path d="M${18+i*5},16 V38" stroke="${DET}"/>`).join(""));
    [0,1,2].forEach(i=>K.box(22+i*52,50,h,40,26,i===2?5:9,i===2?{lit:c,o:.55,cls:"o"}:{}));
    K.G(K.FRONT(0,dp,h),`<rect x="12" y="12" width="${w-24}" height="${h-24}" rx="6" fill="#09090b" stroke="${c}" stroke-width="1.6"/><rect class="o" x="12" y="12" width="${w-24}" height="${h-24}" rx="6" fill="${c}" fill-opacity=".14"/><text x="${w/2}" y="66" text-anchor="middle" font-size="52" font-weight="700" fill="${hi}" font-family="ui-monospace, Menlo, monospace">${v}</text>`);
    K.G(K.SIDE(w,dp,h),Array.from({length:12},(_,i)=>`<path d="M${18+i*5},22 V74" stroke="${DET}"/>`).join(""));
    mid(d,cx,404,t,{size:19,weight:600,fill:C.text}); mid(d,cx,429,sub,{size:16});
  });
  [["JavaScript work","1.13–1.31 s","0.31–0.49 s"],["Worst frames","0.40–0.85 s","0.04–0.15 s"],["UI thread at idle, per 8 s","5.7 s","1.3 s"]].forEach(([l,a,b],i)=>{const y=482+i*34;d.line(36,y-23,724,y-23,"#26262b");d.text(36,y,l,{size:18,weight:600,fill:C.text});d.text(470,y,a,{size:18,weight:600,fill:C.redT,anchor:"end"});d.text(505,y,"→",{size:18,fill:C.faint,anchor:"middle"});d.text(724,y,b,{size:18,weight:600,fill:C.greenT,anchor:"end"});});
  saveIso("results",d);
}

{ // suspects: control board, one key per suspect
  const d=new D(760,624); head(d,"Eight suspects, tested one by one","Each key is a suspect. Its colour is the verdict.");
  const rows=[["Old data?","ruled out","red"],["Rebuilding?","yes","green"],["Always drawing?","likely","amber"],["Loops in the code?","ruled out","red"],["Keep screens alive","not enough","amber"],["Profile the code","a clue","accent"],["Swap the component","dead end","red"],["Log every draw","found it","green"]];
  const ev=["correct, but the chat opened at the top", "about 1,300 views built for the chat", "310 frames in 5 s, only with a pulsing dot", "JavaScript nearly silent at idle", "no flash, but the chat still took 1.1 s", "updating the views took 300–400 ms", "1,095 → 1,059 ms: barely moved", "each switch drew the screen 3 times"];
  const icons=["database","arrows-clockwise","pulse","infinity","stack","gauge","swap","repeat"];
  const w=132,dp=236; // long side runs down-left
  const kx=Math.cos(Math.PI/6); const B=iso(d,36+(dp+10)*kx,250); B.plate(w,dp,null,10); B.box(0,0,0,w,dp,20);
  B.G(B.TOP(0,0,20),`<rect x="5" y="5" width="${w-10}" height="${dp-10}" rx="5" fill="none" stroke="${DET}"/>`);
  rows.forEach(([,,tone],i)=>{const c=C[tone],col=i%2,r=(i-col)/2,x=14+col*56,y=16+r*54,win=i===7;B.box(x,y,20,48,46,win?16:10,{lit:c,o:win?.6:.32,cls:win?"o":undefined});
    const z=20+(win?16:10); d.icons.add(icons[i]); B.G(B.TOP(x,y,z),`<use href="#i-${icons[i]}" x="10" y="9" width="28" height="28" color="#ffffff"/>`);});
  rows.forEach(([t,v,tone],i)=>{const y=136+i*62;d.use(icons[i],389,y-17,22,C[tone+"T"]);d.text(420,y,t,{size:18,weight:600,fill:C.text});d.text(728,y,v,{size:17,weight:600,fill:C[tone+"T"],anchor:"end"});d.text(420,y+23,ev[i],{size:16});if(i<7)d.line(388,y+37,728,y+37,"#26262b");});
  saveIso("suspects",d);
}

const TOWER_STYLE=`<style>
  .p{animation:float 6s ease-in-out infinite}
  .g{opacity:0;animation:pass 6s ease-in-out infinite}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  @keyframes pass{0%,24%,100%{opacity:0}9%,14%{opacity:1}}
  @media (prefers-reduced-motion:reduce){.p,.g{animation:none}}
</style>`;
// isometric box: top-face centre (cx,y), half-width A, half-depth B, height H
const tower=(d,cx,y,A,B,H,c,{ghost=false,delay=null,glow=true}={})=>{
  const top=`M${cx},${y-B} L${cx+A},${y} L${cx},${y+B} L${cx-A},${y} Z`;
  if(ghost) return d.add(`<path d="${top}" fill="none" stroke="#4a4a52" stroke-width="1.4" stroke-dasharray="5 5"/>`);
  const l=`M${cx-A},${y} L${cx},${y+B} V${y+B+H} L${cx-A},${y+H} Z`, r=`M${cx+A},${y} L${cx},${y+B} V${y+B+H} L${cx+A},${y+H} Z`;
  d.add(`<path d="${l}" fill="${C.bg}"/><path d="${l}" fill="${c}" fill-opacity=".4"/><path d="${r}" fill="${C.bg}"/><path d="${r}" fill="${c}" fill-opacity=".22"/>`);
  d.add(`<path d="${top}" fill="#131317"/><path d="${top}" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-opacity=".9" stroke-width="1.5" stroke-linejoin="round"/>`);
  if(delay!==null&&glow) d.add(`<path class="g" style="animation-delay:${delay}s" d="${top}" fill="${c}" fill-opacity=".45"/>`);
};
{ // cpu
  const d=new D(760,618); d.add(TOWER_STYLE);
  d.text(36,52,"CPU time after switching to each screen",{size:24,weight:700,fill:C.text});
  d.text(36,82,"First 3 seconds. Left tower: original app. Right: final build.",{size:17,fill:C.sub});
  const tabs=[["Screen 1",590,435,1430,1540],["Screen 2",610,350,1510,1655],["Screen 3",1220,400,2205,1355],["Screen 4",850,675,975,610],["Screen 5",940,310,1300,490]];
  const S=340/3425,base=480,A=29,B=14.5;
  tabs.forEach(([t,jo,jf,uo,uf],i)=>{ const x=92+i*144;
    [[x-31,jo,uo],[x+31,jf,uf]].forEach(([cx,j,u],k)=>{ const hu=u*S,hj=j*S,dl=(i*.5+k*.25).toFixed(2);
      if(k===0)d.add('<g opacity=".62">');else d.add("<g>");
      tower(d,cx,base-hu,A,B,hu,C.amber);
      tower(d,cx,base-hu-hj,A,B,hj,C.accent,{delay:dl});
      d.add("</g>");
      d.text(cx,base-hu-hj-B-10,((j+u)/1000).toFixed(1)+" s",{size:17,weight:700,fill:k?C.text:C.faint,anchor:"middle"});
    });
    d.text(x,base+48,t,{size:19,weight:600,fill:C.text,anchor:"middle"}); if(i===2)d.text(x,base+70,"the chat",{size:16,fill:C.sub,anchor:"middle"});
  });
  d.rect(36,573,16,16,{fill:C.accent,stroke:C.accent,rx:4,extra:' fill-opacity=".4"'});d.text(62,587,"JavaScript",{size:17});
  d.rect(172,573,16,16,{fill:C.amber,stroke:C.amber,rx:4,extra:' fill-opacity=".4"'});d.text(198,587,"UI thread",{size:17});
  d.text(724,587,"Midpoint of each measured range",{size:16,fill:C.faint,anchor:"end"});
  saveIso("cpu",d,false);
}

{ // memory: server racks, one unit per screen kept alive
  const d=new D(760,600);
  d.add(`<style>
  .l{animation:k 2.6s steps(1,end) infinite}
  .o{animation:o 4s ease-in-out infinite}
  .f{animation:r 5s linear infinite}
  @keyframes k{0%,100%{opacity:1}40%{opacity:.2}55%{opacity:1}72%{opacity:.2}84%{opacity:1}}
  @keyframes o{0%,100%{opacity:1}50%{opacity:.7}}
  @keyframes r{to{transform:rotate(360deg)}}
  @media (prefers-reduced-motion:reduce){.l,.o,.f{animation:none}}
</style>`);
  d.text(36,52,"Five screens alive, in less memory than one",{size:24,weight:700,fill:C.text});
  d.text(36,82,"Lit units are screens kept alive. Each side light is about 25 MB.",{size:17,fill:C.sub});
  const w=132,dp=78,h=232,U=37;
  [["Original app","668–681 MB",27,[2],"red"],["First try","714 MB",29,[0,1,2,3,4],"amber"],["Final build","612 MB",24,[0,1,2,3,4],"green"]].forEach(([t,mb,n,alive,tone],q)=>{
    const cx=134+q*246,K=iso(d,cx-(w-dp)/2*Math.cos(Math.PI/6),362),c=C[tone],hi=C[tone+"T"];
    const R=(rw,rh,fill)=>`<rect width="${rw}" height="${rh}" fill="${fill}" stroke="${LINE}"/>`;
    const G=(m,s)=>d.add(`<g transform="${m}">${s}</g>`);
    const box=(x,y,z,W,Dp,H)=>{G(K.SIDE(x+W,y+Dp,z+H),R(Dp,H,BODY));G(K.FRONT(x,y+Dp,z+H),R(W,H,BODY));G(K.TOP(x,y,z+H),R(W,Dp,DECK));};
    const m=9; box(-m,-m,-6,w+2*m,dp+2*m,6);
    G(K.TOP(-m,-m,0),[4,2.5,1].map(e=>`<rect x="${m-e}" y="${m-e}" width="${w+2*e}" height="${dp+2*e}" fill="${c}" fill-opacity=".1"/>`).join(""));
    box(0,0,0,w,dp,h);
    let s=`<rect x="4" y="4" width="${w-8}" height="${dp-8}" rx="4" fill="none" stroke="${DET}"/>`;
    for(const fx of [38,w-38]) s+=`<circle cx="${fx}" cy="${dp/2}" r="23" fill="#0b0b0d" stroke="${LINE}"/><circle cx="${fx}" cy="${dp/2}" r="16" fill="none" stroke="${DET}"/><g transform="translate(${fx},${dp/2})"><g class="f"><path d="M0,-21 V21 M-18.2,-10.5 L18.2,10.5 M-18.2,10.5 L18.2,-10.5" stroke="${LINE}" stroke-width=".9"/></g></g><circle cx="${fx}" cy="${dp/2}" r="4.5" fill="${DECK}" stroke="${LINE}"/>`;
    G(K.TOP(0,0,h),s);
    s=`<rect x="10" y="7" width="${w-20}" height="24" rx="2.5" fill="#09090b" stroke="${LINE}"/><text x="17" y="24.5" font-size="15" font-weight="700" fill="${hi}" font-family="ui-monospace, Menlo, monospace">UP ${alive.length}/5</text>`;
    for(let i=0;i<9;i++) s+=`<path d="M${(w-44+i*3.4).toFixed(1)},12 V26" stroke="${DET}"/>`;
    for(let y=42;y<h-4;y+=9) s+=`<circle cx="4" cy="${y}" r="1" fill="${LINE}"/><circle cx="${w-4}" cy="${y}" r="1" fill="${LINE}"/>`;
    for(let k=0;k<5;k++){ const y=37+k*(U+1.5),on=alive.includes(k),uw=w-16;
      if(on) s+=[3,1.5].map(e=>`<rect x="${8-e}" y="${y-e}" width="${uw+2*e}" height="${U-2+2*e}" rx="${3+e}" fill="${c}" fill-opacity=".1"/>`).join("");
      s+=`<rect x="8" y="${y}" width="${uw}" height="${U-2}" rx="3" fill="#0d0d10" stroke="${on?c:DET}" stroke-width="${on?1.5:1}"/>`;
      if(on) s+=`<rect class="o" style="animation-delay:-${(k*.8).toFixed(1)}s" x="8" y="${y}" width="${uw}" height="${U-2}" rx="3" fill="${c}" fill-opacity=".3"/>`;
      s+=`<text x="14" y="${y+22.5}" font-size="15" font-weight="700" fill="${on?"#fff":"#63636b"}">Screen ${k+1}</text>`;
      for(let v=0;v<2;v++)for(let u=0;u<2;u++) s+=`<rect x="${86+u*9.5}" y="${y+6+v*12}" width="7.5" height="10" rx="1" fill="${on?c:"none"}" fill-opacity=".35" stroke="${on?hi:DET}" stroke-width=".9"/>`;
      for(let v=0;v<2;v++) s+=`<circle${on?` class="l" style="animation-delay:-${((k*.6+v*1.2+q*.5)%2.6).toFixed(1)}s"`:""} cx="${w-18}" cy="${y+11.5+v*12}" r="2.9" fill="${on?hi:"#26262b"}"/>`;
    }
    G(K.FRONT(0,dp,h),s);
    s=`<rect x="5" y="6" width="${dp-10}" height="${h-12}" rx="3" fill="none" stroke="${DET}"/>`;
    for(let i=0;i<30;i++) s+=`<rect x="20" y="${h-17-i*7}" width="${dp-40}" height="4.6" rx="1" fill="${i<n?c:"#26262b"}"/>`;
    for(let y=16;y<h-12;y+=5) s+=`<path d="M10,${y} H15 M${dp-15},${y} H${dp-10}" stroke="${DET}"/>`;
    G(K.SIDE(w,dp,h),s);
    d.text(cx,514,mb,{size:25,weight:700,fill:hi,anchor:"middle"});
    d.text(cx,543,t,{size:19,weight:600,fill:C.text,anchor:"middle"});
    d.text(cx,569,alive.length===1?"1 screen alive":"5 screens alive",{size:17,fill:C.sub,anchor:"middle"});
  });
  saveIso("memory",d);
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
</style>`);
d.text(40, 50, "Where the time goes, layer by layer", { size: 18, weight: 700, fill: C.text });
d.text(40, 73, "CPU time in the 3 s after opening the chat, original app", { size: 13, fill: C.faint });
const top = (y) => `M${cx},${y - B} L${cx + A},${y} L${cx},${y + B} L${cx - A},${y} Z`;
[...L.keys()].reverse().forEach((i) => {
  const { ic, tone } = L[i], y = y0 + i * gap + 22, c = tone ? C[tone] : C.faint, dl = `animation-delay:${(i * 0.7).toFixed(1)}s`;
  d.add(`<g class="p" style="${dl}">`);
  // soft light around the plate: stacked outlines that thin out, no blur filter
  d.add(`<g class="g" style="${dl}">` + [36, 30, 24, 18, 12, 6].map((w) => `<path d="${top(y)}" fill="none" stroke="${c}" stroke-opacity=".07" stroke-width="${w}" stroke-linejoin="round"/>`).join("") + `</g>`);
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
