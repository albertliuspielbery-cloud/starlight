// 快速預覽：node pv.js out.png 'js 運算式回傳 [[svg,標籤],...]' [每格寬] [每列幾格]
const fs=require('fs'),cp=require('child_process');const H='/home/claude/w/s7_b31';
global.window={};eval(fs.readFileSync(H+'/mods/n31e_art.js','utf8'));eval(fs.readFileSync(H+'/mods/n32e_art.js','utf8'));
const W=window;const out=process.argv[2];const list=eval(process.argv[3]);const cw=+(process.argv[4]||200),cols=+(process.argv[5]||6);
const inner=s=>{const m=String(s).match(/^\s*<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);return m?{vb:m[1],c:m[2]}:null};
let o='';const ch=list.length&&list[0][2]?list[0][2]:cw;list.forEach(([svg,lab,hh],i)=>{const h=hh||cw;const x=10+(i%cols)*(cw+10),y=10+Math.floor(i/cols)*(h+34);const p=inner(svg);
 o+=`<rect x="${x}" y="${y}" width="${cw}" height="${h}" rx="8" fill="#F4F0FA"/>`+(p?`<svg x="${x}" y="${y}" width="${cw}" height="${h}" viewBox="${p.vb}" preserveAspectRatio="xMidYMid meet">${p.c}</svg>`:`<text x="${x+10}" y="${y+30}" font-size="14">MISSING</text>`)+`<text x="${x+cw/2}" y="${y+h+20}" font-family="Noto Sans CJK TC" font-size="14" text-anchor="middle" fill="#3A2A5A">${lab||''}</text>`});
const rows=Math.ceil(list.length/cols);const TW=10+cols*(cw+10),TH=10+rows*(ch+34);
fs.writeFileSync('/tmp/b32pv.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}" viewBox="0 0 ${TW} ${TH}"><rect width="100%" height="100%" fill="#FFFFFF"/>${o}</svg>`);
cp.execSync(`rsvg-convert /tmp/b32pv.svg -o "${out}"`);console.log('ok',out,TW,TH);
