// 樣張：node tools/sheet.js <kind> <out.png>   kind = flags|land|food|friends|scenes|all
const fs=require('fs'),cp=require('child_process');const H='/home/claude/w/s7_b30';
global.window={};eval(fs.readFileSync(H+'/mods/n30e_art.js','utf8'));const A=window.ART30;
const kind=process.argv[2]||'flags',out=process.argv[3]||'/tmp/a30_'+kind+'.png';
const inner=s=>{const m=s.match(/^<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>$/);return m?{vb:m[1].split(' ').map(Number),c:m[2]}:null};
function grid(items,cw,ch,cols,title){let s='',rows=Math.ceil(items.length/cols);const W=cols*cw+40,Ht=rows*(ch+34)+70;
 items.forEach(([lab,svg],i)=>{const x=20+(i%cols)*cw,y=60+Math.floor(i/cols)*(ch+34);const p=inner(svg);if(!p)return;
  s+=`<rect x="${x+4}" y="${y}" width="${cw-8}" height="${ch}" rx="10" fill="#F4F0FA"/><svg x="${x+8}" y="${y+4}" width="${cw-16}" height="${ch-8}" viewBox="${p.vb.join(' ')}" preserveAspectRatio="xMidYMid meet">${p.c}</svg><text x="${x+cw/2}" y="${y+ch+22}" font-family="Noto Sans CJK TC" font-size="17" text-anchor="middle" fill="#3A2A5A">${lab}</text>`});
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Ht}" viewBox="0 0 ${W} ${Ht}"><rect width="100%" height="100%" fill="#FFFFFF"/><text x="20" y="38" font-family="Noto Sans CJK TC" font-size="24" font-weight="bold" fill="#3A2A5A">${title}</text>${s}</svg>`}
let sv;const L=A.list();const D='2026-12-08 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室）';
if(kind==='flags')sv=grid(L.codes.map(c=>[c+' '+A.NAME[c],A.flag(c)]),200,140,5,'ART30 國旗 19 面　'+D);
if(kind==='land')sv=grid(L.land.map(c=>[c+' '+(A.LAND_NAME[c]||''),A.land(c)]),220,180,5,'ART30 有名的地方　'+D);
if(kind==='food')sv=grid(L.food.map(c=>[c+' '+(A.FOOD_NAME[c]||''),A.food(c)]),180,180,5,'ART30 食物　'+D);
if(kind==='stamps')sv=grid(L.stamps.map(c=>[c,A.stamp(c)]),150,150,7,'ART30 護照章　'+D);
if(kind==='obj')sv=grid(L.obj.map(c=>[c+' '+(A.OBJ_NAME[c]||''),A.obj(c)]),130,130,8,'ART30 小物件　'+D);
if(kind==='friends'){const it=[];L.friends.forEach(k=>['stand','wave','talk','happy','namaste'].forEach(p=>it.push([k+' '+p,A.friend(k,p)])));sv=grid(it,200,200,5,'ART30 筆友全身　'+D)}
if(kind==='scenes'){const ks=(process.env.KS||L.scenes.join(',')).split(',');const it=[];ks.forEach(k=>{it.push([k+' 800×450',A.scene(k,800,450)])});sv=grid(it,560,330,3,'ART30 場景　'+D)}
if(kind==='scenesP'){const ks=(process.env.KS||L.scenes.join(',')).split(',');sv=grid(ks.map(k=>[k+' 直放',A.scene(k,390,700)]),230,410,6,'ART30 場景（直放）　'+D)}
if(kind==='pack'){const cw=132,bw=cw*4+16;let o='',W=bw*2+40;L.codes.forEach((c,i)=>{const x=20+(i%2)*bw,y=70+Math.floor(i/2)*150;
 o+=`<rect x="${x}" y="${y}" width="${bw-12}" height="140" rx="12" fill="#F4F0FA"/><text x="${x+12}" y="${y+24}" font-family="Noto Sans CJK TC" font-size="19" font-weight="bold" fill="#3A2A5A">${A.NAME[c]}（${c}）</text><text x="${x+130}" y="${y+24}" font-family="Noto Sans CJK TC" font-size="14" fill="#6A5A8A">${A.LAND_NAME[c]}・${A.FOOD_NAME[c]}</text>`;
 [A.flag(c),A.land(c),A.food(c),A.stamp(c)].forEach((sv2,j)=>{const p=inner(sv2);o+=`<svg x="${x+6+j*cw}" y="${y+32}" width="${cw-8}" height="104" viewBox="${p.vb.join(' ')}" preserveAspectRatio="xMidYMid meet">${p.c}</svg>`})});
 let y0=70+10*150+10;o+=`<text x="20" y="${y0+24}" font-family="Noto Sans CJK TC" font-size="20" font-weight="bold" fill="#3A2A5A">五位筆友（圓潤全身，部位會動；站、揮手、說話、笑、雙手合十）</text>`;
 L.friends.forEach((k,i)=>{['stand','wave','namaste'].forEach((ps,j)=>{const p=inner(A.friend(k,ps));const x=20+i*212+j*68;o+=`<svg x="${x}" y="${y0+36}" width="72" height="90" viewBox="${p.vb.join(' ')}">${p.c}</svg>`});o+=`<text x="${20+i*212+100}" y="${y0+146}" font-family="Noto Sans CJK TC" font-size="16" text-anchor="middle" fill="#3A2A5A">${A.FRIEND_NAME[k]}</text>`});
 const Ht=y0+170;sv=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Ht}" viewBox="0 0 ${W} ${Ht}"><rect width="100%" height="100%" fill="#FFFFFF"/><text x="20" y="40" font-family="Noto Sans CJK TC" font-size="24" font-weight="bold" fill="#3A2A5A">星光小冒險 3.0 國家包樣張（國旗・有名的地方・食物・護照章）</text><text x="20" y="62" font-family="Noto Sans CJK TC" font-size="14" fill="#6A5A8A">${D}</text>${o}</svg>`}
fs.writeFileSync('/tmp/a30sheet.svg',sv);cp.execSync(`rsvg-convert /tmp/a30sheet.svg -o "${out}"`);console.log(out);
