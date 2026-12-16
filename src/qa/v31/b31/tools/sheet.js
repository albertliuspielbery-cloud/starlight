// 樣張（靜態，rsvg）：node tools/sheet.js <kind> <out.png>   kind = scenes|scenesP|friends|pets
const fs=require('fs'),cp=require('child_process');const H='/home/claude/w/s7_b31';
global.window={};eval(fs.readFileSync(H+'/mods/n31e_art.js','utf8'));const A=window.ART31,PT=window.PET61;
const kind=process.argv[2]||'scenes',out=process.argv[3]||'/tmp/a31_'+kind+'.png';
const inner=s=>{const m=s.match(/^<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>$/);return m?{vb:m[1].split(' ').map(Number),c:m[2]}:null};
function grid(items,cw,ch,cols,title){let s='',rows=Math.ceil(items.length/cols);const W=cols*cw+40,Ht=rows*(ch+34)+70;
 items.forEach(([lab,svg],i)=>{const x=20+(i%cols)*cw,y=60+Math.floor(i/cols)*(ch+34);const p=inner(svg);if(!p)return;
  s+=`<rect x="${x+4}" y="${y}" width="${cw-8}" height="${ch}" rx="10" fill="#F4F0FA"/><svg x="${x+8}" y="${y+4}" width="${cw-16}" height="${ch-8}" viewBox="${p.vb.join(' ')}" preserveAspectRatio="xMidYMid meet">${p.c}</svg><text x="${x+cw/2}" y="${y+ch+22}" font-family="Noto Sans CJK TC" font-size="17" text-anchor="middle" fill="#3A2A5A">${lab}</text>`});
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Ht}" viewBox="0 0 ${W} ${Ht}"><rect width="100%" height="100%" fill="#FFFFFF"/><text x="20" y="38" font-family="Noto Sans CJK TC" font-size="24" font-weight="bold" fill="#3A2A5A">${title}</text>${s}</svg>`}
const L=A.list();const D='2026-12-15 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室）';let sv;
const KS=(process.env.KS||'').split(',').filter(Boolean);
if(kind==='scenes')sv=grid((KS.length?KS:L.scenes).map(k=>[k+' '+A.SCENE_NAME[k],A.scene(k,800,450)]),620,360,2,'ART31 場景　'+D);
if(kind==='scenesP')sv=grid((KS.length?KS:L.scenes).map(k=>[k+' 直放',A.scene(k,390,700)]),240,420,5,'ART31 場景（直放）　'+D);
if(kind==='friends'){const it=[];L.friends.forEach(k=>['stand','wave','happy','talk'].concat(k==='owl_teacher'?['card','conduct']:[]).forEach(p=>it.push([k+' '+p,A.friend(k,p)])));sv=grid(it,180,180,6,'ART31 角色全身　'+D)}
if(kind==='pets'){const it=[];['bee31','hamster31'].forEach(k=>['normal','eat','play','sleep','bath','brush'].concat(k==='bee31'?['land']:[]).forEach(a=>it.push([k+' '+a,a==='normal'?PT[k]():PT.pose(k,a)])));it.push(['剪影 bee31',PT.sil('bee31')],['剪影 hamster31',PT.sil('hamster31')]);
 ['cap31','gym31','bag','pencilcase','beanbag','timetable','sticker','honey'].forEach(k=>it.push([k,A.item(k)]));sv=grid(it,170,170,7,'ART31 寵物、小物件　'+D)}
fs.writeFileSync('/tmp/a31sheet.svg',sv);cp.execSync(`rsvg-convert /tmp/a31sheet.svg -o "${out}"`);console.log(out);
