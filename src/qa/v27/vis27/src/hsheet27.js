// 2.7 手作／塗色頁樣張（不開瀏覽器）—— 2026-12-04 星光工作室
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const W={};new Function('window',fs.readFileSync(path.join(__dirname,'home27.js'),'utf8'))(W);const A=W.H27ART;
const FONT='Noto Sans CJK TC';const INK='#3A2A5C';
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="1460" height="520"><rect width="100%" height="100%" fill="#FFF8EE"/><text x="14" y="34" font-size="22" font-weight="bold" font-family="${FONT}" fill="#3A2A5C">2.7 手作 2 種＋塗色頁 2 張　2026-12-04　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）</text>`;
const PAP=[['#FFB3D1','#FF7FAF'],['#B8E8FF','#6FC0F0']];
Object.keys(A.NEWCR).forEach((k,i)=>{const c=A.NEWCR[k],u='p'+i,x=20+i*300,y=60;const pc=PAP[i];
 const parts=z=>Object.values(c.parts).filter(p=>p.z===z).map(p=>p.d(u+z)).join('');
 s+=`<rect x="${x}" y="${y}" width="280" height="400" rx="14" fill="#fff"/><svg x="${x+10}" y="${y+10}" width="260" height="340" viewBox="0 0 200 200">${parts('back')}<path d="${c.piece}" fill="${pc[0]}"/>${c.over(u,pc)}${parts('mid')}${parts('front')}<path d="${c.cut[0]}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 4" fill="none" opacity=".35"/></svg><text x="${x+140}" y="${y+385}" text-anchor="middle" font-size="18" font-family="${FONT}" fill="#3A2A5C">手作：${c.n}（${c.gift}）</text>`});
A.PICS.forEach((P,i)=>{const x=620+i*420,y=60;const blank=P.r.map(([t,a])=>`<${t} ${a} fill="#FFFFFF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`).join('')+P.deco43;
 s+=`<rect x="${x}" y="${y}" width="410" height="400" rx="14" fill="#fff"/><svg x="${x+8}" y="${y+10}" width="190" height="190" viewBox="0 0 200 200">${blank}</svg><svg x="${x+212}" y="${y+10}" width="190" height="190" viewBox="0 0 200 200">${A.mini(P)}</svg>
 <g transform="translate(${x+150} ${y+220}) scale(1.6)">${A.colGift(P,64).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</g><text x="${x+205}" y="${y+385}" text-anchor="middle" font-size="18" font-family="${FONT}" fill="#3A2A5C">塗色頁：${P.n}（${P.id}，${P.r.length} 塊）</text>`});
fs.writeFileSync('/tmp/h27.svg',s+'</svg>');execFileSync('rsvg-convert',['-o',path.join(__dirname,'..','sheet_home27.png'),'/tmp/h27.svg']);console.log('ok sheet_home27.png')
