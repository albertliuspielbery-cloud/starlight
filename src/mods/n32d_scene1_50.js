/* ================= 3.2 第 1～50 章場景升級（n32d_scene1_50.js）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 用 3.1 的升級工具 n31d3_scene.js（SCN31），這個檔只寫設定和幾個新的小東西、框景，不改任何原本的檔、不改場景名字和尺寸。
 * 標準照 3.1 家長定案：遠景空氣感、前景框景（不擋題目卡、答案卡、角色）、一致的主光和柔和接地陰影、地面牆面質感、每章換主題的生活小東西；
 *   霧和光都在角色後面；白紙、畫布、白板不打光；第 1～50 章闖關畫面的暗紗照第 51 章以後調淡；夜景章保持夜晚但比較亮。
 * 2.7 重畫成白天的第 1～11、15、25 章：闖關畫面用的是 RD40BG['d27_章']（白天版），這裡把那一張也包起來升級（CFG 的 key 就叫 d27_1…）。
 * 舊場景有的整張包在一個 <g transform="translate(0 0) scale(1)"> 裡：先把這一層拆開（畫出來完全一樣），工具才找得到天空、地面、角色。
 * 闖關畫面：題目列下緣（band）照第 51 章以後的量法，上方框景不畫、下方框景不壓到題目列；第一次進地圖就先在閒的時候做好這一章闖關的場景（prewarm）。
 * 第一階段樣張（12/22 家長 14:27「可以，依建議繼續」）→ 第二階段整批：第 1～50 章闖關用的 50 張（第 1～11、15、25 章是白天版 d27_章）全部升級；
 *   第 1～11、15、25 章原本的夜景版 CHBG（地圖用）做輕的（月光、天光、一兩個小東西）。房間窗外、攝影師的第 1～11 章請用 RD40BG['d27_章'](W,H)（升級後的白天版）。
 *   SCN31.on=false 可以整個關掉比對。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const SCN=window.SCN31;if(!SCN||!SCN.CFG||!SCN.wrap){console.log('n32d: 沒有 SCN31');return}
const n1=v=>Math.round(v*10)/10;
const C32=window.C32SCN=window.C32SCN||{};
/* ---------- 0. 小工具（畫小東西用；原點在底部中間，單位≈800×400 畫面的 1px） ---------- */
const e_=(cx,cy,rx,ry,f,x='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"${x}/>`;
const r_=(x,y,w,h,f,rr=0,xx='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"${rr?` rx="${rr}"`:''} fill="${f}"${xx}/>`;
const p_=(d,f,x='')=>`<path d="${d}" fill="${f}"${x}/>`;
const s_=(d,c,w,x='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const c_=(cx,cy,r,f,x='')=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"${x}/>`;
const OP=a=>` opacity="${a}"`;const WH='#FFFFFF';
// 發光（徑向漸層，夜景裡比平塗的圓自然）：c 是工具給小東西的 ctx（有 id、addDefs）
const GLOW=(c,x,y,r,a=.5,col='#FFF2B0')=>{const id=c&&c.id?c.id('c32gw'+Math.round(a*100)+col.slice(1)):null;if(!id)return c_(x,y,r,col,OP(a*.4));if(!c.__c32g)c.__c32g={};if(!c.__c32g[id]){c.__c32g[id]=1;c.addDefs(`<radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="${a}"/><stop offset=".45" stop-color="${col}" stop-opacity="${n1(a*.35*100)/100}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`)}return `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`};
/* ---------- 1. 拆掉整張外面那一層 <g transform="translate(x y) scale(s)">（第 1～12、16、18、20 章的舊場景：整張設計稿包在一層縮放裡） ----------
 * 工具要看得到最上層的天空、地面、角色才會動作，所以把這一層拆開：形狀（path、rect、circle、ellipse、polygon、line）直接把座標換算好（畫出來一樣），
 * 其他元素（有 class 會動的、自己有 transform 的、用 pattern 填色的）外面各包一層同樣的 transform（CSS 動畫不受影響）。
 * 用 userSpaceOnUse 的漸層：複製一份加 gradientTransform。換算結果記住最後幾張（同一張字串不重算）。 */
function tops(str){const re=/<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;let m,dep=0,cur=null;const L=[];
 while((m=re.exec(str))){if(m[1]){dep--;if(dep===0&&cur){cur.e=re.lastIndex;cur.ie=m.index;L.push(cur);cur=null}continue}
  if(dep===0)cur={tag:m[2],a:m[3],s:m.index,is:re.lastIndex};
  if(m[4]){if(dep===0&&cur){cur.e=re.lastIndex;cur.ie=cur.is;cur.sc=1;L.push(cur);cur=null}}else dep++}
 return L}
const GT=/^\s*transform="\s*translate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*\)\s*scale\(\s*([\d.]+)\s*\)\s*"\s*$/;
const f2=v=>{const r=Math.round(v*100)/100;return Object.is(r,-0)?'0':String(r)};
const PN={M:2,L:2,T:2,H:1,V:1,C:6,S:4,Q:4,A:7,Z:0};
function xfD(d,s,tx,ty){const T=d.match(/[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g);if(!T)return d;let out='',cmd='',k=0,first=true,num=false;
 for(const t of T){if(/[A-Za-z]/.test(t)){if(cmd)first=false;cmd=t;k=0;out+=t;num=false;continue}
  const v=+t,C=cmd.toUpperCase(),n=PN[C];if(!n){out+=(num?' ':'')+t;num=true;continue}let abs=cmd===C;const j=k%n;if(cmd==='m'&&first&&k<2)abs=true;k++;let r;
  if(C==='H')r=abs?v*s+tx:v*s;else if(C==='V')r=abs?v*s+ty:v*s;
  else if(C==='A')r=j<2?v*s:j<5?v:j===5?(abs?v*s+tx:v*s):(abs?v*s+ty:v*s);
  else r=abs?(j%2===0?v*s+tx:v*s+ty):v*s;
  out+=(num?' ':'')+f2(r);num=true}
 return out}
const SHAPE=/^(path|rect|circle|ellipse|polygon|polyline|line)$/;
const XA={x:'x',y:'y',cx:'x',cy:'y',x1:'x',y1:'y',x2:'x',y2:'y',width:'s',height:'s',r:'s',rx:'s',ry:'s','stroke-width':'s'};
const FMEMO=new Map();
function flat(str){if(typeof str!=='string'||str.length<200)return str;const mm=FMEMO.get(str);if(mm)return mm;
 let res=str;try{const L=tops(str);if(L.length<=12){const gi=L.findIndex(e=>e.tag==='g'&&!e.sc&&e.e-e.s>str.length*.4&&GT.test(e.a));
  if(gi>=0){const G=L[gi],[,a1,a2,a3]=GT.exec(G.a),tx=+a1,ty=+a2,s=+a3;const inner=str.slice(G.is,G.ie);
   if(tx===0&&ty===0&&s===1)res=str.slice(0,G.s)+inner+str.slice(G.e);
   else{const TR=`translate(${f2(tx)} ${f2(ty)}) scale(${s})`;
    // 用 pattern 填色的、userSpaceOnUse 漸層
    const pats=new Set();str.replace(/<pattern\s[^>]*id="([^"]+)"/g,(m,i)=>{pats.add(i);return m});
    const usg={};str.replace(/<(linearGradient|radialGradient)\s([^>]*)>/g,(m,t,a)=>{const i=/\sid="([^"]+)"/.exec(' '+a);if(i&&/gradientUnits="userSpaceOnUse"/.test(a))usg[i[1]]=1;return m});
    let clones='';const cl={};const cloneG=i=>{if(cl[i])return cl[i];const re=new RegExp('<(linearGradient|radialGradient)((?:\\s[^>]*?)?\\sid="'+i.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"[^>]*)>([\\s\\S]*?)</\\1>');const m=re.exec(str);
     if(!m)return null;const nid=i+'c32';let at=m[2].replace(/\sid="[^"]+"/,` id="${nid}"`);at=/gradientTransform="/.test(at)?at.replace(/gradientTransform="/,`gradientTransform="${TR} `):at+` gradientTransform="${TR}"`;
     clones+=`<${m[1]} ${at.trim()}>${m[3]}</${m[1]}>`;cl[i]=nid;return nid};
    let body='';tops(inner).forEach(e=>{const el=inner.slice(e.s,e.e);const a=e.a;
     const refs=[];a.replace(/url\(#([^)"']+)\)/g,(m,i)=>{refs.push(i);return m});
     const bake=SHAPE.test(e.tag)&&!/\stransform=/.test(a)&&!/\sstyle=/.test(a)&&!refs.some(i=>pats.has(i))&&refs.every(i=>!usg[i]||cloneG(i));
     if(!bake){body+=`<g transform="${TR}">${el}</g>`;return}
     let na=a.replace(/\s([a-z][\w-]*)="([^"]*)"/g,(m,k2,v)=>{const t=XA[k2];
      if(k2==='d'&&e.tag==='path')return ` d="${xfD(v,s,tx,ty)}"`;
      if(k2==='points'){let q=0;return ` points="${v.trim().split(/[\s,]+/).map(x=>f2(q++%2?+x*s+ty:+x*s+tx)).join(' ')}"`}
      if(t&&v!==''&&!isNaN(+v)){if(e.tag==='circle'&&k2==='r'||t==='s')return ` ${k2}="${f2(+v*s)}"`;return ` ${k2}="${f2(t==='x'?+v*s+tx:+v*s+ty)}"`}
      if(k2==='stroke-dasharray')return ` ${k2}="${v.split(/[\s,]+/).map(x=>isNaN(+x)?x:f2(+x*s)).join(' ')}"`;return m});
     if(e.tag==='rect'&&!/\sx="/.test(' '+na))na+=` x="${f2(tx)}"`;if(e.tag==='rect'&&!/\sy="/.test(' '+na))na+=` y="${f2(ty)}"`;
     if((e.tag==='circle'||e.tag==='ellipse')&&!/\scx="/.test(' '+na))na+=` cx="${f2(tx)}"`;if((e.tag==='circle'||e.tag==='ellipse')&&!/\scy="/.test(' '+na))na+=` cy="${f2(ty)}"`;
     if(/\sstroke="/.test(na)&&!/\sstroke-width="/.test(na)&&!/stroke="none"/.test(na))na+=` stroke-width="${f2(s)}"`;
     na=na.replace(/url\(#([^)"']+)\)/g,(m,i)=>usg[i]&&cl[i]?`url(#${cl[i]})`:m);
     body+=`<${e.tag}${na}`+(e.sc?'/>':`>${inner.slice(e.is,e.ie)}</${e.tag}>`)});
    res=(clones?`<defs>${clones}</defs>`:'')+str.slice(0,G.s)+body+str.slice(G.e)}}}}catch(e){console.log('c32 flat',e);res=str}
 FMEMO.set(str,res);if(FMEMO.size>6)FMEMO.delete(FMEMO.keys().next().value);return res}
C32.flat=flat;
// 包一層「先拆再給工具」：放在 SCN31 包裝的裡面（工具量到的是拆好的）
//   CFG[k].pick={ground:'正規式',sun:'正規式'}：拆好以後找第一個符合的最上層元素，告訴工具地面是哪一塊（groundIdx）、主光從哪裡來（light.idx）
const PICK={},PMEMO=new Map();
const num=(a,n)=>{const m=a.match(new RegExp('\\s'+n+'="(-?[\\d.]+)"'));return m?+m[1]:NaN};
function picks(k,str){const C1=SCN.CFG[k],P=C1&&(C1.__pick||{});if(!C1||typeof str!=='string')return;let r=PMEMO.get(str);
 if(!r){r={};const L=tops(str);Object.keys(P).forEach(n=>{const re=new RegExp(P[n]);const i=L.findIndex(e=>re.test(str.slice(e.s,Math.min(e.e,e.s+600))));if(i>=0)r[n]=i});const C0=SCN.CFG[k];if(C0.ban){const re=new RegExp(C0.ban);r.ban=[];L.forEach((e,i)=>{if(e.tag!=='defs'&&re.test(str.slice(e.s,Math.min(e.e,e.s+400))))r.ban.push(i)})}
  r.rug=[];L.forEach((e,i)=>{if(e.tag==='ellipse'){const a=num(e.a,'rx'),b=num(e.a,'ry');if(a>b*1.8)r.rug.push(i)}});PMEMO.set(str,r);if(PMEMO.size>6)PMEMO.delete(PMEMO.keys().next().value)}
 PICK[k]=r}
/* 顏色多一些（家長 12/22「場景顏色可以多一些」）：場景裡不會動的東西（沒有 class 的最上層元素和它們用的漸層）彩度提高一點，
 * 植物綠一點、天空和水藍一點；白、灰、很淡、很暗的不動，亮度不降（不會變暗）；會動的角色、小動物（有 class）完全不動。
 * CFG[k].vivid={s:一般彩度倍數,g:綠色,b:藍色}；vivid:false 關掉。字串層換色，結果記住（同一張不重算）。 */
const VC=new Map();
function vcol(h,o){const key=h+'|'+o.s+'|'+o.g+'|'+o.b;let v=VC.get(key);if(v)return v;let x=h.slice(1);if(x.length===3)x=x.split('').map(c=>c+c).join('');
 const r=parseInt(x.slice(0,2),16)/255,g=parseInt(x.slice(2,4),16)/255,b=parseInt(x.slice(4,6),16)/255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;let hh=0,ss=0;
 if(d){ss=d/(1-Math.abs(2*l-1));hh=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;hh*=60;if(hh<0)hh+=360}
 if(ss<.12||l>.965||l<.1){v=h}else{const k=hh>=75&&hh<=150?o.g:hh>=185&&hh<=238?o.b:hh>150&&hh<185?Math.min(o.s,1.1):o.s;/* 薄荷、青綠色（常是天空、水）只加一點點 */let s2=Math.min(1,ss*k+(k>1?.03:0));if(hh>=75&&hh<=150)s2=Math.min(s2,Math.max(ss,.58));/* 綠色最多到這裡，再高就變螢光 */let l2=l;if(k>1.2&&l>.82)l2=l-.025;   // 很淡的綠、藍深一點點才看得出顏色
  const C=(1-Math.abs(2*l2-1))*s2,X2=C*(1-Math.abs((hh/60)%2-1)),mm=l2-C/2;const [r1,g1,b1]=hh<60?[C,X2,0]:hh<120?[X2,C,0]:hh<180?[0,C,X2]:hh<240?[0,X2,C]:hh<300?[X2,0,C]:[C,0,X2];
  v='#'+[r1,g1,b1].map(t=>Math.round(Math.max(0,Math.min(1,t+mm))*255).toString(16).padStart(2,'0')).join('').toUpperCase()}
 VC.set(key,v);if(VC.size>4000)VC.clear();return v}
const HEXRE=/#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})(?![0-9A-Za-z_-])/g;
const recolor=(t,o)=>t.replace(HEXRE,(m,hx,off,all)=>{const p=all[off-1];if(p==='('||p==='"'&&all.slice(off-6,off-1)==='href=')return m;return vcol(m,o)});
const VMEMO=new Map();
function vivid(k,str){const C=SCN.CFG[k];if(!C||C.vivid===false||typeof str!=='string')return str;const mm=VMEMO.get(str);if(mm)return mm;
 const o=Object.assign({s:1.15,g:1.3,b:1.25},C.vivid||{});let res=str;
 try{const L=tops(str);const refs=new Set();let out='',p=0;
  L.forEach(e=>{const t=str.slice(e.s,e.e);if(/^defs$/i.test(e.tag)||/\sclass="/.test(t))return;t.replace(/url\(#([^)"']+)\)/g,(m,i)=>{refs.add(i);return m})});
  L.forEach(e=>{const t=str.slice(e.s,e.e);out+=str.slice(p,e.s);p=e.e;
   if(/^defs$/i.test(e.tag))out+=t.replace(/<(linearGradient|radialGradient)\b([^>]*)>([\s\S]*?)<\/\1>/g,(m,tg,a,body)=>{const i=/\sid="([^"]+)"/.exec(a);return i&&refs.has(i[1])?`<${tg}${a}>${recolor(body,o)}</${tg}>`:m});
   else if(/\sclass="/.test(t))out+=t;else out+=recolor(t,o)});
  res=out+str.slice(p)}catch(e){console.log('c32 vivid',e);res=str}
 VMEMO.set(str,res);if(VMEMO.size>6)VMEMO.delete(VMEMO.keys().next().value);return res}
C32.vivid=vivid;
// 直的畫面（手機直放）另外一組位置：CFG[k].P={det:[…],fr:[…]}；工具讀 det／fr 時看剛剛這一張是不是直的
const CUR={W:800,H:400};
// 扁扁的橢圓（地毯、影子）不當成要打光的物體
// 指定位置的小東西和框景：接在整片效果後面
function usePut(k){const C=SCN.CFG[k];if(!C||C.__put||!(C.put||C.front))return;Object.defineProperty(C,'__put',{value:1,enumerable:false});C.det=(C.det||[]).concat(C.put?[['c32put',0,0,{}]]:[],C.front?[['c32front',0,0,{}]]:[])}
function useRug(k){const C=SCN.CFG[k];if(!C||C.__rug)return;Object.defineProperty(C,'__rug',{value:1,enumerable:false});const N0=C.noShade||[];Object.defineProperty(C,'noShade',{enumerable:true,configurable:true,get(){return N0.concat((PICK[k]&&PICK[k].rug)||[])}})}
function useOrient(k){const C=SCN.CFG[k];if(!C||!C.P||C.__P)return;Object.defineProperty(C,'__P',{value:C.P,enumerable:false});
 Object.keys(C.P).forEach(n=>{const L0=C[n];Object.defineProperty(C,n,{enumerable:true,configurable:true,get(){return CUR.H>CUR.W*1.1?C.__P[n]:L0}})})}
// 夜景版的四角暗角（2.4 的 r4…vg 長方形）：vig 設定把它調淡（2.7 白天版是整個拿掉）
const VIGRE=/<rect[^>]*fill="url\(#r4\w*vg\d+\)"[^>]*\/>/g;
// 原本場景裡位置不安全的東西挪開（只搬位置，不改圖）：move:[[正規式,橫的 dx,橫的 dy,直的 dx,直的 dy]]（畫面比例）
//   第一項寫成 [正規式,往前幾個,一共幾個]：找第一個符合的，連同前後一整組（例如沙發）一起搬
function moveEls(str,M,W,H){try{const P=H>W*1.1;let out='',p=0;const TL=tops(str);const grp=M.map(x=>{if(!Array.isArray(x[0]))return null;const re=new RegExp(x[0][0]);const i=TL.findIndex(e=>re.test(str.slice(e.s,Math.min(e.e,e.s+400))));return i<0?[-1,-1]:[i-x[0][1],i-x[0][1]+x[0][2]-1]});TL.forEach((e,ei)=>{const t=str.slice(e.s,e.e);const m=!/^defs$/i.test(e.tag)&&M.find((x,j)=>grp[j]?ei>=grp[j][0]&&ei<=grp[j][1]:new RegExp(x[0]).test(t.slice(0,900)));out+=str.slice(p,e.s);p=e.e;out+=!m?t:m[1]==='mir'?`<g transform="translate(${f2(W)} ${f2((m[2]||0)*H)}) scale(-1 1)">${t}</g>`:`<g transform="translate(${f2((P&&m[3]!=null?m[3]:typeof m[1]==='function'?m[1]():m[1])*W)} ${f2((P&&m[4]!=null?m[4]:m[2])*H)})">${t}</g>`});return out+str.slice(p)}catch(e){return str}}
const subs=(r,L)=>{L.forEach(([a,b])=>{r=a.slice(0,3)==='re:'?r.replace(new RegExp(a.slice(3),'g'),b):r.split(a).join(b)});return r};
/* 故事頁、開場頁：人物固定站在畫面中間下面（腳大約在 92%），有的章剛好站在馬路、小溪、自行車道、營火上。
 * 只在故事頁：NEAR 在前面加一條人行道或草地讓人物站在上面；CFG[k].smove 用故事頁自己的搬法。闖關、地圖、窗外、攝影師都不變。
 * all:1 ＝每個地方都加（第 11、17、49 章闖關時，公主和寵物在 iPhone 上會站到馬路或自行車道上，所以前面都加人行道或草地）；all:'P' ＝只有直放才加（第 38 章，人物會站到溪水裡），高度用 yP。 */
const WIDE=()=>innerWidth>innerHeight&&innerHeight<520;   // 手機橫放：故事頁的圖是寬的（其他是方的或直的，只看得到中間）
let STORY=0;const inStory=()=>{try{return !!STORY||/^story/.test(String(S.screen))}catch(e){return false}};
const NEAR={street:{t:'walk',c:'#7468A8',l:'#9A8CCB',j:'#5E5392'},traffic17:{t:'walk',all:1},town:{t:'walk',after:'url\\(#tnsw2\\)'},fire46out:{t:'walk'},police47out:{t:'walk'},police47road:{t:'walk'},
 creek38:{t:'grass',y:.83,c:'#6CC04A',c2:'#4E9A3A',all:'P',yP:.895},park49:{t:'grass',y:.86,c:'#8EDC6E',c2:'#5AB45A',all:1},d27_11:{t:'walk',all:1},park49path:{t:'grass',y:.86,c:'#8ED67A',c2:'#5AB45A'}};
function nearBand(r,k,W,H,ST){const N=NEAR[k];if(!N)return r;const y=(!ST&&N.yP||N.y||.893)*H,u=H/400;let g='';
 if(N.t==='walk'){g=`<rect x="-400" y="${f2(y)}" width="${W+800}" height="${f2(H-y+6)}" fill="${N.c||'#E8DCCB'}"/><rect x="-400" y="${f2(y)}" width="${W+800}" height="${f2(4*u)}" fill="${N.l||'#C9BBA8'}"/>`;let j='';for(let x=-400;x<W+400;x+=44*u)j+=`M${f2(x+(x-W/2)*.04)} ${f2(y+4*u)}L${f2(x+(x-W/2)*.16)} ${f2(H+4)}`;g+=`<path d="${j}M-400 ${f2(y+(H-y)*.5)}H${W+400}" stroke="${N.j||'#CDBFAC'}" stroke-width="${f2(1.2*u)}" fill="none"/>`}
 else{let d=`M-400 ${f2(H+6)}V${f2(y+6*u)}`;for(let x=-400,i=0;x<W+400;x+=100*u,i++)d+=`Q${f2(x+50*u)} ${f2(y+(i%2?9:-7)*u)} ${f2(x+100*u)} ${f2(y+5*u)}`;g=`<path d="${d}V${f2(H+6)}Z" fill="${N.c}"/>`;let t='';for(let x=-390,i=0;x<W+400;x+=23*u,i++){const yy=y+(14+(i*37%40))*u;t+=`M${f2(x)} ${f2(yy)}q${f2(1*u)} ${f2(-5*u)} ${f2(-1.5*u)} ${f2(-9*u)}M${f2(x+3*u)} ${f2(yy)}q${f2(1*u)} ${f2(-4*u)} ${f2(4*u)} ${f2(-7*u)}`}g+=`<path d="${t}" stroke="${N.c2}" stroke-width="${f2(1.6*u)}" fill="none" stroke-linecap="round" opacity=".6"/>`}
 const L=tops(r);let at=r.length;if(N.after){const e=L.find(e=>new RegExp(N.after).test(r.slice(e.s,Math.min(e.e,e.s+400))));if(e)at=e.e}else{const e=L.find(e=>/class="a2(7fg|4f)"/.test(r.slice(e.s,e.e)));if(e)at=e.s}
 return r.slice(0,at)+g+r.slice(at)}
function flatWrap(obj,k){if(!obj||typeof obj[k]!=='function'||obj[k].__c32f||obj[k].__s31)return false;const f=obj[k];
 const g=function(W,H){CUR.W=+W||800;CUR.H=+H||400;let r=f.apply(this,arguments);if(typeof r==='string'&&SCN.on!==false){r=flat(r);const C=SCN.CFG[k];const ST=inStory();if(C&&C.move)r=moveEls(r,ST&&C.smove||C.move,CUR.W,CUR.H);const NA=NEAR[k]&&NEAR[k].all;if(ST||NA===1||NA==='P'&&CUR.H>CUR.W*1.1)r=nearBand(r,k,CUR.W,CUR.H,ST);if(C&&C.sub)r=subs(r,C.sub);if(C&&C.grad)Object.keys(C.grad).forEach(g=>{r=r.replace(new RegExp('(<(?:linear|radial)Gradient id="'+g+'"[^>]*>)[\\s\\S]*?(</(?:linear|radial)Gradient>)'),(m,a,b)=>a+C.grad[g].map((c,i,A)=>`<stop offset="${i/(A.length-1)}" stop-color="${c}"/>`).join('')+b)});if(C&&C.vig!=null)r=r.replace(VIGRE,m=>m.replace(/\s*\/>$/,` opacity="${C.vig}"/>`));picks(k,r);r=vivid(k,r)}return r};g.__c32f=1;g.__c32o=f;obj[k]=g;return true}
// 設定裡的 pick 變成工具讀得到的 groundIdx／light（getter：讀剛剛那一張拆好時找到的層號）
function usePick(k){const C=SCN.CFG[k];if(!C||!C.pick||C.__pick)return;Object.defineProperty(C,'__pick',{value:C.pick,enumerable:false});
 if(C.pick.ground)Object.defineProperty(C,'groundIdx',{enumerable:true,configurable:true,get(){const v=PICK[k]&&PICK[k].ground;return v==null?undefined:v}});
 if(C.pick.sun){const L0=C.light||null;Object.defineProperty(C,'light',{enumerable:true,configurable:true,get(){const v=PICK[k]&&PICK[k].sun;return v==null?(L0||undefined):Object.assign({},L0||{},{idx:v})}})}}
/* ---------- 2. 新的小東西（這幾章的主題） ---------- */
Object.assign(SCN.LIB,{
 // 森林：野餐籃、樹樁、莓果叢、蝴蝶
 c32basket:{w:36,h:26,f:()=>s_('M-11 -14q11 -16 22 0','#9A6A3A',2.4)+p_('M-15 -14h30l-3 14h-24z','#C8904A')+[-9,-3,3,9].map(x=>s_(`M${x} -13v12`,'#A8743A',1.2,OP(.6))).join('')+s_('M-14 -8h28','#A8743A',1.2,OP(.6))+p_('M-16 -15h32l-2 5h-28z','#FF8A9A')+[-12,-4,4,12].map(x=>r_(x-2,-15,4,5,WH,0,OP(.7))).join('')+p_('M6 -14h9l-3 14h-6z','#2A1A4A',OP(.12))+c_(-6,-17,2.6,'#FF5A6A')+c_(-2,-18,2.2,'#7FCB6A')},
 c32stump:{w:34,h:22,f:()=>p_('M-14 0v-14q14 -5 28 0v14z','#A8743E')+e_(0,-14,14,4.4,'#E8C08A')+e_(0,-14,9,2.8,'none',' stroke="#C89A60" stroke-width="1"')+e_(0,-14,4,1.3,'#C89A60')+p_('M5 0v-13q5 -1 9 -1v14z','#2A1A4A',OP(.14))+s_('M-9 -10v8M-3 -9v9','#8A5A2A',1,OP(.5))+r_(9,-24,3,7,'#FFF4E0',1.2)+p_('M5 -23q5.5 -9 11 0z','#FF6A5A')+c_(8,-24.5,1,WH)},
 c32berry:{w:34,h:24,f:()=>p_('M-16 0q-3 -16 8 -18q6 -9 14 -4q10 -2 10 10q4 6 0 12z','#3E9A4A')+p_('M-12 -3q-1 -11 7 -12q5 -6 11 -2q7 0 7 8','#5FB86A')+[[-8,-9],[-2,-13],[5,-10],[9,-5],[-4,-5],[2,-6]].map(([x,y])=>c_(x,y,2,'#5A7AE8')+c_(x-.6,y-.6,.6,WH,OP(.8))).join('')},
 c32bfly:{w:34,h:18,air:1,f:o=>(o.alt2?[[-8,-6,'#B9A0F4','#9A80E8'],[9,-12,'#7FC8F0','#5AA8E0']]:[[-8,-6,'#FFB3D9','#FF8AC0'],[9,-12,'#FFE27A','#FFC84A']]).map(([x,y,c1,c2])=>e_(x-3.4,y-2,3.6,2.8,c1)+e_(x+3.4,y-2,3.6,2.8,c1)+e_(x-2.4,y+1.6,2.4,2,c2)+e_(x+2.4,y+1.6,2.4,2,c2)+r_(x-.6,y-3,1.2,6,'#7A5AA8',.6)).join('')},
 // 夜晚觀星：營燈（會發光）、保溫瓶和杯子、星座圖卷軸、螢火蟲
 c32clamp:{w:16,h:26,f:(o,c)=>GLOW(c,0,-13,20,.55)+r_(-5,-4,10,4,'#5A6A9A',1.5)+r_(-4,-19,8,15,'#FFE6A0',3)+r_(-2.4,-17,2,11,WH,1,OP(.7))+r_(-5,-22,10,4,'#5A6A9A',1.5)+s_('M-3 -22q3 -6 6 0','#5A6A9A',1.4)},
 c32cocoa:{w:26,h:22,f:()=>r_(-11,-20,9,20,'#E86A7A',3)+r_(-11,-22,9,4,'#C8506A',1.5)+r_(-9.6,-18,2.4,14,WH,1,OP(.4))+r_(2,-9,9,9,'#FFF4E0',2.4)+s_('M11 -7q4 1 0 5','#FFF4E0',1.6)+e_(6.5,-9,4,1.2,'#9A6A3A')+s_('M5 -12q-1 -3 1 -5M8 -12q-1 -3 1 -5',WH,1,OP(.6))},
 c32chart:{w:34,h:12,f:()=>p_('M-15 -1l3 -9h26l-3 9z','#2E3A7A')+p_('M-15 -1l3 -9h3l-3 9z','#4A5AA8')+e_(-14,-5,2.4,5,'#E8D8B0')+e_(14,-5,2.4,5,'#E8D8B0')+[[-6,-6],[-1,-4],[4,-7],[8,-4]].map(([x,y])=>c_(x,y,.9,'#FFE27A')).join('')+s_('M-6 -6L-1 -4L4 -7L8 -4','#FFE27A',.5,OP(.6))},
 c32flies:{w:46,h:26,flat:1,f:(o,c)=>[[-18,-10],[-6,-20],[6,-8],[16,-18],[0,-14],[20,-6]].map(([x,y],i)=>GLOW(c,x,y,5.5,.6)+c_(x,y,1.3,i%2?'#FFF6C0':'#E8FFA0')).join('')},
 // 圖書館的還書推車（兩層彩色的書）
 c32cart:{w:46,h:42,f:()=>r_(-20,-38,3,34,'#8A6AA8',1.4)+r_(17,-38,3,34,'#8A6AA8',1.4)+r_(-20,-20,40,3,'#B898D8',1)+r_(-20,-7,40,3,'#B898D8',1)+s_('M-19 -38q19 -5 38 0','#8A6AA8',2.4)+[[-16,'#FF8A8A',14],[-12,'#FFD24D',12],[-8,'#8ED68A',15],[-3,'#7FC8F0',13],[2,'#B9A0F4',14],[7,'#FFB36A',12],[11,'#FF9AB8',15]].map(([x,c,h])=>r_(x,-20-h,4,h,c,.8)).join('')+[[-15,'#7FC8F0',10],[-10,'#FFB36A',9],[-5,'#B9A0F4',10],[1,'#FF8A8A',9],[6,'#8ED68A',10],[11,'#FFD24D',9]].map(([x,c,h])=>r_(x,-7-h,4.4,h,c,.8)).join('')+c_(-16,-2.4,2.6,'#5A5A78')+c_(16,-2.4,2.6,'#5A5A78')},
 // 診所候診室：玩具、繪本、飲水機
 c32toys:{w:36,h:22,f:()=>r_(-16,-10,10,10,'#FF9AB8',2)+r_(-5,-10,10,10,'#9FD8F4',2)+r_(-11,-20,10,10,'#FFE27A',2)+r_(-14,-9,3,8,WH,1,OP(.35))+p_('M-8 -18h4v-1h-4z','#FFFFFF',OP(.4))+c_(12,-6,6,'#8ED68A')+p_('M6 -6a6 6 0 0 0 12 0z','#6CC07A')+c_(10,-8.4,1.6,WH,OP(.6))},
 c32books:{w:26,h:18,f:()=>r_(-11,-6,22,6,'#7FB8F0',1.5)+r_(-10,-6,20,1.4,WH,.7,OP(.5))+r_(-9,-11,19,5,'#FF9A8A',1.5)+r_(-9,-11,3,5,'#E8786A',1)+r_(-10,-16,17,5,'#FFD27A',1.5)+c_(-2,-13.5,1.4,'#FF8AB8')+r_(9,-6,2,6,'#2A1A4A',0,OP(.1))},
 c32umb:{w:24,h:46,f:()=>{const U=(x,c,c2,tilt)=>`<g transform="rotate(${tilt} ${x} -12)">`+p_(`M${x} -8Q${x-4.2} -22 ${x-3} -34Q${x} -37 ${x+3} -34Q${x+4.2} -22 ${x} -8Z`,c)+p_(`M${x} -8Q${x+4.2} -22 ${x+3} -34Q${x+1.6} -35.6 ${x+.6} -35.4Q${x+2} -22 ${x} -8Z`,c2)+s_(`M${x-2.4} -28h4.8M${x-2.8} -21h5.6`,'#FFFFFF',.8,OP(.5))+s_(`M${x} -35V-41q0 -4 3.4 -4q3.4 0 3.4 3.4`,'#8A6A4A',1.6)+'</g>';
  return U(-4,'#FF8AA8','#E86A8A',-8)+U(5,'#7FC8F0','#5AA8D8',9)+r_(-10,-16,20,16,'#7AB8A8',3)+r_(-10,-16,20,3.4,'#9AD4C4',1.6)+r_(-8,-13,3,10,WH,1.4,OP(.35))+r_(4,-16,6,16,'#2A1A4A',2,OP(.1))}},
 // ---- 第二階段：每章主題的小東西（都是彩色、圓潤、沒有黑邊、沒有字） ----
 c32vase:{w:22,h:40,f:()=>r_(-8,-10,16,10,'#E8DCF8',2)+p_('M-6 -10Q-9 -20 -4 -26H4Q9 -20 6 -10Z','#7FC8F0')+p_('M2 -24Q7 -19 5 -11H6Q9 -20 4 -26Z','#2A1A4A',OP(.12))+r_(-4,-28,8,3,'#9AD8F8',1.4)+[[-7,-34,'#FF8AA8'],[0,-38,'#FFD24D'],[7,-33,'#B9A0F4'],[-3,-31,'#FFFFFF']].map(([x,y,c])=>s_(`M0 -28L${x} ${y}`,'#5FB86A',1.2)+c_(x,y,3.2,c)+c_(x,y,1.2,'#FFC24A')).join('')},
 c32slipper:{w:30,h:16,f:()=>e_(0,-4,14,4,'#FF9AB8')+e_(0,-5.4,12,2.6,'#FFB8CC')+p_('M-9 -6Q-4 -14 4 -12Q10 -11 10 -7Z','#DDF2FF')+p_('M-6 -8Q-2 -12 3 -11',WH,OP(.8))+c_(6,-10,1.8,'#FFE27A')},
 c32easel:{w:34,h:52,f:()=>s_('M-10 0L-2 -46M10 0L2 -46M6 -14L9 0','#B8864A',2.4)+r_(-14,-40,28,22,'#FFD27A',2)+r_(-12,-38,24,18,'#FFFDF6',1)+c_(-5,-31,3.4,'#FF8A8A')+p_('M-10 -21Q-2 -30 4 -24Q8 -28 11 -21Z','#8ED68A')+c_(5,-33,2.4,'#7FC8F0')+r_(-15,-19,30,3,'#9A6A3A',1.4)},
 c32coral:{w:40,h:30,f:()=>s_('M-12 0V-14M-12 -10L-18 -20M-12 -12L-6 -22','#FF8AA8',4)+s_('M4 0V-18M4 -12L-2 -24M4 -14L10 -26M10 -26L12 -30','#FFB36A',3.6)+s_('M16 0V-10M16 -8L20 -16','#B9A0F4',3.4)+c_(-18,-21,2.4,'#FFC8DA')+c_(-6,-23,2.4,'#FFC8DA')+c_(12,-30,2.2,'#FFE0B8')+e_(0,-1,18,2.4,'#F2DCA8')},
 c32chest:{w:34,h:26,f:()=>r_(-14,-14,28,14,'#C8844A',2)+p_('M-14 -14Q-14 -26 0 -26Q14 -26 14 -14Z','#D8945A')+r_(-14,-15,28,3,'#FFD24D')+r_(-2,-18,4,7,'#FFD24D',1)+r_(-12,-12,3,10,WH,1.4,OP(.25))+c_(-6,-27,2,'#FFE27A')+c_(4,-28,2.4,'#7FE0F0')+c_(9,-26,1.8,'#FF8AB8')},
 c32lolli:{w:20,h:44,f:()=>s_('M0 0V-26','#FFFFFF',2.4)+c_(0,-33,9,'#FF8AB8')+s_('M0 -33m-6 0a6 6 0 1 0 6 -6a4 4 0 1 1 -4 4','#FFFFFF',2,OP(.85))+c_(-3,-37,2,WH,OP(.6))},
 c32cupcake:{w:24,h:26,f:()=>p_('M-9 -10H9L7 0H-7Z','#7FC8F0')+[-6,-2,2,6].map(x=>s_(`M${x} -9V-1`,'#5AA8D8',1,OP(.6))).join('')+p_('M-10 -10Q-11 -18 -4 -18Q-2 -24 3 -21Q10 -20 10 -10Z','#FFC8DA')+c_(0,-23,3,'#FF5A7A')+[[-5,-14,'#FFE27A'],[3,-15,'#8ED68A'],[6,-12,'#B9A0F4']].map(([x,y,c])=>r_(x,y,2.4,1,c,.5)).join('')},
 c32planet:{w:30,h:22,air:1,f:()=>c_(0,-11,8,'#B9A0F4')+e_(0,-11,14,3.4,'none',' stroke="#FFD27A" stroke-width="1.8"')+c_(-3,-14,2.4,WH,OP(.4))+c_(3,-8,1.4,'#9A80E0')},
 c32crystal:{w:30,h:26,f:()=>p_('M-10 0L-12 -12L-8 -20L-4 -12L-4 0Z','#9AD8F8')+p_('M-2 0L-2 -16L3 -26L8 -16L8 0Z','#C8A8F8')+p_('M8 0L10 -10L14 -14L16 -6L14 0Z','#FFB8D8')+p_('M3 -26L8 -16L8 0L4 0Z','#2A1A4A',OP(.12))+s_('M0 -16L3 -22',WH,1,OP(.7))},
 c32chalk:{w:60,h:14,flat:1,f:()=>{let g='';[[-24,-2],[-12,-2],[-18,-8],[0,-2],[12,-2],[6,-8],[24,-2]].forEach(([x,y],i)=>{g+=`<path d="M${x-5} ${y}L${x+5} ${y}L${x+4} ${y-5}L${x-4} ${y-5}Z" fill="none" stroke="${RAINBOW[i%6]}" stroke-width="1.2"/>`});return g+r_(26,-3,5,2,'#FF8A8A',1)+r_(29,-6,5,2,'#7FC8F0',1)}},
 c32eggs:{w:32,h:18,f:()=>e_(0,-3,15,4,'#C8A06A')+s_('M-14 -4q14 6 28 0','#A8804A',1.2,OP(.6))+e_(-6,-9,5,6.4,'#F4E8D0')+e_(5,-10,5,6.4,'#E8F4D8')+e_(0,-6,4.4,5.6,'#FFE8C8')+[[-7,-11],[4,-12],[6,-8],[0,-7]].map(([x,y])=>c_(x,y,.9,'#C8A0E0')).join('')},
 c32cone:{w:16,h:24,f:()=>r_(-8,-3,16,3,'#FF8A4A',1)+p_('M-5 -3L-1.6 -22H1.6L5 -3Z','#FF9A5A')+p_('M-3.6 -10H3.6L3 -14H-3Z',WH)+p_('M1 -22L5 -3H2Z','#2A1A4A',OP(.12))},
 c32pumpkin:{w:28,h:20,f:()=>e_(-6,-8,7,8,'#FFA04A')+e_(6,-8,7,8,'#FFA04A')+e_(0,-8,7,8.4,'#FFB45A')+s_('M0 -16q2 -4 5 -4','#6CA848',2)+e_(-8,-11,2,3,WH,OP(.3))+e_(10,-14,4,2,'#7FC86A')},
 c32flask:{w:30,h:24,f:()=>[[-9,'#FF8AB8'],[1,'#8ED68A'],[10,'#7FC8F0']].map(([x,c],i)=>p_(`M${x-2} -20H${x+2}V-13L${x+5} -2Q${x+5.6} 0 ${x+3} 0H${x-3}Q${x-5.6} 0 ${x-5} -2L${x-2} -13Z`,'#EAF6FF')+p_(`M${x-4} -6H${x+4}L${x+5} -2Q${x+5.6} 0 ${x+3} 0H${x-3}Q${x-5.6} 0 ${x-5} -2Z`,c)+c_(x,-9-i,1,c)+r_(x-1.4,-18,1,10,WH,.5,OP(.6))).join('')},
 c32piggy:{w:30,h:22,f:()=>e_(0,-10,12,9,'#FFB8CC')+e_(10,-10,4,3.4,'#FF9AB8')+c_(9,-10.6,.8,'#E8708A')+c_(11.4,-10.6,.8,'#E8708A')+p_('M-4 -18l3 -4l2 4z','#FF9AB8')+r_(-8,-3,3,4,'#FF9AB8',1)+r_(4,-3,3,4,'#FF9AB8',1)+r_(-3,-19,6,1.6,'#E8708A',.8)+c_(5,-13,1.1,'#5A3A4A')+c_(-5,-14,2.4,WH,OP(.4))+c_(-1,-21,2.4,'#FFD24D')},
 c32pencils:{w:20,h:30,f:()=>[[-4,'#FF8A8A',-8],[0,'#FFE27A',0],[4,'#7FC8F0',8],[2,'#B9A0F4',4]].map(([x,c,a])=>`<g transform="rotate(${a} ${x} -10)">${r_(x-1.4,-28,2.8,18,c,.8)+p_(`M${x-1.4} -28L${x} -31L${x+1.4} -28Z`,'#F2D8B0')}</g>`).join('')+r_(-7,-12,14,12,'#8ED68A',2.4)+r_(-5,-10,3,8,WH,1.2,OP(.35))},
 c32fruitbowl:{w:32,h:20,f:()=>c_(-6,-10,4.6,'#FF6A6A')+c_(3,-11,4.4,'#FFB34A')+c_(8,-8,3.4,'#8ED68A')+c_(-1,-14,3.6,'#B9A0F4')+p_('M-14 -8H14Q12 0 0 0Q-12 0 -14 -8Z','#7FC8F0')+p_('M-14 -8H14Q13 -5 11 -4H-11Q-13 -5 -14 -8Z',WH,OP(.4))+c_(-7,-12,1.2,WH,OP(.6))},
 c32hats:{w:30,h:22,f:()=>[[-8,'#FF8AB8','#FFE27A'],[7,'#7FC8F0','#FFFFFF']].map(([x,c,d])=>p_(`M${x-7} 0L${x} -18L${x+7} 0Z`,c)+s_(`M${x-4} -8L${x+4} -8M${x-2} -13L${x+2} -13`,d,1.4,OP(.8))+c_(x,-19,2.4,'#FFD24D')).join('')},
 c32hive:{w:26,h:34,f:()=>s_('M0 -34V-30','#8A6A4A',1.6)+[0,1,2,3].map(i=>e_(0,-8-i*6,10-i*1.6,3.6,i%2?'#FFC24A':'#FFD86A')).join('')+e_(0,-28,4,2.4,'#FFC24A')+r_(-2.4,-8,4.8,4,'#8A5A2A',2)+r_(-8,-2,16,2,'#B8864A',1)+[[12,-24],[-12,-18]].map(([x,y])=>e_(x,y,2.6,2,'#FFD24D')+e_(x-1,y-2.2,1.6,1.2,WH,OP(.8))).join('')},
 c32kit:{w:30,h:26,f:()=>r_(-11,-18,22,18,'#FF9A6A',4)+r_(-11,-18,22,5,'#FFB88A',3)+r_(-3,-12,6,6,WH,1)+r_(-1,-14,2,10,'#FF6A6A')+r_(-4,-10,8,2,'#FF6A6A')+s_('M-5 -18q5 -6 10 0','#E8784A',1.8)+r_(12,-14,5,14,'#9FD8F4',2)+r_(13,-16,3,3,'#7FB8E8',1)+r_(-9,-16,2.4,13,WH,1.2,OP(.3))},
 c32ext:{w:14,h:30,f:()=>r_(-5,-22,10,22,'#FF5A5A',4)+r_(-3,-26,6,4,'#5A5A6A',1)+s_('M3 -25q6 0 5 8','#5A5A6A',1.6)+r_(-3,-14,6,5,WH,1)+r_(-3.6,-20,2,16,WH,1,OP(.35))},
 c32float:{w:36,h:16,wet:1,f:()=>e_(0,-4,15,6,'#FFD24D')+e_(0,-4,7,2.6,'#7FC8F0')+p_('M-15 -4A15 6 0 0 1 -6 -9.4L-4 -6A7 2.6 0 0 0 -7 -4Z','#FF8AB8')+p_('M15 -4A15 6 0 0 1 6 1.4L4 -2A7 2.6 0 0 0 7 -4Z','#FF8AB8')+e_(-6,-8,3,1,WH,OP(.6))},
 c32kick:{w:30,h:10,f:()=>p_('M-13 -2Q-14 -8 -8 -8H10Q15 -8 14 -2Z','#7FC8F0')+p_('M-13 -2Q-14 -8 -8 -8H10Q15 -8 14 -2Z','none',' stroke="#5AA8D8" stroke-width="1"')+r_(-6,-6,8,2,'#FFE27A',1)+r_(-12,-1,26,1.4,'#2A1A4A',.7,OP(.12))},
 c32scooter:{w:32,h:34,f:()=>s_('M-10 -4H10M8 -4L4 -30M0 -30H8','#FF8AA8',2.6)+c_(-11,-3,3.4,'#5A6A8A')+c_(11,-3,3.4,'#5A6A8A')+c_(-11,-3,1.2,'#C8D4E8')+c_(11,-3,1.2,'#C8D4E8')+r_(-12,-7,20,3,'#7FC8F0',1.4)},
 c32bucket:{w:30,h:24,f:()=>p_('M-9 -14H5L3 0H-7Z','#FFD24D')+s_('M-9 -14q7 -8 14 0','#E8A83A',1.2)+r_(-9,-15,14,2.4,'#FFE27A',1)+s_('M8 0L16 -20','#B8864A',2)+p_('M14 -22L20 -26L21 -18Z','#7FC8F0')+r_(-7,-12,2.4,10,WH,1.2,OP(.35))},
 c32bench:{w:56,h:28,f:()=>r_(-26,-16,52,5,'#E8A060',2)+r_(-26,-24,52,5,'#F2B070',2)+r_(-22,-11,4,11,'#8A6A4A',1)+r_(18,-11,4,11,'#8A6A4A',1)+r_(-26,-24,52,1.6,WH,.8,OP(.35))},
 c32icecart:{w:44,h:46,f:()=>r_(-16,-24,30,18,'#FFFFFF',3)+r_(-16,-14,30,4,'#FF9AB8')+c_(-10,-3,3.4,'#5A6A8A')+c_(8,-3,3.4,'#5A6A8A')+s_('M-1 -24V-38','#B8864A',1.4)+p_('M-16 -38Q-1 -48 14 -38Z','#7FC8F0')+p_('M-6 -40.6Q-1 -44 4 -40.6L-1 -38Z','#FFE27A')+[[-10,'#FFC8DA'],[-4,'#FFE27A'],[2,'#C8E8B0']].map(([x,c])=>c_(x,-27,2.6,c)).join('')},
 c32seesaw:{w:56,h:20,f:()=>p_('M-5 0L0 -9L5 0Z','#B9A0F4')+`<g transform="rotate(-10 0 -9)">${r_(-26,-11,52,4,'#FFB36A',2)+r_(-25,-17,4,6,'#FF8A8A',1.4)+r_(21,-17,4,6,'#7FC8F0',1.4)}</g>`},
 c32luggage:{w:30,h:30,f:()=>r_(-12,-22,14,22,'#FF9AB8',3)+r_(4,-16,10,16,'#7FC8F0',3)+s_('M-8 -22v-4h6v4M7 -16v-3h4v3','#8A6A8A',1.4)+r_(-10,-14,10,2,'#FFFFFF',1,OP(.6))+c_(-5,-8,2,'#FFE27A')}
});
Object.assign(SCN.LIB,{
 // 彩色的東西（家長：顏色多一些；紅橘黃綠藍紫都出現）
 c32foam:{w:64,h:14,flat:1,f:()=>{const cs=['#FF8A8A','#FFB36A','#FFE27A','#8ED68A','#7FC8F0','#B9A0F4'];let g='';for(let i=0;i<6;i++){const x0=-30+i*10,x1=x0+10;g+=p_(`M${x0+1.5} -12H${x1+1.5}L${x1} 0H${x0}Z`,cs[i])+p_(`M${x0+1.5} -12H${x1+1.5}L${x1+1.2} -10H${x0+1.2}Z`,WH,OP(.35))}return e_(0,0,33,2.4,'#2A1A4A',OP(.12))+g}},
 c32cushion:{w:40,h:14,f:()=>[[-12,'#FFB36A','#F2905A'],[2,'#B9A0F4','#9A80E0'],[14,'#8ED68A','#6CC07A']].map(([x,c1,c2],i)=>e_(x,-5-i%2,8.5,5.4,c1)+e_(x,-3.4-i%2,8.5,3,c2,OP(.5))+e_(x-3,-7.4-i%2,3,1.4,WH,OP(.5))).join('')},
 c32water:{w:20,h:52,f:()=>r_(-9,-34,18,34,'#E8F0FA',4)+r_(-7,-50,14,16,'#9FD8F4',4)+e_(0,-50,7,2.4,'#C9ECFF')+r_(-5,-48,3,12,WH,1.5,OP(.5))+c_(-3.5,-24,2.2,'#7FB8FF')+c_(3.5,-24,2.2,'#FF8F8F')+r_(-6,-16,12,2.6,'#C9D4E4',1.3)+r_(4,-33,5,32,'#2A1A4A',2,OP(.07))}
});
/* ---------- 2b. 整片的效果（fx:1；det 裡寫 [名字,0,0,{…}]；位置自己算，全部在角色後面，只有框景在最上面但會避開角色） ---------- */
const LIN=(id,st,x1=0,y1=0,x2=0,y2=1,us)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${us?' gradientUnits="userSpaceOnUse"':''}>${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a==null?1:a}"/>`).join('')}</linearGradient>`;
const RAD=(id,st,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a==null?1:a}"/>`).join('')}</radialGradient>`;
const rnd=seed=>{let x=seed>>>0||1;return ()=>{x^=x<<13;x>>>=0;x^=x>>17;x^=x<<5;x>>>=0;return (x%10000)/10000}};
const head=e=>'<'+e.tagName+[...e.attributes].map(a=>` ${a.name}="${a.value}"`).join('')+'>';
const findEls=(X,re)=>{const R=new RegExp(re);return X.kids.filter((e,i)=>!X.isDef(i)&&R.test(head(e)))};
const BANDV=()=>+SCN.__band||0;
const MKC=()=>SCN.mark?' data-s31="c32"':'';   // scorder 檢查用（霧、光要在角色後面）
const portrait=X=>X.H>X.W*1.1;
// 霧、光要放在哪個元素前面：工具找到的第一個角色，和「站在地上、會動的」第一個（舊場景的小動物常常沒有眨眼 class），取前面那個
const charRef=X=>{let fa=X.firstActor,fi=fa?X.kids.indexOf(fa):1e9;for(let i=0;i<Math.min(fi,X.kids.length);i++){if(X.isDef(i)||!X.actor(i))continue;const b=X.B(i);if(b&&b.y+b.h>X.hz-X.T(4)&&b.y>X.H*.25&&b.w<.8*X.W){fa=X.kids[i];break}}
 return fa?[fa,'before']:(X.ground?[X.ground,'after']:[null,'end'])};
const pick2=(v,X)=>Array.isArray(v)&&Array.isArray(v[0])?(portrait(X)?v[1]:v[0]):v;   // [橫的, 直的]
// 角色的範圍（框景、小東西避開）
const actorBoxes=X=>{if(X.__c32ab)return X.__c32ab;const L=[];const hr=X.host.getBoundingClientRect();const box=el=>{const r=el.getBoundingClientRect();return r.width||r.height?{x:r.left-hr.left,y:r.top-hr.top,w:r.width,h:r.height}:null};
 const add=b=>{if(b&&b.w<.5*X.W&&b.h<.6*X.H)L.push(b)};
 // 飄的雲、閃的星星、螢火蟲（rd4dr／rd4tw／rd4fl…）不算角色
 const drift=el=>{const cs=[el.getAttribute('class')||''].concat([...el.querySelectorAll('[class]')].map(c=>c.getAttribute('class'))).join(' ').trim().split(/\s+/).filter(Boolean);return !cs.length||cs.every(c=>/^(rd4dr|rd4tw|rd4fl|tw|twk|a24b)$/.test(c))};
 X.kids.forEach((e,i)=>{if(X.isDef(i)||!X.actor(i))return;const b=X.B(i);if(!b)return;if(b.w<.5*X.W){if(!drift(e))add(b);return}
  // 一大組（好幾隻小動物包在一起）：看裡面有 class 的每一個
  e.querySelectorAll('[class]').forEach(c=>{if(!drift(c))add(box(c))})});
 X.__c32ab=L;return L};   // 地上的角色（天上飄的雲不算）
const hitAny=(bx,L,f=.08)=>L.some(a=>{const ix=Math.max(0,Math.min(a.x+a.w,bx.x+bx.w)-Math.max(a.x,bx.x)),iy=Math.max(0,Math.min(a.y+a.h,bx.y+bx.h)-Math.max(a.y,bx.y));return ix*iy>f*a.w*a.h});
const TUFTD=(x,y,h,w,r)=>{const q=v=>n1(v);let d='';for(let j=-1;j<=1;j++){const bx=x+j*w*.5,lean=(r()-.5)*w*1.2+j*w*.6,hh=h*(j?.75+r()*.2:1);d+=`M${q(bx-w*.18)} ${q(y)}Q${q(bx+lean*.3)} ${q(y-hh*.6)} ${q(bx+lean)} ${q(y-hh)}Q${q(bx+lean*.2+w*.1)} ${q(y-hh*.5)} ${q(bx+w*.18)} ${q(y)}Z`}return d};
Object.assign(SCN.LIB,{
 // 地上的草叢（指定的那幾塊地面上，近大遠小、避開角色；有花的話點幾朵）
 c32tufts:{fx:1,f:(o,X)=>{const els=findEls(X,o.re);if(!els.length)return null;const r=rnd(o.seed||31);const A=actorBoxes(X);const out=[];const C2=o.c||['#3A9446','#9EE08A'];
   els.forEach(e=>{const b=X.bb(e);if(!b)return;const n=Math.round((o.n||60)*Math.min(1.6,Math.max(.4,b.w*b.h/(X.W*X.H*.12))));let dk='',lt='',fl='';let made=0,tries=0;
    while(made<n&&tries<n*5){tries++;const x=Math.max(-.05*X.W,b.x)+r()*(Math.min(1.05*X.W,b.x+b.w)-Math.max(-.05*X.W,b.x)),y=b.y+Math.pow(r(),.7)*b.h;let inn=false;try{inn=e.isPointInFill({x,y})&&e.isPointInFill({x,y:y-X.T(4)})}catch(_){}if(!inn)continue;
     const t=Math.max(0,Math.min(1,(y-X.hz)/Math.max(1,X.H-X.hz)));const sc=X.s*(o.k||1)*(.55+t*.9);const bx={x:x-6*sc,y:y-14*sc,w:12*sc,h:14*sc};if(hitAny(bx,A,.02))continue;made++;
     const d=TUFTD(x,y,(9+r()*6)*sc,4.2*sc,r);if(r()<.55)dk+=d;else lt+=d;
     if(o.flowers&&r()<o.flowers){const fx2=x+(r()-.5)*6*sc,fy=y-(8+r()*5)*sc,rr=1.7*sc;const c=['#FF9AC8','#FFE27A','#FFFFFF','#C8A8F8'][Math.floor(r()*4)];fl+=`<circle cx="${n1(fx2)}" cy="${n1(fy)}" r="${n1(rr)}" fill="${c}"/><circle cx="${n1(fx2)}" cy="${n1(fy)}" r="${n1(rr*.42)}" fill="#FFC24A"/>`}}
    if(dk||lt)out.push([e,'after',`<path d="${dk}" fill="${C2[0]}" opacity="${o.a||.55}"/><path d="${lt}" fill="${C2[1]}" opacity="${o.a||.55}"/>${fl}`])});return out}},
 // 森林裡從樹葉縫照下來的光（方向跟主光一致；闖關畫面從題目列下面開始）
 c32rays:{fx:1,f:(o,X)=>{const id=X.id('c32ry'+(o.i||0));X.addDefs(LIN(id,[[0,o.c||'#FFF6CC',o.a||.3],[.6,o.c||'#FFF6CC',(o.a||.3)*.35],[1,o.c||'#FFF6CC',0]],0,0,o.dx<0?-.3:.3,1));
   const top=Math.max(BANDV()-X.T(10),0);const pts=pick2(o.at||[[.2,.3,.62]],X);let g='';const len=X.H*(o.len||.9);const dx=(o.dx||.32)*len;
   pts.forEach(([fx,w1,w2],j)=>{const x=fx*X.W,w=(w1||.04)*X.W,wb=(w2||w1*2.4||.1)*X.W;g+=`<path d="M${n1(x-w/2)} ${n1(top)}L${n1(x+w/2)} ${n1(top)}L${n1(x+dx+wb/2)} ${n1(top+len)}L${n1(x+dx-wb/2)} ${n1(top+len)}Z" fill="url(#${id})" opacity="${n1(1-j*.18)}"/>`});
   if(o.layer==='sky'&&X.sky)return [[X.sky,'after',`<g${MKC()}>${g}</g>`]];
   if(o.layer==='act'){const i=X.kids.findIndex((e,j)=>!X.isDef(j)&&X.actor(j)&&e!==X.sky&&(X.B(j)||{y:0}).y+((X.B(j)||{h:0}).h)>X.H*.3);if(i>=0)return [[X.kids[i],'before',`<g${MKC()}>${g}</g>`]]}const cr=charRef(X);return [[cr[0],cr[1],`<g${MKC()}>${g}</g>`]]}},
 // 地上的光斑（樹葉縫的太陽光點）
 c32flecks:{fx:1,f:(o,X)=>{const els=findEls(X,o.re);if(!els.length)return null;const id=X.id('c32fk');X.addDefs(RAD(id,[[0,'#FFF8D8',o.a||.5],[1,'#FFF8D8',0]]));const r=rnd(o.seed||7);const A=actorBoxes(X);let g='';let made=0;const n=o.n||14;
   for(let t=0;t<n*6&&made<n;t++){const e=els[Math.floor(r()*els.length)];const b=X.bb(e);if(!b)continue;const x=Math.max(0,b.x)+r()*(Math.min(X.W,b.x+b.w)-Math.max(0,b.x)),y=b.y+r()*b.h;let inn=false;try{inn=e.isPointInFill({x,y})}catch(_){}if(!inn)continue;
    const tt=Math.max(0,(y-X.hz)/Math.max(1,X.H-X.hz));const rx=X.T(10+r()*16)*(.6+tt),ry=rx*.32;if(hitAny({x:x-rx,y:y-ry,w:rx*2,h:ry*2},A,.05))continue;made++;g+=`<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="url(#${id})"/>`}
   const last=els[els.length-1];return g?[[last,'after',g]]:null}},
 // 夜景的月光：月亮周圍大片柔光、地平線的天光、山坡上緣的月光邊（夜晚還是夜晚，只是比較亮、看得清楚）
 c32moon:{fx:1,f:(o,X)=>{const out=[];const g1=X.id('c32mg'),g2=X.id('c32mh'),g3=X.id('c32mr');
   X.addDefs(RAD(g1,[[0,'#E8F0FF',o.a||.36],[.4,'#C8D8FF',(o.a||.36)*.4],[1,'#C8D8FF',0]])+LIN(g2,[[0,o.hc||'#B8A8F0',0],[.7,o.hc||'#C8B4F0',o.ha||.28],[1,o.hc2||'#F4C8E8',o.ha2||.34]]));
   const sky=`<g${MKC()}><circle cx="${n1(X.lx)}" cy="${n1(X.ly)}" r="${n1(Math.max(X.W,X.H)*(o.r||.42))}" fill="url(#${g1})"/><rect x="${n1(-X.W)}" y="${n1(X.hz-X.H*.34)}" width="${n1(X.W*3)}" height="${n1(X.H*.34+X.T(4))}" fill="url(#${g2})"/></g>`;
   if(X.sky)out.push([X.sky,'after',sky]);
   const gE=X.ground;if(gE&&/^(path|rect|ellipse|polygon)$/i.test(gE.tagName)){const gb=X.bb(gE);if(gb){X.addDefs(LIN(g3,[[0,'#DDE8FF',o.rim||.42],[1,'#DDE8FF',0]],0,n1(gb.y),0,n1(gb.y+X.T(o.rimH||46)),1));
     const c=gE.cloneNode(false);['id','class','style','opacity'].forEach(a=>c.removeAttribute(a));c.setAttribute('fill',`url(#${g3})`);out.push([gE,'after',c.outerHTML])}}
   return out}},
 // 室內窗光：窗戶周圍一圈柔光、地板上一塊斜斜的亮光、空氣裡淡淡的光束（窗戶位置 win:[[x0,x1,y0,y1]橫,[…]直]，畫面比例）
 c32win:{fx:1,f:(o,X)=>{const out=[];const w=pick2(o.win,X);if(!w||w.length<4)return null;const [x0,x1,y0,y1]=w.map((v,i)=>v*(i<2?X.W:X.H));const ww=x1-x0;const dir=X.fromR?-1:1;
   const g1=X.id('c32wg'),g2=X.id('c32wp'),g3=X.id('c32wb');const fy=X.hz;const ph=(o.ph||.24)*X.H;const sh=dir*ww*(o.skew||.7);
   X.addDefs(RAD(g1,[[0,'#FFF8E0',o.ga||.5],[.55,'#FFF8E0',(o.ga||.5)*.3],[1,'#FFF8E0',0]])+LIN(g2,[[0,o.pc||'#FFF0C4',o.pa||.6],[1,o.pc||'#FFF0C4',0]])+LIN(g3,[[0,'#FFF8E4',o.ba||.16],[1,'#FFF8E4',0]]));
   const halo=`<rect x="${n1(x0-ww*.45)}" y="${n1(y0-(y1-y0)*.4)}" width="${n1(ww*1.9)}" height="${n1((y1-y0)*1.8)}" fill="url(#${g1})"/>`;
   const patch=`<path d="M${n1(x0+sh*.15)} ${n1(fy+X.T(3))}H${n1(x1+sh*.15)}L${n1(x1+sh)} ${n1(fy+ph)}H${n1(x0+sh)}Z" fill="url(#${g2})"/>`;
   const top=Math.max(y1,BANDV());const beam=top<fy?`<g${MKC()}><path d="M${n1(x0)} ${n1(top)}H${n1(x1)}L${n1(x1+sh*.15)} ${n1(fy+X.T(3))}H${n1(x0+sh*.15)}Z" fill="url(#${g3})"/></g>`:'';
   out.push([X.sky||null,X.sky?'after':'end',halo]);if(X.ground)out.push([X.ground,'after',patch]);if(beam){const cr=charRef(X);out.push([cr[0],cr[1],beam])}return out}},
 // 亮亮的地板：靠牆站在地上的家具（椅子、櫃台、矮櫃）在地板上有淡淡的倒影（在家具後面、地板上面）
 c32gloss:{fx:1,f:(o,X)=>{const gE=X.ground;if(!gE||(SCN.CFG[keyOf(X)]||{}).nogloss)return null;const gb=X.bb(gE);if(!gb)return null;const hz=gb.y;let g='';let n=0;const clip=X.id('c32gc');
   X.kids.forEach((e,i)=>{if(n>=(o.max||14)||X.isDef(i)||X.actor(i)||e===gE)return;const b=X.B(i);if(!b||b.w>.5*X.W||b.h<X.T(12)||b.w<X.T(8))return;const yb=b.y+b.h;if(yb<hz-X.T(4)||yb>hz+X.T(o.depth||40))return;
    if(!e.id)e.setAttribute('id','c32g'+i+'_'+Math.round(X.W));n++;g+=`<use href="#${e.id}" transform="translate(0 ${n1(2*yb)}) scale(1 -1)"/>`});
   if(!g)return null;X.addDefs(`<clipPath id="${clip}"><rect x="${n1(-X.W)}" y="${n1(hz)}" width="${n1(X.W*3)}" height="${n1(X.H)}"/></clipPath>`);
   return [[gE,'after',`<g clip-path="url(#${clip})" opacity="${o.a||.13}">${g}</g>`]]}},
 // 牆面：靠光那邊亮一點、牆腳暗一點（一層漸層，蓋在牆上、在所有東西後面）
 c32wall:{fx:1,f:(o,X)=>{if(!X.sky)return null;const b=X.bb(X.sky);if(!b)return null;const id=X.id('c32wl');X.addDefs(LIN(id,X.fromR?[[0,'#3A3060',o.d||.06],[.6,'#FFFFFF',0],[1,'#FFF6DC',o.l||.22]]:[[0,'#FFF6DC',o.l||.22],[.4,'#FFFFFF',0],[1,'#3A3060',o.d||.06]],0,0,1,0));
   const id2=X.id('c32wf');X.addDefs(LIN(id2,[[0,'#3A3060',0],[1,'#3A3060',o.foot||.08]]));
   return [[X.sky,'after',`<rect x="${n1(-X.W)}" y="${n1(b.y)}" width="${n1(X.W*3)}" height="${n1(X.hz-b.y)}" fill="url(#${id})"/><rect x="${n1(-X.W)}" y="${n1(X.hz-X.T(40))}" width="${n1(X.W*3)}" height="${n1(X.T(40))}" fill="url(#${id2})"/>`]]}},
 // 恐龍谷火山口的亮光：光暈、天空暖光、熔岩流的亮邊、往上飄的火花（at 是 800×400 設計稿的火山口位置）
 c32lava:{fx:1,f:(o,X)=>{const D=DZ(X),[cx,cy]=o.at,x=cx*D.s+D.tx,y=cy*D.s+D.ty,S=D.s;const a=X.id('c32lv'),b=X.id('c32lw');X.addDefs(RAD(a,[[0,'#FFE48A',.95],[.3,'#FF9A4A',.55],[1,'#FF6A5A',0]])+RAD(b,[[0,'#FFF6C8',1],[.6,'#FFC84A',.7],[1,'#FF8A3A',0]]));
   const re=findEls(X,o.re);const ref=re[re.length-1];if(!ref)return null;const r=rnd(11);let em='';for(let i=0;i<16;i++){const t=r(),ax=(r()-.5)*(26+t*70),ay=-10-t*84;em+=`<circle cx="${n1(x+ax*S)}" cy="${n1(y+ay*S)}" r="${n1((2.6-t*1.4)*S)}" fill="${i%3?'#FFB84A':'#FFE88A'}" opacity="${n1((1-t*.6)*10)/10}"/>`}
   const st=[[-10,0,-26,34,4],[-2,2,-6,48,5],[9,0,22,40,4.4]].map(([x0,y0,x1,y1,w])=>`<path d="M${n1(x+x0*S)} ${n1(y+y0*S)}Q${n1(x+(x0+(x1-x0)*.2)*S)} ${n1(y+y1*.55*S)} ${n1(x+x1*S)} ${n1(y+y1*S)}" stroke="#FF9A3A" stroke-width="${n1(w*S)}" fill="none" stroke-linecap="round"/><path d="M${n1(x+x0*S)} ${n1(y+y0*S)}Q${n1(x+(x0+(x1-x0)*.2)*S)} ${n1(y+y1*.5*S)} ${n1(x+(x0+(x1-x0)*.8)*S)} ${n1(y+y1*.8*S)}" stroke="#FFE27A" stroke-width="${n1(w*.42*S)}" fill="none" stroke-linecap="round"/>`).join('');
   // 光暈放在火山後面、也在會動的東西（翼龍）後面；熔岩流是火山本身的花紋
   const bk=findEls(X,o.back)[0];let bi=bk?X.kids.indexOf(bk):X.kids.indexOf(ref);const si=X.sky?X.kids.indexOf(X.sky):0;for(let i=si+1;i<bi;i++)if(!X.isDef(i)&&X.actor(i)&&(X.B(i)||{y:0}).y>.1*X.H){bi=i;break}
   return [[X.kids[bi],'before',`<g${MKC()}><circle cx="${n1(x)}" cy="${n1(y-8*S)}" r="${n1(104*S)}" fill="url(#${a})"/></g>`],[ref,'after',`<g>${st}<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(24*S)}" ry="${n1(8*S)}" fill="url(#${b})"/>${em}</g>`]]}},
 // 牆上的彩色裝飾（彩虹身高尺、小朋友的畫、彩色三角旗）：畫在牆面上、所有家具後面。
 //   at:[[橫…],[直…]] 照順序試，碰到別的東西（家具、窗戶、海報）就換下一個位置，最多放 n 個；闖關畫面避開答案卡那一塊；直的闖關畫面不畫
 c32deco:{fx:1,lite:1,f:(o,X)=>{const bd=BANDV();if(bd>0&&portrait(X))return null;const L=pick2(o.at,X);if(!L||!L.length||!X.sky)return null;const sk=Math.min(X.s,X.W/450);const A=actorBoxes(X);
   const obs=[];X.kids.forEach((e,i)=>{if(X.isDef(i)||e===X.sky||e===X.ground)return;const b=X.B(i);if(!b||b.w>.5*X.W||b.h>.7*X.H||b.w*b.h<X.T(9)*X.T(9))return;obs.push(b)});
   const card=bd>0?{x:.22*X.W,y:.28*X.H,w:.56*X.W,h:.36*X.H}:null;const put=[];let g='';const n=o.n||3;
   for(const [kind,fx,fy,k] of L){if(put.length>=n)break;const D=DECO[kind];if(!D)continue;const sc=sk*(k||1);const x=fx*X.W,y=fy*X.H;const bx={x:x-D.w*sc/2,y:y-D.h*sc,w:D.w*sc,h:D.h*sc};
    if(bx.y<bd+X.T(4)||y>X.hz-X.T(2))continue;if(card&&hitAny(bx,[card],0)&&Math.min(bx.x+bx.w,card.x+card.w)>Math.max(bx.x,card.x)&&Math.min(bx.y+bx.h,card.y+card.h)>Math.max(bx.y,card.y))continue;
    if(hitAny(bx,A,.02)||obs.some(a=>{const ix=Math.max(0,Math.min(a.x+a.w,bx.x+bx.w)-Math.max(a.x,bx.x)),iy=Math.max(0,Math.min(a.y+a.h,bx.y+bx.h)-Math.max(a.y,bx.y));return ix*iy>.04*bx.w*bx.h})||put.some(p=>Math.min(p.x+p.w,bx.x+bx.w)>Math.max(p.x,bx.x)&&Math.min(p.y+p.h,bx.y+bx.h)>Math.max(p.y,bx.y)))continue;
    put.push(bx);g+=`<g transform="translate(${n1(x)} ${n1(y)}) scale(${n1(sc*1000)/1000})">${D.f(put.length)}</g>`}
   return g?[[X.sky,'after',g]]:null}},
 // 上面角落垂下來的框景（闖關畫面：從題目列下面垂下來；直的手機畫面不畫，答案卡會擋住）
 c32hang:{fx:1,lite:1,f:(o,X)=>{const bd=BANDV();if(bd>0&&portrait(X))return null;const K=HANG[o.kind];if(!K)return null;const right=o.c==='tr';const sk=Math.min(Math.min(X.s,X.W/450)*(o.k||1),(bd>0?.22:.3)*X.W/K.w,(bd>0?.34:.42)*X.H/K.h);   // 闖關畫面不超過畫面寬 22%（不碰到答案卡）
   const w=K.w*sk,h=K.h*sk;const y0=bd>0?bd-X.T(8):0;const x=right?X.W:0;const bx={x:right?X.W-w:0,y:y0,w,h};if(hitAny(bx,actorBoxes(X),.1))return null;
   return [[null,'end',`<g transform="translate(${n1(x)} ${n1(y0)}) scale(${n1((right?-1:1)*sk*1000)/1000} ${n1(sk*1000)/1000})">${K.f(o,X)}</g>`]]}}
});
// 牆上裝飾的圖（原點在底部中間）
const RAINBOW=['#FF8A8A','#FFB36A','#FFE27A','#8ED68A','#7FC8F0','#B9A0F4'];
const DECO={
 ruler:{w:22,h:96,f:()=>{let g=r_(-9,-92,18,92,WH,4)+r_(-9,-92,18,92,'none',4,' stroke="#E8DCC6" stroke-width="1.2"');RAINBOW.slice().reverse().forEach((c,i)=>{g+=r_(-6,-88+i*14.4,12,14.4,c)});for(let y=-86;y<-2;y+=7.2)g+=r_(-6,y,y%14<-7?7:4,1,WH,0,OP(.85));return g+c_(0,-96,6,'#FFD24D')+c_(-2,-98,1.8,WH,OP(.7))}},
 pic:{w:34,h:30,f:j=>{const fr=RAINBOW[(j*2+1)%6],arts=[`<circle cx="-6" cy="-19" r="4.6" fill="#FFD24D"/><path d="M-12 -6Q-4 -14 2 -8Q8 -14 13 -6Z" fill="#6CC07A"/>`,`<rect x="-7" y="-15" width="13" height="9" fill="#FF9A8A"/><path d="M-9 -15L-0.5 -22L8 -15Z" fill="#7FB8F0"/><rect x="-2" y="-11" width="3.5" height="5" fill="#FFE27A"/>`,`<path d="M-11 -7A11 11 0 0 1 11 -7" stroke="#FF8A8A" stroke-width="2.4" fill="none"/><path d="M-8 -7A8 8 0 0 1 8 -7" stroke="#FFE27A" stroke-width="2.4" fill="none"/><path d="M-5 -7A5 5 0 0 1 5 -7" stroke="#7FC8F0" stroke-width="2.4" fill="none"/>`];
   return r_(-16,-28,32,27,fr,3)+r_(-13,-25,26,21,'#FFFDF6',1.5)+arts[j%3]+r_(-3,-30,6,3,'#FFD24D',1.2)}},
 flags:{w:150,h:22,f:()=>{let g=s_('M-75 -20Q0 -4 75 -20','#B8925A',1.2);for(let i=0;i<9;i++){const t=(i+.5)/9,x=-75+150*t,y=-20+16*4*t*(1-t);g+=`<path d="M${n1(x-6)} ${n1(y)}L${n1(x+6)} ${n1(y)}L${n1(x)} ${n1(y+11)}Z" fill="${RAINBOW[i%6]}"/>`}return g}}
};
// 垂下來的框景圖（原點在角落，往右下畫；右邊的會左右翻）
const LEAF=(x,y,a,rx,ry,c,hl)=>`<g transform="translate(${n1(x)} ${n1(y)}) rotate(${a})"><ellipse cx="0" cy="${ry}" rx="${rx}" ry="${ry}" fill="${c}"/>${hl?`<path d="M0 ${n1(ry*.3)}V${n1(ry*1.7)}" stroke="#FFFFFF" stroke-width="1" opacity=".35"/>`:''}</g>`;
const HEART=(x,y,a,k,c)=>`<g transform="translate(${n1(x)} ${n1(y)}) rotate(${a}) scale(${k})"><path d="M0 12C-10 4 -10 -6 -4 -7C-1 -7.5 0 -5 0 -4C0 -5 1 -7.5 4 -7C10 -6 10 4 0 12Z" fill="${c}"/><path d="M0 -3V9" stroke="#FFFFFF" stroke-width=".9" opacity=".35"/></g>`;
const HANG={
 vine:{w:200,h:170,f:()=>{let g=s_('M-6 6Q60 22 120 18Q160 14 196 30','#7A5A3A',6)+s_('M40 16Q60 40 54 90M120 18Q128 60 118 120M84 20Q80 50 88 70','#5A8A3A',2.2);
   [[10,8,-60,'#3E9050'],[30,14,-20,'#2E7A42'],[52,18,20,'#4FA858'],[74,20,-40,'#2E7A42'],[98,20,30,'#3E9050'],[122,16,-10,'#4FA858'],[146,16,40,'#2E7A42'],[170,22,-30,'#3E9050'],[190,28,20,'#4FA858']].forEach(([x,y,a,c])=>{g+=LEAF(x,y,a,9,17,c,1)});
   [[56,44,10],[54,66,-20],[118,50,15],[120,80,-15],[118,106,10],[88,48,-10]].forEach(([x,y,a],i)=>{g+=LEAF(x,y,a,5,10,i%2?'#5FB86A':'#3E9A4A',1)});
   [[44,30,'#FFB3D0'],[110,30,'#FFFFFF'],[162,32,'#FFD27A'],[70,34,'#FFFFFF']].forEach(([x,y,c])=>{g+=[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-3.6}" rx="2.8" ry="4" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')+c_(x,y,1.8,'#FFC24A')});return g}},
 pothos:{w:150,h:190,f:()=>{let g=s_('M60 -4L44 40M60 -4L76 40M60 -4V40','#C8A27A',1.6)+p_('M38 40H82L76 70H44Z','#F2B48A')+r_(36,38,48,7,'#F8C8A0',3)+p_('M66 40H82L76 70H64Z','#2A1A4A',OP(.1))+c_(60,-4,3,'#B8925A');
   g+=s_('M44 62Q30 100 36 150Q38 170 30 184M76 62Q92 96 86 130M58 68Q56 110 64 140','#4A8A3A',1.6);
   [[42,46,-30,'#3E9A4A'],[52,42,10,'#5FB86A'],[68,44,-10,'#3E9A4A'],[80,48,30,'#5FB86A'],[36,84,20,'#3E9A4A'],[34,112,-20,'#5FB86A'],[36,140,15,'#3E9A4A'],[32,168,-10,'#5FB86A'],[88,86,-20,'#5FB86A'],[88,114,20,'#3E9A4A'],[58,96,10,'#3E9A4A'],[62,124,-15,'#5FB86A']].forEach(([x,y,a,c])=>{g+=HEART(x,y,a,1.15,c)});return g}},
 npine:{w:200,h:110,f:()=>{let g=s_('M-6 4Q70 30 186 40','#2A2A48',5);[[24,14],[50,22],[78,28],[106,32],[134,36],[162,38],[40,28],[94,40],[146,46]].forEach(([x,y],i)=>{let d='';for(let k=-4;k<=4;k++)d+=`M${x} ${y}l${n1(k*3.4)} ${n1(12-Math.abs(k)*.7)}`;g+=s_(d,i%2?'#24405E':'#1C3450',2.4)});
   return g+[[60,50],[120,58],[168,54]].map(([x,y])=>c_(x,y,7,'#FFF6A0',OP(.22))+c_(x,y,2,'#F2FFB8')).join('')}}
};
/* ---------- 2c. 指定位置的擺放（12/22 主對話檢查後改：場景不能示範錯的安全觀念，東西不再自動找空位） ----------
 * CFG[k].put＝{L:[橫的],W:[很寬的，沒寫用 L],P:[直的]}，每一項 [名字,x,y,大小,{over,under,flip,c}]；x、y 是畫面比例（dz:1 的場景是 800×400 設計稿座標，任何畫面大小都對得準）。
 *   一定不放：ban（馬路、斑馬線、步道、水…的形狀，拆好以後用填色找）上面、角色身上、主角和寵物站的角落（闖關畫面）、畫面外。放不下就不畫，不會自己換地方。
 *   over:1 可以疊在家具或地毯上；under:1 放在別的東西下面（地墊）。
 * CFG[k].front＝同樣三組，每一項 [框景名字,x,大小,{flip}]，貼著畫面下緣（跟小東西同一套 ban 和角色檢查）。 */
const shapeOf=X=>portrait(X)?'P':X.W>X.H*1.75?'W':'L';
const pickL=(o,X,dz)=>{const v=o&&(o[shapeOf(X)]||(shapeOf(X)==='W'||dz?o.L:null));return v||[]};
const DZ=X=>{const s=Math.max(X.W/800,X.H/800);return {s,tx:(X.W-800*s)/2,ty:X.H-400*s}};
const inter=(a,b)=>Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
function banned(X,k,x,y,w){const B=PICK[k]&&PICK[k].ban;if(!B||!B.length)return false;const pts=[[-.48,0],[-.24,0],[0,0],[.24,0],[.48,0],[-.4,-.1],[.4,-.1],[0,-.12]].map(([a,b])=>({x:x+a*w,y:y+b*w}));
 return B.some(i=>{const e=X.kids[i];if(!e)return false;const b=X.B(i);if(!b)return false;const near=pts.some(p=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h);if(!near)return false;if(!e.isPointInFill||e.tagName.toLowerCase()==='rect')return true;return pts.some(p=>{try{return e.isPointInFill(p)}catch(_){return true}})})}
const heroAt=(X,b)=>{if(BANDV()<=0)return false;const r=(b.x+b.w)/X.W,y=(b.y+b.h)/X.H;return portrait(X)?(r>.64&&y>.76)||(r>.4&&y>.865):r>.8&&y>.7};
C32.log={};C32.pick=PICK;
const keyOf=X=>{const m=/^c32kk(.*)$/.exec(X.id('c32kk'));return m?m[1]:''};
Object.assign(SCN.LIB,{
 c32put:{fx:1,lite:1,f:(o,X)=>{const k=keyOf(X),C=SCN.CFG[k]||{};const D=C.dz?DZ(X):null;const out=[];const A=actorBoxes(X);const lg=C32.log[k+'|'+X.W+'x'+X.H]=[];const gi=X.ground?X.kids.indexOf(X.ground):-1;
   const xy=(x,y)=>D?[x*D.s+D.tx,y*D.s+D.ty]:[x*X.W,y*X.H];const S0=D?D.s*1.2:X.s;
   // 最後面整片蓋住的薄紗（暗角、白紗）：小東西放在它前面那一層
   let cap=null;for(let i=X.kids.length-1;i>X.kids.length*.6;i--){const e=X.kids[i];if(X.isDef(i))continue;const b=X.B(i);if(b&&/^rect$/i.test(e.tagName)&&b.w>=.98*X.W&&b.h>=.95*X.H){cap=e;continue}break}
   const fulls=new Set();X.kids.forEach((e,i)=>{const b=X.B(i);if(b&&b.w>=.6*X.W)fulls.add(i)});
   let list=pickL(C.put,X,C.dz);if(X.lite)list=list.slice(0,3);
   list.forEach(([name,px,py,kk,op])=>{op=op||{};const I=SCN.LIB[name];if(!I){lg.push([name,'?']);return}const sc=S0*(kk||1);const [x,y]=xy(px,py),w=I.w*sc,h=I.h*sc;const bx={x:x-w/2,y:y-h,w,h};
    const no=w2=>{lg.push([name,w2,n1(x/X.W*100)/100,n1(y/X.H*100)/100])};
    if(bx.x<-.01*X.W||bx.x+w>1.01*X.W||y>X.H+2)return no('畫面外');if(!I.air&&banned(X,k,x,y,w))return no('禁止區');if(heroAt(X,bx))return no('主角');
    if(A.some(a=>inter(a,bx)>.04*Math.min(w*h,a.w*a.h)))return no('角色');
    const sh=I.air||I.wet||I.flat?'':`<ellipse cx="0" cy="-1" rx="${n1(I.w*.5)}" ry="${n1(Math.max(2.4,I.w*.08))}" fill="#2A1A4A" opacity=".18"/>`;
    const g=`<g transform="translate(${n1(x)} ${n1(y)}) scale(${((op.flip?-1:1)*sc).toFixed(3)} ${sc.toFixed(3)})">${sh}${I.f(op,X)}</g>`;lg.push([name,'ok',n1(x/X.W*100)/100,n1(y/X.H*100)/100]);
    if(I.air){const f=X.fullsFirst;out.push(f&&y<X.hz?[f,'before',g]:[cap,cap?'before':'end',g]);return}
    // 比它近、又疊到它的東西 → 放在那個東西後面；其他的放在場景最上層（框景下面）
    let ref=null;for(let i=Math.max(gi+1,0);i<X.kids.length;i++){if(X.isDef(i)||fulls.has(i))continue;const e=X.kids[i],b=X.B(i);if(!b||e===cap)continue;if(op.under?inter(b,bx)>0&&b.w*b.h>X.T(5)*X.T(5)&&e.getAttribute('fill')!=='none':(b.y+b.h>y+X.T(2)&&b.h>X.T(10)&&inter(b,bx)>.02*w*h&&e.getAttribute('fill')!=='none'&&!op.over)){ref=e;break}}
    out.push(ref?[ref,'before',g]:[cap,cap?'before':'end',g])});return out}},
 c32front:{fx:1,lite:1,f:(o,X)=>{const k=keyOf(X),C=SCN.CFG[k]||{};const out=[];const A=actorBoxes(X);const lg=(C32.log[k+'|'+X.W+'x'+X.H]=C32.log[k+'|'+X.W+'x'+X.H]||[]);const D=C.dz?DZ(X):null;const sf=Math.min(X.s,X.W/450);
   pickL(C.front,X,C.dz).forEach(([name,px,kk,op])=>{op=op||{};const F=SCN.FR[name];if(!F){lg.push([name,'?']);return}const sk=sf*(F.k||1)*(kk||1),w=F.w*sk,h=F.h*sk;const x=D&&!op.fx?px*D.s+D.tx:px*X.W;const bx={x:x-w/2,y:X.H-h,w,h};const no=t=>lg.push([name,t,n1(x/X.W*100)/100]);
    if(x<-.06*X.W||x>1.06*X.W)return no('畫面外');if(banned(X,k,x,X.H-2,w*.7))return no('禁止區');if(heroAt(X,{x:bx.x+w*.15,y:bx.y,w:w*.7,h}))return no('主角');if(!op.force&&A.some(a=>inter(a,bx)>.12*Math.min(w*h,a.w*a.h)))return no('角色');
    lg.push([name,'ok 框景',n1(x/X.W*100)/100]);out.push([null,'end',`<g transform="translate(${n1(x)} ${n1(X.H+X.T(2))}) scale(${((op.flip?-1:1)*sk).toFixed(3)} ${sk.toFixed(3)})">${F.f(op,X)}</g>`])});return out}}
});
/* ---------- 3. 新的框景 ---------- */
Object.assign(SCN.FR,{
 // 夜晚的矮樹叢（深藍綠，帶幾隻螢火蟲和會發光的小花）
 c32nbush:{c:'bl',w:130,h:64,f:()=>{const clump=(x,y,r,c1,c2)=>c_(x,y,r,c1)+`<path d="M${x-r*.8} ${y-r*.35}A${r} ${r} 0 0 1 ${x+r*.2} ${y-r*.95}" stroke="${c2}" stroke-width="${n1(r*.22)}" fill="none" stroke-linecap="round" opacity=".55"/>`;
  let g=clump(-44,-14,18,'#1C3554','#5A7AB0')+clump(-20,-26,24,'#22405F','#6A8AC0')+clump(10,-22,22,'#1E3A58','#6A8AC0')+clump(36,-14,18,'#22405F','#5A7AB0')+r_(-62,-14,124,14,'#1C3554');
  [[-30,-40,-25],[-6,-50,5],[22,-44,25],[44,-28,50],[-50,-28,-55]].forEach(([x,y,a],i)=>{g+=LEAF(x,y,a,5,10,i%2?'#2E5478':'#3A6288',0)});
  return g+[[-26,-18,'#FFF2A8'],[4,-30,'#FFE6F4'],[28,-16,'#FFF2A8'],[-46,-8,'#FFE6F4']].map(([x,y,c])=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-2.6}" rx="1.9" ry="2.7" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')+c_(x,y,1.2,'#FFC24A')).join('')
   +[[-40,-56],[2,-68],[40,-52]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#FFF6A0" opacity=".14"/><circle cx="${x}" cy="${y}" r="3.4" fill="#FFF6A0" opacity=".3"/>`+c_(x,y,1.6,'#F2FFB8')).join('')}},
 // 綠色的高草（一片一片彎彎的草葉，深淺三種綠，夾兩三朵小花）
 c32gtall:{c:'bl',w:110,h:78,f:()=>{let g='';const G=['#2F8A3E','#46A850','#74CC68'];[[-44,-40,-14],[-34,-58,-9],[-25,-46,-12],[-16,-70,-4],[-7,-54,-8],[2,-76,3],[11,-58,8],[20,-68,7],[29,-48,13],[38,-56,12],[46,-36,15]].forEach(([x,y,b],i)=>{g+=`<path d="M${x-4} 0Q${n1(x-3+b*.3)} ${n1(y*.55)} ${n1(x+b*1.5)} ${y}Q${n1(x+4+b*.5)} ${n1(y*.5)} ${x+4} 0Z" fill="${G[i%3]}"/>`+(i%3===1?s_(`M${x} -4Q${n1(x+b*.35)} ${n1(y*.5)} ${n1(x+b*1.2)} ${n1(y*.86)}`,'#C8F0B0',1,OP(.5)):'')});
  return g+[[-30,-34,'#FF8FB8'],[6,-42,'#FFE27A'],[33,-32,'#FFFFFF']].map(([x,y,c])=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-3.6}" rx="2.6" ry="3.8" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')+c_(x,y,1.8,'#FFB830')).join('')+p_('M-54 0Q-40 -12 -20 -8Q2 -16 24 -8Q42 -12 54 0Z','#2F8A3E')}},
 // 恐龍谷：大片的蘇鐵葉（寬葉片、有葉脈、亮邊）
 c32dleaf:{c:'bl',w:150,h:120,f:()=>{const leaf=(a,L,c,c2)=>{let t='';for(let i=1;i<=9;i++){const y=-L*(.14+i*.09),w=(L*.24)*(1-Math.abs(i-4)/9);t+=`<path d="M0 ${n1(y)}Q${n1(-w*.7)} ${n1(y-9)} ${n1(-w)} ${n1(y+5)}Q${n1(-w*.5)} ${n1(y+5)} 0 ${n1(y+6)}Z M0 ${n1(y)}Q${n1(w*.7)} ${n1(y-9)} ${n1(w)} ${n1(y+5)}Q${n1(w*.5)} ${n1(y+5)} 0 ${n1(y+6)}Z" fill="${i%2?c:c2}"/>`}return `<g transform="rotate(${a})">${t}<path d="M0 0V${n1(-L*1.02)}" stroke="#BFE88A" stroke-width="2.2" stroke-linecap="round" opacity=".8"/></g>`};
  return leaf(-58,86,'#1F6A3A','#2A7E46')+leaf(54,90,'#1F6A3A','#2A7E46')+leaf(-30,108,'#2E8A4A','#3EA058')+leaf(28,104,'#2E8A4A','#3EA058')+leaf(-2,116,'#46B060','#5CC470')+e_(0,-2,20,7,'#1F6A3A')+[[-34,-10,'#FF9A5A'],[30,-8,'#FFD24D'],[-14,-6,'#FF7A9A']].map(([x,y,c])=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-4}" rx="3" ry="4.4" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')+c_(x,y,2,'#FFF0B0')).join('')}},
 // 糖果王國：棉花糖樹叢
 c32candy:{c:'bl',w:120,h:66,f:()=>c_(-34,-16,20,'#FFB8D8')+c_(-10,-30,24,'#FFD0E8')+c_(18,-24,22,'#D8C0FF')+c_(40,-12,17,'#B8F0DC')+r_(-54,-14,112,14,'#FFB8D8',7)+[[-20,-42,6],[-42,-24,5],[12,-38,5.5],[38,-20,4]].map(([x,y,r])=>c_(x,y,r,WH,OP(.55))).join('')+[[-28,-12,'#FF6A9A'],[-4,-20,'#7FC8F0'],[22,-14,'#FFD24D'],[42,-8,'#FF8A5A']].map(([x,y,c])=>c_(x,y,5,c)+c_(x-1.6,y-1.8,1.5,WH,OP(.8))).join('')},
 // 森林：前景的大蕨葉＋小花
 c32fern:{c:'bl',w:120,h:86,f:()=>{let g='';[[-34,-66,-28,'#2E7A42'],[-4,-82,-4,'#3E9050'],[26,-64,24,'#2A7040']].forEach(([x,y,a,c])=>{let d=`M0 0Q${n1(x*.4)} ${n1(y*.5)} ${x} ${y}`;g+=s_(d,c,2.4);for(let t=.14;t<1;t+=.11){const px=2*(1-t)*t*x*.4+t*t*x,py=2*(1-t)*t*y*.5+t*t*y;const L=15*(1-t*.65);g+=`<ellipse cx="${n1(px-L*.5)}" cy="${n1(py+L*.1)}" rx="${n1(L*.55)}" ry="${n1(L*.2+1)}" fill="${c}" transform="rotate(${n1(-20+a*.3)} ${n1(px)} ${n1(py)})"/><ellipse cx="${n1(px+L*.5)}" cy="${n1(py+L*.1)}" rx="${n1(L*.55)}" ry="${n1(L*.2+1)}" fill="${c}" transform="rotate(${n1(20+a*.3)} ${n1(px)} ${n1(py)})"/>`}});
  return g+[[-40,-12,'#FF8FB8'],[-26,-6,'#FFE27A'],[36,-10,WH]].map(([x,y,c])=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-3.4}" rx="2.4" ry="3.4" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')+c_(x,y,1.6,'#FFB830')).join('')}}
});
/* ---------- 4. 設定：第 1～50 章闖關用的場景（第 1～11、15、25 章是 2.7 白天版 d27_章），加上第 1～11、15、25 章原本的夜景版（地圖用，做輕的） ---------- */
const SUNP='fill="(#FFD84A|url\\(#r4\\w+?mf\\))"';   // 2.7 白天版的太陽
// 月亮湖：三片荷葉原本在岸上（以前岸邊是藍的看不出來）→ 搬進湖水裡
const PADS=[['translate(150 380) scale(1.4)','translate(410 332) scale(1)'],['translate(610 388) scale(1.1)','translate(575 322) scale(.9)'],['translate(300 392) scale(0.9)','translate(318 330) scale(.8)'],['translate(300 392) scale(.9)','translate(318 330) scale(.8)']];
const OUT=o=>Object.assign({auto:1},o);
const IN=o=>Object.assign({auto:1,indoor:1,water:false,wall:1},o);
const NT=o=>Object.assign({auto:1,night:1,water:false,glowR:240},o);
// 室內共用：牆面明暗＋（有窗戶的）窗光＋亮地板倒影
const INFX=(win,o,gloss)=>[['c32wall',0,0,{}]].concat(win?[['c32win',0,0,Object.assign({win:[win,[]],skew:.7},o||{})]]:[]).concat(gloss===false?[]:[['c32gloss',0,0,{}]]);
// 牆上彩色裝飾的候選位置（照順序試，碰到東西就跳過）
const DECO_L=[['flags',.12,.32,.9],['pic',.06,.46],['pic',.92,.46],['pic',.14,.5],['pic',.86,.52],['ruler',.03,.62],['ruler',.97,.62],['flags',.88,.32,.9]];
const DECO_P=[['pic',.12,.5],['pic',.88,.5],['flags',.5,.3]];
const WDECO=(n)=>['c32deco',0,0,{at:[DECO_L,DECO_P],n:n||3}];
// 夜景版（地圖用，輕的）：月光＋一兩個小東西
const NL=(det,o)=>Object.assign({auto:1,night:1,water:false,glowR:230,vig:.35,vivid:{s:1.12,g:1.18,b:1.12},det},o||{});
const MOONL=['c32moon',0,0,{a:.4,ha:.26,ha2:.3,rim:.36}];
Object.assign(SCN.CFG,{
 // ===== 第一季（白天版 d27） =====
 // 1 星光森林：樹葉縫的光束和光斑、前面土坡的草叢和小花、右上角垂下來的藤蔓、左下角蕨葉
 d27_1:{auto:1,water:false,pick:{ground:'url\\(#r4fo\\d+gr\\)',sun:'url\\(#r4fo\\d+mf\\)'},tex:'flowers',texN:80,sil:'hills',hazeA:.2,vivid:{s:1.12,g:1.08,b:1.12},
  // 2.7 白天版是把夜景整張染亮，樹幹變綠、樹葉變藍；這裡換成自然的顏色：樹幹棕、樹葉綠、草地綠、貓頭鷹棕
  grad:{'r4fo\\d+tk':['#86592F','#A87646','#C6965E','#8C5E36'],'r4fo\\d+tR':['#C08E58','#A07045','#835633'],'r4fo\\d+lf':['#93D977','#62B957','#43974A'],'r4fo\\d+lm':['#A6E186','#72C464','#4DA350'],
   'r4fo\\d+gr':['#A3DB82','#83CB6B','#66B658'],'r4fo\\d+g2':['#79C662','#54A64C'],'r4fo\\d+t1':['#8DC487','#A2D098'],'r4fo\\d+t2':['#5FAE66','#4A9A58'],'r4fo\\d+m1':['#9BCF92','#B4DDA6']},
  sub:[['r="1.8" fill="#54bb65"','r="1.8" fill="#4A3020"'],['#54bb65','#9A6B42'],['#3ebd53','#6B4528'],['#51ba63','#9A6B42'],['#49c15d','#7A5230'],['#99d2a3','#E0B98A'],['#63b972','#7A5230'],['#69c3be','#5BB455'],['#73c8be','#66BE5C'],['#64bac0','#4FA84E'],['#64b5c6','#62BC58'],['#96d1c6','#C2EFA6'],['#abe8d6','#D2F5B8'],['#7bc4a9','#7FBF62'],['#6abfb2','#5FAE58'],['#a1daab','#E4F2FC'],['#b9efc2','#FFFFFF']],det:[['c32rays',0,0,{at:[[[.14,.05,.13],[.3,.035,.09],[.78,.05,.12]],[]],dx:.3,a:.28}],['c32tufts',0,0,{re:'url\\(#r4fo\\d+g2\\)',n:34,flowers:.24,k:1.2}],['c32flecks',0,0,{re:'url\\(#r4fo\\d+(pa|gr)\\)',n:8}],['c32hang',0,0,{kind:'vine',c:'tr'}]],dz:1,ban:'r4fo\\d+pa\\)',put:{L:[['c32basket',192,320],['c32stump',524,308],['c32berry',112,314],['flowerbed',284,370],['flowerbed',566,374],['c32bfly',176,118],['c32bfly',606,128,.8,{flip:1,alt2:1}]]},front:{L:[['c32fern',18]],P:[['c32fern',232,.8]]}},
 // 2 月亮湖小鎮：水面閃光和小浪、睡蓮、紙船、小木舟、湖邊花圃和野餐籃
 d27_2:OUT({pick:{sun:SUNP},tex:'grass',hazeA:.2,vivid:{s:1.15,g:1.1,b:1.15},
  // 白天版染色後湖水變綠、岸邊草地變藍、房子變藍綠 → 湖水藍、草地綠、房子米白牆和紅藍屋頂
  grad:{'r4lk\\d+h1':['#A9D8A0','#8FCB8C'],'r4lk\\d+h2':['#8CCB7E','#74BB6C'],'r4lk\\d+wa':['#C4EAFA','#8AD2F2','#62BCE8','#52AEE0'],'r4lk\\d+sh':['#97D578','#5FB658'],'r4lk\\d+wl':['#FFF4DE','#F4DDBB'],'r4lk\\d+rf':['#F2987A','#DC7858'],'r4lk\\d+rf2':['#A6B8EA','#8398D4']},
  sub:[['#56bdbe','#8A7A9A'],['#69c2c0','#C08A6A'],['#69c6b3','#62B866'],['#96d1bd','#A6E09A'],['#69bea7','#5FAE58'],['#aae8d9','#E6F8FF'],['#98c7c2','#CDEFA8'],['#9ad0d2','#F2F8FF'],['#b5eaec','#FFFFFF'],
   ['height="10" rx="2" fill="#ffe6a9"','height="10" rx="2" fill="#9ED8F4"'],['height="10" rx="3.5" fill="#ffe6a9"','height="10" rx="3.5" fill="#9ED8F4"'],['#d1b18b','#FFFFFF'],['#52c5ae','#3F9A4E']].concat(PADS,[['r="6.5" fill="#fff0c4"','r="6.5" fill="#FFFFFF" stroke="#C08A4A" stroke-width="1.4"']]),
  shimmer:false,det:[],dz:1,put:{L:[['paperboat',330,270,.75],['c32bfly',176,118],['c32bfly',640,170,.9,{alt2:1,flip:1}]]},front:{L:[['reeds',34],['reeds',772,.8,{flip:1}]],P:[['reeds',236,.8]]}}),
 // 3 城堡舞會：落地窗的光照在地板上、亮地板倒影；花瓶、玻璃鞋、禮物、氣球
 d27_3:IN({pick:{sun:SUNP},wall:false,light:{fx:.5,fy:.18,from:'tl'},vivid:{s:1.18,g:1.3,b:1.25},det:INFX([.3,.7,.3,.56],{pa:.45,ph:.2,ba:.12}).concat([]),dz:1,put:{L:[['c32vase',318,298],['c32vase',482,298],['gifts',690,340],['balloons',118,336],['c32slipper',400,290,.9]]}}),
 // 4 魔法博物館：亮地板倒影、牆面明暗；畫架、花瓶、長椅
 d27_4:IN({tex:'wood',light:{fx:.5,fy:.1,from:'tl'},vivid:{s:1.2,g:1.3,b:1.3},det:INFX(null).concat([]),dz:1,put:{L:[['c32bench',330,308],['c32easel',500,308]]}}),
 // 5 彩虹城堡：風箏、花圃、蝴蝶、氣球、蹺蹺板；左下角小花、右上角藤蔓
 d27_5:OUT({pick:{sun:SUNP},tex:'flowers',hazeA:.18,vivid:{s:1.15,g:1.1,b:1.2},
  grad:{'r4rb\\d+h1':['#B6E0A2','#9AD28C'],'r4rb\\d+h2':['#92D87A','#6EC262']},sub:[['#95cbb4','#5FAE58']],   // 山坡從薄荷綠換成草地綠
  det:[],dz:1,ban:'r4rb\\d+rd\\)',put:{L:[['kite',160,118],['c32seesaw',150,350],['balloons',250,330],['flowerbed',636,382],['mush',270,376],['c32bfly',640,132,1,{alt2:1}]]},front:{L:[['flowers2',50]],P:[['flowers2',240,.8]]}}),
 // 6 海底王國：從水面照下來的光束、珊瑚、寶箱、貝殼、海星
 d27_6:OUT({water:false,tex:'sand',haze:false,vivid:{s:1.22,g:1.3,b:1.3},det:[['c32rays',0,0,{at:[[[.2,.05,.14],[.45,.04,.12],[.72,.05,.14]],[[.3,.1,.24],[.7,.1,.24]]],dx:.12,a:.3,c:'#E8FAFF',layer:'act'}]],dz:1,put:{L:[['c32coral',240,336],['c32chest',500,348],['shellset',330,376,1.3],['starfish',140,378,1.3],['starfish',560,384,1.2],['c32coral',612,328,.8,{flip:1}]]}}),
 // 7 雲朵天空城：風箏、小飛機、鳥、熱氣球雲；左下角大朵雲
 d27_7:OUT({water:false,haze:false,noBeams:1,pick:{sun:SUNP},vivid:{s:1.22,g:1.3,b:1.3},det:[],dz:1,put:{L:[['kite',672,88],['plane',470,40,1.2],['birds',330,52],['gifts',290,362],['balloons',500,332],['c32bfly',330,196,1,{alt2:1}]]}}),
 // 8 冰雪城堡：雪地閃光、雪人、雪橇、冰屋、小旗子；左下角雪堆
 d27_8:OUT({water:false,tex:'snow',sil:'ice',hazeA:.16,pick:{sun:SUNP},vivid:{s:1.2,g:1.15,b:1.25},grad:{'r4ic\\d+pn':['#86C4A4','#4E9E86']},sub:[['#7596b4','#8A6A50']],det:[['snowglints',0,0,{n:16}]],dz:1,put:{L:[['snowman',206,332],['sled',500,380],['igloo',604,316,.9],['pennant',360,326]]},front:{L:[['snowbank',40]],P:[['snowbank',240,.8]]}}),
 // 9 糖果王國：棒棒糖、杯子蛋糕、禮物、氣球
 d27_9:OUT({water:false,tex:'flowers',texC:['#E87AB8','#FFD8EC'],hazeA:.16,vivid:{s:1.15,g:1.3,b:1.3},det:[],dz:1,put:{L:[['c32lolli',240,326],['c32cupcake',400,356],['c32lolli',560,318,.85,{flip:1}],['gifts',116,384],['balloons',500,320]]},front:{L:[['c32candy',14,.75]],P:[['c32candy',246,.8]]}}),
 // 10 星空神殿（白天版）：小行星、彗星、衛星、水晶、望遠鏡
 d27_10:OUT({water:false,haze:false,vivid:{s:1.18,g:1.25,b:1.25},det:[],dz:1,put:{L:[['c32planet',160,84],['comet',640,20],['satellite',144,8],['c32crystal',240,346],['telescope',500,350],['c32crystal',612,342,.8,{flip:1}]]}}),
 // 11 小小職人街：石板路、咖啡座、腳踏車、花盆、路燈
 d27_11:OUT({sub:[['translate(285 377) scale(0.4688)','translate(4 338) scale(0.4688)'],['translate(486 380) scale(0.4375)','translate(766 340) scale(0.4375)']],water:false,tex:'paving',sil:'city',hazeA:.18,pick:{sun:SUNP},vivid:{s:1.2,g:1.35,b:1.3},det:[],dz:1,ban:'r41ast\\d+rd\\)',put:{L:[['cafe',38,345,.72,{over:1}],['planter',616,350,.95],['bike',742,352,.9],['planter',236,322,.65],['planter',564,322,.65]]}}),
 // ===== 第二季 =====
 // 12 台灣環島：海面閃光、小帆船、風箏、行李箱、背包
 taiwan:OUT({tex:'grass',noBeams:1,vivid:{s:1.15,g:1.3,b:1.25},det:[['glints',0,0,{n:14}]],dz:1,put:{L:[['kite',250,56],['sail',452,268,.6],['flowerbed',330,396],['flowerbed',566,397]]},front:{L:[['flowers2',50]]}}),
 // 13 環遊世界：水面閃光、帆船、行李箱、地球儀小圖
 world13:OUT({vivid:{s:1.12,g:1.3,b:1.2},det:[['glints',0,0,{n:14}]],put:{L:[['sail',.4,.76,.6],['kite',.15,.42],['c32luggage',.5,.94],['flowerbed',.78,.97],['birds',.7,.3]],P:[['c32luggage',.32,.93],['flowerbed',.5,.85],['sail',.6,.77,.7]]},front:{L:[['flowers2',.06]],P:[['flowers2',.12,.9]]}}),
 // 14 心情花園：花圃、蝴蝶、澆花壺、野餐籃、風箏；右上角藤蔓
 mood14:OUT({water:false,tex:'flowers',vivid:{s:1.15,g:1.35,b:1.3},det:[],ban:'zc5m\\d+pa\\)',put:{L:[['c32basket',.27,.77],['wcan',.74,.8],['c32bfly',.22,.5],['c32bfly',.78,.54,1,{alt2:1,flip:1}],['kite',.85,.38]],P:[['c32basket',.13,.83],['c32bfly',.75,.6]]},front:{L:[['flowers2',.03]]}}),
 // 15 回到天空（白天版）：操場跳格子、皮球、書包、花圃、風箏
 d27_15:OUT({water:false,tex:'grass',pick:{sun:SUNP},vivid:{s:1.1,g:1.05,b:1.15},
  // 白天版染色後草地變薄荷藍綠 → 草地綠、屋頂珊瑚紅、小房子米白牆、遠方的雲白色
  grad:{'zc5s\\d+hl':['#A8DD8A','#79C463'],'zc5s\\d+h2':['#BCE3A8','#A0D592'],'zc5s\\d+rf':['#F6A084','#E07C5E']},
  sub:[['#9fd7cd','#EAF5FF'],['#99d2c6','#E2F0FC'],['#79c4ae','#FFF0D8'],['#67c3a9','#F09A7A'],['#a4e3cd','#CDEFA8'],['#a5dac9','#9AA8BC'],['#92cab1','#5FB055'],['#79c694','#6FC064'],['#85c89a','#85CE76'],['#98c2b3','#7CC870'],['#8abdaf','#66B860'],['#37d094','#3F8A4A']],
  det:[],put:{L:[['c32chalk',.5,.95],['bball',.67,.88],['backpack',.2,.9],['flowerbed',.75,.98],['kite',.1,.4]],P:[['c32chalk',.24,.95],['bball',.42,.84],['flowerbed',.14,.99]]},front:{L:[['flowers2',.05]]}}),
 // 16 時光恐龍谷：恐龍蛋、礦石、樹樁、小草叢
 dino:OUT({water:false,tex:'sand',haze:'#FFC9A8',hazeA:.16,P:{haze:false},vivid:{s:1.12,g:1.35,b:1.2},det:[['c32lava',0,0,{at:[152,152],re:'q41bdn\\d+vr\\)',back:'q41bdn\\d+vo\\)'}]],dz:1,ban:'q41bdn\\d+pa\\)',put:{L:[['geo',286,350,1.15],['c32crystal',224,336,.9],['c32crystal',606,350,.8,{flip:1}],['flowerbed',300,382],['flowerbed',524,386],['flowerbed',344,346,.7],['flowerbed',498,344,.7],['mush',250,372]]},front:{L:[['c32dleaf',26,.72,{force:1}],['c32dleaf',790,.62,{flip:1,force:1}]],P:[['c32dleaf',236,.75]]}}),
 // 17 交通小城市：三角錐、腳踏車、花盆、路牌
 traffic17:OUT({sub:[['r="6.4" fill="#5A2A2A"','r="6.4" fill="#FF5448"'],['r="6.4" fill="#3CE08A"','r="6.4" fill="#1F4A36"'],['re:<circle cx="71" cy="-151" r="18" fill="url\\(#\\w+\\)"\\s*/>','<circle cx="39" cy="-151" r="13" fill="#FF5448" opacity=".3"/>'],['re:<circle cx="-39" cy="-151" r="18" fill="url\\(#\\w+\\)"\\s*/>','<circle cx="-71" cy="-151" r="13" fill="#FF5448" opacity=".3"/>']],
  move:[[['fill="#6CC08A" opacity',0,2],'mir'],[['^<g transform[^>]*>\\s*<rect[^>]*fill="#F6FAFC"',4,3],'mir'],[['^<g transform[^>]*>\\s*<rect[^>]*fill="#F6FAFC"',1,2],'mir',-.025]],water:false,vivid:{s:1.15,g:1.35,b:1.25},det:[],ban:'zc5t\\d+rd\\)',put:{L:[['c32bench',.09,.68],['planter',.92,.7],['potplant',.02,.68]],P:[['potplant',.05,.92]]}}),
 // 18 開心農場：乾草堆、牛奶桶、南瓜、澆花壺、小苗
 farm:OUT({water:false,haze:false,tex:'grass',vivid:{s:1.15,g:1.35,b:1.3},det:[],dz:1,ban:'q41bfm\\d+pa\\)',put:{L:[['haystack',246,336],['milkcans',546,362],['wcan',580,382],['c32basket',214,350,.9]]}}),
 // 19 節日和家人（室內）：牆面明暗、地板倒影；茶具、禮物、彩色坐墊、盆栽、彩色裝飾
 festival19:IN({nogloss:1,tex:'wood',light:{fx:.5,fy:.12,from:'tl'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX(null).concat([WDECO(2)]),put:{L:[['potplant',.265,.72],['gifts',.7,.735],['c32cushion',.36,.965]],P:[['gifts',.48,.76],['c32cushion',.28,.97]]}}),
 // 20 星光運動會：皮球、三角錐、小旗子、氣球、跳格子
 sports:OUT({water:false,vivid:{s:1.12,g:1.3,b:1.2},det:[],dz:1,put:{L:[['pennant',150,288,.9],['pennant',350,288,.9],['pennant',550,288,.9],['bball',250,288,.9]]}}),
 // ===== 第三季 =====
 // 21 星光小超市（室內）：牆面明暗、亮地板倒影；購物籃（野餐籃）、水果箱、盆栽
 market:IN({light:{fx:.5,fy:.1,from:'tl'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX(null).concat([]),put:{L:[['c32basket',.325,.79]]}}),
 // 22 科學實驗室（室內）：右邊窗光照在地板上、地板倒影；燒杯、繪本、盆栽
 lab:IN({nogloss:1,light:{fx:.85,fy:.2,from:'tr'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX([.68,1,.1,.44],{pa:.6}).concat([]),put:{L:[['potplant',.285,.75]]}}),
 // 23 植物小花園：澆花壺、小苗、南瓜、蝴蝶
 garden:OUT({vivid:{s:1.1,g:1.3,b:1.2},det:[],put:{L:[['c32pumpkin',.32,.95],['sprouts',.68,.97],['c32bfly',.2,.55]],P:[['c32pumpkin',.2,.84]]}}),
 // 24 環保小尖兵：花圃、腳踏車、木箱、蝴蝶
 recycle:OUT({vivid:{s:1.1,g:1.3,b:1.2},det:[],ban:'rcpath|rcrd',put:{L:[['bike',.76,.72],['flowerbed',.72,.985],['c32bfly',.3,.66,1,{alt2:1}]],P:[['bike',.2,.84],['flowerbed',.14,.985]]}}),
 // 25 社區小幫手（白天版）：咖啡座、腳踏車、花盆、冰淇淋車
 d27_25:OUT({grad:{tnh1:['#8ED6A0','#6CC088']},water:false,tex:'paving',pick:{sun:SUNP},vivid:{s:1.15,g:1.3,b:1.25},det:[],ban:'tnrd\\)|tncw',put:{L:[['cafe',.66,.748,.8],['c32icecart',.31,.748,.8],['bike',.925,.745,.8],['planter',.115,.995,.75]],P:[['c32icecart',.21,.7,.7],['cafe',.25,.945,.7]]}}),
 // ===== 第四季 =====
 // 26 火箭出發：三角錐、風向袋、推車、行李箱、衛星
 spacebase:OUT({water:false,tex:'paving',vivid:{s:1.15,g:1.35,b:1.25},det:[],put:{L:[['windsock',.62,.72],['trolley',.93,.75],['satellite',.75,.3]],P:[['windsock',.07,.98]]}}),
 // 27 月亮探險（夜景：保持夜晚、變亮）：月光、水晶、彗星、衛星、營燈
 moon:NT({vivid:{s:1.12,g:1.2,b:1.12},light:{fx:.86,fy:.2,from:'tr'},det:[['c32moon',0,0,{hc:'#B8B0F0',hc2:'#C8E0FF'}]],put:{L:[['c32crystal',.3,.9],['c32crystal',.7,.88,.8,{flip:1}],['c32clamp',.45,.94],['comet',.2,.32]],P:[['c32crystal',.16,.95],['c32crystal',.36,.86,.8,{flip:1}],['c32clamp',.3,.975]]}}),
 // 28 星星和星座（夜景）：月光柔光、地平線天光、山坡月光邊；營燈、熱可可、星座圖、彩色坐墊、螢火蟲
 observatory:NT({vivid:{s:1.12,g:1.2,b:1.12},tex:'grass',texC:['#3E5E90','#9AB4E0'],texN:150,det:[['c32moon',0,0,{}]],put:{L:[['c32clamp',.33,.855],['c32cocoa',.44,.925],['c32chart',.58,.94],['c32cushion',.55,.84],['c32flies',.08,.84],['c32flies',.66,.72,.8,{flip:1}]],P:[['c32clamp',.34,.9],['c32cocoa',.37,.96],['c32cushion',.2,.92],['c32flies',.55,.8,.8]]},front:{L:[['c32nbush',.13]],P:[['c32nbush',.18]]}}),
 // 29 地底挖化石（洞穴）：營燈、水桶和小鏟子、恐龍蛋、礦石
 digsite:IN({wall:false,tex:'dirt',light:{fx:.5,fy:.1,from:'tl'},vivid:{s:1.12,g:1.3,b:1.2},det:[],put:{L:[['c32clamp',.08,.96],['c32crystal',.86,.9,.8],['geo',.5,.99]],P:[['c32clamp',.05,.97],['geo',.34,.99]]}}),
 // 30 冰雪極地：海面閃光、雪地閃光、冰屋、雪橇、釣魚洞、小旗子
 polar30:OUT({tex:'snow',vivid:{s:1.15,g:1.3,b:1.25},det:[['glints',0,0,{n:14}],['snowglints',0,0,{n:14}]],put:{L:[['igloo',.32,.82,.9],['sled',.6,.92],['fishhole',.45,.97],['pennant',.72,.86]],P:[['igloo',.52,.85,.8],['sled',.3,.94],['pennant',.42,.86]]},front:{L:[['snowbank',.06]]}}),
 // ===== 第五季 =====
 // 31 我的存錢小豬（客廳）：窗光、地板倒影、彩色裝飾；存錢小豬、玩具、繪本、盆栽；右上角吊盆
 home31:IN({move:[[['url\\(#l31sb\\)',1,15],.375,0,.38,0],[['fill="#FFF0C8" stroke="#E8C88A"',2,3],-.02,0,1.3,0],[['url\\(#l31wd\\)',1,10],0,0,1.3,0]],tex:'wood',light:{fx:.18,fy:.2,from:'tl'},vivid:{s:1.15,g:1.35,b:1.25},det:INFX([.06,.3,.1,.42]).concat([WDECO(2),['c32hang',0,0,{kind:'pothos',c:'tr',k:.6}]]),put:{L:[['c32piggy',.47,.87,1,{over:1}],['c32toys',.62,.89,1,{over:1}],['potplant',.1,.74]],P:[['c32piggy',.34,.905,1,{over:1}],['c32toys',.17,.885,.9,{over:1}]]}}),
 // 32 小小文具店：窗光、地板倒影；筆筒、繪本、彩虹地墊、彩色裝飾
 stationery32:IN({maxObjs:1,light:{fx:.12,fy:.25,from:'tl'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX([.02,.23,.11,.54]).concat([WDECO(2)]),put:{L:[['potplant',.965,.755],['c32pencils',.935,.615,.75,{over:1}]]}}),
 // 33 廚房小幫手：窗光、地板倒影；水果盤、彩色坐墊、盆栽；右上角吊盆
 kitchen33:IN({light:{fx:.2,fy:.25,from:'tl'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX([.09,.32,.15,.44]).concat([WDECO(2)]),put:{L:[['c32cushion',.42,.94]],P:[]}}),
 // 34 好朋友的生日會：右邊窗光、地板倒影；派對帽、禮物、氣球、彩色紙花
 party34:IN({tex:'wood',light:{fx:.86,fy:.45,from:'tr'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX([.78,.94,.34,.59]).concat([]),put:{L:[['gifts',.65,.8],['balloons',.71,.78],['confetti',.2,.45]]}}),
 // 35 週末小市集（夜景：保持夜晚、變亮）：月光、燈籠、木箱、彩色坐墊、螢火蟲
 market35:NT({vivid:{s:1.12,g:1.2,b:1.12},tex:'paving',det:[['c32moon',0,0,{a:.3}]],put:{L:[['crate',.5,.725],['mlantern',.56,.725],['c32flies',.63,.8,.8]],P:[['crate',.38,.765],['c32flies',.5,.83,.8]]}}),
 // ===== 第六季 =====
 // 36 熱帶雨林：樹葉縫的光束、莓果叢、香菇、樹幹、蝴蝶、樹上的小鳥；左上角藤蔓
 rainforest36:OUT({water:false,tex:'leaves',texC:['#2E7A42','#8ED68A'],texN:160,haze:false,vivid:{s:1.12,g:1.3,b:1.2},det:[['c32rays',0,0,{at:[[[.3,.04,.1],[.55,.035,.09],[.78,.04,.1]],[[.4,.08,.18]]],dx:.2,a:.26}],['c32hang',0,0,{kind:'vine',c:'tl'}]],put:{L:[['c32berry',.26,.9],['log',.42,.93],['mush',.58,.92],['c32stump',.7,.87],['flowerbed',.5,.985],['c32bfly',.2,.55]],P:[['c32berry',.3,.9],['log',.3,.965],['mush',.5,.855],['flowerbed',.5,.985]]}}),
 // 37 昆蟲小世界：蜂窩、蝴蝶、花圃、香菇；右上角藤蔓
 meadow37:OUT({water:false,tex:'flowers',vivid:{s:1.12,g:1.3,b:1.25},det:[['c32hang',0,0,{kind:'vine',c:'tr'}]],put:{L:[['c32hive',.66,.72,.8],['flowerbed',.6,.92],['mush',.45,.95],['c32berry',.77,.86],['c32bfly',.8,.42,1,{alt2:1,flip:1}]],P:[['c32hive',.8,.72,.8],['c32berry',.6,.85]]},front:{L:[['c32gtall',.3,.75],['c32gtall',.72,.6,{flip:1}]],P:[['c32gtall',.3,.8]]}}),
 // 38 山上的小溪：溪水亮線和閃光、樹幹、石頭堆、背包、水桶
 creek38:OUT({shimmer:false,tex:'grass',vivid:{s:1.12,g:1.3,b:1.25},det:[],ban:'ck\\d+wt\\)',put:{L:[['log',.17,.86],['backpack',.31,.72],['cairn',.63,.7]],P:[['log',.12,.87],['backpack',.3,.74]]},front:{L:[['c32fern',.05]],P:[['c32fern',.06,.8]]}}),
 // 39 颱風和地震（室內）：窗光、地板倒影；防災包、手電筒、繪本、盆栽、彩色裝飾
 safety39:IN({move:[[['url\\(#sf\\d+tb\\)',1,4],.2,0,0,.1]],nogloss:1,light:{fx:.16,fy:.25,from:'tl'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX([.04,.29,.12,.41]).concat([WDECO(2)]),put:{L:[['c32kit',.7,.735],['c32books',.69,.905,1,{over:1}]],P:[['c32kit',.8,.735]]}}),
 // 40 森林露營大會（傍晚）：木柴堆、營燈、背包、熱可可、螢火蟲
 camp40:OUT({water:false,smove:[[['url\\(#c[pn]\\d+fire\\)',0,18],()=>WIDE()?.405:.232,-.13],['^<rect[^>]*fill="#9A6A42"',.07,-.11],['^<ellipse[^>]*fill="#C89A6A"',.07,-.11]],move:[['^<rect[^>]*fill="#9A6A42"',-.08,0,-.1,0],['^<ellipse[^>]*fill="#C89A6A"',-.08,0,-.1,0]],tex:'grass',vivid:{s:1.12,g:1.3,b:1.2},det:[],put:{L:[['woodpile',.86,.72],['c32clamp',.425,.725],['c32cocoa',.24,.935,1,{over:1}],['c32flies',.75,.72,.8]],P:[['c32clamp',.66,.73],['woodpile',.85,.74],['c32flies',.2,.82,.8],['flowerbed',.2,.975]]},front:{L:[['c32fern',.01]],P:[['c32fern',.04,.8]]}}),
 // ===== 第七季 =====
 // 41 搭捷運進城：亮地板倒影；行李箱、盆栽、傘架
 metro41:IN({move:[['fill="#9A88D8"|fill="#[Bb]8[Aa][Cc][Ee]4"|stroke="#6A6A80"|^<ellipse[^>]*fill="#2A2050" opacity="0?\\.16"',.02,.115,.02,.1]],light:{fx:.5,fy:.1,from:'tl'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX(null).concat([]),put:{L:[['potplant',.225,.95]],P:[['potplant',.35,.93]]}}),
 // 42 安靜的圖書館：兩扇窗的光照在地板上；繪本、彩色坐墊、盆栽（畫面很大，不加地板倒影）
 library42:IN({tex:'wood',maxObjs:2,light:{fx:.5,fy:.2,from:'tl'},vivid:{s:1.1,g:1.25,b:1.2},det:INFX([.28,.43,.07,.56],{pa:.32,ph:.18,ba:.07,ga:.3},false).concat([['c32win',0,0,{win:[[.57,.73,.07,.56],[]],skew:.7,pa:.32,ph:.18,ba:.07,ga:.3}]]),put:{L:[['c32cart',.5,.72],['c32cushion',.74,.75]],P:[['c32cart',.62,.735,.8]]}}),
 // 43 看醫生不害怕（候診室）：窗光照在地板上、地板倒影、牆面明暗；飲水機、彩虹身高尺、彩色地墊、氣球、繪本、傘架、盆栽；右上角吊盆、左下角大盆栽
 clinic43:IN({light:{fx:.45,fy:.15,from:'tl'},vivid:{s:1.2,g:1.35,b:1.25},det:[['c32wall',0,0,{}],['c32win',0,0,{win:[[.38,.53,.12,.32],[.7,.93,.12,.22]],skew:.8,pa:.8,ph:.28,ba:.2}],['c32gloss',0,0,{}],['c32deco',0,0,{at:[[['ruler',.04,.53],['pic',.1,.4],['pic',.17,.47],['flags',.13,.3,.9]],[['ruler',.05,.62],['pic',.88,.4],['flags',.5,.3]]],n:4}],['c32hang',0,0,{kind:'pothos',c:'tr',k:.6}]],put:{L:[['c32water',.3,.715],['c32umb',.345,.72],['potplant',.585,.715],['c32foam',.36,.93],['c32books',.36,.92,1,{over:1}],['balloons',.965,.72]],P:[['c32water',.47,.74],['c32foam',.22,.92],['c32books',.22,.912,1,{over:1}]]},front:{L:[['pot',.02]]}}),
 // 44 動物園一日遊：冰淇淋車、長椅、氣球、花圃、望遠鏡；右上角藤蔓
 zoo44:OUT({water:false,tex:'grass',vivid:{s:1.12,g:1.3,b:1.25},det:[['c32hang',0,0,{kind:'vine',c:'tr'}]],ban:'s41zo\\w+p\\)',put:{L:[['c32icecart',.72,.86,.9],['c32bench',.2,.86],['balloons',.28,.84],['flowerbed',.14,.97],['bino',.09,.9]],P:[['c32icecart',.2,.84,.9],['balloons',.09,.89],['flowerbed',.2,.975]]},front:{L:[['flowers2',.02]]}}),
 // 45 美術館的小畫家：亮地板倒影；畫架、花瓶、盆栽
 museum45:IN({tex:'wood',light:{fx:.5,fy:.1,from:'tl'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX(null).concat([]),put:{L:[['c32easel',.75,.73],['c32vase',.685,.715],['potplant',.97,.72]],P:[['c32vase',.46,.735],['c32easel',.6,.75],['potplant',.94,.72]]}}),
 // ===== 第八季 =====
 // 46 參觀消防局：地板倒影；滅火器、三角錐、水桶
 fire46:IN({move:[['^<g[^>]*><g transform="translate\\(-32 -58\\)"><ellipse cx="32" cy="58" rx="14"',0,0,1.2,0]],light:{fx:.5,fy:.1,from:'tl'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX(null).concat([['c32deco',0,0,{at:[[['pic',.94,.4],['pic',.82,.38],['pic',.7,.4]],[]],n:3}]]),put:{L:[['c32ext',.655,.655,1,{over:1}]]}}),
 // 47 派出所的黑熊警察：右邊玻璃門的光、地板倒影；三角錐、盆栽、繪本、傘架、彩色裝飾
 police47:IN({nogloss:1,light:{fx:.84,fy:.3,from:'tr'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX([.74,.93,.2,.63],{pa:.55}).concat([WDECO(2)]),put:{L:[['potplant',.475,.745],['c32foam',.1,.965,1,{under:1}]],P:[['c32umb',.5,.765]]}}),
 // 48 游泳池的哨子聲：水面閃光和小浪、游泳圈、救生圈、浮板
 pool48:OUT({move:[['^<g[^>]*>(<ellipse[^>]*>)?<rect x="-24"[^>]*width="48" height="7"',.02,-.435]],vivid:{s:1.12,g:1.3,b:1.2},det:[['glints',0,0,{n:16}],['waves',0,0,{n:10}]],put:{L:[['c32float',.2,.8],['lifering',.8,.49,.7]],P:[['c32float',.2,.83]]}}),
 // 49 公園騎腳踏車：滑板車、皮球、風箏、長椅、蹺蹺板、花圃；右上角藤蔓
 park49:OUT({tex:'grass',vivid:{s:1.12,g:1.3,b:1.25},det:[['c32hang',0,0,{kind:'vine',c:'tr'}]],ban:'#E8DCC8|s46pk\\w+ln\\)',put:{L:[['c32bench',.87,.62,.9],['c32scooter',.26,.73],['bball',.2,.85],['flowerbed',.19,.97],['kite',.85,.38]],P:[['c32scooter',.33,.72],['bball',.2,.84]]},front:{L:[['c32gtall',.02,.7]],P:[['c32gtall',.05,.7]]}}),
 // 50 居家安全小偵探（客廳）：窗光、地板倒影；玩具、繪本、彩色坐墊、彩色裝飾；右上角吊盆
 home50:IN({move:[[['fill="#8FA8E8"',1,10],.05,0,0,0],[['^<path[^>]*fill="#7EC6F0"',1,8],.047,0,0,0]],tex:'wood',light:{fx:.16,fy:.25,from:'tl'},vivid:{s:1.12,g:1.3,b:1.2},det:INFX([.08,.25,.12,.41]).concat([WDECO(2),['c32hang',0,0,{kind:'pothos',c:'tr',k:.6}]]),put:{L:[['c32toys',.55,.875,1,{over:1}],['c32cushion',.4,.865,1,{over:1}],['c32books',.68,.855,1,{over:1}]],P:[['c32toys',.66,.875,1,{over:1}],['c32cushion',.45,.85,1,{over:1}]]}}),
 // ===== 第 1～11、15、25 章原本的夜景版（地圖畫面用；做輕的：月光＋一兩個小東西） =====
 forest:NL([MOONL],{pick:{ground:'url\\(#r4fo\\d+gr\\)'},dz:1,ban:'r4fo\\d+pa\\)',put:{L:[['c32clamp',192,322],['c32stump',524,308],['c32flies',600,300,.8]]}}),
 lake:NL([MOONL,['glints',0,0,{n:10}]],{water:true,sub:PADS,dz:1,put:{L:[['paperboat',330,270,.75],['c32flies',620,336,.8]]}}),
 hall:NL([],{indoor:1,dz:1,put:{L:[['c32vase',318,298],['c32vase',482,298]]}}),
 museum:NL([],{indoor:1,dz:1,put:{L:[['c32bench',330,308],['c32easel',500,308]]}}),
 rainbow:NL([MOONL],{dz:1,ban:'r4rb\\d+rd\\)',put:{L:[['flowerbed',636,382],['balloons',250,330]]}}),
 sea:NL([],{dz:1,put:{L:[['c32coral',240,336],['c32chest',500,348]]}}),
 cloud:NL([MOONL],{dz:1,put:{L:[['gifts',290,362],['balloons',500,332]]}}),
 ice:NL([MOONL],{dz:1,put:{L:[['snowman',206,332],['c32clamp',470,372]]}}),
 candy:NL([MOONL],{dz:1,put:{L:[['c32lolli',240,326],['c32cupcake',400,356]]}}),
 space:NL([],{dz:1,put:{L:[['c32crystal',240,346],['telescope',500,350],['comet',640,20]]}}),
 street:NL([MOONL],{dz:1,ban:'r41ast\\d+rd\\)',sub:[['translate(285 377) scale(0.4688)','translate(4 338) scale(0.4688)'],['translate(486 380) scale(0.4375)','translate(766 340) scale(0.4375)']],put:{L:[['planter',236,322,.65],['planter',564,322,.65],['bike',742,352,.9]]}}),
 school15:NL([MOONL],{put:{L:[['c32chalk',.5,.95],['c32clamp',.2,.9]],P:[['c32chalk',.24,.95]]}}),
 town:NL([MOONL],{ban:'tnrd\\)|tncw',put:{L:[['c32clamp',.66,.748]],P:[['c32clamp',.2,.7]]}})
});
// d27_N 對到第幾章（闖關畫面）
const D27=k=>{const m=/^d27_(\d+)$/.exec(k);return m?+m[1]:0};
/* ---------- 5. 包起來：CHBG[k]（地圖、故事、窗外、攝影師都用）和 RD40BG['d27_N']（2.7 白天版闖關畫面） ---------- */
// （拆外層：只有整張包在一層縮放 <g> 裡的才會拆，例如第 1～12、16、18、20 章；其他的照原樣）
function install(){let n=0;Object.keys(SCN.CFG).forEach(k=>{const R=window.RD40BG;usePick(k);usePut(k);useOrient(k);useRug(k);
  if(D27(k)){if(R&&R[k]){flatWrap(R,k);if(SCN.wrap(R,k))n++}return}
  try{if(typeof CHBG!=='undefined'&&CHBG[k]){const o0=CHBG[k],same=R&&R[k]===o0;flatWrap(CHBG,k);if(SCN.wrap(CHBG,k))n++;if(same&&/^(taiwan|dino|farm|sports)$/.test(k)&&R[k]!==CHBG[k])R[k]=(W,H)=>CHBG[k](W,H)}}catch(e){}});return n}
// 2.7 白天版是把原本的場景換色做出來的：做的時候工具先關掉，才會拿到原本那張（第 15、25 章的 RD40BG[k] 會去叫 CHBG[k]，那一張已經包過）
try{const A=window.A27BG,R=window.RD40BG;if(A&&R)Object.keys(A).forEach(n=>{const f=A[n];if(typeof f!=='function'||f.__c32a)return;const g=function(W,H){const o=SCN.on;SCN.on=false;try{return f(W,H)}finally{SCN.on=o}};g.__c32a=1;A[n]=g;if(R['d27_'+n]===f)R['d27_'+n]=g})}catch(e){console.log('n32d a27',e)}
// 第 38 章：兩朵蘑菇原本長在溪水中間、一叢花碰到水邊 → 移到左邊草地（木牌和背包中間）；蘑菇小一點因為站得比較遠
try{const A3=window.A27&&A27.ADD3,P3=window.A27&&A27.P3;if(A3&&P3&&A3.creek38&&!A3.creek38.__c32){const f2_=A3.creek38;A3.creek38=(W,H,u)=>{const a=f2_(W,H,u);if(SCN.on===false)return a;
 const mv=(t,o,n)=>t.split(o).join(n);let g=a.fg;g=mv(g,P3.mush(W*.42,H*.9,u),P3.mush(W*.212,H*.73,u*.9));g=mv(g,P3.mush(W*.45,H*.92,u*.7,'#FFB38A'),P3.mush(W*.236,H*.745,u*.65,'#FFB38A'));g=mv(g,P3.flowers(W*.32,H*.95,u),P3.flowers(W*.28,H*.95,u));return Object.assign({},a,{fg:g})};A3.creek38.__c32=1}}catch(e){}
// 第 26 章：兩叢花原本直接長在石板地上 → 種在長花盆裡
try{const A3=window.A27&&A27.ADD3,P3=window.A27&&A27.P3;if(A3&&P3&&A3.spacebase&&!A3.spacebase.__c32){const f3_=A3.spacebase;
 const POT=(x,y,s,c,c2)=>`<g transform="translate(${n1(x)} ${n1(y)}) scale(${n1(s)})"><ellipse cx="1" cy="19" rx="25" ry="2.6" fill="#2A1A4A" opacity=".16"/><path d="M-20 4H22L19 19H-17Z" fill="${c}"/><rect x="-22.5" y="1.5" width="47" height="5" rx="2" fill="${c2}"/><path d="M-12 12H14" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity=".45"/></g>`;
 A3.spacebase=(W,H,u)=>{const a=f3_(W,H,u);if(SCN.on===false)return a;let g=a.fg;
  g=g.split(P3.flowers(W*.36,H*.98,u)).join(P3.flowers(W*.36,H*.925,u)+POT(W*.36,H*.925,u,'#E8875A','#F6A878'));g=g.split(P3.flowers(W*.62,H*.99,u,2)).join(P3.flowers(W*.62,H*.935,u,2)+POT(W*.62,H*.935,u,'#5AA8E0','#86C6F2'));
  return Object.assign({},a,{fg:g})};A3.spacebase.__c32=1}}catch(e){}
try{const A3=window.A27&&A27.ADD3,P3=window.A27&&A27.P3;if(A3&&P3&&A3.camp40&&!A3.camp40.__c32){const f0=A3.camp40;A3.camp40=(W,H,u)=>SCN.on===false?f0(W,H,u):({far:'',fg:P3.mat(W*.2,H*.94,u*1.1)+P3.lantern(W*.135,H*.925,u*.9)+P3.bag(W*.275,H*.92,u*.9,'#7FB8FF')+P3.mush(W*.37,H*.975,u*.9)+P3.mush(W*.395,H*.985,u*.65,'#FFB38A')+P3.flowers(W*.7,H*.97,u)+P3.flowers(W*.9,H*.93,u*.9,2)});A3.camp40.__c32=1}if(A3&&P3&&A3.safety39&&!A3.safety39.__c32){const f1=A3.safety39,X=(t,x)=>t.replace(/translate\([-\d.]+ /,`translate(${n1(x)} `);A3.safety39=(W,H,u)=>{const a=f1(W,H,u);if(SCN.on===false)return a;   // 防災頭巾跟著桌子一起離開窗戶
  let fg=a.fg;[[.16,undefined,.43],[.25,'#9FD8F4',.52]].forEach(([x,c,x2])=>{const h=c?P3.hood(W*x,H*.62,u*.9,c):P3.hood(W*x,H*.62,u*.9);fg=fg.replace(h,X(h,W*x2))});return {far:a.far,fg}};A3.safety39.__c32=1}
}catch(e){console.log('n32d camp',e)}
/* 故事頁、開場頁的分場景（這版不升級畫面）：只把位置不安全的東西搬開（12/22 全部看過一遍，只有這四張要改） */
const FIX={metro41door:[['fill="#9A88D8"|fill="#[Bb]8[Aa][Cc][Ee]4"|stroke="#6A6A80"|^<ellipse[^>]*fill="#2A2050" opacity="0?\\.16"',.02,.115,.02,.1]],   // 長椅離開排隊箭頭
 home41:[[['fill="#E8B884"',1,6],.17,0,.35,0]],   // 茶几（邀請卡）離開窗戶
 camp40night:[['^<rect[^>]*fill="#9A6A42"',-.08,0,-.1,0],['^<ellipse[^>]*fill="#C89A6A"',-.08,0,-.1,0]],   // 木頭椅離營火遠一點
 home50d:[[['fill="#E2E6EE"',2,6],0,.13],[['^<path[^>]*fill="#FF8A80"',1,16],0,.12]]};   // 洗衣機、花盆離開陽台欄杆
C32.FIX=FIX;const FB={};
function fixWrap(o,k){const f=o&&o[k];if(typeof f!=='function'||f.__c32m)return;const g=function(W,H){if(FB[k]||SCN.on===false)return f.apply(this,arguments);FB[k]=1;let r;try{r=f.apply(this,arguments)}finally{FB[k]=0}if(typeof r!=='string')return r;if(FIX[k])r=moveEls(r,FIX[k],+W||800,+H||400);return inStory()?nearBand(r,k,+W||800,+H||400):r};g.__c32m=1;o[k]=g}
// 第 40 章故事頁：營火移到右邊，柴堆收起來（不要放在火旁邊）
try{const C4=SCN.CFG.camp40,p0=C4&&C4.put;if(p0){const no={L:p0.L.filter(x=>x[0]!=='woodpile'),P:p0.P.filter(x=>x[0]!=='woodpile')};Object.defineProperty(C4,'put',{enumerable:true,configurable:true,get:()=>inStory()?no:p0})}}catch(e){}
try{const so=SCREENS.story19;if(typeof so==='function'&&!so.__c32){SCREENS.story19=function(){STORY=1;try{return so.apply(this,arguments)}finally{STORY=0}};SCREENS.story19.__c32=1}}catch(e){console.log('n32d story',e)}
try{Object.keys(FIX).concat('fire46out','police47out','police47road','park49path').forEach(k=>[typeof CHBG!=='undefined'?CHBG:null,window.BG36,window.BG41,window.BG46].forEach(o=>o&&fixWrap(o,k)))}catch(e){console.log('n32d fix',e)}
C32.install=install;install();setTimeout(install,0);
/* ---------- 6. 第 1～50 章闖關畫面：題目列下緣、暗紗調淡、先做好 ---------- */
const NIGHTK=['moon','observatory','market35'];   // 夜景章：闖關暗紗留 .18
// 題目列（幫手頭像＋題目卡）的下緣（跟 n31d3 第 51 章以後同一個量法）
const bandOf=stage=>{try{if(!stage||!stage.classList||!stage.classList.contains('stage'))return 0;const sb=stage.getBoundingClientRect();if(!sb.height)return 0;let y=0;
  stage.querySelectorAll(':scope>.talk,:scope .talk .bubble,:scope .talk .helper').forEach(e=>{const b=e.getBoundingClientRect();if(b.height>0&&b.top-sb.top<sb.height*.4)y=Math.max(y,b.bottom-sb.top)});
  return Math.round(Math.min(sb.height*.42,Math.max(y+8,sb.height*.24)))}catch(e){return 0}};
// n31d3 只在第 51 章以後量 band（裡面會把 SCN31.__band 設成 0）：這裡讓第 1～50 章闖關畫面那一次讀到量好的值
let BAND=0;{let v=SCN.__band||0;try{Object.defineProperty(SCN,'__band',{configurable:true,get(){return BAND||v},set(x){v=x}})}catch(e){}}
const stageKey=ch=>{try{const C=CHAPTERS[ch];if(!C)return null;const A=window.A27BG;const d='d27_'+(ch+1);if(A&&A[ch+1]&&window.RD40BG&&RD40BG[d]&&!(window.A27&&A27.off))return d;return C.bg}catch(e){return null}};
try{if(!document.getElementById('c32css')){const st=document.createElement('style');st.id='c32css';
  const sel=Array.from({length:50},(_,i)=>'body.c32on[data-ch="'+i+'"] .stage .qdots').join(',');const S2=x=>sel.split(',').map(t=>t+x).join(',');
  st.textContent='.stage>.rd40sbg.c32v i{background:radial-gradient(ellipse 72% 62% at 50% 44%,rgba(12,10,44,.07),rgba(12,10,44,.02) 70%,rgba(12,10,44,0))!important}'
   +'.stage>.rd40sbg.c32v.c32n i{background:radial-gradient(ellipse 72% 62% at 50% 44%,rgba(12,10,44,.18),rgba(12,10,44,.08) 70%,rgba(12,10,44,.03))!important}'
   // 題號進度圓點：跟第 51 章以後一樣加深色圓角底（暗紗變淡以後才不會跟場景混在一起）
   +sel+'{background:rgba(30,22,80,.5);padding:4px 8px;border-radius:999px;box-shadow:0 1px 4px rgba(10,6,40,.22);align-self:flex-end;margin:0 0 2px 0;gap:5px;position:relative;z-index:3}'
   +'@media (max-width:600px),(max-height:500px){'+sel+'{padding:3px 6px;gap:4px;background:rgba(30,22,80,.36);box-shadow:none;transform:translate(-6px,8px)}'+S2(' i')+'{width:12px;height:12px;border-width:2px}}';
  (document.head||document.documentElement).appendChild(st)}}catch(e){}
const on=()=>SCN.on!==false&&SCN.veil!==false;
(()=>{const R=window.RD40BG;if(!R||typeof R.stageBackdrop!=='function'||R.__c32)return;R.__c32=1;const _sb=R.stageBackdrop;
 R.stageBackdrop=function(stage,key){let mine=false;try{mine=S.ch<50&&stage&&stage.classList&&stage.classList.contains('stage')&&!!SCN.CFG[stageKey(S.ch)]}catch(e){}
  if(!mine){try{document.body.classList.remove('c32on')}catch(e){}return _sb.apply(this,arguments)}
  BAND=on()&&!C32.band0?bandOf(stage):0;let r;try{r=_sb.apply(this,arguments)}finally{if(BAND)SCN.lastBand=BAND;BAND=0}
  try{const d=stage.querySelector(':scope>.rd40sbg');document.body.classList.toggle('c32on',on());
   if(d){d.classList.toggle('c32v',on());d.classList.toggle('c32n',on()&&NIGHTK.includes(String(key)))
    const sv=d.querySelector('svg');const sz=sv&&sv.getAttribute('viewBox');if(sz){const [,,w,h]=sz.split(' ').map(Number);SCN.lastStage=[w,h]}}}catch(e){}
  return r}})();
// （只有已經設定升級的章才調淡暗紗、加圓點底；還沒升級的章照舊）
// 先做好：進地圖（第 1～50 章）時，閒的時候把這一章闖關畫面的場景做好；做好的樣板留在快取，進闖關就不用等
function prewarm(ch){const k=stageKey(ch);if(!k||!SCN.CFG[k]||!SCN.lastStage||SCN.on===false)return;const [w,h]=SCN.lastStage;
 const idle=window.requestIdleCallback||(f=>setTimeout(()=>f({timeRemaining:()=>12}),200));
 idle(()=>{try{if(S.screen!=='map'&&S.screen!=='stage')return;BAND=SCN.lastBand||0;const f=D27(k)?RD40BG[k]:CHBG[k];if(f)f(w,h)}catch(e){}finally{BAND=0}})}
C32.prewarm=prewarm;
try{if(typeof SCREENS!=='undefined'&&typeof SCREENS.map==='function'&&!SCREENS.map.__c32){const _m=SCREENS.map;SCREENS.map=function(){const r=_m.apply(this,arguments);try{document.body.classList.remove('c32on');if(S.ch<50)prewarm(S.ch)}catch(e){}return r};SCREENS.map.__c32=1}}catch(e){}
}catch(e){console.log('n32d',e);window.__c32err=String(e&&e.stack||e)}}).toString()+')()')})();
