// 看頭和場景（樣張用，不開瀏覽器）
const fs=require('fs'),{execFileSync}=require('child_process');const J=require('./src/dump.json');
const fix=x=>String(x||'').replace(/<([a-zA-Z]+)((?:\s+[\w:-]+="[^"]*")+)\s*(\/?)>/g,(m,t,a,c)=>{const seen=new Set();a=a.replace(/\s+([\w:-]+)="[^"]*"/g,(mm,n)=>seen.has(n)?'':(seen.add(n),mm));return '<'+t+a+c+'>'});
const inl=(s,x,y,w,h)=>{const m=s.match(/^<svg\b([^>]*)>([\s\S]*)<\/svg>$/);const vb=(m[1].match(/viewBox="([^"]+)"/)||[0,'0 0 100 100'])[1].split(/[\s,]+/).map(Number);const k=Math.min(w/vb[2],h/vb[3]);return `<g transform="translate(${x-vb[0]*k} ${y-vb[1]*k}) scale(${k})">${m[2]}</g>`};
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="1320" height="${Math.ceil(Object.keys(J.an).length/6)*230}"><rect width="100%" height="100%" fill="#eee"/>`;
Object.entries(J.an).forEach(([k,v],i)=>{const x=(i%6)*220,y=Math.floor(i/6)*230;s+=`<rect x="${x+5}" y="${y+5}" width="210" height="210" fill="#fff"/>`+inl(v,x+10,y+10,200,200)+`<text x="${x+10}" y="${y+222}" font-size="14">${k}</text>`});
fs.writeFileSync('/tmp/an.svg',s+'</svg>');execFileSync('rsvg-convert',['-o','/tmp/an.png','/tmp/an.svg']);
let t=`<svg xmlns="http://www.w3.org/2000/svg" width="1640" height="${10*420}">`;Object.keys(J.chbg).forEach((c,i)=>{const k=J.chbg[c].split('|')[0];const x=(i%2)*820,y=Math.floor(i/2)*420;t+=`<svg x="${x}" y="${y}" width="800" height="400" viewBox="0 0 800 400">${fix(J.bg[k])}</svg><text x="${x+10}" y="${y+30}" font-size="26" fill="red">${c} ${k}</text>`});
fs.writeFileSync('/tmp/bg.svg',t+'</svg>');execFileSync('rsvg-convert',['-o','/tmp/bg.png','/tmp/bg.svg']);
execFileSync('convert',['/tmp/bg.png','-resize','50%','-quality','80','/tmp/bg.jpg']);console.log('ok')
