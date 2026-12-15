// 2.6 小客人樣張：node gsheet.js [guests|pc|gift] → ../sheet_*.png（不開瀏覽器，rsvg-convert）—— 2026-12-03 星光工作室
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const J=require('./dump.json');
const fix=x=>String(x||'').replace(/<([a-zA-Z]+)((?:\s+[\w:-]+="[^"]*")+)\s*(\/?)>/g,(m,t,a,c)=>{const seen=new Set();a=a.replace(/\s+([\w:-]+)="[^"]*"/g,(mm,n)=>seen.has(n)?'':(seen.add(n),mm));return '<'+t+a+c+'>'});
const W={__g25chbg:k=>J.bg[k]||''};new Function('window',fs.readFileSync(path.join(__dirname,'guests26.js'),'utf8'))(W);
const FONT='Noto Sans CJK TC';const OUT=d=>path.join(__dirname,'..',d);
const png=(s,f,jpg)=>{fs.writeFileSync('/tmp/a26.svg',fix(s));execFileSync('rsvg-convert',['-o','/tmp/a26.png','/tmp/a26.svg']);if(jpg)execFileSync('convert',['/tmp/a26.png','-quality','86',OUT(f)]);else fs.copyFileSync('/tmp/a26.png',OUT(f));console.log('ok',OUT(f))};
const inl=(s,x,y,w,h)=>{const m=s.match(/^<svg\b([^>]*)>([\s\S]*)<\/svg>$/);const vb=m[1].match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);const k=Math.min(w/vb[2],h/vb[3]);return `<g transform="translate(${x+(w-vb[2]*k)/2} ${y+(h-vb[3]*k)/2}) scale(${k})">${m[2]}</g>`};
const TITLE=t=>`<text x="14" y="34" font-size="22" font-weight="bold" font-family="${FONT}" fill="#3A2A5C">${t}　2026-12-03　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）</text>`;
const NAME={cow:'21 乳牛阿姨',owl:'22 貓頭鷹博士',bee:'23 小蜜蜂',penguin:'24 小企鵝',pigeon:'25 鴿子郵差',robot:'26 機器人嘀嘀',rover:'27 月球車阿圓',flyingsquirrel:'28 飛鼠咻咻',pangolin:'29 穿山甲捲捲',polarbear:'30 北極熊',dongdong:'31 存錢小豬咚咚',leopardcat:'32 石虎姊姊',sheep:'33 綿羊奶奶',bunny43:'34 兔兔',dogcorgi:'35 柯基老闆',sloth:'36 樹懶慢慢',ladybug:'37 瓢蟲點點',salmon:'38 小鮭魚',dogshiba:'39 救難犬小柴',monkey:'40 小猴子'};
const mode=process.argv[2]||'guests';
if(mode==='guests'){const order=Object.keys(NAME);const CW=300,COLS=5,CH=200;let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${COLS*CW+20}" height="${4*CH+70}"><rect width="100%" height="100%" fill="#FFF6FB"/>${TITLE('2.6 小客人第 21～40 章全身（站著／揮手）')}`;
 order.forEach((k,i)=>{const x=10+(i%COLS)*CW,y=50+Math.floor(i/COLS)*CH;s+=`<rect x="${x+3}" y="${y}" width="${CW-6}" height="${CH-10}" rx="12" fill="#fff"/>`+inl(W.G25BODY[k]('stand'),x+10,y+4,140,140)+inl(W.G25BODY[k]('wave'),x+150,y+4,140,140)+`<text x="${x+CW/2}" y="${y+CH-22}" text-anchor="middle" font-size="18" font-family="${FONT}" fill="#3A2A5C">${NAME[k]}</text>`});
 png(s+'</svg>','sheet_guests26.png')}
if(mode==='zoom'){const ks=(process.env.K||'cow').split(',');let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${ks.length*420}" height="420"><rect width="100%" height="100%" fill="#fff"/>`;ks.forEach((k,i)=>{s+=inl(W.G25BODY[k](process.env.P||'stand'),i*420+10,10,400,400)});fs.writeFileSync('/tmp/z.svg',fix(s+'</svg>'));execFileSync('rsvg-convert',['-o','/tmp/zoom26.png','/tmp/z.svg'])}
if(mode==='pc'){const chs=(process.env.CHS||'21,28,34,38').split(',').map(Number);const RW=Math.ceil(chs.length/2);let t=`<svg xmlns="http://www.w3.org/2000/svg" width="1640" height="${RW*440+60}"><rect width="100%" height="100%" fill="#fff"/>${TITLE('2.6 明信片圖')}`;
 chs.forEach((c,i)=>{const x=10+(i%2)*815,y=80+Math.floor(i/2)*440;t+=`<text x="${x}" y="${y-10}" font-size="20" font-family="${FONT}" fill="#3A2A5C">第 ${c} 章明信片圖（${NAME[Object.keys(NAME)[c-21]]}）</text>`+W.G25PC[c]().replace('<svg ',`<svg x="${x}" y="${y}" width="800" height="400" `)});
 png(t+'</svg>',process.env.PCOUT||'sheet_pc26.png',true)}
if(mode==='gift'){const A=W.G25ART,M=W.G25META;const ids=Object.keys(M);const COLS=5,CW=300,CH=190;const R=Math.ceil(ids.length/COLS);let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${COLS*CW+20}" height="${R*CH+70}"><rect width="100%" height="100%" fill="#FFF8EE"/>${TITLE('2.6 禮物圖（房間 10 樣＋浴室 5 樣）')}`;
 ids.forEach((id,i)=>{const x=10+(i%COLS)*CW,y=50+Math.floor(i/COLS)*CH;s+=`<rect x="${x+3}" y="${y}" width="${CW-6}" height="${CH-10}" rx="12" fill="#fff"/>`+inl(A[id](),x+(M[id].kind==='bath'?10:80),y+6,140,140);
  if(M[id].kind==='bath'&&W.G25TUB&&W.G25TUB[id])s+=`<rect x="${x+160}" y="${y+40}" width="125" height="106" rx="10" fill="#CFEFFF"/><g transform="translate(${x+222} ${y+92}) scale(1.3)">${W.G25TUB[id](0,0,1)}</g><path d="M${x+160} ${y+108} h125" stroke="#9FD8F6" stroke-width="2"/><text x="${x+222}" y="${y+140}" text-anchor="middle" font-size="13" font-family="${FONT}" fill="#5A6A9A">浴缸版</text>`;
  s+=`<text x="${x+CW/2}" y="${y+CH-22}" text-anchor="middle" font-size="17" font-family="${FONT}" fill="#3A2A5C">${M[id].ch} ${M[id].name}（${M[id].kind==='bath'?'浴室':'房間'}）</text>`});
 png(s+'</svg>','sheet_gifts26.png')}
