// 第六輪對照：頭身一體、斜側面不背對、人物有頭髮和大人比例、每隻都有眼睛：node tools/cmp_body.js out.png
const fs=require('fs'),cp=require('child_process');const H='/home/claude/w/s7_b31';
const load=f=>{const w={};const g=global.window;global.window=w;eval(fs.readFileSync(f,'utf8'));global.window=g;return w};
const B=load('/tmp/n31e_prev.js'),A=load(H+'/mods/n31e_art.js');
const out=process.argv[2]||H+'/qa/v31/b31/cmp_body.png';
const inner=s=>{const m=String(s).match(/^\s*<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);return m?{vb:m[1],c:m[2]}:null};
const F='font-family="Noto Sans CJK TC"';let o='',y=20;const W=1840,S=290;
const cell=(x,yy,w,h,svg,lab,bg='#F4F0FA')=>{const p=inner(svg);if(!p)return;o+=`<rect x="${x}" y="${yy}" width="${w}" height="${h}" rx="12" fill="${bg}"/><svg x="${x+4}" y="${yy+4}" width="${w-8}" height="${h-8}" viewBox="${p.vb}" preserveAspectRatio="xMidYMid meet">${p.c}</svg>`+(lab?`<text x="${x+w/2}" y="${yy+h+22}" ${F} font-size="17" text-anchor="middle" fill="#3A2A5A">${lab}</text>`:'')};
const head=t=>{o+=`<rect x="20" y="${y}" width="${W-40}" height="40" rx="10" fill="#8C7CE6"/><text x="36" y="${y+28}" ${F} font-size="22" font-weight="bold" fill="#FFFFFF">${t}</text>`;y+=52};
o+=`<text x="20" y="${y+30}" ${F} font-size="30" font-weight="bold" fill="#3A2A5A">第六輪：頭和身體是同一隻、不背對、人物有頭髮、每隻都看得到眼睛（上一版／這一版）</text><text x="20" y="${y+58}" ${F} font-size="16" fill="#6A5A8A">2026-12-15　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製）</text>`;y+=78;
const mk=(X,k,op)=>`<svg viewBox="0 0 100 100">${X.__MK31(k,op)}</svg>`;
const rows=[
 ['① 家長圈的幾隻（放大）',[['mouse back',X=>mk(X,'mouse',{pose:'back',cl:'#FFB8A0'})],['chameleon45',X=>X.ROUND31.body('chameleon45','wave')],['lion',X=>X.ROUND31.body('lion','wave')],['piglet',X=>mk(X,'piglet',{pose:'hold',cl:'#7EC6F0'})],['chick',X=>mk(X,'chick',{cl:'#FF9AB8'})],['seal',X=>X.ROUND31.body('seal','stand')]]],
 ['② 人物（頭髮輪流、膚色脖子手臂、衣服從胸口、大人比例）',[['human',X=>mk(X,'human',{cl:'#FF9AB8'})],['human 坐著看',X=>mk(X,'human',{cl:'#8ED27A',pose:'sit',look:1})],['human 背面→斜側',X=>mk(X,'human',{cl:'#FFCB4D',pose:'back'})],['dad',X=>X.ART31.card('dad')],['man',X=>X.ART31.card('man')],['sad',X=>X.ART31.card('sad')]]],
 ['③ 其他圖卡和動物（開心也睜眼）',[['pig',X=>X.ART31.card('pig')],['pat',X=>X.ART31.card('pat')],['dig',X=>X.ART31.card('dig')],['sip',X=>X.ART31.card('sip')],['owl42',X=>X.ROUND31.body('owl42','stand')],['doghusky',X=>X.ROUND31.body('doghusky','wave')]]]];
rows.forEach(([t,items])=>{head(t);o+=`<text x="20" y="${y+18}" ${F} font-size="18" font-weight="bold" fill="#C85A74">上一版</text>`;items.forEach(([l,f],i)=>{try{cell(90+i*(S+6),y,S,S,f(B),'')}catch(e){console.log('B',l,e.message)}});y+=S+10;
 o+=`<text x="20" y="${y+18}" ${F} font-size="18" font-weight="bold" fill="#3E9A50">這一版</text>`;items.forEach(([l,f],i)=>{try{cell(90+i*(S+6),y,S,S,f(A),l)}catch(e){console.log('A',l,e.message)}});y+=S+44});
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${y}" viewBox="0 0 ${W} ${y}"><rect width="100%" height="100%" fill="#FFFFFF"/>${o}</svg>`;
fs.writeFileSync('/tmp/b31cmp2.svg',svg);cp.execSync(`rsvg-convert /tmp/b31cmp2.svg -o "${out}"`);console.log(out,W,y);
