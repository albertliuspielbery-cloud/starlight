// 小客人樣張：明信片＋禮物＋塗色頁＋手作（node tools/sheet_g.js out.png）
const fs=require('fs'),cp=require('child_process');const H='/home/claude/w/s7_b30';
global.window={};eval(fs.readFileSync(H+'/mods/n30e_art.js','utf8'));eval(fs.readFileSync(H+'/mods/n30f_guests.js','utf8'));
const W=window,out=process.argv[2]||'/tmp/g30.png';const inner=s=>{const m=s.match(/^<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>$/);return m?{vb:m[1],c:m[2]}:null};
let o='',y=60;const F='font-family="Noto Sans CJK TC"';
o+=`<text x="20" y="${y}" ${F} font-size="20" font-weight="bold" fill="#3A2A5A">明信片（第 56～60 章）</text>`;y+=14;
[56,57,58,59,60].forEach((c,i)=>{const p=inner(W.G25PC[c]());const x=20+(i%3)*400,yy=y+Math.floor(i/3)*215;o+=`<svg x="${x}" y="${yy}" width="390" height="195" viewBox="${p.vb}">${p.c}</svg><text x="${x+195}" y="${yy+210}" ${F} font-size="14" text-anchor="middle" fill="#3A2A5A">第 ${c} 章</text>`});
y+=450;o+=`<text x="20" y="${y}" ${F} font-size="20" font-weight="bold" fill="#3A2A5A">禮物（64×64）</text>`;y+=10;
[['bt30_elephant','小象噴水壺'],['cr30_passport','手作小護照'],['col30_59','大草原搬家塗色頁'],['rm30_friends','世界朋友合照框']].forEach(([id,nm],i)=>{const p=inner(W.G25ART[id](64));o+=`<rect x="${20+i*190}" y="${y}" width="170" height="170" rx="12" fill="#F4F0FA"/><svg x="${30+i*190}" y="${y+5}" width="150" height="150" viewBox="${p.vb}">${p.c}</svg><text x="${105+i*190}" y="${y+190}" ${F} font-size="15" text-anchor="middle" fill="#3A2A5A">${nm}</text>`});
const P=W.H30ART.COLP;const col=P.r.map(([t,a],k)=>`<${t} ${a} fill="${W.H30ART.COLDEMO[k]}" stroke="#4A3A6A" stroke-width="5" stroke-linejoin="round"/>`).join('')+P.deco43;
const lin=P.r.map(([t,a])=>`<${t} ${a} fill="#FFFFFF" stroke="#4A3A6A" stroke-width="5" stroke-linejoin="round"/>`).join('')+P.deco43;
o+=`<svg x="800" y="${y-10}" width="190" height="190" viewBox="0 0 200 200">${lin}</svg><svg x="1000" y="${y-10}" width="190" height="190" viewBox="0 0 200 200">${col}</svg><text x="995" y="${y+200}" ${F} font-size="15" text-anchor="middle" fill="#3A2A5A">塗色頁 col30_59（線稿／示範）</text>`;
y+=230;const Ht=y;
const sv=`<svg xmlns="http://www.w3.org/2000/svg" width="1240" height="${Ht}" viewBox="0 0 1240 ${Ht}"><rect width="100%" height="100%" fill="#FFF"/><text x="20" y="34" ${F} font-size="22" font-weight="bold" fill="#3A2A5A">星光小冒險 3.0 小客人第 56～60 章樣張　2026-12-08 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室）</text>${o}</svg>`;
fs.writeFileSync('/tmp/g30.svg',sv);cp.execSync(`rsvg-convert /tmp/g30.svg -o "${out}"`);console.log(out);
