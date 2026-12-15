const fs=require('fs'),cp=require('child_process');global.window={};eval(fs.readFileSync('/home/claude/w/s7_b30/mods/n30e_art.js','utf8'));const W=window;
window.PASS30={list:()=>['tw','vn','gb','ca','ke','au']};
const inner=s=>{const m=s.match(/^<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>$/);return m?{vb:m[1],c:m[2]}:null};
const it=[];['normal','eat','play','sleep','bath','brush'].forEach(a=>it.push(['寵物 '+a,a==='normal'?W.PET56.kiwi30():W.PET56.pose(a)]));
it.push(['世界地圖牆',W.S56.ROOM.worldmap30()],['紀念品架',W.S56.ROOM.shelf30()]);[56,57,58,59,60].forEach(c=>it.push(['圓章 '+c,W.ART30.chic(c)]));
let o='';it.forEach(([lab,s],i)=>{const p=inner(s);const x=20+(i%7)*170,y=60+Math.floor(i/7)*190;o+=`<rect x="${x}" y="${y}" width="160" height="160" rx="10" fill="#F4F0FA"/><svg x="${x+8}" y="${y+8}" width="144" height="144" viewBox="${p.vb}">${p.c}</svg><text x="${x+80}" y="${y+180}" font-family="Noto Sans CJK TC" font-size="15" text-anchor="middle" fill="#3A2A5A">${lab}</text>`});
const H=60+2*190+20;fs.writeFileSync('/tmp/p2.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="1220" height="${H}"><rect width="100%" height="100%" fill="#FFF"/><text x="20" y="36" font-family="Noto Sans CJK TC" font-size="22" font-weight="bold" fill="#3A2A5A">3.0 寵物奇異鳥、房間佈置、章節圓章　2026-12-08 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室）</text>${o}</svg>`);
cp.execSync(`rsvg-convert /tmp/p2.svg -o "${process.argv[2]||'/tmp/p2.png'}"`);
