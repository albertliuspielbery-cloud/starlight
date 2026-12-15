// 2.7 小客人樣張：node gsheet27.js [guests|pc|gift|zoom] → ../sheet_*.png（不開瀏覽器，rsvg-convert）—— 2026-12-04 星光工作室
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const J=require('./dump.json');
const fix=x=>String(x||'').replace(/<([a-zA-Z]+)((?:\s+[\w:-]+="[^"]*")+)\s*(\/?)>/g,(m,t,a,c)=>{const seen=new Set();a=a.replace(/\s+([\w:-]+)="[^"]*"/g,(mm,n)=>seen.has(n)?'':(seen.add(n),mm));return '<'+t+a+c+'>'});
const W={__g25chbg:k=>J.bg[k]||''};new Function('window',fs.readFileSync(path.join(__dirname,'guests27.js'),'utf8'))(W);
if(fs.existsSync(path.join(__dirname,'home27.js')))new Function('window',fs.readFileSync(path.join(__dirname,'home27.js'),'utf8'))(W);
const FONT='Noto Sans CJK TC';const OUT=d=>path.join(__dirname,'..',d);
const png=(s,f,jpg)=>{fs.writeFileSync('/tmp/a27.svg',fix(s));execFileSync('rsvg-convert',['-o','/tmp/a27.png','/tmp/a27.svg']);if(jpg)execFileSync('convert',['/tmp/a27.png','-quality','86',OUT(f)]);else fs.copyFileSync('/tmp/a27.png',OUT(f));console.log('ok',OUT(f))};
const inl=(s,x,y,w,h)=>{const m=s.match(/^<svg\b([^>]*)>([\s\S]*)<\/svg>$/);const vb=m[1].match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);const k=Math.min(w/vb[2],h/vb[3]);return `<g transform="translate(${x+(w-vb[2]*k)/2} ${y+(h-vb[3]*k)/2}) scale(${k})">${m[2]}</g>`};
const TITLE=t=>`<text x="14" y="34" font-size="22" font-weight="bold" font-family="${FONT}" fill="#3A2A5C">${t}　2026-12-04　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）</text>`;
const NAME={pigeon41:'41 站務員嚕嚕',bookworm42:'42 館員書書',hippo43:'43 河馬醫生波波',redpanda44:'44 小貓熊',peacock45:'45 孔雀館長羽羽',firedog46:'46 消防斑斑',squirrel31:'47 松鼠阿姨',otter48:'48 海獺教練浪浪',cat49:'49 橘貓小橘',bearcop47:'50 黑熊警察',tern:'51 北極燕鷗',dolphin:'52 小海豚',drop53:'53 小水滴滴滴',camel54:'54 駱駝爺爺',tree55:'55 大樹爺爺'};
const mode=process.argv[2]||'guests';
if(mode==='guests'){const order=Object.keys(NAME);const CW=300,COLS=5,CH=200;let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${COLS*CW+20}" height="${3*CH+70}"><rect width="100%" height="100%" fill="#FFF6FB"/>${TITLE('2.7 小客人第 41～55 章全身（站著／揮手）')}`;
 order.forEach((k,i)=>{const x=10+(i%COLS)*CW,y=50+Math.floor(i/COLS)*CH;s+=`<rect x="${x+3}" y="${y}" width="${CW-6}" height="${CH-10}" rx="12" fill="#fff"/><path d="M${x+10} ${y+4+140*.94} h280" stroke="#E8DDF4" stroke-width="1"/>`+inl(W.G25BODY[k]('stand'),x+10,y+4,140,140)+inl(W.G25BODY[k]('wave'),x+150,y+4,140,140)+`<text x="${x+CW/2}" y="${y+CH-22}" text-anchor="middle" font-size="18" font-family="${FONT}" fill="#3A2A5C">${NAME[k]}</text>`});
 png(s+'</svg>','sheet_guests27.png')}
if(mode==='zoom'){const ks=(process.env.K||'pigeon41').split(',');let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${ks.length*2*320}" height="320"><rect width="100%" height="100%" fill="#fff"/>`;ks.forEach((k,i)=>{s+=inl(W.G25BODY[k]('stand'),i*640+10,10,300,300)+inl(W.G25BODY[k]('wave'),i*640+330,10,300,300)});fs.writeFileSync('/tmp/z.svg',fix(s+'</svg>'));execFileSync('rsvg-convert',['-o','/tmp/zoom27.png','/tmp/z.svg'])}
if(mode==='pc'){const chs=(process.env.CHS||'41,45,49,52').split(',').map(Number);const RW=Math.ceil(chs.length/2);let t=`<svg xmlns="http://www.w3.org/2000/svg" width="1640" height="${RW*440+60}"><rect width="100%" height="100%" fill="#fff"/>${TITLE('2.7 明信片圖')}`;
 chs.forEach((c,i)=>{const x=10+(i%2)*815,y=80+Math.floor(i/2)*440;t+=`<text x="${x}" y="${y-10}" font-size="20" font-family="${FONT}" fill="#3A2A5C">第 ${c} 章明信片圖（${Object.values(NAME)[c-41].slice(3)}）</text>`+W.G25PC[c]().replace('<svg ',`<svg x="${x}" y="${y}" width="800" height="400" `)});
 png(t+'</svg>',process.env.PCOUT||'sheet_pc27.png',true)}
if(mode==='gift'){const A=W.G25ART;const ids=(W.__g27giftIds||[]);const M=W.G25META||{};const COLS=6,CW=250,CH=190;const R=Math.ceil(ids.length/COLS);let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${COLS*CW+20}" height="${R*CH+70}"><rect width="100%" height="100%" fill="#FFF8EE"/>${TITLE('2.7 禮物圖（房間 9＋浴室 3＋手作 2＋塗色頁 2）')}`;
 ids.forEach((id,i)=>{const x=10+(i%COLS)*CW,y=50+Math.floor(i/COLS)*CH;const bath=/^bt27/.test(id);s+=`<rect x="${x+3}" y="${y}" width="${CW-6}" height="${CH-10}" rx="12" fill="#fff"/>`+inl(A[id](),x+(bath?8:55),y+8,130,130);
  if(bath&&W.G25TUB&&W.G25TUB[id])s+=`<rect x="${x+140}" y="${y+40}" width="100" height="96" rx="10" fill="#CFEFFF"/><g transform="translate(${x+190} ${y+90}) scale(1.1)">${W.G25TUB[id](0,0,1)}</g><path d="M${x+140} ${y+101} h100" stroke="#9FD8F6" stroke-width="2"/><text x="${x+190}" y="${y+130}" text-anchor="middle" font-size="12" font-family="${FONT}" fill="#5A6A9A">浴缸版</text>`;
  const nm=(W.__g27giftNames||{})[id]||id;s+=`<text x="${x+CW/2}" y="${y+CH-22}" text-anchor="middle" font-size="16" font-family="${FONT}" fill="#3A2A5C">${nm}</text>`});
 png(s+'</svg>','sheet_gifts27.png')}
