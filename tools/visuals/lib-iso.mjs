// Isometric kit in the ISO-GLOW look. Projection from iso-figure / ISO-GLOW (https://isoglow.dev), MIT License,
// Copyright (c) 2026 April Zhu, Tolga Cohce. Plain SVG + CSS, no blur.
import { C } from "./lib-d.mjs";
const co=Math.cos(Math.PI/6),f=n=>+n.toFixed(2);
export const LINE="#5b5b64",DET="#3a3a41",BODY="#141417",DECK="#1b1b1f";
export const iso=(d,OX,OY)=>{
  const V=(x,y,z)=>[(x-y)*co,(x+y)/2-z],P=(x,y,z)=>{const v=V(x,y,z);return[v[0]+OX,v[1]+OY];};
  const pl=(O,U,W)=>`matrix(${[...V(...U),...V(...W),...P(...O)].map(f).join(" ")})`;
  const TOP=(x,y,z)=>pl([x,y,z],[1,0,0],[0,1,0]),FRONT=(x,y,z)=>pl([x,y,z],[1,0,0],[0,0,-1]),SIDE=(x,y,z)=>pl([x,y,z],[0,-1,0],[0,0,-1]);
  const G=(m,s)=>d.add(`<g transform="${m}">${s}</g>`);
  const box=(x,y,z,w,dp,h,{line=LINE,body=BODY,deck=DECK,lit,o=.3,cls,delay=0}={})=>{
    const r=(a,b,base,k)=>`<rect width="${f(a)}" height="${f(b)}" fill="${base}" stroke="${lit||line}"/>`+(lit?`<rect width="${f(a)}" height="${f(b)}" fill="${lit}" fill-opacity="${f(o*k)}"${cls?` class="${cls}" style="animation-delay:${delay}s"`:""}/>`:"");
    G(SIDE(x+w,y+dp,z+h),r(dp,h,body,.6));G(FRONT(x,y+dp,z+h),r(w,h,body,1));G(TOP(x,y,z+h),r(w,dp,deck,1.6));};
  const plate=(w,dp,c,m=9)=>{box(-m,-m,-6,w+2*m,dp+2*m,6);if(c)G(TOP(-m,-m,0),[4,2.5,1].map(e=>`<rect x="${m-e}" y="${m-e}" width="${w+2*e}" height="${dp+2*e}" fill="${c}" fill-opacity=".1"/>`).join(""));};
  return {P,TOP,FRONT,SIDE,G,box,plate};
};
export const STYLE=`<style>
  .o{animation:o 4s ease-in-out infinite}
  .w{animation:w 3s ease-in-out infinite}
  @keyframes o{0%,100%{opacity:1}50%{opacity:.6}}
  @keyframes w{0%,30%,100%{opacity:1}12%{opacity:.35}}
  @media (prefers-reduced-motion:reduce){.o,.w{animation:none}}
</style>`;
export const head=(d,t,s)=>{d.add(STYLE);d.text(36,52,t,{size:24,weight:700,fill:C.text});d.text(36,82,s,{size:17,fill:C.sub});};

// One-line text centred on x, and a before -> after table row.
export const mid=(d,x,y,s,o)=>d.text(x,y,s,{anchor:"middle",...o});
export const table=(d,y,l,a,b)=>{d.line(36,y-23,724,y-23,"#26262b");d.text(36,y,l,{size:18,weight:600,fill:C.text});d.text(470,y,a,{size:18,weight:600,fill:C.redT,anchor:"end"});d.text(505,y,"→",{size:18,fill:C.faint,anchor:"middle"});d.text(724,y,b,{size:18,weight:600,fill:C.greenT,anchor:"end"});};
// Licence comments: Phosphor only when icons are used, ISO-GLOW when its projection is.
export const licence=(d,svg,isoGlow=true)=>svg.replace(/^( *<!-- Icons: Phosphor.*-->)\n/m,(_,p)=>(d.icons.size?p+"\n":"")+(isoGlow?"  <!-- Isometric projection based on ISO-GLOW (https://isoglow.dev) and iso-figure, MIT License, Copyright (c) 2026 April Zhu, Tolga Cohce -->\n":""));
