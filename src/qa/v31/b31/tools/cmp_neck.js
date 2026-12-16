// 修前／修後對照：phonics 圖卡、場景小朋友、ROUND31 動物（頭和身體連起來）：node tools/cmp_neck.js out.png
const fs=require('fs'),cp=require('child_process');const H='/home/claude/w/s7_b31';
const load=f=>{const w={};const g=global.window;global.window=w;eval(fs.readFileSync(f,'utf8'));global.window=g;return w};
const B=load('/tmp/n31e_before.js'),A=load(H+'/mods/n31e_art.js');
const out=process.argv[2]||H+'/qa/v31/b31/cmp_neck.png';
const inner=s=>{const m=String(s).match(/^\s*<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);return m?{vb:m[1],c:m[2]}:null};
const F='font-family="Noto Sans CJK TC"';let o='',y=20;const W=1840;
const cell=(x,yy,w,h,svg,lab,bg='#F4F0FA')=>{const p=inner(svg);if(!p)return;o+=`<rect x="${x}" y="${yy}" width="${w}" height="${h}" rx="10" fill="${bg}"/><svg x="${x+4}" y="${yy+4}" width="${w-8}" height="${h-8}" viewBox="${p.vb}" preserveAspectRatio="xMidYMid meet">${p.c}</svg>`+(lab?`<text x="${x+w/2}" y="${yy+h+20}" ${F} font-size="15" text-anchor="middle" fill="#3A2A5A">${lab}</text>`:'')};
const head=t=>{o+=`<rect x="20" y="${y}" width="${W-40}" height="40" rx="10" fill="#8C7CE6"/><text x="36" y="${y+28}" ${F} font-size="22" font-weight="bold" fill="#FFFFFF">${t}</text>`;y+=52};
o+=`<text x="20" y="${y+30}" ${F} font-size="30" font-weight="bold" fill="#3A2A5A">頭和身體連起來：修前／修後對照</text><text x="20" y="${y+58}" ${F} font-size="16" fill="#6A5A8A">2026-12-15　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製）　做法：所有圓潤小人物加脖子，身體肩膀往上包，頭壓在脖子和肩膀上</text>`;y+=78;
const WD=['sit','pat','dad','sad','pig','dig','man','sip','nap'];
const MKS=[['human',{cl:'#FF9AB8'}],['bunny',{cl:'#B8E4FF'}],['cat',{cl:'#C8F0B0',pose:'wave'}],['bear',{cl:'#FFCB4D',pose:'clap'}],['puppy',{cl:'#D8C8FF',pose:'sit',look:1}],['mouse',{cl:'#FFB8A0',pose:'back'}],['piglet',{cl:'#7EC6F0',pose:'hold'}],['lamb',{cl:'#FFE08A'}],['chick',{cl:'#FF9AB8'}]];
const RD=['dogshiba','pupcorgi','seal','croc43','owl42','chameleon45','lion','doghusky','pupfu'];
[['phonics 圖卡',k=>k.ART31.card(WD[0])]].length;
[['① phonics 圖卡',(X,i)=>X.ART31.card(WD[i]),WD],['② 場景裡的小朋友和觀眾（MK）',(X,i)=>`<svg viewBox="0 0 100 100">${X.__MK31(MKS[i][0],MKS[i][1])}</svg>`,MKS.map(m=>m[0]+(m[1].pose?' '+m[1].pose:''))],['③ ROUND31 補的動物',(X,i)=>X.ROUND31.body(RD[i],'wave'),RD]].forEach(([t,f,labs])=>{
 head(t);o+=`<text x="20" y="${y+16}" ${F} font-size="17" font-weight="bold" fill="#C85A74">修前</text>`;labs.forEach((l,i)=>{try{cell(80+i*195,y,180,180,f(B,i),'')}catch(e){console.log('B',t,i,e.message)}});y+=196;
 o+=`<text x="20" y="${y+16}" ${F} font-size="17" font-weight="bold" fill="#3E9A50">修後</text>`;labs.forEach((l,i)=>{try{cell(80+i*195,y,180,180,f(A,i),l)}catch(e){console.log('A',t,i,e.message)}});y+=230});
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${y}" viewBox="0 0 ${W} ${y}"><rect width="100%" height="100%" fill="#FFFFFF"/>${o}</svg>`;
fs.writeFileSync('/tmp/b31cmp.svg',svg);cp.execSync(`rsvg-convert /tmp/b31cmp.svg -o "${out}"`);console.log(out,W,y);
