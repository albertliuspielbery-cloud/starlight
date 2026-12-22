// 離線：第 1～10 章白天版 → 改前（2.7）／現在（3.2 換色）SVG
const fs=require('fs');const R='/home/claude/w/s7/';let src=fs.readFileSync(__dirname+'/r4_src.js','utf8');src=src.slice(0,src.indexOf('// ---- 安裝到遊戲'));
const G={};const st=()=>({style:{},appendChild(){},set textContent(x){}});new Function('G','S','window','document',src)(G,{lite:false},G,{getElementById:()=>null,createElement:st,head:st(),documentElement:st()});
const m=fs.readFileSync(R+'mods/n27d_look.js','utf8');const {DAYIFY,A27CFG}=new Function(m.slice(m.indexOf('function DAYIFY'),m.indexOf('/* ---------- 1. 第 1～11'))+'\nreturn {DAYIFY,A27CFG}')();
const t=fs.readFileSync(R+'mods/n32d_scene1_50.js','utf8');const {recolor}=new Function(t.slice(t.indexOf('const VC=new Map();'),t.indexOf('const VMEMO=new Map();'))+'\nreturn {recolor}')();
const K=['forest','lake','hall','museum','rainbow','sea','cloud','ice','candy','space'];const W=1088,H=744;console.log(Object.keys(G.RD40BG).join());
K.forEach((k,i)=>{const n=i+1;const f=G.RD40BG[k];if(!f)return console.log('none',k);const day=DAYIFY(f(W,H),A27CFG[n]);const p0=t.indexOf('\n d27_'+n+':');const vm=/vivid:(\{[^}]*\})/.exec(t.slice(p0));if(p0<0)console.log('no cfg',n);const o=new Function('return '+vm[1])();
 const w=(a,s)=>fs.writeFileSync(`${__dirname}/d${n}_${a}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${s}</svg>`);w('old',day);const at=t.indexOf('\n d27_'+n+':');const seg=t.slice(at,t.indexOf('\n d27_'+(n+1)+':')<0?at+4000:t.indexOf('\n d27_'+(n+1)+':'));let r=day;const gm=/grad:(\{[^}]*\})/.exec(seg),sm=/sub:(\[\[[\s\S]*?\]\])/.exec(seg);
 if(gm){const g=new Function('return '+gm[1])();Object.keys(g).forEach(k2=>{let c=0;r=r.replace(new RegExp('(<(?:linear|radial)Gradient id="'+k2+'"[^>]*>)[\\s\\S]*?(</(?:linear|radial)Gradient>)'),(m,a,b)=>{c++;return a+g[k2].map((x,i,A)=>`<stop offset="${i/(A.length-1)}" stop-color="${x}"/>`).join('')+b});if(!c)console.log('grad 沒有',n,k2)})}
 if(sm)new Function('return '+sm[1])().forEach(([a,b])=>{if(!r.includes(a))console.log('sub 沒有',n,a);r=r.split(a).join(b)});
 w('new',recolor(r,o))});
