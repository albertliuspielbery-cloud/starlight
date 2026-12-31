/* ================= 3.1 場景往上一個等級（n31d3_scene.js）—— 2026-12-15 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 家長 12/15：第 51 章以後的場景（第九季 51～55、第十季 56～60、第十一季 61～65）要「往上一個等級」。家長看過樣張（market56、river53）後定標準：
 *   強度照樣張；上方框景保留（不要擋題目、按鈕、角色）；生活小東西數量照樣張、跟那一章主題有關、不要每章同一組；第 51 章以後闖關畫面暗紗調淡（這個檔最下面）。
 * 做法：不改原本畫場景的檔（m8tb_s9art.js 的 BG51、n30e_art.js 的 BG56、B31 的 BG61／ART31.scene），把那一張的函式包一層：
 *   原本的 SVG 字串 → 解析一次、放到畫面外量每個最上層元素的範圍 → 在指定的元素前後插新圖層（字串接起來，不再一層一層解析）→ 存成樣板（每個 key＋大小＋lite 一份）→ 每次拿出來換一組新的 id。
 * 設定 window.SCN31.CFG[key]：
 *   一、照層號（樣張、B31 第十一季用的寫法，格式不變）：n、alt、sky、horizon、light、glowR、far、ground{idx,tex,tufts,persp}、objs、shadows、beams、near、water、details[{at,anchor,before,f}]、frame[f]
 *   二、auto:1（這一版第九、十季用）：天空、地面、地平線、水、會動的角色、要打光的物體、太陽都自動找；設定只寫
 *       tex（地面：grass／flowers／leaves／sand／snow／dirt／paving／wood／tile）、sil（遠景剪影：ridge／hills／trees／city／asia／dunes／ice）、
 *       light（{fx,fy,from} 沒有太陽時用）、indoor、night、det（生活小東西：[名字,fx,fy,{alt,k,flip}]，自動找空地、不放水上、不擋角色、題目卡和主角那一角留空）、
 *       fr（前景框景：'名字@角落'，不擋角色）。兩種可以混用（例如 auto:1 再寫 objs 蓋掉自動找的）。
 * 效能：不用 feGaussianBlur、feTurbulence；只用漸層、pattern、mask、clipPath（都是靜態）。
 *   lite（body.lite／S.lite／減少動態，舊裝置）：只留空氣感一層、接地陰影、小東西、框景；不畫柔光、剪影、明暗遮罩、光束、地面筆觸、水面反光。
 * 給 B31：介面不變（SCN31.CFG／wrap／install／on／skip／clear／stat）；新增 SCN31.LIB（小東西）、SCN31.FR（框景）、SCN31.prewarm。window.SCN31.on=false 可以整個關掉。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const NS='http://www.w3.org/2000/svg';
const n1=v=>Math.round(v*10)/10;
const LITE=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const CACHE=new Map();let UID=0;
const SCN31=window.SCN31=window.SCN31||{};Object.assign(SCN31,{CFG:SCN31.CFG||{},on:SCN31.on!==false,clear(){CACHE.clear()},stat:{},LIB:SCN31.LIB||{},FR:SCN31.FR||{}});
// 隨機（每張固定種子，畫出來每次一樣）
const rng=seed=>{let x=seed>>>0||1;return ()=>{x^=x<<13;x>>>=0;x^=x>>17;x^=x<<5;x>>>=0;return (x%10000)/10000}};
const hash=str=>{let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
/* ---------- 共用：漸層、pattern ---------- */
const lin=(id,stops,x1=0,y1=0,x2=0,y2=1,units)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${units?` gradientUnits="${units}"`:''}>${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a==null?1:a}"/>`).join('')}</linearGradient>`;
const rad=(id,stops,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a==null?1:a}"/>`).join('')}</radialGradient>`;
function texPat(id,kind,s){const T=v=>n1(v*s);
 if(kind==='paving')return `<pattern id="${id}" width="${T(56)}" height="${T(26)}" patternUnits="userSpaceOnUse"><path d="M0 ${T(.6)} H${T(56)} M${T(.6)} 0 V${T(13)} M${T(28)} ${T(13)} V${T(26)} M0 ${T(13)} H${T(56)}" stroke="#8A6A4A" stroke-width="${T(1)}" opacity=".22" fill="none"/><path d="M${T(2)} ${T(2.2)} H${T(26)} M${T(30)} ${T(15.2)} H${T(54)}" stroke="#FFFFFF" stroke-width="${T(1)}" opacity=".35"/></pattern>`;
 if(kind==='grass')return `<pattern id="${id}" width="${T(40)}" height="${T(22)}" patternUnits="userSpaceOnUse">${[[4,14,'#3E9A4A'],[12,10,'#8ED870'],[21,15,'#3E9A4A'],[28,9,'#A8E890'],[16,4,'#4FA858']].map(([x,y,c])=>`<path d="M${T(x)} ${T(y)} q${T(1)} ${T(-3)} ${T(.4)} ${T(-6)} M${T(x+1.5)} ${T(y)} q${T(1.6)} ${T(-2.4)} ${T(2.8)} ${T(-4)}" stroke="${c}" stroke-width="${T(1)}" fill="none" stroke-linecap="round" opacity=".42"/>`).join('')}</pattern>`;
 if(kind==='wood')return `<pattern id="${id}" width="${T(160)}" height="${T(22)}" patternUnits="userSpaceOnUse"><path d="M0 ${T(.6)} H${T(160)} M${T(60)} 0 V${T(22)}" stroke="#6A4020" stroke-width="${T(1.2)}" opacity=".35"/><path d="M${T(6)} ${T(8)} q${T(24)} ${T(-3)} ${T(48)} 0 M${T(70)} ${T(14)} q${T(30)} ${T(3)} ${T(80)} 0 M${T(90)} ${T(6)} q${T(20)} ${T(-2)} ${T(40)} 0" stroke="#7A4A28" stroke-width="${T(.8)}" fill="none" opacity=".28"/><path d="M0 ${T(2)} H${T(160)}" stroke="#FFFFFF" stroke-width="${T(.8)}" opacity=".25"/></pattern>`;
 if(kind==='wallwood')return `<pattern id="${id}" width="${T(46)}" height="${T(120)}" patternUnits="userSpaceOnUse"><path d="M${T(.6)} 0 V${T(120)}" stroke="#6A4020" stroke-width="${T(1)}" opacity=".18"/><path d="M${T(8)} ${T(10)} q${T(-2)} ${T(40)} ${T(1)} ${T(90)} M${T(24)} ${T(30)} q${T(3)} ${T(30)} 0 ${T(70)}" stroke="#7A4A28" stroke-width="${T(.8)}" fill="none" opacity=".14"/><path d="M${T(2.4)} 0 V${T(120)}" stroke="#FFFFFF" stroke-width="${T(.8)}" opacity=".2"/></pattern>`;
 if(kind==='wall')return `<pattern id="${id}" width="${T(18)}" height="${T(18)}" patternUnits="userSpaceOnUse"><circle cx="${T(3)}" cy="${T(4)}" r="${T(.7)}" fill="#7A6A9A" opacity=".18"/><circle cx="${T(12)}" cy="${T(13)}" r="${T(.6)}" fill="#FFFFFF" opacity=".35"/><circle cx="${T(14)}" cy="${T(3)}" r="${T(.5)}" fill="#7A6A9A" opacity=".14"/></pattern>`;
 return `<pattern id="${id}" width="${T(22)}" height="${T(14)}" patternUnits="userSpaceOnUse"><circle cx="${T(4)}" cy="${T(5)}" r="${T(.9)}" fill="#A8845A" opacity=".35"/><circle cx="${T(15)}" cy="${T(10)}" r="${T(.7)}" fill="#FFFFFF" opacity=".45"/><path d="M${T(9)} ${T(3)} h${T(3)}" stroke="#A8845A" stroke-width="${T(.7)}" opacity=".3"/></pattern>`}
/* ---------- 顏色 ---------- */
const HEX=c=>{if(!c)return null;c=String(c).trim();if(/^#[0-9a-f]{3}$/i.test(c))c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];return /^#[0-9a-f]{6}$/i.test(c)?c.toUpperCase():null};
const HSL=h=>{const r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let hh=0,s=0;
 if(d){s=d/(1-Math.abs(2*l-1));hh=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;hh*=60;if(hh<0)hh+=360}return {h:hh,s,l}};
const isWaterC=h=>{if(!h)return false;const c=HSL(h);return c.h>=176&&c.h<=232&&c.s>=.32&&c.l>=.3&&c.l<=.86};
/* ---------- 解析、量範圍 ---------- */
let PARSER=null;
function parseSvg(src){PARSER=PARSER||new DOMParser();const d=PARSER.parseFromString(`<svg xmlns="${NS}" xmlns:xlink="http://www.w3.org/1999/xlink">${src}</svg>`,'image/svg+xml');const r=d.documentElement;
 if(!r||r.nodeName==='parsererror'||r.getElementsByTagName('parsererror').length)return null;return document.importNode(r,true)}
// 量範圍用的地方：一個看不見的小 iframe（裡面沒有遊戲的 CSS、沒有動畫，排版快很多）；不能用就退回頁面上的隱藏盒子
let IFR=null,BOX=null;const measDoc=()=>{try{if(IFR&&IFR.isConnected&&IFR.contentDocument&&IFR.contentDocument.body)return IFR.contentDocument;
  IFR=document.createElement('iframe');IFR.setAttribute('aria-hidden','true');IFR.tabIndex=-1;IFR.setAttribute('title','');IFR.style.cssText='position:fixed;left:-99999px;top:0;width:16px;height:16px;border:0;visibility:hidden;pointer-events:none';
  document.body.appendChild(IFR);const d=IFR.contentDocument;if(!d||!d.body)return null;const st=d.createElement('style');st.textContent='*{animation:none!important;transition:none!important}body{margin:0}';(d.head||d.body).appendChild(st);return d}catch(e){return null}};
const box=()=>{if(BOX&&BOX.isConnected)return BOX;BOX=document.createElement('div');BOX.setAttribute('aria-hidden','true');
 BOX.style.cssText='position:fixed;left:-99999px;top:0;width:8px;height:8px;overflow:hidden;visibility:hidden;pointer-events:none;contain:strict';document.body.appendChild(BOX);return BOX};
function hostFor(src,W,H){const md=SCN31.noIframe?null:measDoc();if(md){const w=md.createElement('div');w.innerHTML=`<svg xmlns="${NS}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="overflow:visible">${src}</svg>`;const h=w.firstElementChild;if(h&&h.tagName.toLowerCase()==='svg'){md.body.appendChild(w);return {host:h,done:()=>w.remove()}}}
 const h=parseSvg(src);if(!h)return null;h.setAttribute('width',W);h.setAttribute('height',H);h.setAttribute('viewBox',`0 0 ${W} ${H}`);h.setAttribute('style','overflow:visible');box().appendChild(h);return {host:h,done:()=>h.remove()}}
// id 換成記號（一次掃過去）：之後每次拿出來換一組新的 id
function tokenize(html){const map=new Map();html.replace(/\sid="([^"]+)"/g,(m,id)=>{if(!map.has(id))map.set(id,map.size);return m});if(!map.size)return html;
 return html.replace(/(\sid="|url\(#|href="#)([^")]+)(?=[")])/g,(m,a,id)=>map.has(id)?a+'§'+map.get(id)+'§':m)}
const inst=t=>{const p='s31v'+(++UID).toString(36)+'_';return t.replace(/§(\d+)§/g,(m,i)=>p+i)};
const DEFTAG=/^(defs|style|title|desc|clippath|mask|lineargradient|radialgradient|pattern|filter|symbol|metadata)$/i;
/* ---------- 做一張 ---------- */
function make(k,W,H,src){const C=SCN31.CFG[k];const lite=LITE();const SK=n=>!!(SCN31.skip&&SCN31.skip.includes(n));
 // 大小：橫的畫面照高度；直的窄畫面（iPhone）場景裡的東西畫得比較小，照寬度
 const s=Math.min(H/400,W/290);const T=v=>n1(v*s);
 const t0=performance.now();const PF=SCN31.prof?[]:null;const mark=n=>{if(PF)PF.push(n+':'+n1(performance.now()-t0))};
 const HS=hostFor(src,W,H);mark('parse');if(!HS)return tokenize(src);const host=HS.host;
 try{const kids=[...host.children];const IX=new Map();kids.forEach((e,i)=>IX.set(e,i));
  let ok=!C.n||kids.length===C.n;let map=i=>i;
  // 直的畫面（iPhone）有時候少一兩個元素（例如少一朵雲）：C.alt[元素數]={shift:[[從第幾個起,差幾個]]}
  if(!ok&&C.alt&&C.alt[kids.length]){const A=C.alt[kids.length];map=i=>{let j=i;(A.shift||[]).forEach(([f,d])=>{if(i>=f)j+=d});return j};ok=true}
  const K=i=>ok&&i!=null?kids[map(i)]||null:null;
  const hr=host.getBoundingClientRect();mark('layout');const BBC=new Map();
  const bb=el=>{if(!el)return null;if(BBC.has(el))return BBC.get(el);let v=null;try{const r=el.getBoundingClientRect();if(r.width||r.height)v={x:r.left-hr.left,y:r.top-hr.top,w:r.width,h:r.height}}catch(e){}BBC.set(el,v);return v};
  const P=(fx,fy)=>[n1(fx*W),n1(fy*H)];
  const id=p=>`${p}${k}`;let defs='';
  const night=!!C.night||/night/.test(k);const MK=n=>SCN31.mark?` data-s31="${n}"`:'';
  // ---- 自動找（auto:1）----
  const AUTO=!!C.auto;const AU=(AUTO||C.fr||C.det||(C.details||[]).some(Array.isArray))?auto(kids,W,H,T,bb,host,C,night):null;const A2=AUTO?AU:null;mark('auto');
  const kOf=v=>v==null?null:(typeof v==='number'?K(v):v);   // 層號或元素
  const skyEl=A2&&C.sky==null?A2.sky:K(C.sky!=null?C.sky:1);
  let L=C.light||(A2&&A2.sun?{x:A2.sun.x,y:A2.sun.y,from:A2.sun.x>W*.5?'tr':'tl'}:null)||{fx:.8,fy:.08,from:'tr'};
  L=Object.assign({warm:night?'#DDE6FF':'#FFE9B0'},L);
  // 光的位置：有指定元素就用它的中心
  let lx=L.x!=null?L.x:(L.fx!=null?L.fx:.8)*W,ly=L.y!=null?L.y:(L.fy!=null?L.fy:.08)*H;{const b=bb(K(L.idx));if(b){lx=b.x+b.w/2;ly=b.y+b.h/2}}
  const fromR=L.from?L.from!=='tl':lx>W*.5;
  const horizon=A2&&C.horizon==null?A2.horizon:(()=>{const b=bb(K(C.horizon));return b?b.y:(C.hy||.62)*H})();
  const waterEls=A2&&!C.water?A2.water:(C.water||[]).map(K).filter(Boolean);
  const ins=kids.map(()=>['','']);let head='',tail='';
  const put=(ref,how,str)=>{if(!str)return;const i=ref?IX.get(ref):undefined;if(how==='end'||i===undefined){tail+=`<g>${str}</g>`;return}if(how==='before')ins[i][0]+=str;else ins[i][1]+=str};
  // wet(x,y)：這一點在水裡 → 小東西不要放在水上
  const wet=(x,y)=>{for(const e of waterEls){try{if(e&&e.isPointInFill&&e.isPointInFill({x,y}))return true}catch(_){}}return false};
  // 1. 太陽／窗光的柔光
  if(C.glow!==false&&!SK('glow')&&!lite){const wc=L.warm;defs+=rad(id('g31gl'),[[0,wc,night?.32:.62],[.35,wc,night?.12:.22],[1,wc,0]]);
   const g=`<circle${MK('glow')} cx="${n1(lx)}" cy="${n1(ly)}" r="${T(C.glowR||(night?170:230))}" fill="url(#${id('g31gl')})"/>`;if(skyEl)put(skyEl,'after',g);else head+=g}
  // 2. 遠景：剪影＋空氣感
  const F=C.far||(A2&&!C.indoor&&!night&&C.haze!==false&&A2.fullsFirst?{sil:C.sil,silC:C.silC,color:C.haze||'#DCEBFF',a0:C.hazeA!=null?C.hazeA:.42,a1:.04,top:0,seed:hash(k)%997+3,auto:1}:null);
  if(F&&!SK('far')){let sil='';const r=rng(F.seed||7);
   if(!lite)sil=SIL(F.sil,{W,H,T,horizon,r,F});
   if(sil){const ref=F.silAfter!=null?K(F.silAfter):(F.auto?skyEl:null);if(ref)put(ref,'after',sil);else if(F.auto)head+=sil}
   const hc=F.color||'#D8ECFF',ha=F.a0||.4,y0h=F.top!=null?F.top*H:0;
   const hzB=F.auto&&A2&&A2.hzBottom!=null?Math.min(horizon,A2.hzBottom):horizon;
   if(F.auto){const hb=hzB+T(26),fr=(hzB-y0h)/Math.max(1,hb-y0h);defs+=lin(id('g31hz'),[[0,hc,F.a1==null?.06:F.a1],[n1(fr*.7*100)/100,hc,ha*.75],[n1(fr*100)/100,hc,ha],[1,hc,0]])}
   else defs+=lin(id('g31hz'),[[0,hc,F.a1==null?.06:F.a1],[.7,hc,ha*.75],[1,hc,ha]]);
   const hz=`<rect${MK('haze')} x="${n1(-W)}" y="${n1(y0h)}" width="${n1(W*3)}" height="${n1((F.auto?hzB+T(26):horizon+T(6))-y0h)}" fill="url(#${id('g31hz')})"/>`;
   if(F.auto)put(A2.fullsFirst,'before',hz);else put(K(F.after),'after',hz)}
  mark('far');
  // 3. 地面質感＋明暗（拿原本地面那一塊的形狀）
  const G=C.ground||(A2&&A2.ground?{el:A2.ground,tex:null,auto:1,tufts:/^(grass|flowers|leaves|sand|snow|dirt)$/.test(C.tex||'')?{kind:C.tex,n:C.texN,c:C.texC}:null,persp:/^(paving|wood|tile)$/.test(C.tex||'')?Object.assign({kind:C.tex},C.persp||{}):null,near:C.near2?1:0,wall:C.wall}:null);
  if(G&&!SK('ground')){const gEl=G.el||K(G.idx);
   if(gEl&&/^(path|rect|ellipse|polygon)$/.test(gEl.tagName)){const mk=fill=>{const c=gEl.cloneNode(false);c.removeAttribute('id');c.removeAttribute('class');c.removeAttribute('style');c.setAttribute('fill',fill);return c.outerHTML};
    let add='';if(G.tex&&!lite&&!SK('tex')){defs+=texPat(id('g31tx'),G.tex,s);add+=mk(`url(#${id('g31tx')})`)}
    (G.extra||[]).forEach(i=>{const e=K(i);if(e&&!lite&&G.extraTex){const c=e.cloneNode(false);c.removeAttribute('id');c.setAttribute('fill',`url(#${id('g31tx2')})`);add+=c.outerHTML}});
    if(G.extraTex&&!lite)defs+=texPat(id('g31tx2'),G.extraTex,s);
    // 地面的筆觸：一叢一叢（草、花、落葉、沙紋、雪、碎石），遠的小、淡，近的大、清楚；只用幾條 path
    if(G.tufts&&!SK('tex')&&!lite){const U=G.tufts;const r=rng(U.seed||hash(k)%9973+1);const y0=horizon+T(3);const paths={},dots={};const kind=U.kind||'grass';
     const avoid=(U.avoid?U.avoid.map(K):(A2?[]:waterEls)).filter(Boolean);
     const can=(x,y)=>{try{const p={x,y};if(gEl.isPointInFill&&!gEl.isPointInFill(p))return false;for(const e of avoid)if(e.isPointInFill&&e.isPointInFill(p))return false;if(A2&&A2.wetAt(x,y))return false}catch(e){}return true};
     const n=Math.round((U.n||(kind==='grass'?150:kind==='snow'?80:110)));let tries=0,made=0;const q=Math.round;
     const C2=U.c||TUFTC[kind]||TUFTC.grass;
     while(made<n&&tries<n*4){tries++;const t=Math.pow(r(),.85);const y=y0+t*(H-y0);const x=(-.2+r()*1.4)*W;if(!can(x,y))continue;made++;
      const band=t<.3?0:t<.65?1:2,sc=(.5+t*1.2)*s,dark=r()<.62,key=band+(dark?'d':'l');const h=(5+r()*4)*sc,w=2.2*sc;
      paths[key]=(paths[key]||'')+TUFT[kind](x,y,w,h,q,r);
      if(kind==='flowers'&&r()<.24){const rr=n1(1.2*sc),dk=r()<.5?'p':'y';dots[dk]=(dots[dk]||'')+`M${q(x-rr)} ${q(y-h*.7)}a${rr} ${rr} 0 1 0 ${n1(rr*2)} 0a${rr} ${rr} 0 1 0 ${n1(-rr*2)} 0`}}
     Object.keys(dots).forEach(dk=>{add+=`<path d="${dots[dk]}" fill="${dk==='p'?'#FF9AC8':'#FFE27A'}" opacity=".85"/>`});
     Object.keys(paths).sort().forEach(key=>{const band=+key[0],dark=key[1]==='d';const kd=TUFTK[kind]||{};
      add+=`<path d="${paths[key]}" ${kd.fill?`fill="${dark?C2[0]:C2[1]}"`:`stroke="${dark?C2[0]:C2[1]}" stroke-width="${T((kd.sw||.7)+band*.35)}" fill="none" stroke-linecap="round"`} opacity="${n1([.32,.42,.5][band]*(dark?1:.9)*(kd.a||1)*100)/100}"/>`})}
    // 有透視的地板（石板、木地板、磁磚）：近大遠小、往地平線收；遠處只剩橫線，越遠越少細節
    if(G.persp&&!SK('tex')&&!lite){const Pp=G.persp;const kind=Pp.kind||'paving';const q=Math.round;const vx=(Pp.vx==null?.5:Pp.vx)*W,hy=horizon,Hb=H+T(8),a=Pp.a||(kind==='wood'?.16:kind==='tile'?.26:.2),TW=T(Pp.tw||(kind==='wood'?46:kind==='tile'?110:90)),dJ=Pp.dJ||3.4,dMax=Pp.dMax||5;const r=rng(Pp.seed||hash(k)%997+5);
     const yAt=d=>hy+(Hb-hy)/d;let hl='',hf='',hi='',jl='',tD='',tL='';
     const Xa=(-.15*W-vx)*dMax,Xb=(1.15*W-vx)*dMax;
     if(kind!=='paving'){// 木地板、磁磚：直的線一路往地平線收
      for(let j=Math.floor(Xa/TW);j<=Math.ceil(Xb/TW);j++){const X=j*TW;const xa=vx+X,xb=vx+X/dJ;if(Math.max(xa,xb)<-.2*W||Math.min(xa,xb)>1.2*W)continue;jl+=`M${q(xa)} ${q(yAt(1))}L${q(xb)} ${q(yAt(dJ))}`}}
     for(let k2=0;k2<80;k2++){const d0=1+k2*a,d1=1+(k2+1)*a;if(d0>dMax)break;const y0=yAt(d0),y1=yAt(d1);
      const rowLine=kind!=='wood'||r()<.0;if(d0<=dJ){if(rowLine)hl+=`M${q(-.5*W)} ${n1(y1)}H${q(1.5*W)}`}else hf+=`M${q(-.5*W)} ${n1(y1)}H${q(1.5*W)}`;
      if(d0>dJ)continue;if(rowLine)hi+=`M${q(-.5*W)} ${n1(y1+T(1.8)/d1)}H${q(1.5*W)}`;
      const off=kind==='paving'?(k2%2)*.5:0,xa=(-.15*W-vx)*d1,xb=(1.15*W-vx)*d1;
      for(let j=Math.floor(xa/TW-off);j<=Math.ceil(xb/TW-off);j++){const X=(j+off)*TW;
       if(kind==='paving')jl+=`M${q(vx+X/d0)} ${q(y0)}L${q(vx+X/d1)} ${q(y1)}`;
       else if(kind==='wood'&&r()<.22)jl+=`M${q(vx+X/d1)} ${n1(y1)}L${q(vx+(X+TW)/d1)} ${n1(y1)}`;
       if(r()<(Pp.tint||.08)){const X2=X+TW;const qd=`M${q(vx+X/d0)} ${q(y0)}L${q(vx+X2/d0)} ${q(y0)}L${q(vx+X2/d1)} ${n1(y1)}L${q(vx+X/d1)} ${n1(y1)}Z`;if(r()<.55)tD+=qd;else tL+=qd}}}
     // 地面是整片的話用長方形裁（比照形狀裁省力）
     {const gb=bb(gEl);if(gb&&gb.w>=.9*W&&gEl.tagName!=='ellipse')defs+=`<clipPath id="${id('g31gc')}"><rect x="${n1(-W)}" y="${n1(Math.max(gb.y,horizon))}" width="${n1(W*3)}" height="${n1(H*2)}"/></clipPath>`;else{if(!gEl.id)gEl.setAttribute('id','g31gr'+k);defs+=`<clipPath id="${id('g31gc')}"><use href="#${gEl.id}"/></clipPath>`}}const c=Pp.c||(kind==='wood'?'#7A4A28':kind==='tile'?'#8A86A8':'#8A6A4A');
     add+=`<g clip-path="url(#${id('g31gc')})">${tD?`<path d="${tD}" fill="${c}" opacity=".08"/>`:''}${tL?`<path d="${tL}" fill="#FFFFFF" opacity="${kind==='tile'?.22:.16}"/>`:''}<path d="${hl}" stroke="${c}" stroke-width="${T(.9)}" opacity=".28" fill="none"/>${hf?`<path d="${hf}" stroke="${c}" stroke-width="${T(.6)}" opacity=".12" fill="none"/>`:''}${hi?`<path d="${hi}" stroke="#FFFFFF" stroke-width="${T(.9)}" opacity=".4" fill="none"/>`:''}<path d="${jl}" stroke="${c}" stroke-width="${T(.9)}" opacity="${kind==='wood'?.3:.26}" fill="none"/></g>`}
    // 最後上一張斜的漸層：靠光那邊亮、遠處亮一點、近處和背光那邊暗（一層就好）
    if(!lite){defs+=lin(id('g31gs'),[[0,'#FFF3D0',night?.08:.24],[.42,'#FFFFFF',0],[1,'#2A1A5A',G.auto?.2:.16]],fromR?1:0,0,fromR?.3:.7,1);add+=mk(`url(#${id('g31gs')})`)}
    // 近景明暗（auto：直接疊在地面上，物體和角色都不受影響）
    if(G.near&&!lite&&!SK('near')){defs+=lin(id('g31nr'),[[0,'#2A1A4A',0],[1,'#2A1A4A',.12]]);add+=`<rect x="${n1(-W)}" y="${n1(Math.max(horizon,.8*H))}" width="${n1(W*3)}" height="${n1(H-Math.max(horizon,.8*H)+T(4))}" fill="url(#${id('g31nr')})"/>`}
    put(gEl,'after',add)}}
  mark('ground');
  // 牆面淡淡的紋理（室內）
  if(A2&&C.wall&&!lite&&!SK('tex')){const wEl=typeof C.wall==='number'?K(C.wall):skyEl;if(wEl&&/^(path|rect|polygon)$/.test(wEl.tagName)){const c=wEl.cloneNode(false);c.removeAttribute('id');c.removeAttribute('class');c.removeAttribute('style');defs+=texPat(id('g31wl'),C.wallTex||'wall',s);c.setAttribute('fill',`url(#${id('g31wl')})`);put(wEl,'after',c.outerHTML)}}
  // 水面反光（auto）
  if(A2&&C.shimmer!==false&&!lite&&!SK('water')){const r=rng(hash(k)%991+11);waterEls.map(e=>[e,bb(e)]).filter(([e,b])=>b&&b.w>=T(30)&&b.h>=T(8)).sort((a,b)=>b[1].w*b[1].h-a[1].w*a[1].h).slice(0,2).forEach(([e,b])=>{let d='',m=0;const n=Math.min(16,Math.round(b.w*b.h/(T(40)*T(40)))+4);
    for(let t=0;t<n*3&&m<n;t++){const x=Math.max(-.1*W,b.x)+r()*(Math.min(1.1*W,b.x+b.w)-Math.max(-.1*W,b.x)),y=b.y+r()*b.h;const inn=A2.wetAt(x,y)===e&&A2.wetAt(x+T(14),y)===e;if(!inn)continue;m++;const w=T(6+r()*12)*(.6+.6*(y-b.y)/Math.max(1,b.h));d+=`M${Math.round(x)} ${Math.round(y)}h${n1(w)}`}
    if(d)put(e,'after',`<path d="${d}" stroke="#FFFFFF" stroke-width="${T(1.3)}" stroke-linecap="round" opacity=".42"/>`)})}
  mark('water');
  // 大片的板子（地圖板、玻璃）：斜斜的兩道反光（sheen:1）
  if(A2&&C.sheen&&!lite){let best=null,ba=0;kids.forEach(e=>{if(DEFTAG.test(e.tagName)||e===skyEl)return;const b=bb(e);if(!b||b.w>.98*W)return;const a=b.w*b.h;if(a>.12*W*H&&a>ba){ba=a;best=[e,b]}});
   if(best){const [e,b]=best;defs+=`<clipPath id="${id('g31sc')}"><rect x="${n1(b.x)}" y="${n1(b.y)}" width="${n1(b.w)}" height="${n1(b.h)}" rx="${T(8)}"/></clipPath>`;const x0=b.x+b.w*.18,x1=b.x+b.w*.5;
    put(e,'after',`<g clip-path="url(#${id('g31sc')})"><path d="M${n1(x0)} ${n1(b.y-T(4))}h${T(60)}l${n1(-b.h*.5)} ${n1(b.h+T(8))}h${T(-60)}Z" fill="#FFFFFF" opacity=".16"/><path d="M${n1(x1)} ${n1(b.y-T(4))}h${T(22)}l${n1(-b.h*.5)} ${n1(b.h+T(8))}h${T(-22)}Z" fill="#FFFFFF" opacity=".12"/></g>`)}}
  // 4. 物體：亮面、背光面（mask）＋接地陰影
  defs+=rad(id('g31sh'),[[0,'#2A1A4A',.34],[.6,'#2A1A4A',.14],[1,'#2A1A4A',0]]);
  defs+=lin(id('g31ob'),fromR?[[0,'#2A1A5A',.34],[.5,'#2A1A5A',.04],[.75,'#FFF6DC',.08],[1,'#FFF6DC',.3]]:[[0,'#FFF6DC',.3],[.25,'#FFF6DC',.08],[.5,'#2A1A5A',.04],[1,'#2A1A5A',.34]],0,0,1,.45);
  const shadowFor=(b,g)=>{const off=(fromR?-1:1)*b.w*.06;const ry=Math.max(T(3),Math.min(b.w*.08,T(10)));return `<ellipse cx="${n1(b.x+b.w/2+off)}" cy="${n1(b.y+b.h-ry*.35+(g||0)*s)}" rx="${n1(b.w*.56)}" ry="${n1(ry)}" fill="url(#${id('g31sh')})"/>`};
  const noSh=new Set();const objs=C.objs?C.objs.map((g,j)=>{if(g&&typeof g==='object'&&!Array.isArray(g)){if(g.shadow===false)noSh.add(j);g=g.i!=null?g.i:g.ix}return (Array.isArray(g)?g:[g]).map(K).filter(Boolean)}):(A2?A2.objs:[]);
  let lastObj=null;
  (SK('objs')?[]:objs).forEach((els,j)=>{if(!els.length)return;
   const bs=els.map(bb).filter(Boolean);if(!bs.length)return;const x0=Math.min(...bs.map(b=>b.x)),y0=Math.min(...bs.map(b=>b.y)),x1=Math.max(...bs.map(b=>b.x+b.w)),y1=Math.max(...bs.map(b=>b.y+b.h));const b={x:x0,y:y0,w:x1-x0,h:y1-y0};
   if(C.objShadow!==false&&!noSh.has(j)&&!(A2&&C.objs==null&&b.y+b.h<horizon+T(2)))put(els[0],'before',shadowFor(b,C.shadowDy));
   const le=els[els.length-1];if(!lastObj||IX.get(le)>IX.get(lastObj))lastObj=le;
   if(!lite&&!SK('mask')){const uses=els.map((e,q)=>{if(!e.id)e.setAttribute('id',`g31o${j}_${q}${k}`);return `<use href="#${e.id}"/>`}).join('');
    defs+=`<mask id="${id('g31m'+j)}" maskUnits="userSpaceOnUse" x="${n1(b.x-2)}" y="${n1(b.y-2)}" width="${n1(b.w+4)}" height="${n1(b.h+4)}" style="mask-type:alpha">${uses}</mask>`;
    put(le,'after',`<rect x="${n1(b.x)}" y="${n1(b.y)}" width="${n1(b.w)}" height="${n1(b.h)}" fill="url(#${id('g31ob')})" mask="url(#${id('g31m'+j)})"/>`)}});
  (C.shadows||[]).forEach(i=>{const e=K(i),b=bb(e);if(e&&b)put(e,'before',shadowFor(b,C.shadowDy))});
  // 5. 光束
  const BM=C.beams||(A2&&!night&&!C.noBeams&&!C.indoor&&(A2.sun||C.light)?{n:3,a:C.beamA||.24,spread:9,auto:1}:null);
  if(BM&&!lite&&!SK('beams')){defs+=lin(id('g31bm'),[[0,L.warm||'#FFF4C8',BM.a||.24],[1,L.warm||'#FFF4C8',0]],0,0,1,1);let bm='';
   const n=BM.n||4;const len=Math.max(W,H)*(BM.auto?.95:1.25);for(let i=0;i<n;i++){const deg=fromR?(118+i*(BM.spread||9)):(62-i*(BM.spread||9));const a=deg*Math.PI/180;const dx=Math.cos(a),dy=Math.sin(a);const w=T(16+i*9);
    const ex=lx+dx*len,ey=ly+dy*len;bm+=`<path d="M${n1(lx)} ${n1(ly)} L${n1(ex-dy*w)} ${n1(ey+dx*w)} L${n1(ex+dy*w)} ${n1(ey-dx*w)}Z" fill="url(#${id('g31bm')})" opacity="${n1(.95-i*.15)}"/>`}
   if(BM.auto){const ref=lastObj||(A2.ground)||null;const fa=A2.firstActor;if(fa&&(!ref||IX.get(fa)<=IX.get(ref)))put(fa,'before',`<g${MK('beam')}>${bm}</g>`);else if(ref)put(ref,'after',`<g${MK('beam')}>${bm}</g>`);else tail+=`<g${MK('beam')}>${bm}</g>`}else put(K(BM.after),'after',`<g>${bm}</g>`)}
  // 6. 近景明暗（照層號的寫法：放在動物那一層之前）
  if(C.near&&!SK('near')){defs+=lin(id('g31nr'),[[0,'#2A1A4A',0],[1,'#2A1A4A',C.near.a||.12]]);
   put(K(C.near.before),'before',`<rect x="${n1(-W)}" y="${n1((C.near.fy||.8)*H)}" width="${n1(W*3)}" height="${n1(H*(1-(C.near.fy||.8))+T(4))}" fill="url(#${id('g31nr')})"/>`)}
  mark('objs');
  // 7. 有人住的小東西
  const ctx={W,H,s,T,P,id,lite,horizon,wet,night,lx,ly,fromR,addDefs:x=>{defs+=x}};
  (SK('details')?[]:C.details||[]).forEach(dt=>{if(Array.isArray(dt)){if(AU)AU.place(dt,ctx,put);return}
   const ref=dt.at!=null?K(dt.at):null;if(dt.at!=null&&!ref)return;const anc=dt.anchor!=null?bb(K(dt.anchor)):null;const str=dt.f(Object.assign({anc},ctx));if(!str)return;
   if(ref)put(ref,dt.before?'before':'after',str);else put(null,'end',str)});
  if(AU&&!SK('details'))(C.det||[]).forEach(dt=>AU.place(dt,ctx,put));
  // 8. 前景框景（最後畫；直的窄畫面不要太大）
  const sf=Math.min(s,W/450),TF=v=>n1(v*sf);
  const band=+SCN31.__band||0;const topFr=fr=>{const [nm,cn]=String(fr).split('@');const D=(SCN31.FR||{})[nm];const c=cn||(D&&D.c)||'bl';return c==='tl'||c==='tr'||c==='band'||(D&&D.c==='band')};
  let bandClip='';if(band>0){defs+=`<clipPath id="${id('g31bd')}"><rect x="${n1(-W)}" y="${n1(band)}" width="${n1(W*3)}" height="${n1(H*2)}"/></clipPath>`;bandClip=` clip-path="url(#${id('g31bd')})"`}
  (SK('frame')?[]:C.frame||[]).forEach(fr=>{if(typeof fr==='string'){if(band>0&&topFr(fr))return;if(AU)AU.frame(fr,{W,H,s:sf,T:TF,id,lite,night,horizon,addDefs:x=>{defs+=x}},put);return}
   const str=fr({W,H,s:sf,T:TF,P,id,lite,band,addDefs:x=>{defs+=x}});if(str)put(null,'end',band>0?`<g${bandClip}>${str}</g>`:str)});
  if(AU&&!SK('frame'))(C.fr||[]).forEach(fr=>{if(band>0&&topFr(fr))return;AU.frame(fr,{W,H,s:sf,T:TF,id,lite,night,horizon,addDefs:x=>{defs+=x}},put)});
  mark('det');
  // 接起來（原本的元素原樣輸出，新圖層插在前後）
  let out=`<defs>${defs}</defs>${head}`;for(let i=0;i<kids.length;i++)out+=ins[i][0]+kids[i].outerHTML+ins[i][1];out+='§TOP§'+tail;
  mark('join');out=tokenize(out);mark('tok');if(PF)(SCN31.pf=SCN31.pf||{})[k]=PF.join(' ');SCN31.stat[k+'|'+W+'x'+H+(lite?'|lite':'')]={ms:n1(performance.now()-t0),len0:src.length,len1:out.length,lite};if(AU)(SCN31.dbg=SCN31.dbg||{})[k+'|'+W+'x'+H]=AU.DBG;return out}
 catch(e){console.log('scn31 make',k,e);return tokenize(src)}finally{HS.done()}}
/* ---------- 地面筆觸（一叢一叢） ---------- */
const TUFTC={grass:['#3A9446','#B4ECA0'],flowers:['#3A9446','#B4ECA0'],leaves:['#D8682A','#F2B840'],sand:['#C08A50','#FFF4DC'],snow:['#9CB8E0','#FFFFFF'],dirt:['#8A6A50','#E0CCB0']};
const TUFTK={leaves:{fill:1,a:1.3},dirt:{fill:1,a:1.1},snow:{sw:.8,a:1.1},sand:{sw:.8,a:1.1}};
const TUFT={
 grass:(x,y,w,h,q)=>`M${q(x-w)} ${q(y)}q${q(-w*.2)} ${q(-h*.5)} ${q(-w*.9)} ${q(-h*.85)}M${q(x)} ${q(y)}q${q(w*.1)} ${q(-h*.6)} ${q(-w*.1)} ${q(-h)}M${q(x+w*.8)} ${q(y)}q${q(w*.3)} ${q(-h*.45)} ${q(w*1.1)} ${q(-h*.75)}`,
 leaves:(x,y,w,h,q,r)=>{const a=r()*3.1,dx=Math.cos(a)*w*1.2,dy=Math.sin(a)*w*.5;return `M${q(x-dx)} ${q(y-dy)}Q${q(x)} ${q(y-w*.9)} ${q(x+dx)} ${q(y+dy)}Q${q(x)} ${q(y+w*.7)} ${q(x-dx)} ${q(y-dy)}Z`},
 sand:(x,y,w,h,q)=>`M${q(x-w*2)} ${q(y)}q${q(w*2)} ${q(-h*.22)} ${q(w*4)} 0`,
 snow:(x,y,w,h,q)=>`M${q(x-w*.8)} ${q(y)}h${q(w*1.6)}M${q(x)} ${q(y-w*.8)}v${q(w*1.6)}`,
 dirt:(x,y,w,h,q)=>`M${q(x-w)} ${q(y)}a${q(w)} ${q(w*.55)} 0 1 1 ${q(w*2)} 0a${q(w)} ${q(w*.55)} 0 1 1 ${q(-w*2)} 0Z`};
TUFT.flowers=TUFT.grass;
/* ---------- 遠景剪影 ---------- */
function SIL(kind,{W,H,T,horizon,r,F}){if(!kind)return '';const q=Math.round;const base=horizon+T(4);let x=-W*.4;const parts=[];
 const c=F.silC||{acacia:'#B8B490',ridge:'#C4D2EC',hills:'#B8D4C4',trees:'#9EC2AC',city:'#B4C2DE',asia:'#A6B6D6',dunes:'#E6C6A0',ice:'#D2E2F4'}[kind]||'#B4C2DE';
 const a=F.silA||{acacia:.6,ridge:.75,hills:.62,trees:.55,city:.55,asia:.6,dunes:.55,ice:.8}[kind]||.6;
 if(kind==='asia'){while(x<W*1.4){const w=T(30+r()*46),h=T(16+r()*34);const roof=r();
   if(roof<.25){parts.push(`<rect x="${n1(x+w*.3)}" y="${n1(base-h-T(26))}" width="${n1(w*.4)}" height="${n1(h+T(26))}"/>`+[0,1,2].map(j=>`<path d="M${n1(x+w*.1-j*T(2))} ${n1(base-h-T(26)+j*T(12))} Q${n1(x+w/2)} ${n1(base-h-T(36)+j*T(12))} ${n1(x+w*.9+j*T(2))} ${n1(base-h-T(26)+j*T(12))}Z"/>`).join(''))}
   else parts.push(`<rect x="${n1(x)}" y="${n1(base-h)}" width="${n1(w)}" height="${n1(h)}"/><path d="M${n1(x-T(4))} ${n1(base-h)} Q${n1(x+w/2)} ${n1(base-h-T(14))} ${n1(x+w+T(4))} ${n1(base-h)}Z"/>`);
   x+=w+T(2+r()*10)}}
 else if(kind==='city'){let d='';while(x<W*1.4){const w=T(22+r()*30),h=T(18+r()*40);const t=r();d+=`M${q(x)} ${q(base)}V${q(base-h)}`;
   if(t<.4)d+=`L${q(x+w/2)} ${q(base-h-T(12))}L${q(x+w)} ${q(base-h)}`;else if(t<.55)d+=`H${q(x+w*.35)}V${q(base-h-T(26))}L${q(x+w/2)} ${q(base-h-T(36))}L${q(x+w*.65)} ${q(base-h-T(26))}V${q(base-h)}H${q(x+w)}`;else if(t<.7)d+=`Q${q(x+w/2)} ${q(base-h-T(20))} ${q(x+w)} ${q(base-h)}`;else d+=`H${q(x+w)}`;
   d+=`V${q(base)}Z`;x+=w+T(r()*6)}parts.push(`<path d="${d}"/>`)}
 else if(kind==='ridge'){const pts=[];while(x<=W*1.4){pts.push(`${n1(x)} ${n1(base-T(40+r()*70))}`);x+=T(60+r()*60)}
  parts.push(`<path d="M${n1(-W*.4)} ${n1(base)} L${pts.join(' L')} L${n1(W*1.4)} ${n1(base)}Z"/>`)}
 else if(kind==='hills'||kind==='dunes'){let d=`M${q(-W*.4)} ${q(base)}`;while(x<W*1.4){const w=T(110+r()*140),h=T(kind==='dunes'?14+r()*22:20+r()*36);d+=`Q${q(x+w*(kind==='dunes'?.65:.5))} ${q(base-h*2)} ${q(x+w)} ${q(base)}`;x+=w}
  parts.push(`<path d="${d}L${q(W*1.4)} ${q(base+T(4))}L${q(-W*.4)} ${q(base+T(4))}Z"/>`)}
 else if(kind==='trees'){let d='';while(x<W*1.4){const rr=T(7+r()*9),h=T(4+r()*10);if(r()<.3)d+=`M${q(x-rr*.7)} ${q(base)}L${q(x)} ${q(base-h-rr*2.6)}L${q(x+rr*.7)} ${q(base)}Z`;else d+=`M${q(x-rr)} ${q(base)}V${q(base-h)}a${q(rr)} ${q(rr)} 0 0 1 ${q(rr*2)} 0V${q(base)}Z`;x+=rr*1.4+T(r()*4)}
  parts.push(`<path d="${d}"/>`)}
 else if(kind==='acacia'){let d='';while(x<W*1.4){const t=r();if(t<.5){const w=T(14+r()*14),h=T(10+r()*10);d+=`M${q(x)} ${q(base)}v${q(-h)}h${q(T(2))}V${q(base)}ZM${q(x-w)} ${q(base-h)}q${q(w)} ${q(-T(9))} ${q(w*2+T(2))} 0z`}else if(t<.7){d+=`M${q(x)} ${q(base)}v${q(-T(14))}l${q(T(3))} ${q(-T(12))}l${q(T(3))} 0l${q(-T(2))} ${q(T(12))}h${q(T(8))}v${q(T(14))}h${q(-T(2))}v${q(-T(7))}h${q(-T(5))}v${q(T(7))}Z`}else if(t<.85){d+=`M${q(x)} ${q(base)}v${q(-T(9))}q${q(T(2))} ${q(-T(7))} ${q(T(9))} ${q(-T(7))}q${q(T(7))} 0 ${q(T(8))} ${q(T(7))}v${q(T(9))}h${q(-T(3))}v${q(-T(5))}h${q(-T(10))}v${q(T(5))}Z`}x+=T(24+r()*40)}parts.push(`<path d="${d}"/>`)}
 else if(kind==='ice'){let d='';while(x<W*1.4){const w=T(30+r()*50),h=T(10+r()*26);if(r()<.55)d+=`M${q(x)} ${q(base)}L${q(x+w*.3)} ${q(base-h)}L${q(x+w*.55)} ${q(base-h*.8)}L${q(x+w*.75)} ${q(base-h*1.3)}L${q(x+w)} ${q(base)}Z`;x+=w+T(10+r()*50)}parts.push(`<path d="${d}"/>`)}
 return parts.length?`<g fill="${c}" opacity="${a}">${parts.join('')}</g>`:''}
/* ---------- 小東西（原點在底部中間，單位大約等於 800×400 畫面的 1px；自己畫接地陰影） ---------- */
const e_=(cx,cy,rx,ry,f,x='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"${x}/>`;
const r_=(x,y,w,h,f,rr=0,xx='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"${rr?` rx="${rr}"`:''} fill="${f}"${xx}/>`;
const p_=(d,f,x='')=>`<path d="${d}" fill="${f}"${x}/>`;
const s_=(d,c,w,x='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const c_=(cx,cy,r,f,x='')=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"${x}/>`;
const OP=a=>` opacity="${a}"`;const WH='#FFFFFF';
const GEAR=(cx,cy,r,c)=>c_(cx,cy,r,'none',` stroke="${c}" stroke-width="${n1(r*.5)}" stroke-dasharray="${n1(r*.42)} ${n1(r*.32)}"`)+c_(cx,cy,r*.78,c)+c_(cx,cy,r*.3,'#8A6A3A');
const LIB=SCN31.LIB;Object.assign(LIB,{
 // 第 51 章 天空
 kite:{w:30,h:62,air:1,f:o=>p_('M0 -62L12 -46L0 -28L-12 -46Z',o.c||'#FF7A8A')+p_('M0 -62L12 -46L0 -28Z','#2A1A4A',OP(.14))+s_('M0 -62V-28M-12 -46H12',WH,1,OP(.6))+s_('M0 -28q-6 8 0 14q6 8 0 14',o.t||'#8A6A9A',1.1)+p_('M-4 -16l4 2l-4 2z','#FFD24D')+p_('M4 -7l-4 2l4 2z','#7FC8F0')},
 plane:{w:30,h:16,air:1,f:()=>p_('M-15 -7L15 -13L-4 -3Z',WH)+p_('M-4 -3L15 -13L-2 1Z','#D6E2F4')+p_('M-4 -3L-2 1L-6 -1Z','#B8C6E0')+s_('M-18 -5q-10 2 -22 -2',WH,1.2,OP(.6)+' stroke-dasharray="3 3"')},
 windsock:{w:30,h:46,f:()=>s_('M-10 0V-44','#8A8A9A',2)+p_('M-10 -44L14 -40L13 -33L-10 -36Z','#FF7A3A')+p_('M-2 -42.7L4 -41.8L3.8 -34.2L-2 -35Z',WH)+p_('M8 -41L14 -40L13 -33L8 -33.6Z',WH)+p_('M-10 -40L14 -36.5L13 -33L-10 -36Z','#2A1A4A',OP(.12))},
 telescope:{w:30,h:36,f:()=>s_('M0 -18L-10 0M0 -18L10 0M0 -18L0 0','#6A5A7A',1.6)+`<g transform="rotate(-28 0 -20)">${r_(-14,-24,26,8,'#7A8AC8',3)+r_(10,-25,5,10,'#5A6AA8',1.5)+r_(-12,-23,20,2,WH,1,OP(.4))}</g>`},
 satellite:{w:44,h:22,air:1,f:()=>r_(-6,-17,12,12,'#C8CCD8',2)+r_(-22,-14,14,6,'#4A7AC8')+r_(8,-14,14,6,'#4A7AC8')+s_('M-22 -11H22','#9AB0E0',.6)+s_('M0 -17V-21','#8A8AA0',1)+c_(0,-22,2,'#FF7A7A')+r_(-5,-16,4,10,WH,1,OP(.35))},
 comet:{w:58,h:16,air:1,f:()=>p_('M-29 -4Q0 -13 20 -8Q0 -2 -29 -4Z',WH,OP(.45))+c_(20,-8,4.5,'#FFF2B0')+c_(19,-9,2,WH)},
 rocket:{w:18,h:42,air:1,f:()=>p_('M0 -42Q8 -32 7 -14H-7Q-8 -32 0 -42Z','#F2F2F8')+p_('M0 -42Q8 -32 7 -14H2Q3 -32 0 -42Z','#2A1A4A',OP(.1))+c_(0,-28,3.2,'#7FC8F0')+p_('M-7 -18L-11 -8L-6 -12ZM7 -18L11 -8L6 -12Z','#FF6A6A')+p_('M-4 -14Q0 2 4 -14Z','#FFB84D')},
 vane:{w:28,h:48,f:()=>s_('M0 0V-36','#6A5A4A',2)+s_('M-12 -36H12','#4A4A5A',1.6)+p_('M12 -36l-5 -3v6z','#4A4A5A')+p_('M-12 -39h-4l2 3l-2 3h4z','#4A4A5A')+p_('M-5 -38q1 -8 8 -7q1 -4 -1 -6q5 0 5 4q1 7 -6 9z','#E8A040')+c_(0,-36,1.6,'#4A4A5A')},
 // 第 52 章 地圖
 compass:{w:32,h:32,air:1,f:()=>c_(0,-16,15,'#FFF6E0')+c_(0,-16,15,'none',' stroke="#C8925A" stroke-width="2"')+p_('M0 -30L3 -16L0 -2L-3 -16Z','#E8505A')+p_('M0 -16L0 -2L-3 -16Z','#2A1A4A',OP(.15))+p_('M-14 -16L0 -13L14 -16L0 -19Z','#5A6AA8')+c_(0,-16,1.6,'#4A3A2A')},
 pin:{w:12,h:18,air:1,f:o=>p_('M0 0C-6 -8 -6 -18 0 -18C6 -18 6 -8 0 0Z',o.c||'#FF5A6A')+c_(0,-12,2.4,WH)},
 paperboat:{w:30,h:16,wet:1,f:()=>p_('M-14 -6L14 -6L9 0L-9 0Z',WH)+p_('M-6 -6L0 -16L6 -6Z','#E4EEFA')+p_('M0 -16L6 -6H0Z','#2A1A4A',OP(.08))+s_('M-13 2q4 2 8 0q4 -2 8 0q4 2 8 0',WH,1,OP(.6))},
 buoy:{w:16,h:26,wet:1,f:()=>p_('M-6 0L-4 -16H4L6 0Z','#FF6A5A')+r_(-5,-10,10,3,WH)+p_('M2 -16H4L6 0H3Z','#2A1A4A',OP(.15))+s_('M0 -16V-22','#6A6A7A',1.2)+c_(0,-23,2,'#FFE27A')+s_('M-9 1q4 2 9 0q5 -2 9 0',WH,1,OP(.6))},
 bottle:{w:18,h:10,wet:1,f:()=>`<g transform="rotate(-18)">${r_(-7,-7,12,6,'#9FE0D0',3,OP(.9))+r_(5,-6,4,4,'#C8925A',1)+r_(-4,-6.5,6,1.4,WH,.7,OP(.7))+r_(-3,-5,5,3,'#FFF6E0',1)}</g>`+s_('M-9 1q4 2 9 0q5 -2 9 0',WH,.9,OP(.6))},
 igloo:{w:54,h:30,f:()=>p_('M-26 0A26 26 0 0 1 26 0Z','#F4F8FF')+s_('M-24 -9H24M-18 -18H18M-12 -9V0M0 -9V0M12 -9V0M-6 -18V-9M6 -18V-9','#B8CCE8',1)+p_('M26 0A26 26 0 0 0 0 -26A26 30 0 0 1 14 0Z','#A8C0E0',OP(.35))+p_('M-8 0V-8A8 8 0 0 1 8 -8V0Z','#4A5A8A')},
 fishhole:{w:46,h:30,f:()=>e_(0,-2,12,4,'#3A6AA8')+e_(0,-2.6,9,2.6,'#5A9AD8')+s_('M14 -2L4 -28','#8A6A4A',1.4)+s_('M4 -28Q-2 -18 -2 -3',WH,.6)+p_('M17 -10h10l-1 10h-8z','#7FB8E8')+p_('M19 -11q3 -3 6 0q-3 3 -6 0z','#FF9A6A')},
 sled:{w:40,h:16,f:()=>r_(-16,-11,30,4,'#D8604A',1.5)+r_(-16,-11,30,1.4,WH,.7,OP(.35))+s_('M-18 -2H14q6 0 6 -6','#6A5A7A',1.6)+s_('M-12 -7V-2M8 -7V-2','#6A5A7A',1.4)+s_('M14 -10q8 -4 10 -12','#E8C060',1)},
 pennant:{w:18,h:46,f:o=>e_(-4,-1,6,2.5,'#A8A4B8')+s_('M-4 0V-44','#8A6A4A',1.8)+p_('M-4 -44L12 -39L-4 -34Z',o.c||'#FF7A6A')+p_('M-4 -39L12 -39L-4 -34Z','#2A1A4A',OP(.12))},
 // 第 53 章 山河
 backpack:{w:22,h:24,f:()=>r_(-9,-22,18,22,'#E86A4A',5)+r_(-6,-12,12,8,'#C8503A',3)+s_('M-9 -16q9 -10 18 0','#A83A2A',1.2)+r_(-7,-21,5,9,WH,2,OP(.25))+s_('M10 -2L16 -30','#9A7A50',1.6)},
 cairn:{w:22,h:24,f:()=>e_(0,-3,10,3.4,'#9A96A8')+e_(1,-8.5,7.5,3,'#B4B0C4')+e_(-1,-13.5,5.5,2.6,'#A8A4B8')+e_(.5,-17.5,3.6,2,'#C4C0D4')+e_(-3,-9.5,3,1,WH,OP(.4))+e_(-2.5,-14.5,2.2,.8,WH,OP(.4))},
 tent:{w:48,h:34,f:o=>p_('M-23 0L0 -32L23 0Z',o.c||'#FFB84D')+p_('M0 -32L23 0H6Z','#2A1A4A',OP(.16))+p_('M-6 0L0 -18L6 0Z','#7A4A2A')+s_('M0 -32L0 -37','#6A5A4A',1.4)+p_('M0 -37l6 2l-6 2z','#FF6A6A')+s_('M-23 0L-29 2M23 0L29 2','#8A7A6A',.8)},
 lilypad:{w:30,h:8,wet:1,f:()=>e_(-6,-1,9,3,'#5FB86A')+p_('M-6 -1L3 -2L2 0Z','#3E9A4A')+e_(8,-1.5,6,2,'#6AC878')+c_(-6,-3,2.4,'#FFB8D0')+c_(-6,-3.4,1,'#FFE27A')},
 canoe:{w:54,h:14,wet:1,f:o=>p_('M-26 -6Q0 4 26 -6Q0 -2 -26 -6Z',o.c||'#C8703A')+p_('M-26 -6Q0 -2 26 -6L24 -8Q0 -4 -24 -8Z','#E89050')+s_('M-4 -14L10 2','#8A5A2A',1.4)+s_('M-24 2q6 2 12 0q6 -2 12 0q6 2 12 0',WH,1,OP(.5))},
 lighthouse:{w:16,h:46,f:()=>p_('M-6 0L-4 -34H4L6 0Z',WH)+r_(-5.3,-24,10.6,5,'#FF5A5A')+r_(-5.8,-10,11.6,5,'#FF5A5A')+p_('M2 -34H4L6 0H3Z','#2A1A4A',OP(.12))+r_(-5,-40,10,6,'#FFE27A',1)+p_('M-6 -40L0 -46L6 -40Z','#5A6AA8')+p_('M5 -37L32 -43L32 -31Z','#FFF6C0',OP(.45))},
 shells:{w:34,h:20,f:()=>p_('M-14 -14h12l-1.5 14h-9z','#4FB8E8')+p_('M-5 -14h3l-1.5 14h-2z','#2A1A4A',OP(.12))+s_('M-14 -14q6 -8 12 0','#2A8AC8',1)+s_('M4 -2L10 -18','#C8925A',1.4)+p_('M2 0q-2 -5 2 -6q4 0 2 6z','#FFD24D')+p_('M10 -1q4 -6 8 0z','#FFB8C8')+p_('M14 0a3 2 0 0 1 6 0z','#FFE6C8')},
 // 第 54 章 生態
 jars:{w:32,h:26,f:()=>p_('M-14 0q-4 -10 2 -16v-4h6v4q6 6 2 16z','#D8804A')+r_(-12.5,-22,9,2.4,'#B8603A',1)+p_('M4 0q-5 -8 1 -12v-3h5v3q6 4 1 12z','#E8A060')+s_('M-11 -14q-2 5 0 10',WH,1.2,OP(.35))+p_('M-2 0q4 -10 -2 -16v-4h1v4q6 6 3 16z','#2A1A4A',OP(.12))},
 camp:{w:36,h:22,f:()=>s_('M-10 -2L10 -8M-10 -8L10 -2','#8A5A2A',3)+p_('M0 -5q-6 -7 0 -16q6 9 0 16z','#FFB84D')+p_('M0 -5q-2.5 -4 0 -9q2.5 5 0 9z','#FFF0A0')+[-14,-7,7,14].map((x,i)=>e_(x,-1,4,2.4,i%2?'#A8A4B8':'#9A96A8')).join('')},
 steps:{w:64,h:10,flat:1,f:()=>[[-28,-2,-20],[-18,-6,-14],[-6,-2,-20],[4,-6,-14],[16,-2,-20],[26,-6,-14]].map(([x,y,a])=>`<ellipse cx="${x}" cy="${y}" rx="3.2" ry="1.7" fill="#8A6A4A" opacity=".22" transform="rotate(${a} ${x} ${y})"/>`).join('')},
 mound:{w:26,h:34,f:()=>p_('M-12 0Q-10 -22 -4 -30Q0 -34 3 -28Q8 -18 12 0Z','#C8945A')+p_('M3 -28Q8 -18 12 0H4Q6 -14 3 -28Z','#2A1A4A',OP(.15))+c_(-3,-18,1.6,'#6A4A2A')+c_(2,-10,1.8,'#6A4A2A')+s_('M-6 -26q-2 10 -2 22',WH,1,OP(.3))},
 hat:{w:28,h:22,f:()=>r_(-12,-14,24,14,'#C8925A',1.5)+s_('M-12 -7H12','#A87444',1)+r_(4,-14,8,14,'#2A1A4A',0,OP(.12))+e_(0,-14.5,11,2.6,'#E8D8A8')+p_('M-6 -15q6 -10 12 0z','#D8C890')+r_(-6,-16.6,12,1.8,'#8A6A4A')},
 bino:{w:22,h:38,f:()=>s_('M0 -24L-9 0M0 -24L9 0M0 -24V0','#5A5A6A',1.4)+r_(-8,-32,7,7,'#4A4A5A',2)+r_(1,-32,7,7,'#4A4A5A',2)+c_(-4.5,-32,2.2,'#7FC8F0')+c_(4.5,-32,2.2,'#7FC8F0')+r_(-1,-30,2,3,'#3A3A4A')},
 mush:{w:28,h:18,f:()=>r_(-8,-8,4,8,'#FFF4E0',1.5)+p_('M-13 -7q5 -10 11 0z','#FF5A5A')+c_(-9,-10,1.2,WH)+c_(-5.5,-11,1,WH)+r_(5,-6,3,6,'#FFF4E0',1.2)+p_('M2 -5q4.5 -8 9 0z','#E8823A')+c_(6.5,-7,.9,WH)},
 log:{w:50,h:14,f:()=>r_(-22,-12,40,12,'#9A6A3A',6)+r_(-22,-6,40,6,'#2A1A4A',3,OP(.15))+e_(18,-6,5,6,'#C8945A')+e_(18,-6,2.6,3.4,'#A87444')+e_(-8,-12,8,2.4,'#6AB858')+s_('M-16 -9h14M-4 -4h12','#6A4A22',.8,OP(.5))},
 iceblk:{w:38,h:26,f:()=>r_(-17,-14,14,14,'#DDEEFF',1.5)+r_(-2,-14,14,14,'#CFE4FA',1.5)+r_(-10,-24,14,10,'#E8F4FF',1.5)+s_('M-15 -12h6M0 -12h5M-8 -22h6',WH,1.2,OP(.8))+r_(6,-14,6,14,'#7A9AC8',1.5,OP(.18))},
 // 第 55 章 火山與四季
 geo:{w:38,h:18,f:()=>r_(-16,-10,22,10,'#3E7AB8',1.5)+r_(-16,-12,22,3,'#5A9AD8',1)+c_(-10,-13,2.6,'#8A7A9A')+c_(-4,-13.5,2.2,'#C86A4A')+c_(1,-13,2.4,'#5A5A6A')+s_('M8 -2L17 -15','#8A5A2A',1.6)+`<rect x="12" y="-18" width="10" height="4" rx="1" fill="#8A8A9A" transform="rotate(-34 17 -16)"/>`},
 onsenb:{w:30,h:20,f:()=>p_('M-13 -14h14l-2 14h-10z','#D8A868')+s_('M-12.6 -10H.6M-12 -4H-.2','#8A5A2A',1.2)+p_('M-3 -14h4l-2 14h-3z','#2A1A4A',OP(.12))+r_(3,-9,13,9,WH,1.5)+s_('M3 -4.5h13','#7FC8F0',1.6)+r_(3,-9,13,2,'#DDEBF8',1)},
 geta:{w:24,h:8,f:()=>r_(-11,-4,8,3,'#C8925A',1.4)+r_(2,-4,8,3,'#C8925A',1.4)+s_('M-9 -4q2 -3 4 0M4 -4q2 -3 4 0','#D8504A',1.2)},
 wcan:{w:30,h:22,f:()=>r_(-9,-15,15,15,'#5AB8E8',3)+r_(1,-15,5,15,'#2A1A4A',2,OP(.12))+s_('M5 -10L14 -19','#5AB8E8',2.4)+c_(15,-20,2.4,'#4AA0D0')+s_('M-7 -15q5 -8 10 0','#3A90C0',1.6)+r_(-7,-13,3,9,WH,1.5,OP(.35))},
 sprouts:{w:32,h:14,f:()=>e_(0,-1,14,3,'#8A5A3A')+[-8,0,8].map(x=>s_(`M${x} -2V-9`,'#3E9A4A',1.2)+e_(x-2,-10,2.6,1.3,'#6AC878')+e_(x+2,-10.5,2.6,1.3,'#5FB86A')).join('')},
 bball:{w:20,h:20,f:()=>c_(0,-9,9,WH)+p_('M0 -18A9 9 0 0 1 9 -9H0Z','#FF5A5A')+p_('M0 0A9 9 0 0 1 -9 -9H0Z','#4A9AE8')+p_('M-9 -9A9 9 0 0 1 0 -18V-9Z','#FFD24D')+p_('M9 -9A9 9 0 0 1 0 0V-9Z','#2A1A4A',OP(.1))+e_(-3,-13,2.6,1.4,WH,OP(.7))},
 melon:{w:30,h:12,f:()=>e_(0,-2,13,3,WH)+[-7,3].map(x=>p_(`M${x-6} -4a6 6 0 0 1 12 0z`,'#FF5A6A')+s_(`M${x-6} -4h12`,'#3E9A4A',1.4)+c_(x-2,-6,.7,'#3A2A2A')+c_(x+2,-6.4,.7,'#3A2A2A')).join('')},
 leafpile:{w:44,h:32,f:()=>p_('M-18 0q4 -12 14 -12q8 -6 16 2q6 2 6 10z','#E88A3A')+p_('M4 -10q8 -2 14 10h-12z','#2A1A4A',OP(.12))+[[-10,-8,'#D8602A'],[0,-12,'#F2B840'],[8,-6,'#C8502A'],[-4,-4,'#F2A040']].map(([x,y,c])=>e_(x,y,3,1.6,c)).join('')+s_('M16 0L6 -30','#8A6A4A',1.6)+s_('M1 -31h10M2 -31v3M6 -31v3M10 -31v3','#6A6A7A',1.2)},
 snowman:{w:30,h:44,f:()=>window.PEN5&&!window.P5Goff?PEN5.snowman():c_(0,-10,10,WH)+c_(0,-26,7.5,WH)+c_(0,-37,5.5,WH)+p_('M4 -19A10 10 0 0 1 6 -2A10 10 0 0 0 9 -14Z','#A8C0E0',OP(.5))+p_('M0 -37l6 1l-6 1z','#FF9A3A')+c_(-2,-39,.9,'#3A3A4A')+c_(2,-39,.9,'#3A3A4A')+r_(-6,-32.5,12,2.6,'#FF5A6A',1)+r_(2,-32,2.6,7,'#FF5A6A',1)+s_('M-7 -27L-15 -33M7 -27L15 -32','#8A6A4A',1.2)+c_(0,-27,.9,'#3A3A4A')+c_(0,-23,.9,'#3A3A4A')},
 gifts:{w:36,h:26,f:o=>r_(-16,-16,16,16,o.c||'#FF8FB8',1.5)+r_(-9.5,-16,3,16,'#FFE27A')+r_(-16,-9.5,16,3,'#FFE27A')+r_(2,-24,14,24,'#7FC8F0',1.5)+r_(7.5,-24,3,24,WH)+r_(10,-24,6,24,'#2A1A4A',0,OP(.1))+p_('M-8 -16q-6 -6 -1 -6q1 0 1 6q0 -6 1 -6q5 0 -1 6z','#FFE27A')+p_('M9 -24q-6 -6 -1 -6q1 0 1 6q0 -6 1 -6q5 0 -1 6z',WH)},
 balloons:{w:30,h:64,f:()=>s_('M0 0Q-6 -20 -8 -40M0 0Q2 -24 6 -46M0 0Q6 -18 12 -36',WH,.7,OP(.8))+[[-8,-48,'#FF7A8A'],[6,-54,'#FFD24D'],[12,-44,'#7FC8F0']].map(([x,y,c])=>e_(x,y,6,7.5,c)+e_(x-2,y-3,1.6,2.4,WH,OP(.55))).join('')},
 // 第 56 章 亞洲
 hat2:{w:30,h:20,f:()=>r_(-12,-10,24,10,'#B8823A',1.5)+s_('M-12 -5H12','#8A5A22',1)+p_('M-14 -10L0 -19L14 -10Z','#E8C878')+p_('M0 -19L14 -10H2Z','#2A1A4A',OP(.12))+s_('M-9 -12L0 -17.5M-4 -10.5L0 -18M5 -11L0 -18',`#C8A050`,.6)},
 fishnet:{w:46,h:36,f:()=>s_('M-20 0V-34M20 0V-34','#8A6A4A',2)+s_('M-20 -32Q0 -18 20 -32M-20 -24Q0 -10 20 -24M-20 -16Q0 -4 20 -16','#6A8AA8',.8)+s_('M-12 -28V-10M-4 -25V-8M4 -25V-8M12 -28V-10','#6A8AA8',.8)+c_(-10,-30,1.8,'#FF7A5A')+c_(4,-28,1.8,'#FFD24D')+c_(14,-30,1.8,'#FF7A5A')},
 rope:{w:26,h:8,f:()=>e_(0,-3,11,4,'none',' stroke="#C8A060" stroke-width="2"')+e_(0,-3.4,7,2.6,'none',' stroke="#B8904A" stroke-width="2"')+e_(0,-3.6,3,1.2,'#A88040')},
 pots:{w:38,h:22,f:()=>[[-9,'#C8703A'],[9,'#B8603A']].map(([x,c])=>p_(`M${x-7} -10h14l-2 10h-10z`,c)+r_(x-8,-11,16,2.4,'#D8804A',1)+[-4,0,4].map((d,i)=>c_(x+d,-14-(i%2)*2,3.2,i%2?'#FFB830':'#FF8A2A')+c_(x+d,-14-(i%2)*2,1.2,'#E86A1A')).join('')).join('')},
 lamps:{w:36,h:10,flat:1,f:()=>[-12,0,12].map(x=>p_(`M${x-5} -1q5 -5 10 0z`,'#C8703A')+p_(`M${x} -5q-2 -3 0 -6q2 3 0 6z`,'#FFC84D')+c_(x,-5,4,'#FFE6A0',OP(.3))).join('')},
 suitcase:{w:26,h:30,f:o=>r_(-10,-26,20,26,o.c||'#5A8AD8',3)+r_(4,-26,6,26,'#2A1A4A',2,OP(.12))+s_('M-4 -26V-30H4V-26','#3A3A4A',1.6)+r_(-10,-16,20,2.4,'#3A5AA8')+c_(-4,-8,2.6,'#FFD24D')+c_(3,-20,2.2,'#FF8FB8')+c_(-10,0,1.4,'#3A3A4A')+c_(10,0,1.4,'#3A3A4A')},
 trolley:{w:44,h:36,f:()=>s_('M-18 -4H14L20 -34','#8A8AA0',1.6)+c_(-14,-2,2.6,'#4A4A5A')+c_(10,-2,2.6,'#4A4A5A')+r_(-17,-16,18,12,'#E8705A',2)+r_(-14,-26,14,10,'#7FC8F0',2)+r_(2,-14,12,10,'#FFD24D',2)+r_(-17,-16,18,3,WH,1.5,OP(.3))},
 // 第 57 章 歐洲
 cafe:{w:56,h:34,f:()=>e_(0,-20,11,2.6,WH)+s_('M0 -20V0M-6 0H6','#4A4A5A',1.6)+r_(-3,-25,4,4,'#FF8FB8',1)+c_(5,-22.5,1.6,'#C8925A')+s_('M-22 0V-24Q-20 -28 -16 -24V-14H-12V0M-16 -14H-22','#5A6A9A',1.6)+s_('M22 0V-24Q20 -28 16 -24V-14H12V0M16 -14H22','#5A6A9A',1.6)},
 bike:{w:48,h:30,f:()=>c_(-14,-10,9,'none',' stroke="#3A3A4A" stroke-width="2"')+c_(14,-10,9,'none',' stroke="#3A3A4A" stroke-width="2"')+s_('M-14 -10L-4 -24H10L14 -10M-4 -24L0 -10L10 -24M0 -10L-14 -10','#E8505A',2)+s_('M-7 -27H-1M10 -24L8 -30H13','#3A3A4A',1.6)},
 planter:{w:44,h:20,f:()=>r_(-20,-10,40,10,'#B8703A',2)+r_(-20,-10,40,2.4,'#D8904A',1)+r_(8,-10,12,10,'#2A1A4A',0,OP(.1))+[-14,-7,0,7,14].map((x,i)=>e_(x,-12,4,3,'#5FB86A')+c_(x+(i%2?1:-1),-15,2.4,['#FF6A8A','#FFD24D','#FF8FB8','#FFFFFF','#FF6A8A'][i])).join('')},
 lamp:{w:16,h:76,f:()=>s_('M0 0V-64','#3A4A5A',2.4)+s_('M0 -64q0 -6 6 -6',`#3A4A5A`,1.6)+p_('M2 -70h9l-2 8h-5z','#3A4A5A')+c_(6.5,-60,6,'#FFE6A0',OP(.35))+r_(4,-63,5,3,'#FFE6A0')+r_(-3,-2,6,2,'#3A4A5A',1)},
 workbench:{w:64,h:38,f:()=>r_(-30,-24,60,5,'#B8823A',1.5)+r_(-30,-24,60,1.6,WH,1,OP(.3))+s_('M-26 -19V0M26 -19V0M-26 -8H26','#8A5A2A',3)+r_(-20,-31,10,7,'#C8503A',1.5)+s_('M2 -26L14 -30M14 -30l3 -2M14 -30l2 2','#6A6A7A',1.6)+GEAR(-2,-30,4.5,'#C8A050')},
 oilcan:{w:18,h:20,f:()=>p_('M-6 0V-10Q-6 -14 0 -14Q6 -14 6 -10V0Z','#8A9AB0')+r_(2,-14,4,14,'#2A1A4A',1,OP(.12))+s_('M0 -14L8 -20','#8A9AB0',1.6)+s_('M-6 -8q-5 -2 -4 -7','#6A7A90',1.4)},
 gearpile:{w:34,h:22,f:()=>GEAR(-8,-8,7,'#C8A050')+GEAR(7,-7,6,'#B8B8C8')+GEAR(0,-16,4.6,'#D8B060')},
 haycart:{w:60,h:38,f:()=>p_('M-24 -14Q-20 -34 0 -32Q22 -34 24 -14Z','#F2CC5A')+s_('M-16 -22q6 -4 10 0M4 -26q6 -4 10 0M-6 -18q6 -4 10 0','#D8A838',1)+r_(-26,-16,52,6,'#B8703A',1.5)+c_(-14,-6,7,'none',' stroke="#7A4A22" stroke-width="2.4"')+c_(14,-6,7,'none',' stroke="#7A4A22" stroke-width="2.4"')+s_('M26 -14L34 -10','#7A4A22',2)},
 well:{w:38,h:44,f:()=>r_(-14,-14,28,14,'#A8A4B8',2)+s_('M-14 -9H14M-6 -14V-9M6 -9V0',`#8A86A0`,1)+s_('M-12 -14V-34M12 -14V-34M-12 -26H12','#8A5A2A',2)+p_('M-17 -32L0 -42L17 -32Z','#C8503A')+p_('M0 -42L17 -32H4Z','#2A1A4A',OP(.15))+p_('M-3 -22h6l-1 5h-4z','#8A6A4A')},
 milkcans:{w:30,h:26,f:()=>[[-7,0],[7,2]].map(([x,d])=>p_(`M${x-5} 0V${-14+d}Q${x-5} ${-18+d} ${x-3} ${-18+d}V${-21+d}H${x+3}V${-18+d}Q${x+5} ${-18+d} ${x+5} ${-14+d}V0Z`,'#C8CCD8')+r_(x+1,-17+d,4,17-d,'#2A1A4A',1,OP(.12))+r_(x-4,-21+d,8,2,'#8A8EA0',1)).join('')},
 xing:{w:22,h:54,f:()=>s_('M0 0V-50','#6A6A7A',2)+`<g transform="rotate(35 0 -40)">${r_(-11,-42,22,4,WH,1)+r_(-6,-42,4,4,'#E8505A')+r_(3,-42,4,4,'#E8505A')}</g><g transform="rotate(-35 0 -40)">${r_(-11,-42,22,4,WH,1)+r_(-6,-42,4,4,'#E8505A')+r_(3,-42,4,4,'#E8505A')}</g>`+c_(0,-26,3,'#FF5A5A')},
 haystack:{w:38,h:28,f:()=>p_('M-18 0Q-16 -28 0 -28Q16 -28 18 0Z','#F2CC5A')+p_('M4 -27Q16 -24 18 0H6Q8 -16 4 -27Z','#2A1A4A',OP(.1))+s_('M-12 -6q4 -10 8 -16M-2 -4q2 -12 4 -20M8 -6q-2 -8 0 -16','#D8A838',1)},
 // 第 58 章 美洲
 rug:{w:54,h:16,f:()=>r_(-25,-6,50,6,'#E8505A',1)+r_(-25,-6,50,1.4,'#FFD24D')+r_(-25,-3.4,50,1.2,'#4AA0D0')+r_(-25,-1.4,50,1.4,'#FFD24D')+p_('M-12 -6q-6 -6 0 -10h6q6 4 0 10z','#C8703A')+p_('M8 -6q-5 -4 0 -8h5q5 4 0 8z','#D8904A')+s_('M-25 -6l-3 2M25 -6l3 2',`#E8505A`,1)},
 maracas:{w:22,h:20,f:()=>`<g transform="rotate(-24 -5 -8)">${e_(-5,-12,4.5,6,'#FF8A3A')+s_('M-5 -6V2','#8A5A2A',1.8)+s_('M-8 -13h6','#FFE27A',1.2)}</g><g transform="rotate(20 6 -8)">${e_(6,-12,4.5,6,'#4AB8A0')+s_('M6 -6V2','#8A5A2A',1.8)+s_('M3 -13h6','#FF6A8A',1.2)}</g>`},
 hammock:{w:66,h:36,f:()=>s_('M-30 0V-34M30 0V-34','#8A5A2A',2.4)+p_('M-30 -28Q0 -2 30 -28Q0 -10 -30 -28Z','#FF8A5A')+s_('M-24 -22Q0 -4 24 -22','#FFD24D',1.4)+s_('M-28 -27Q0 -6 28 -27','#4AA0D0',1)},
 syrup:{w:24,h:26,f:()=>r_(-9,-18,18,18,'#B8703A',3)+s_('M-9 -13H9M-9 -5H9','#7A4A22',1.4)+r_(3,-18,6,18,'#2A1A4A',2,OP(.12))+p_('M-2 -22h4l1 4h-6z','#8A8EA0')+e_(0,-24,5,2,'#D88A3A')},
 // 第 59 章 非洲
 drum:{w:22,h:28,f:()=>p_('M-8 -26h16q-1 10 -4 13q3 4 2 13h-12q-1 -9 2 -13q-3 -3 -4 -13z','#B8703A')+e_(0,-26,8,2.4,'#F2E0C0')+s_('M-7 -22L-3 -14L1 -22L5 -14L8 -22','#F2E0C0',.8)+p_('M4 -13q2 4 2 13h-3z','#2A1A4A',OP(.15))},
 mlantern:{w:18,h:30,f:()=>c_(0,-14,10,'#FFD27A',OP(.3))+p_('M-6 -6L-7 -18L0 -26L7 -18L6 -6Z','#C8903A')+p_('M-4 -8L-5 -17L0 -22L5 -17L4 -8Z','#FFE6A0')+s_('M0 -22V-8M-4.5 -13H4.5','#C8903A',.8)+r_(-6,-6,12,3,'#A8702A',1)+s_('M0 -26V-29','#A8702A',1.2)},
 teaset:{w:34,h:16,f:()=>e_(0,-1.5,15,3,'#D8A040')+e_(0,-2.2,13,2.2,'#E8B860')+p_('M-6 -4q0 -8 6 -8q6 0 6 8z','#5AB8C8')+s_('M6 -7l5 -3','#5AB8C8',1.4)+c_(0,-12.5,1.4,'#3A8A9A')+r_(-13,-7,4,3.4,'#FFFFFF',1)+r_(9,-7,4,3.4,'#FFFFFF',1)},
 rugroll:{w:44,h:14,f:()=>r_(-20,-11,36,11,'#C8504A',5)+s_('M-14 -11V0M-6 -11V0M2 -11V0','#FFD24D',1.4)+e_(16,-5.5,5,5.5,'#E8705A')+e_(16,-5.5,2.4,3,'#A8302A')},
 // 第 60 章 大洋洲與海
 surf:{w:16,h:60,f:o=>`<g transform="rotate(-8 0 -28)">${e_(0,-30,7,28,o.c||'#FF8A5A')+r_(-1,-58,2,56,WH,1,OP(.8))+e_(3,-30,3,26,'#2A1A4A',OP(.1))}</g>`},
 lifering:{w:30,h:34,f:()=>s_('M0 0V-32','#8A6A4A',2.4)+c_(0,-18,10,'none',' stroke="#FF5A5A" stroke-width="5"')+c_(0,-18,10,'none',' stroke="#FFFFFF" stroke-width="5" stroke-dasharray="7.85 7.85"')+c_(0,-18,12.4,'none',' stroke="#2A1A4A" stroke-width=".6" opacity=".2"')},
 anchor:{w:26,h:30,f:()=>s_('M0 -24V-2M-8 -18H8M-11 -9Q-10 -1 0 -2Q10 -1 11 -9',`#5A6A8A`,2.4)+c_(0,-27,3,'none',' stroke="#5A6A8A" stroke-width="2"')},
 birds:{w:44,h:16,air:1,f:()=>s_('M-22 -8q4 -5 8 0q4 -5 8 0M2 -12q3 -4 6 0q3 -4 6 0M10 -2q3 -4 6 0q3 -4 6 0','#7A7AB8',1.4)},
 wisp:{w:160,h:16,air:1,f:()=>p_('M-80 -6Q-40 -16 0 -9Q40 -2 80 -10Q40 -4 0 -4Q-40 -6 -80 -6Z',WH,OP(.55))+p_('M-60 -2Q-20 -8 20 -4Q50 -1 70 -5Q40 0 10 0Q-30 -2 -60 -2Z',WH,OP(.35))},
 confetti:{w:96,h:40,air:1,f:(o,ctx)=>{const r=rng(o.seed||7);let g='';for(let i=0;i<22;i++){const x=-48+r()*96,y=-r()*40,c=['#FF6A8A','#FFD24D','#7FC8F0','#9FDB8A','#C8A0F0'][i%5];g+=i%2?r_(n1(x),n1(y),3,1.6,c,0,` transform="rotate(${Math.round(r()*180)} ${n1(x)} ${n1(y)})"`):c_(n1(x),n1(y),1.4,c)}return g}},
 starfish:{w:16,h:6,flat:1,f:()=>`<path d="M0 -6L1.6 -3.4L5 -3.6L2.4 -1.4L3.4 1.6L0 0L-3.4 1.6L-2.4 -1.4L-5 -3.6L-1.6 -3.4Z" fill="#FF8A5A"/>`},
 // 共用
 sign:{w:26,h:34,f:o=>s_('M0 0V-30','#8A5A2A',2)+r_(-12,-32,24,13,'#D8A060',2)+r_(-12,-32,24,3,WH,1.5,OP(.3))+p_(o.arrow===false?'':'M-6 -25.5h8v-3l6 4.5l-6 4.5v-3h-8z',o.c||'#5A8A4A')},
 crate:{w:24,h:20,f:()=>r_(-11,-18,22,18,'#C8925A',1.5)+s_('M-11 -9H11M-11 -18L11 0','#A87444',1)+r_(4,-18,7,18,'#2A1A4A',0,OP(.12))},
 flowerbed:{w:38,h:14,f:()=>e_(0,-3,17,4.6,'#5FB86A')+e_(4,-2,12,3,'#3E9A4A',OP(.5))+[[-11,-6,'#FF8FB8'],[-4,-8,'#FFE27A'],[4,-7,WH],[11,-5,'#C8A0F0']].map(([x,y,c])=>c_(x,y,2.6,c)+c_(x,y,1,'#FFB830')).join('')},
 potplant:{w:22,h:34,f:()=>p_('M-8 -12h16l-2 12h-12z','#E8705A')+r_(-9,-14,18,3,'#F28A72',1.4)+p_('M2 -12h6l-2 12h-4z','#2A1A4A',OP(.12))+[[-5,-22,-30],[0,-27,0],[5,-22,30],[-2,-18,-60],[3,-18,60]].map(([x,y,a])=>`<ellipse cx="${x}" cy="${y}" rx="3.6" ry="8" fill="#5FB86A" transform="rotate(${a} ${x} ${y})"/>`).join('')}
});
/* ---------- 前景框景（原點：tl／tr 在上面的角，bl／br 在下面；band 橫跨整個上緣） ---------- */
const BRANCHL=(c1,c2)=>{let g=`<path d="M0 0q60 30 150 46" stroke="#7A5A3A" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 [[30,12,-30],[60,22,-10],[90,30,10],[120,38,25],[145,44,40],[45,26,40],[100,42,55]].forEach(([d,dy,a],i)=>{g+=`<ellipse cx="${d}" cy="${dy+8}" rx="9" ry="17" fill="${i%2?c1:c2}" transform="rotate(${a} ${d} ${dy+8})"/><path d="M${d} ${dy-6}V${dy+20}" stroke="#FFFFFF" stroke-width=".8" opacity=".3" transform="rotate(${a} ${d} ${dy+8})"/>`});return g};
const FR=SCN31.FR;Object.assign(FR,{
 branch:{c:'tl',w:160,h:70,f:o=>BRANCHL(o.c1||'#2E7A42',o.c2||'#3E9050')},
 pine:{c:'tl',w:170,h:66,f:()=>{let g=s_('M0 0q70 26 160 40','#6A4A2A',5);[[24,10],[52,20],[82,28],[112,34],[140,38],[40,24],[96,40]].forEach(([x,y],i)=>{let d='';for(let k=-4;k<=4;k++)d+=`M${x} ${y}l${k*3.2} ${10+Math.abs(k)*-.6}`;g+=s_(d,i%2?'#2A6A48':'#1E5A3C',2.2)});return g}},
 maple:{c:'tl',w:170,h:72,f:()=>{let g=s_('M0 0q60 28 150 44','#7A4A2A',5);const lf=(x,y,a,c)=>`<path d="M0 -9L2.4 -4L7 -6L5 -1L9 1L4 3L5 8L0 5L-5 8L-4 3L-9 1L-5 -1L-7 -6L-2.4 -4Z" fill="${c}" transform="translate(${x} ${y}) rotate(${a}) scale(1.3)"/>`;
  [[28,18,-20,'#E8502A'],[56,28,10,'#F2902A'],[86,36,-10,'#D8402A'],[116,44,20,'#F2B83A'],[142,50,0,'#E8602A'],[44,34,30,'#F2A03A'],[100,52,-30,'#E8402A']].forEach(([x,y,a,c])=>{g+=lf(x,y,a,c)});return g}},
 blossom:{c:'tl',w:160,h:66,f:()=>{let g=s_('M0 0q60 26 150 40M70 26q10 16 30 22','#7A4A3A',4.4);[[24,12],[46,20],[70,30],[96,36],[124,40],[148,42],[86,46],[104,50]].forEach(([x,y],i)=>{g+=[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-4}" rx="3" ry="4.4" fill="${i%2?'#FFC8DC':'#FFB0CC'}" transform="rotate(${a} ${x} ${y})"/>`).join('')+c_(x,y,1.6,'#FF7AA8')});return g}},
 palm:{c:'tl',w:180,h:110,f:()=>{let g='';[[0,0,150,40],[0,0,120,84],[0,0,60,104]].forEach(([x0,y0,x1,y1],j)=>{const mx=(x0+x1)/2+(j===1?20:10),my=(y0+y1)/2-(j===2?0:14);g+=s_(`M${x0} ${y0}Q${mx} ${my} ${x1} ${y1}`,'#3E8A3A',3);
  for(let t=.12;t<.96;t+=.1){const x=(1-t)*(1-t)*x0+2*(1-t)*t*mx+t*t*x1,y=(1-t)*(1-t)*y0+2*(1-t)*t*my+t*t*y1;const L=20*(1-t*.6);g+=s_(`M${n1(x)} ${n1(y)}l${n1(-L*.3)} ${n1(L)}M${n1(x)} ${n1(y)}l${n1(L)} ${n1(-L*.1+6)}`,j%2?'#4A9A42':'#2E7A36',3.4)}});return g}},
 vines:{c:'tl',w:150,h:150,f:()=>{let g='';[[14,120],[52,80],[96,140],[132,64]].forEach(([x,L],i)=>{g+=s_(`M${x} 0q-8 ${L*.4} 4 ${L*.7}q6 ${L*.2} -2 ${L*.3}`,'#4A7A3A',1.8);for(let y=14;y<L;y+=16){const sx=(y/16)%2?-1:1;g+=`<ellipse cx="${x+sx*5}" cy="${y}" rx="4.6" ry="7.6" fill="${(y/16+i)%2?'#3E9A4A':'#5FB86A'}" transform="rotate(${sx*40} ${x+sx*5} ${y})"/>`}});return g+r_(-10,-4,170,10,'#3E7A3A',4)}},
 bamboo:{c:'tl',w:90,h:130,f:()=>{let g='';[[14,130],[34,112]].forEach(([x,h])=>{g+=r_(x-4,-4,8,h,'#7AB848',3)+[30,70,110,150].filter(y=>y<h).map(y=>r_(x-5,y,10,2.4,'#5A9A38',1)).join('')+r_(x-3,-4,2,h,WH,1,OP(.3))});
  [[18,40,30],[38,80,40],[20,104,-10],[40,30,60]].forEach(([x,y,a])=>{g+=`<path d="M${x} ${y}q22 -4 40 6q-22 4 -40 -6z" fill="#4A9A3A" transform="rotate(${a} ${x} ${y})"/>`});return g}},
 curtain:{c:'tl',w:120,h:200,f:o=>{const c1=o.c1||'#C8384A',c2=o.c2||'#8A1A2A';let g=p_('M-10 -4H96Q70 60 64 120Q50 140 40 200H-10Z',c1);[16,36,56].forEach(x=>{g+=s_(`M${x} -4Q${x+6} 80 ${x-10} 200`,c2,5,OP(.35))+s_(`M${x+6} -4Q${x+12} 70 ${x-2} 180`,WH,2,OP(.25))});return g+r_(46,108,30,8,'#FFD24D',4)}},
 arch:{c:'tl',w:110,h:190,f:o=>{const c=o.c||'#F2E6D8';return p_('M-10 -4H110Q60 0 40 30Q24 54 22 90V200H-10Z',c)+s_('M100 2Q56 6 36 34Q24 56 22 90V200','#C8A07A',2.4)+s_('M90 8Q54 14 40 36Q30 56 30 92V200','#E8C8A0',1.4,OP(.8))+[20,60,100,140,180].map(y=>c_(8,y,4,'#7FC8C8')+c_(8,y,1.6,'#FFD24D')).join('')}},
 pot:{c:'bl',w:90,h:96,f:()=>{const lf=(dx,dy,rx,ry,a,c)=>`<ellipse cx="${dx}" cy="${dy}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${a} ${dx} ${dy})"/>`;
  return p_('M-22 -30H22L17 0H-17Z','#B8603A')+r_(-24,-34,48,7,'#D8784A',2)+p_('M8 -30H22L17 0H6Z','#2A1A4A',OP(.14))+lf(-20,-58,9,26,-40,'#2E7A42')+lf(18,-60,9,26,40,'#2E7A42')+lf(-6,-70,8,28,-12,'#3A8A4A')+lf(8,-68,8,26,15,'#348246')+lf(-28,-44,7,18,-65,'#3A8A4A')+lf(28,-44,7,18,65,'#2E7A42')+s_('M-7 -90q2 10 1 20','#7FC88A',1.6,OP(.6))}},
 reeds:{c:'bl',w:100,h:96,f:()=>{let g='';[[-14,-70,-6],[-6,-84,-2],[2,-76,3],[10,-88,6],[18,-66,9]].forEach(([dx,dy,b])=>{g+=s_(`M${dx} 0Q${dx+b} ${dy/2} ${dx+b*1.6} ${dy}`,'#3A7A3A',3)+e_(dx+b*1.6,dy+6,3,9,'#8A5A3A')});
  [[-24,-18,'#FFD24D'],[24,-22,'#FF8FB8'],[-30,-30,WH]].forEach(([dx,dy,c])=>{g+=c_(dx,dy,5,c)+c_(dx,dy,2,'#FFB830')});return g+p_('M-40 0Q-30 -22 -10 -14Q10 -28 34 -12Q46 -6 50 0Z','#2E6E3A')}},
 bigleaf:{c:'bl',w:120,h:100,f:()=>{let g='';[[-30,-40,-30,'#2E7A42'],[0,-56,-6,'#3E9050'],[30,-42,28,'#2A7040'],[-6,-30,-60,'#348246']].forEach(([x,y,a,c])=>{g+=`<g transform="rotate(${a} ${x} ${y+30})"><ellipse cx="${x}" cy="${y}" rx="17" ry="32" fill="${c}"/><path d="M${x} ${y-30}V${y+30}" stroke="#7FC88A" stroke-width="1.4" opacity=".6"/>${[-14,-4,6,16].map(d=>`<path d="M${x} ${y+d}l-12 -8M${x} ${y+d}l12 -8" stroke="#7FC88A" stroke-width=".9" opacity=".45"/>`).join('')}</g>`});return g}},
 ferns:{c:'bl',w:110,h:80,f:()=>{let g='';[[-30,-70,-24],[0,-80,0],[28,-66,22]].forEach(([x,y,a])=>{let d=`M0 0Q${x*.4} ${y*.5} ${x} ${y}`;g+=s_(d,'#2E7A42',2);for(let t=.15;t<1;t+=.12){const px=2*(1-t)*t*x*.4+t*t*x,py=2*(1-t)*t*y*.5+t*t*y;const L=14*(1-t*.7);g+=s_(`M${n1(px)} ${n1(py)}l${n1(-L)} ${n1(L*.3)}M${n1(px)} ${n1(py)}l${n1(L)} ${n1(L*.3)}`,'#3E9050',2.6)}});return g}},
 tallgrass:{c:'bl',w:90,h:90,f:o=>{let g='';[[-30,-60,-8],[-18,-80,-3],[-6,-70,2],[6,-88,5],[18,-64,9],[30,-74,12]].forEach(([x,y,b],i)=>{g+=s_(`M${x} 0Q${x+b} ${y/2} ${x+b*1.8} ${y}`,i%2?(o.c1||'#C8A850'):(o.c2||'#A88A3A'),3)+(i%2?e_(x+b*1.8,y+5,2.4,6,o.c3||'#E8C870'):'')});return g}},
 papyrus:{c:'bl',w:90,h:100,f:()=>{let g='';[[-24,-70,-8],[-8,-92,-2],[8,-80,4],[24,-66,10]].forEach(([x,y,b])=>{const tx=x+b*1.6,ty=y;g+=s_(`M${x} 0Q${x+b} ${y/2} ${tx} ${ty}`,'#4A8A3A',2.4);for(let a=-60;a<=60;a+=20){const r=a*Math.PI/180;g+=s_(`M${n1(tx)} ${n1(ty)}l${n1(Math.sin(r)*14)} ${n1(-Math.cos(r)*10)}`,'#6AAA4A',1.4)}});return g+p_('M-40 0Q-26 -16 -6 -10Q14 -20 40 0Z','#3E7A3A')}},
 rocks:{c:'bl',w:100,h:50,f:()=>p_('M-46 0Q-44 -26 -22 -30Q-6 -40 10 -26Q30 -30 40 -12L46 0Z','#9A96AC')+p_('M10 -26Q30 -30 40 -12L46 0H14Q20 -14 10 -26Z','#2A1A4A',OP(.15))+s_('M-30 -24q8 -6 18 -4',WH,2,OP(.35))+s_('M-40 0q-2 -10 2 -16M-34 0q2 -12 6 -14M30 0q2 -8 6 -10','#4A9A4A',2)},
 snowbank:{c:'bl',w:110,h:60,f:()=>p_('M-50 0Q-44 -24 -20 -22Q-6 -36 14 -24Q36 -28 50 0Z',WH)+p_('M14 -24Q36 -28 50 0H18Q24 -12 14 -24Z','#A8C0E0',OP(.4))+p_('M-20 -22L-14 -52L-8 -22Z','#2E6A4A')+p_('M-22 -34L-14 -60L-6 -34Z','#3A7A56')+s_('M-24 -36h20M-22 -28h16',WH,3,OP(.9))},
 clouds:{c:'bl',w:140,h:50,f:()=>p_('M-70 0Q-70 -26 -44 -24Q-36 -44 -12 -36Q6 -50 24 -34Q50 -38 52 -16Q70 -16 70 0Z',WH,OP(.92))+p_('M-60 0Q-50 -12 -30 -10Q-10 -18 10 -10Q36 -14 60 0Z','#DCE8FA',OP(.7))},
 flowers2:{c:'bl',w:100,h:56,f:()=>p_('M-46 0Q-40 -30 -16 -32Q0 -46 20 -32Q42 -30 46 0Z','#3E8A4A')+[[-30,-22,'#FF8FB8'],[-14,-34,'#FFE27A'],[4,-30,WH],[20,-24,'#FF6A8A'],[32,-12,'#C8A0F0'],[-34,-8,'#FFE27A'],[-2,-14,'#FF8FB8']].map(([x,y,c])=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-3.4}" rx="2.4" ry="3.4" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')+c_(x,y,1.6,'#FFB830')).join('')},
 beachgrass:{c:'bl',w:100,h:70,f:()=>{let g=p_('M-48 0Q-30 -14 0 -12Q30 -16 48 0Z','#F2DCA8');[[-30,-50,-10],[-20,-62,-4],[-10,-46,4],[10,-56,8],[22,-44,12]].forEach(([x,y,b])=>{g+=s_(`M${x} -6Q${x+b} ${y/2} ${x+b*2} ${y}`,'#8AAA5A',2.2)});return g+s_('M30 -4V-34M40 -2V-30M28 -22H42','#B8925A',2)}},
 // 上緣整條
 icicles:{c:'band',f:({W,T})=>{let g=`<path d="M${n1(-W*.5)} ${-T(4)}H${n1(W*1.5)}V${T(8)}H${n1(-W*.5)}Z" fill="#F4F8FF"/>`;const r=rng(53);let d='';for(let x=-W*.5;x<W*1.5;x+=T(14)){const h=T(10+r()*22);d+=`M${n1(x)} ${T(6)}L${n1(x+T(4))} ${n1(T(6)+h)}L${n1(x+T(8))} ${T(6)}Z`}return g+`<path d="${d}" fill="#DCEBFA"/><path d="M${n1(-W*.5)} ${T(2)}H${n1(W*1.5)}" stroke="#FFFFFF" stroke-width="${T(2)}" opacity=".8"/>`}},
 bunting:{c:'band',f:({W,T})=>{const cs=['#FF6A8A','#FFD24D','#7FC8F0','#9FDB8A','#C8A0F0'];let g='';let i=0;for(let x=-W*.5;x<W*1.5;x+=T(160),i++){const x2=x+T(160);g+=`<path d="M${n1(x)} ${T(4)}Q${n1(x+T(80))} ${T(30)} ${n1(x2)} ${T(4)}" stroke="#8A6A4A" stroke-width="${T(1.2)}" fill="none"/>`;for(let t=.08;t<.95;t+=.14){const px=x+(x2-x)*t,py=T(4)+2*(1-t)*t*T(26);const c=cs[(i*7+Math.round(t*10))%5];g+=`<path d="M${n1(px-T(6))} ${n1(py)}L${n1(px+T(6))} ${n1(py)}L${n1(px)} ${n1(py+T(14))}Z" fill="${c}"/><path d="M${n1(px)} ${n1(py)}L${n1(px+T(6))} ${n1(py)}L${n1(px)} ${n1(py+T(14))}Z" fill="#2A1A4A" opacity=".12"/>`}}return g}},
 lights:{c:'band',f:({W,T})=>{let g='';for(let x=-W*.5;x<W*1.5;x+=T(200)){const x2=x+T(200);g+=`<path d="M${n1(x)} ${T(2)}Q${n1(x+T(100))} ${T(34)} ${n1(x2)} ${T(2)}" stroke="#4A4A5A" stroke-width="${T(1)}" fill="none"/>`;for(let t=.1;t<.95;t+=.12){const px=x+(x2-x)*t,py=T(2)+2*(1-t)*t*T(32);g+=`<circle cx="${n1(px)}" cy="${n1(py+T(3))}" r="${T(6)}" fill="#FFE6A0" opacity=".3"/><circle cx="${n1(px)}" cy="${n1(py+T(3))}" r="${T(2.6)}" fill="#FFE27A"/>`}}return g}},
 awning:{c:'band',f:({W,T,id,addDefs})=>{addDefs(lin(id('a31aw1'),[[0,'#C8384A'],[.5,'#F2606A'],[1,'#C8384A']],0,0,1,0)+lin(id('a31aw2'),[[0,'#E8D8C8'],[.5,'#FFFBF2'],[1,'#E8D8C8']],0,0,1,0));
  const sw=T(44);let g='';let i=0;for(let x=-W*.5;x<W*1.5;x+=sw,i++){const f=i%2?`url(#${id('a31aw2')})`:`url(#${id('a31aw1')})`;g+=`<path d="M${n1(x)} ${n1(-T(4))} H${n1(x+sw)} V${n1(T(20))} Q${n1(x+sw/2)} ${n1(T(34))} ${n1(x)} ${n1(T(20))}Z" fill="${f}"/>`}
  return `${g}<path d="M${n1(-W*.5)} ${n1(T(20))} H${n1(W*1.5)}" stroke="#8A2A3A" stroke-width="${T(1.4)}" opacity=".35"/><rect x="${n1(-W*.5)}" y="${n1(-T(4))}" width="${n1(W*2)}" height="${T(8)}" fill="#7A2030" opacity=".35"/>`}}
});
/* ---------- 整片的效果（fx:1；det 裡寫 [名字,0,0,{…}]，位置自己算） ---------- */
const SPARK=(x,y,r)=>`M${n1(x)} ${n1(y-r)}L${n1(x+r*.22)} ${n1(y-r*.22)}L${n1(x+r)} ${n1(y)}L${n1(x+r*.22)} ${n1(y+r*.22)}L${n1(x)} ${n1(y+r)}L${n1(x-r*.22)} ${n1(y+r*.22)}L${n1(x-r)} ${n1(y)}L${n1(x-r*.22)} ${n1(y-r*.22)}Z`;
const areaOf=b=>b?b.w*b.h:0;
const blueEl=(X,e)=>{let blue=isWaterC(HEX(e.getAttribute('fill')));const f=e.getAttribute('fill')||'';if(!blue&&/^url\(#/.test(f)){const g=X.host.querySelector('[id="'+f.slice(5,-1)+'"]');if(g)blue=[...g.querySelectorAll('stop')].some(st=>isWaterC(HEX(st.getAttribute('stop-color'))))}return blue};
const fallsOf=X=>{let best=null;X.kids.forEach((e,i)=>{if(X.isDef(i)||e===X.sky||X.actor(i))return;const tg=e.tagName.toLowerCase();if(!/^(path|rect)$/.test(tg))return;const b=X.B(i);if(!b||b.w<.6*X.W||b.h<.18*X.H||b.y>=X.hz)return;
 let blue=isWaterC(HEX(e.getAttribute('fill')));const f=e.getAttribute('fill')||'';if(!blue&&/^url\(#/.test(f)){const g=X.host.querySelector('[id="'+f.slice(5,-1)+'"]');if(g)blue=[...g.querySelectorAll('stop')].some(st=>isWaterC(HEX(st.getAttribute('stop-color'))))}
 if(blue&&(!best||b.h>best[1].h))best=[e,b]});return best};
// 在某個元素「看得到的那一塊」上隨機撒點（水面：最上面那層是它）
const scatter=(X,e,n,seed,test)=>{const b=X.bb(e);if(!b)return [];const r=rng(seed);const pts=[];const x0=Math.max(-.05*X.W,b.x),x1=Math.min(1.05*X.W,b.x+b.w),y0=Math.max(0,b.y),y1=Math.min(X.H,b.y+b.h);if(x1<=x0||y1<=y0)return [];
 for(let t=0;t<n*5&&pts.length<n;t++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0);if(test(x,y))pts.push([x,y,r()])}return pts};
Object.assign(SCN31.LIB,{
 // 太陽的柔光圈
 sunring:{fx:1,layer:'sky',f:(o,X)=>{const T=X.T,r=T(o.r||44),g=X.id('a31sr');X.addDefs(rad(g,[[0,'#FFFBE8',.55],[.45,'#FFF2C8',.18],[1,'#FFF2C8',0]]));
  return `<circle cx="${n1(X.lx)}" cy="${n1(X.ly)}" r="${n1(r*3.4)}" fill="url(#${g})"/><circle cx="${n1(X.lx)}" cy="${n1(X.ly)}" r="${n1(r*1.45)}" fill="none" stroke="#FFFFFF" stroke-width="${T(1.6)}" opacity=".38"/><circle cx="${n1(X.lx)}" cy="${n1(X.ly)}" r="${n1(r*2.25)}" fill="none" stroke="#FFFFFF" stroke-width="${T(.9)}" opacity=".22"/>`}},
 // 水面閃光（最大的幾片水；o.m 片數）、小浪紋
 glints:{fx:1,f:(o,X)=>{const T=X.T;const els=X.water.slice().sort((a,b)=>areaOf(X.bb(b))-areaOf(X.bb(a))).slice(0,o.m||1);
  return els.map((e,j)=>{const pts=scatter(X,e,o.n||14,(o.seed||5)+j,(x,y)=>X.wetAt(x,y)===e);if(!pts.length)return null;let d='',l='';pts.forEach(([x,y,q],i)=>{if(i%3===2)l+=`M${n1(x-T(5))} ${n1(y)}h${T(10)}`;else d+=SPARK(x,y,T(2.4+q*3))});
   return [e,'after',`<path d="${d}" fill="#FFFFFF" opacity=".85"/>${l?`<path d="${l}" stroke="#FFFFFF" stroke-width="${T(1.3)}" stroke-linecap="round" opacity=".55"/>`:''}`]}).filter(Boolean)}},
 waves:{fx:1,f:(o,X)=>{const T=X.T;const els=X.water.slice().sort((a,b)=>areaOf(X.bb(b))-areaOf(X.bb(a))).slice(0,o.m||1);
  return els.map((e,j)=>{const pts=scatter(X,e,o.n||12,(o.seed||9)+j,(x,y)=>X.wetAt(x,y)===e&&X.wetAt(x+T(14),y)===e);if(!pts.length)return null;let d='';pts.forEach(([x,y,q])=>{const w=T(4+q*4);d+=`M${n1(x)} ${n1(y)}q${n1(w/2)} ${n1(-w*.5)} ${n1(w)} 0q${n1(w/2)} ${n1(w*.5)} ${n1(w)} 0`});
   return [e,'after',`<path d="${d}" stroke="#FFFFFF" stroke-width="${T(1.3)}" fill="none" stroke-linecap="round" opacity=".6"/>`]}).filter(Boolean)}},
 // 雪地／冰面的閃光
 snowglints:{fx:1,layer:'ground',f:(o,X)=>{const T=X.T;const e=X.ground;if(!e)return null;const pts=scatter(X,e,o.n||16,o.seed||3,(x,y)=>y>X.hz+T(4)&&!X.wetAt(x,y));let d='';pts.forEach(([x,y,q])=>{d+=SPARK(x,y,T(2+q*3))});return d?`<path d="${d}" fill="#FFFFFF" opacity=".9"/>`:null}},
 // 大片板子（地圖板）底下柔柔的影子
 boardshadow:{fx:1,lite:1,f:(o,X)=>{const T=X.T;let best=null,ba=0;X.kids.forEach((e,i)=>{if(X.isDef(i)||e===X.sky)return;const b=X.B(i);if(!b||b.w>.98*X.W)return;const a=b.w*b.h;if(a>.12*X.W*X.H&&a>ba){ba=a;best=[e,b]}});if(!best)return null;
  const [e,b]=best;const dx=X.fromR?-T(7):T(7),dy=T(9);let g='';[[2,.1],[6,.07],[11,.05]].forEach(([d,a])=>{g+=`<rect x="${n1(b.x+dx-T(d))}" y="${n1(b.y+dy-T(d))}" width="${n1(b.w+T(d*2))}" height="${n1(b.h+T(d*2))}" rx="${T(10+d)}" fill="#1A1A4A" opacity="${a}"/>`});return [[e,'before',g]]}},
 // 地圖板上的海：浪紋、波光、一艘小帆船、一隻小鯨魚（不畫在陸地上）
 mapsea:{fx:1,f:(o,X)=>{const T=X.T;let best=null,ba=0;X.kids.forEach((e,i)=>{if(X.isDef(i)||e===X.sky||e.tagName.toLowerCase()!=='g')return;const b=X.B(i);if(!b||b.w>.98*X.W)return;const a=b.w*b.h;if(a>.12*X.W*X.H&&a>ba){ba=a;best=[e,b]}});if(!best)return null;
  const [e,b]=best;const land=[...e.querySelectorAll('path,polygon')].filter(p=>{const f=HEX(p.getAttribute('fill'));if(!f)return false;const c=HSL(f);return !(c.h>=176&&c.h<=232)&&c.l<.95});
  const inside=(x,y)=>x>b.x+T(10)&&x<b.x+b.w-T(10)&&y>b.y+T(10)&&y<Math.min(X.H,b.y+b.h)-T(8)&&x>0&&x<X.W&&!land.some(p=>X.inEl(p,x,y))&&!land.some(p=>X.inEl(p,x+T(8),y));
  const pts=scatter(X,e,o.n||18,o.seed||11,inside);if(!pts.length)return null;let wv='',sp='';pts.forEach(([x,y,q],i)=>{if(i%3===0)sp+=SPARK(x,y,T(2+q*2.4));else{const w=T(4+q*3);wv+=`M${n1(x)} ${n1(y)}q${n1(w/2)} ${n1(-w*.5)} ${n1(w)} 0q${n1(w/2)} ${n1(w*.5)} ${n1(w)} 0`}});
  let extra='';if(o.boat&&pts.length>4){const [x,y]=pts[1];const k=X.s*.7;extra+=`<g transform="translate(${n1(x)} ${n1(y)}) scale(${k.toFixed(2)})">${p_('M-10 -3H10L7 0H-7Z','#C8503A')+s_('M0 -3V-20','#6A4A2A',1)+p_('M1 -19L10 -5H1Z',WH)}</g>`;
   const [x2,y2]=pts[4];extra+=`<g transform="translate(${n1(x2)} ${n1(y2)}) scale(${k.toFixed(2)})">${p_('M-12 0Q-10 -8 0 -8Q8 -8 10 -3L15 -7L14 0Z','#5A7AC8')+c_(-5,-5,1,'#FFFFFF')+s_('M-4 -9q-2 -5 -5 -6M-4 -9q2 -5 5 -6','#BFE6FF',1)}</g>`}
  return [[e,'after',`<path d="${wv}" stroke="#FFFFFF" stroke-width="${T(1.2)}" fill="none" stroke-linecap="round" opacity=".55"/><path d="${sp}" fill="#FFFFFF" opacity=".8"/>${extra}`]]}},
 // 溫泉冒的煙（最小、最下面那一片水的上面）
 steam:{fx:1,f:(o,X)=>{const T=X.T;const pools=X.kids.map((e,i)=>[e,i]).filter(([e,i])=>!X.isDef(i)&&/^(ellipse|path|circle)$/i.test(e.tagName)&&blueEl(X,e)).map(([e])=>[e,X.bb(e)]).filter(([e,b])=>b&&b.y+b.h>.6*X.H&&b.w<.5*X.W&&b.w>X.T(30)).sort((a,b)=>areaOf(a[1])-areaOf(b[1]));if(!pools.length)return null;const b=pools[0][1];
  let g='';[[-.25,0],[.05,-6],[.32,-2]].forEach(([fx,dy],i)=>{const x=b.x+b.w*(.5+fx),y=b.y+T(dy);const h=T(46+i*8);g+=`<path d="M${n1(x)} ${n1(y)}c${T(-9)} ${n1(-h*.25)} ${T(9)} ${n1(-h*.45)} 0 ${n1(-h*.7)}c${T(-7)} ${n1(-h*.12)} ${T(5)} ${n1(-h*.22)} ${T(2)} ${n1(-h*.3)}" stroke="#FFFFFF" stroke-width="${T(5)}" fill="none" stroke-linecap="round" opacity=".32"/><path d="M${n1(x)} ${n1(y)}c${T(-9)} ${n1(-h*.25)} ${T(9)} ${n1(-h*.45)} 0 ${n1(-h*.7)}" stroke="#FFFFFF" stroke-width="${T(1.6)}" fill="none" stroke-linecap="round" opacity=".55"/>`});return g}},
 // 地上的石頭：亮面、背光面、接地陰影
 rocklight:{fx:1,f:(o,X)=>{const T=X.T;const out=[];X.kids.forEach((e,i)=>{if(out.length>=(o.n||10)*2||X.isDef(i)||X.actor(i))return;const tg=e.tagName.toLowerCase();if(!/^(ellipse|path|circle)$/.test(tg))return;const f=X.fillOf(i);if(!f)return;const c=HSL(f);if(c.s>.2||c.l<.42||c.l>.86)return;
   const b=X.B(i);if(!b||b.h<T(5)||b.w<T(8)||b.w>.2*X.W||b.y+b.h<X.hz+T(4))return;const hx=b.x+b.w*(X.fromR?.64:.36),sx=b.x+b.w*(X.fromR?.32:.68);
   out.push([e,'after',`<ellipse cx="${n1(hx)}" cy="${n1(b.y+b.h*.3)}" rx="${n1(b.w*.2)}" ry="${n1(Math.max(T(1),b.h*.13))}" fill="#FFFFFF" opacity=".5"/><ellipse cx="${n1(sx)}" cy="${n1(b.y+b.h*.7)}" rx="${n1(b.w*.3)}" ry="${n1(b.h*.2)}" fill="#2A1A4A" opacity=".16"/>`]);
   out.push([e,'before',`<ellipse cx="${n1(b.x+b.w/2+(X.fromR?-1:1)*b.w*.08)}" cy="${n1(b.y+b.h-T(1))}" rx="${n1(b.w*.6)}" ry="${n1(Math.max(T(2),b.h*.16))}" fill="#2A1A4A" opacity=".18"/>`])});return out}},
 // 瀑布底下的水霧和亮光、水流的亮線、底下長青苔的石頭
 mist:{fx:1,layer:'preground',f:(o,X)=>{const T=X.T;const falls=fallsOf(X);if(!falls)return null;const b=falls[1];const y=b.y+b.h,g=X.id('a31ms');
  X.addDefs(rad(g,[[0,'#FFFFFF',.7],[.6,'#FFFFFF',.25],[1,'#FFFFFF',0]]));const r=rng(o.seed||4);let s='';for(let x=-.1*X.W;x<1.1*X.W;x+=T(46)){const rr=T(28+r()*18);s+=`<ellipse cx="${n1(x)}" cy="${n1(y-T(2)+r()*T(8))}" rx="${n1(rr*1.4)}" ry="${n1(rr*.55)}" fill="url(#${g})"/>`}
  return s+`<rect x="${n1(-X.W)}" y="${n1(y-T(20))}" width="${n1(X.W*3)}" height="${T(34)}" fill="url(#${g})" opacity=".35"/>`}},
 flowlines:{fx:1,f:(o,X)=>{const T=X.T;const falls=fallsOf(X);if(!falls)return null;const [e,b]=falls;const r=rng(o.seed||6);let d='',d2='';
  for(let x=Math.max(-.1*X.W,b.x)+T(8);x<Math.min(1.1*X.W,b.x+b.w);x+=T(18+r()*14)){const y0=b.y+T(6+r()*20),y1=b.y+b.h-T(10+r()*30);d+=`M${n1(x)} ${n1(y0)}L${n1(x+T(1))} ${n1(y1)}`;if(r()<.45){const ys=y0+(y1-y0)*r();d2+=`M${n1(x)} ${n1(ys)}v${T(14)}`}}
  return [[e,'after',`<path d="${d}" stroke="#FFFFFF" stroke-width="${T(1.6)}" opacity=".32" stroke-linecap="round"/><path d="${d2}" stroke="#FFFFFF" stroke-width="${T(2.6)}" opacity=".7" stroke-linecap="round"/>`]]}},
 mossrocks:{fx:1,layer:'preground',f:(o,X)=>{const T=X.T;const falls=fallsOf(X);if(!falls)return null;const b=falls[1];const y=b.y+b.h+T(o.dy||16);
  return (o.at||[.2,.78]).map((fx,i)=>{const x=fx*X.W,k=X.s*(i%2?.9:1.1);return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${(i%2?-k:k).toFixed(2)} ${k.toFixed(2)})"><ellipse cx="0" cy="0" rx="34" ry="5" fill="#2A1A4A" opacity=".2"/><path d="M-30 0Q-30 -18 -12 -22Q0 -30 14 -20Q30 -18 32 0Z" fill="#8A8AA0"/><path d="M14 -20Q30 -18 32 0H12Q18 -10 14 -20Z" fill="#2A1A4A" opacity=".15"/><path d="M-26 -12Q-18 -24 -4 -24Q6 -28 16 -21Q6 -22 -2 -18Q-14 -18 -26 -12Z" fill="#5FAA4A"/><path d="M-22 -16q6 -6 14 -6" stroke="#FFFFFF" stroke-width="1.6" opacity=".35" fill="none"/><path d="M-18 0q2 -6 6 -8M24 0q0 -5 4 -7" stroke="#4A9A3A" stroke-width="1.6" fill="none"/></g>`}).join('')}},
 // 熱空氣（地平線附近波浪狀、淡淡的一層）
 heat:{fx:1,layer:'ground',f:(o,X)=>{const T=X.T,y0=(o.hy!=null?o.hy*X.H:X.hz),g=X.id('a31ht'+(o.n||''));X.addDefs(lin(g,[[0,'#FFF4D8',0],[.5,'#FFF4D8',.3],[1,'#FFF4D8',0]]));let d='';
  for(let i=0;i<4;i++){const y=y0-T(4)+i*T(8);d+=`M${n1(-.2*X.W)} ${n1(y)}`;for(let x=-.2*X.W;x<1.2*X.W;x+=T(24))d+=`q${T(6)} ${T(-2.4)} ${T(12)} 0q${T(6)} ${T(2.4)} ${T(12)} 0`}
  return `<rect x="${n1(-X.W)}" y="${n1(y0-T(18))}" width="${n1(X.W*3)}" height="${T(40)}" fill="url(#${g})"/><path d="${d}" stroke="#FFFBEE" stroke-width="${T(2.2)}" fill="none" opacity=".26"/>`}},
 // 海浪打上沙灘：白邊、濕沙反光
 shore:{fx:1,layer:'ground',f:(o,X)=>{const T=X.T;const e=X.ground;if(!e)return null;const b=X.bb(e);if(!b)return null;const y=b.y+T(o.dy||2);const r=rng(o.seed||8);let top=`M${n1(-.2*X.W)} ${n1(y)}`;
  for(let x=-.2*X.W;x<1.2*X.W;x+=T(36)){const h=T(2+r()*3);top+=`q${T(9)} ${n1(h)} ${T(18)} 0q${T(9)} ${n1(-h)} ${T(18)} 0`}
  const wet=`${top}L${n1(1.2*X.W)} ${n1(y+T(18))}L${n1(-.2*X.W)} ${n1(y+T(18))}Z`;let sp='';for(let i=0;i<14;i++){const x=(-.05+r()*1.1)*X.W,yy=y+T(5+r()*11);sp+=SPARK(x,yy,T(1.6+r()*2.4))}
  return `<path d="${wet}" fill="#A87A4A" opacity=".2"/><path d="${top}" stroke="#FFFFFF" stroke-width="${T(3)}" fill="none" stroke-linecap="round" opacity=".9"/><path d="${top}" transform="translate(0 ${T(6)})" stroke="#FFFFFF" stroke-width="${T(1.4)}" fill="none" opacity=".45"/><path d="${sp}" fill="#FFFFFF" opacity=".8"/>`}},
 // 樹上停一隻小鳥（最大的綠色物體上面）
 treebird:{fx:1,f:(o,X)=>{const T=X.T;const g=X.groups.find(g=>{const f=g.els.map(e=>X.fillOf(X.kids.indexOf(e))).find(Boolean);if(!f)return false;const c=HSL(f);return c.h>=70&&c.h<=165&&g.b.y<X.hz+T(10)});if(!g)return null;
  const x=g.b.x+g.b.w*(o.fx||.62),y=g.b.y+T(3),k=X.s*(o.k||1);return [[g.els[g.els.length-1],'after',`<g transform="translate(${n1(x)} ${n1(y)}) scale(${k.toFixed(2)})"><ellipse cx="0" cy="-5" rx="6" ry="4.4" fill="${o.c||'#FF8A5A'}"/><circle cx="5" cy="-9" r="3.2" fill="${o.c||'#FF8A5A'}"/><path d="M8 -9l3 1l-3 1z" fill="#FFC84D"/><circle cx="6" cy="-9.6" r=".8" fill="#2A2A3A"/><path d="M-6 -6l-5 -2l1 4z" fill="#E8703A"/><path d="M-1 -1v3M2 -1v3" stroke="#6A4A2A" stroke-width=".9"/></g>`]]}},
 // 四格場景：每一格自己的近景和光（o.p 第幾格、o.kind 用逗號分開）
 panelfx:{fx:1,f:(o,X)=>{const T=X.T;const P=X.panels()[o.p||0];if(!P)return null;const b0=X.bb(P);if(!b0)return null;const b={x:Math.max(b0.x,-.05*X.W),y:Math.max(0,b0.y),w:0,h:0};b.w=Math.min(b0.x+b0.w,1.05*X.W)-b.x;b.h=Math.min(b0.y+b0.h,X.H)-b.y;
  const cid=X.id('a31pc'+(o.p||0));X.addDefs(`<clipPath id="${cid}"><rect x="${n1(b.x)}" y="${n1(b.y)}" width="${n1(b.w)}" height="${n1(b.h)}"/></clipPath>`);const hy=b.y+b.h*(o.hy||.58);const r=rng(17+(o.p||0));let g='';
  String(o.kind||'').split(',').forEach(kd=>{
   if(kd==='heat'){const gid=X.id('a31ph'+(o.p||0));X.addDefs(lin(gid,[[0,'#FFF2D0',0],[.5,'#FFF2D0',.4],[1,'#FFF2D0',0]]));g+=`<rect x="${n1(b.x)}" y="${n1(hy-T(16))}" width="${n1(b.w)}" height="${T(36)}" fill="url(#${gid})"/>`;let d='';for(let i=0;i<3;i++){d+=`M${n1(b.x)} ${n1(hy-T(2)+i*T(8))}`;for(let x=0;x<b.w;x+=T(20))d+=`q${T(5)} ${T(-2)} ${T(10)} 0q${T(5)} ${T(2)} ${T(10)} 0`}g+=`<path d="${d}" stroke="#FFFBEE" stroke-width="${T(2)}" fill="none" opacity=".3"/>`}
   if(kd==='ripples'){let d='';for(let i=0;i<22;i++){const x=b.x+r()*b.w,y=hy+T(14)+r()*(b.y+b.h-hy-T(20)),w=T(6+r()*8);d+=`M${n1(x)} ${n1(y)}q${n1(w)} ${n1(-T(2))} ${n1(w*2)} 0`}g+=`<path d="${d}" stroke="#C08A50" stroke-width="${T(1)}" fill="none" opacity=".42"/>`}
   if(kd==='trees'){let d='';for(let x=b.x-T(10);x<b.x+b.w;x+=T(26+r()*26)){const w=T(12+r()*10),h=T(6+r()*6);d+=`M${n1(x)} ${n1(hy)}v${n1(-h)}M${n1(x-w)} ${n1(hy-h)}q${n1(w)} ${n1(-T(7))} ${n1(w*2)} 0z`}g+=`<path d="${d}" stroke="#7A9A5A" stroke-width="${T(1.6)}" fill="#8AAA6A" opacity=".55"/>`}
   if(kd==='tufts'){let d='';for(let i=0;i<24;i++){const x=b.x+r()*b.w,y=hy+T(10)+r()*(b.y+b.h-hy-T(14)),h=T(4+r()*4);d+=`M${n1(x)} ${n1(y)}q${T(-1)} ${n1(-h*.6)} ${T(-2)} ${n1(-h)}M${n1(x+T(2))} ${n1(y)}q${T(1)} ${n1(-h*.6)} ${T(2.6)} ${n1(-h*.9)}`}g+=`<path d="${d}" stroke="#4A9A3A" stroke-width="${T(1)}" fill="none" stroke-linecap="round" opacity=".5"/>`}
   if(kd==='beams'){const gid=X.id('a31pb'+(o.p||0));X.addDefs(lin(gid,[[0,'#FFF6C8',.42],[1,'#FFF6C8',0]],0,0,0,1));[[.25,10],[.55,16],[.8,8]].forEach(([fx,w])=>{const x=b.x+b.w*fx;g+=`<path d="M${n1(x-T(w*.3))} ${n1(b.y)}L${n1(x+T(w*.3))} ${n1(b.y)}L${n1(x+T(w*2.2)-T(30))} ${n1(b.y+b.h*.9)}L${n1(x-T(w*1.6)-T(30))} ${n1(b.y+b.h*.9)}Z" fill="url(#${gid})"/>`})}
   if(kd==='leaves'){[[b.x,1],[b.x+b.w,-1]].forEach(([x,dir])=>{[[0,0,30,'#2E7A42'],[18,-6,10,'#3E9050'],[34,4,-14,'#2A7040'],[10,24,48,'#348246']].forEach(([dx,dy,a,c])=>{const cx=x+dir*T(dx+14),cy=b.y+T(dy+26);g+=`<g transform="rotate(${dir*a} ${n1(cx)} ${n1(cy)})"><ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${T(12)}" ry="${T(26)}" fill="${c}"/><path d="M${n1(cx)} ${n1(cy-T(24))}V${n1(cy+T(24))}" stroke="#7FC88A" stroke-width="${T(1)}" opacity=".6"/></g>`})})}
   if(kd==='glints'){let d='';for(let i=0;i<16;i++){const x=b.x+r()*b.w,y=hy+r()*(b.y+b.h-hy);d+=SPARK(x,y,T(2+r()*3))}g+=`<path d="${d}" fill="#FFFFFF" opacity=".9"/>`}
   if(kd==='haze'){const gid=X.id('a31pz'+(o.p||0));X.addDefs(lin(gid,[[0,'#E8F4FF',.05],[1,'#E8F4FF',.45]]));g+=`<rect x="${n1(b.x)}" y="${n1(b.y)}" width="${n1(b.w)}" height="${n1(hy-b.y)}" fill="url(#${gid})"/>`}});
  return [[P,'after',`<g clip-path="url(#${cid})">${g}</g>`]]}},
 // 小東西（一般的，會找空地）
 isle:{w:48,h:24,wet:1,f:()=>p_('M-22 0Q-12 -9 0 -10Q12 -9 22 0Z','#E8D8A0')+p_('M-16 -3Q-6 -12 4 -11Q14 -9 18 -2Z','#5FB86A')+s_('M2 -10Q4 -18 1 -24','#8A6A4A',1.4)+p_('M1 -24q-8 -1 -10 4q5 -3 10 -4zM1 -24q8 -2 10 3q-5 -2 -10 -3zM1 -24q-2 -6 -7 -7q4 2 7 7z','#3E9A4A')+s_('M-26 2q6 2 12 0q6 -2 12 0q6 2 12 0q6 -2 12 0',WH,1,OP(.55))},
 wetrock:{w:34,h:18,wet:1,f:()=>p_('M-16 0Q-16 -12 -6 -15Q4 -19 12 -12Q18 -8 16 0Z','#8A8AA0')+p_('M-14 -8Q-8 -16 2 -16Q8 -17 12 -12Q4 -14 -2 -12Q-8 -11 -14 -8Z','#5FAA4A')+s_('M-20 2q5 2 10 0q5 -2 10 0q5 2 10 0q5 -2 10 0',WH,1.2,OP(.7))},
 shellset:{w:40,h:8,flat:1,f:()=>p_('M-16 0q4 -6 8 0z','#FFB8C8')+s_('M-14 -1l2 -3M-12 -1v-4M-10 -1l-2 -3','#E8889A',.5)+p_('M-2 0a3 2.2 0 0 1 6 0z','#FFE6C8')+p_('M10 -1l1.6 -2.6l1.6 2.6l2.6 .2l-2 1.6l.8 2.4l-2.4 -1.4l-2.4 1.4l.8 -2.4l-2 -1.6z','#FF9A6A')+e_(18,-1,2.4,1.4,'#F2D8C8')}
});
// 框景：大一點的版本、大朵柔雲、垂下來的蕨類
Object.assign(SCN31.FR,{
 maple2:{c:'tl',w:170,h:72,k:1.5,f:(o,c)=>SCN31.FR.maple.f(o,c)},
 palm2:{c:'tl',w:180,h:110,k:1.45,f:(o,c)=>SCN31.FR.palm.f(o,c)},
 tallgrass2:{c:'bl',w:90,h:90,k:1.7,over:1,f:(o,c)=>SCN31.FR.tallgrass.f(o,c)},
 clouds2:{c:'bl',w:140,h:50,k:1.7,f:(o,c)=>SCN31.FR.clouds.f(o,c)},
 cloudbig:{c:'tl',w:240,h:80,f:()=>'<g transform="scale(1 .72)">'+p_('M-30 -20H220Q236 10 214 26Q220 52 188 56Q176 80 144 70Q124 96 92 82Q70 104 40 84Q4 96 -10 70Q-40 66 -30 -20Z',WH,OP(.95))+p_('M-20 60Q6 80 40 72Q70 92 92 74Q124 86 144 62Q176 72 188 50Q206 46 210 34Q196 50 170 50Q150 66 120 58Q96 74 70 62Q44 76 18 62Q-6 70 -20 52Z','#DCE8F8',OP(.85))+p_('M10 4Q40 -2 70 12Q100 0 130 14Q160 4 190 18',WH,' stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".7"')+'</g>'},
 fernhang:{c:'tl',w:180,h:130,f:()=>{let g=r_(-10,-6,190,12,'#3E7A3A',5);[[20,110,8],[60,130,-4],[104,100,6],[146,120,-8]].forEach(([x,L,b])=>{g+=s_(`M${x} 0Q${x+b} ${L*.5} ${x+b*2} ${L}`,'#2E7A42',2.2);for(let t=.1;t<.98;t+=.08){const px=x+b*2*t*t+b*2*(1-t)*t,py=L*t;const l=18*(1-t*.6);g+=s_(`M${n1(px)} ${n1(py)}l${n1(-l)} ${n1(l*.45)}M${n1(px)} ${n1(py)}l${n1(l)} ${n1(l*.45)}`,t*10%2<1?'#3E9050':'#2E8040',2.8)}});return g}}
});
/* ---------- 自動找：天空、地面、水、角色、物體、太陽；放小東西、框景 ---------- */
function auto(kids,W,H,T,bb,host,C,night){const N=kids.length;
 const isDef=i=>DEFTAG.test(kids[i].tagName);
 const AC=new Map();const actor=i=>{if(AC.has(i))return AC.get(i);const e=kids[i];const v=!!(e.getAttribute('class')||e.querySelector('[class],animate,animateTransform,animateMotion'));AC.set(i,v);return v};
 const FC=new Map();const fillOf=i=>{if(FC.has(i))return FC.get(i);const e=kids[i];let f=e.getAttribute('fill');
  if((!f||f==='none')&&e.tagName.toLowerCase()==='g'){const c=e.querySelector('[fill]:not([fill="none"])');f=c&&c.getAttribute('fill')}
  if(f&&/^url\(#/.test(f)){const gid=f.slice(5,-1).replace(/["']/g,'');let g=null;try{g=host.querySelector('[id="'+gid+'"]')}catch(_){}const st=g&&g.querySelector('stop');f=st&&(st.getAttribute('stop-color')||(st.getAttribute('style')||'').replace(/.*stop-color:\s*([^;]+).*/,'$1'))}
  const v=HEX(f);FC.set(i,v);return v};
 const B=i=>bb(kids[i]);
 let sky=-1;for(let i=0;i<N;i++){if(isDef(i))continue;const b=B(i);if(b&&b.y<=2&&b.h>=.3*H&&b.w>=.9*W&&!actor(i)){sky=i;break}}
 if(C.skyIdx!=null)sky=C.skyIdx;
 const fulls=[];for(let i=sky+1;i<N;i++){if(isDef(i)||actor(i))continue;const b=B(i);if(b&&b.w>=.9*W&&b.y+b.h>=H-2&&b.y>=.18*H&&b.y<=.93*H)fulls.push(i)}
 const water=[];if(C.water!==false)for(let i=sky+1;i<N;i++){if(isDef(i)||actor(i))continue;const b=B(i);if(!b||b.h<T(5)||b.w<T(20)||b.y+b.h<.3*H)continue;if(/^(path|rect|ellipse|polygon|circle)$/i.test(kids[i].tagName)&&isWaterC(fillOf(i)))water.push(i)}
 const hz=C.hy!=null?C.hy*H:(fulls.length?B(fulls[0]).y:.62*H);
 let ground=null,ga=0;fulls.forEach(i=>{if(water.includes(i))return;const b=B(i);const vw=Math.min(W,b.x+b.w)-Math.max(0,b.x);const a=vw*(Math.min(H,b.y+b.h)-b.y);if(a>ga){ga=a;ground=i}});
 if(C.groundIdx!=null)ground=C.groundIdx;
 // 太陽（或月亮）
 let sun=null,sunS=0;if(!C.noSun)for(let i=0;i<N;i++){if(isDef(i)||i===sky)continue;const b=B(i);if(!b)continue;const cx=b.x+b.w/2,cy=b.y+b.h/2;if(cy>.36*H||b.w<T(12)||b.w>T(170)||b.h<T(12)||cx<.04*W||cx>.96*W)continue;const r=b.w/b.h;if(r<.72||r>1.4)continue;
  const f=fillOf(i);if(!f)continue;const c=HSL(f);if((c.h>=36&&c.h<=64&&c.s>=.5&&c.l>=.55)||(night&&c.l>=.78&&c.h>=30&&c.h<=70)){const sc=b.w*(1-Math.abs(1-r))*(actor(i)&&!/tw/.test(kids[i].getAttribute('class')||'')?.5:1);if(sc>sunS){sunS=sc;sun={x:cx,y:cy}}}}
 // 要打光的物體：站在地上、不會動、大小適中；相鄰又疊在一起的併成一個
 const fullSet=new Set(fulls),waterSet=new Set(water);const ov=(a,b)=>{const ix=Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)),iy=Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));return ix*iy/Math.max(1,Math.min(a.w*a.h,b.w*b.h))};
 const uni=(a,b)=>{const x=Math.min(a.x,b.x),y=Math.min(a.y,b.y);return {x,y,w:Math.max(a.x+a.w,b.x+b.w)-x,h:Math.max(a.y+a.h,b.y+b.h)-y}};
 const cand=[];for(let i=sky+1;i<N;i++){if(isDef(i)||fullSet.has(i)||waterSet.has(i)||actor(i))continue;const b=B(i);if(!b)continue;
  if(b.h<T(16)||b.w<T(10)||b.w>.45*W||b.w*b.h>.12*W*H)continue;if(b.x+b.w<0||b.x>W||b.y>H)continue;if(b.y+b.h<hz-T(4))continue;
  const tg=kids[i].tagName.toLowerCase();const f=fillOf(i);if(tg!=='g'&&!f)continue;if(f){const c=HSL(f);if(tg==='ellipse'&&c.l<.3)continue;if(c.l>.9&&c.s<.3)continue}if(C.noShade&&C.noShade.includes(i))continue;cand.push(i)}
 const groups=[];cand.forEach(i=>{const b=B(i);const g=groups[groups.length-1];if(g&&i-g.last<=2&&ov(g.b,b)>=.25){g.ix.push(i);g.b=uni(g.b,b);g.last=i}else groups.push({ix:[i],b,last:i})});
 const objs=groups.sort((a,b)=>b.b.w*b.b.h-a.b.w*a.b.h).slice(0,C.maxObjs!=null?C.maxObjs:4).sort((a,b)=>a.ix[0]-b.ix[0]).map(g=>g.ix.map(i=>kids[i]));
 // 擋路的東西（放小東西、框景時不要疊上去）
 const obst=[];for(let i=0;i<N;i++){if(isDef(i)||i===sky||fullSet.has(i)||waterSet.has(i))continue;const b=B(i);if(!b||b.w>.55*W||b.w*b.h<T(10)*T(10))continue;const cl=[kids[i].getAttribute('class')||''].concat([...kids[i].querySelectorAll('[class]')].map(e=>e.getAttribute('class'))).filter(Boolean);obst.push({b,act:actor(i),i,drift:cl.length>0&&cl.every(c=>/^rd4(dr|tw)$/.test(c.trim())),edge:b.x<0||b.x+b.w>W})}
 // 這一點最上面是什麼：只看夠大的形狀（水、地面、沙灘、島……），從最上面一層往下找
 const minW=water.length?Math.min(...water):N;const surf=[];if(water.length)for(let i=N-1;i>=minW;i--){if(isDef(i)||actor(i))continue;const tg=kids[i].tagName.toLowerCase();if(!/^(path|rect|ellipse|polygon|circle)$/.test(tg))continue;const b=B(i);if(!b||b.w*b.h<.008*W*H)continue;const f=fillOf(i);if(!f&&!waterSet.has(i))continue;surf.push([kids[i],b,waterSet.has(i)])}
 const wetAt=(x,y)=>{for(const [e,b,w] of surf){if(x<b.x||x>b.x+b.w||y<b.y||y>b.y+b.h)continue;let inn=false;try{inn=e.isPointInFill({x,y})}catch(_){}if(inn)return w?e:null}return null};
 const onLand=(x,y)=>y>hz+T(2);
 const placed=[];
 const hit=(bx,air)=>{for(const o of obst){const a=o.b;const ix=Math.max(0,Math.min(a.x+a.w,bx.x+bx.w)-Math.max(a.x,bx.x)),iy=Math.max(0,Math.min(a.y+a.h,bx.y+bx.h)-Math.max(a.y,bx.y));const ia=ix*iy;if(!ia)continue;
   if(o.act&&ia>.02*Math.min(bx.w*bx.h,a.w*a.h))return true;if(ia>.16*bx.w*bx.h&&ia>.05*a.w*a.h)return true}
  for(const p of placed){if(Math.min(p.x+p.w,bx.x+bx.w)>Math.max(p.x,bx.x)&&Math.min(p.y+p.h,bx.y+bx.h)>Math.max(p.y,bx.y))return true}return false};
 // 題目卡（上方中間）、主角（右下角）那兩塊留空
 const zoneOK=(bx,air)=>{const cx=bx.x+bx.w/2;if(bx.x+bx.w>.8*W&&bx.y+bx.h>.6*H)return false;if(bx.y<.2*H)return false;if(air&&cx>.26*W&&cx<.74*W&&bx.y<.56*H)return false;if(bx.x<-.02*W||bx.x+bx.w>1.02*W)return false;return true};
 const insBefore=(y)=>{for(let i=(ground!=null?ground:(fulls[0]!=null?fulls[0]:sky))+1;i<N;i++){if(isDef(i)||fullSet.has(i)||waterSet.has(i))continue;const b=B(i);if(!b)continue;if(actor(i)&&b.y+b.h>hz&&b.w<.55*W)return kids[i];if(!actor(i)&&b.y+b.h>y+T(2)&&b.w<.55*W)return kids[i]}return null};
 const OFF=[[0,0],[.05,0],[-.05,0],[0,.04],[0,-.04],[.1,0],[-.1,0],[.07,.05],[-.07,.05],[.07,-.04],[-.07,-.04],[.15,0],[-.15,0],[.2,.03],[-.2,.03],[.12,.08],[-.12,.08],[.25,0],[-.25,0]];
 const DBG={det:[],fr:[]};const place=(dt,ctx,put)=>{const [name,fx,fy,o0]=dt;const o=o0||{};const D=SCN31.LIB[name];if(!D){DBG.det.push(name+':?');return}if(D.fx){fxPlace(D,o,ctx,put,name);return}
  const k=(o.k||1)*(D.k||1)*ctx.s;const w=D.w*k,h=D.h*k;const base=[[fx,fy]].concat(o.alt||[]);
  for(const [a0,b0] of base)for(const [da,db] of OFF){const fxx=Math.max(.08,Math.min(.92,a0+da)),x=fxx*W,y=(b0+db)*H;const bxx={x:x-w/2,y:y-h,w,h};let we=null;
   if(D.wet){we=wetAt(x,y-h*.1);if(!we||!wetAt(x-w*.4,y)||!wetAt(x+w*.4,y))continue}
   else if(D.air){if(y>hz-T(4))continue}
   else{if(y<hz+T(5)||y>H-T(3))continue;if(wetAt(x,y)||wetAt(x-w*.45,y)||wetAt(x+w*.45,y)||wetAt(x,y-h*.4))continue;if(!onLand(x,y-T(1))||!onLand(x-w*.4,y-T(1))||!onLand(x+w*.4,y-T(1)))continue}
   if(!zoneOK(bxx,D.air))continue;if(hit(bxx,D.air))continue;
   placed.push(bxx);const fl=o.flip?-1:1;
   const sh=D.air||D.wet||D.flat?'':`<ellipse cx="0" cy="-1" rx="${n1(D.w*.5)}" ry="${n1(Math.max(2.4,D.w*.08))}" fill="#2A1A4A" opacity=".18"/>`;
   const g=`<g transform="translate(${n1(x)} ${n1(y)}) scale(${(fl*k).toFixed(3)} ${k.toFixed(3)})">${sh}${D.f(o,ctx)}</g>`;
   if(D.wet)put(we,'after',g);else if(D.air){const f0=fulls[0]!=null?kids[fulls[0]]:null;if(f0)put(f0,'before',g);else put(null,'end',g)}else{const ref=insBefore(y);if(ref)put(ref,'before',g);else put(null,'end',g)}
   DBG.det.push(name+'@'+n1(x/W*100)/100+','+n1(y/H*100)/100);return}DBG.det.push(name+':skip')};
 // 框景：會擋到角色就往外移，移到角落還擋就不畫
 const frame=(spec,ctx,put)=>{const [nm,cn]=String(spec).split('@');const D=SCN31.FR[nm];if(!D){DBG.fr.push(nm+':?');return}const corner=cn||D.c||'bl';const {W:w0,H:h0,T:TF,s:sf}=ctx;
  if(corner==='band'||D.c==='band'){put(null,'end',D.f(ctx));return}
  const sk=sf*(D.k||1);const lw=(D.w||100)*sk,lh=(D.h||80)*sk;const xs=corner==='tl'||corner==='bl'?(corner==='tl'?[.08,.04,0]:[.22,.18,.14,.1,.06,.02]):(corner==='tr'?[.92,.96,1]:[.84,.88,.92,.95,.98]);
  for(const fxx of xs){const x=fxx*w0;const right=corner==='tr'||corner==='br';const top=corner==='tl'||corner==='tr';
   const bxx=top?{x:right?x-lw:x,y:0,w:lw,h:lh}:{x:x-lw/2,y:h0-lh,w:lw,h:lh};
   let bad=false;for(const o of obst){const a=o.b;if(a.w>.4*W||a.y+a.h<hz-T(10)||o.drift)continue;if(!o.act&&(top||D.over||o.edge||a.w*a.h<T(34)*T(34)))continue;const ix=Math.max(0,Math.min(a.x+a.w,bxx.x+bxx.w)-Math.max(a.x,bxx.x)),iy=Math.max(0,Math.min(a.y+a.h,bxx.y+bxx.h)-Math.max(a.y,bxx.y));if(ix*iy>(o.act?.1:.3)*a.w*a.h){bad=true;break}}
   if(bad)continue;const sx=right?-sk:sk;const ty=top?0:h0+TF(2);
   put(null,'end',`<g transform="translate(${n1(x)} ${n1(ty)}) scale(${sx.toFixed(3)} ${sk.toFixed(3)})">${D.f(ctx.o||{},ctx)}</g>`);DBG.fr.push(nm+'@'+fxx);return}DBG.fr.push(nm+':skip')};
 // 角色：有眨眼睛（blink）或走路的 class；霧、光束都要放在第一個角色前面（角色顏色不會變淡）
 const isChar=i=>{const e=kids[i];const c=e.getAttribute('class')||'';return /blink|a30x(wk|bf)|walk/i.test(c)||!!e.querySelector('[class*="link"],[class*="a30xwk"],[class*="walk"]')};
 let fc=-1;for(let i=sky+1;i<N;i++){if(isDef(i))continue;if(isChar(i)){const b=B(i);if(b&&b.w<.5*W){fc=i;break}}}
 let firstActor=fc>=0?kids[fc]:null;if(!firstActor)for(let i=sky+1;i<N;i++){if(isDef(i)||!actor(i))continue;const b=B(i);if(b&&b.w<.25*W&&b.y+b.h>hz-T(10)){firstActor=kids[i];break}}
 // 空氣感蓋到哪：第一個「整片地面」、第一片「整片的水」（海、湖）、第一個角色，哪個先畫就在它前面；水的話蓋到水面
 let hzRef=fulls.length?fulls[0]:-1,hzBottom=hz;const fw=water.find(i=>{const b=B(i);return b&&b.w>=.9*W&&b.y>.22*H});if(fw!=null&&(hzRef<0||fw<hzRef)){hzRef=fw;hzBottom=B(fw).y}
 if(fc>=0&&(hzRef<0||fc<hzRef))hzRef=fc;const fullsFirst=hzRef>=0?kids[hzRef]:null;
 // 整片的效果（LIB 裡 fx:1）：自己畫在絕對座標，放在指定的層（sky 天空後面／back 地面前面／preground 地面那一塊前面／ground 地面上／char 第一個角色前面／end 最上面）
 const HC=host.getScreenCTM();const inEl=(el,x,y)=>{try{const m=el.getScreenCTM();if(!m||!HC)return false;const M=m.inverse().multiply(HC);return el.isPointInFill({x:M.a*x+M.c*y+M.e,y:M.b*x+M.d*y+M.f})}catch(e){return false}};
 const panels=()=>kids.filter((e,i)=>{if(isDef(i)||e.tagName.toLowerCase()!=='g'||/a27/.test(e.getAttribute('class')||''))return false;const b=B(i);return b&&b.h>=.4*H&&b.w>=.15*W});
 const fxPlace=(D,o,ctx,put,name)=>{if(ctx.lite&&!D.lite){DBG.det.push(name+':lite');return}
  const X=Object.assign({},ctx,{kids,bb,B,isDef,actor,isChar,fillOf,wetAt,hz,inEl,panels,host,groups:groups.map(g=>({b:g.b,els:g.ix.map(i=>kids[i])})),
   sky:sky>=0?kids[sky]:null,ground:ground!=null?kids[ground]:null,water:water.map(i=>kids[i]),fullsFirst,firstActor});
  let r=null;const t0=performance.now();try{r=D.f(o,X)}catch(e){console.log('scn31 fx',name,e)}name+='('+n1(performance.now()-t0)+')';if(!r||(Array.isArray(r)&&!r.length)){DBG.det.push(name+':none');return}
  if(Array.isArray(r)){r.forEach(([ref,how,str])=>put(ref,how,str));DBG.det.push(name+':fx');return}
  const L=o.layer||D.layer||'char',gEl=X.ground,first=kids.find((e,i)=>!isDef(i));
  if(L==='sky'){if(X.sky)put(X.sky,'after',r);else put(first,'before',r)}
  else if(L==='back'||(L==='preground'&&!gEl)||(L==='ground'&&!gEl)){const f=fullsFirst||firstActor;if(f)put(f,'before',r);else put(null,'end',r)}
  else if(L==='preground')put(gEl,'before',r);else if(L==='ground')put(gEl,'after',r);
  else if(L==='char'){if(firstActor)put(firstActor,'before',r);else put(null,'end',r)}else put(null,'end',r);DBG.det.push(name+':fx')};
 DBG.info={N,sky,hz:n1(hz/H*100)/100,ground,water:water.length,objs:objs.length,sun:sun?[n1(sun.x/W*100)/100,n1(sun.y/H*100)/100]:null,fulls:fulls.slice(0,4)};
 return {DBG,wetAt,firstActor,hzBottom,sky:sky>=0?kids[sky]:null,horizon:hz,water:water.map(i=>kids[i]),ground:ground!=null?kids[ground]:null,fullsFirst,sun,objs,place,frame,actor,kids}}
/* ================= 樣張 1：第十季 market56 亞洲市集 ================= */
// 最上層：1 天空、2～4 太陽、5～8 雲、9 遠山、10～11 燈籠串、13 地面、14～73 地上的小點、74～81 燈籠、82～85／95～96 攤位、86～94 地上的線、97～104 箱子和小東西、105～107 走路的動物、124 蝴蝶
const FAB=(T,x,y,w,h,c1,c2,idp)=>{// 一塊有皺褶的布（上緣固定、下緣波浪）
 const n=Math.max(3,Math.round(w/T(9)));let d=`M${n1(x)} ${n1(y)} H${n1(x+w)} V${n1(y+h)}`;for(let i=n;i>0;i--){const xa=x+w*i/n,xb=x+w*(i-1)/n;d+=` Q${n1((xa+xb)/2)} ${n1(y+h+T(6))} ${n1(xb)} ${n1(y+h)}`}d+='Z';
 let folds='';for(let i=1;i<n;i++){const xf=x+w*i/n;folds+=`<path d="M${n1(xf)} ${n1(y+T(2))} Q${n1(xf+T(2))} ${n1(y+h*.5)} ${n1(xf-T(1))} ${n1(y+h+T(2))}" stroke="${c2}" stroke-width="${T(2.2)}" opacity=".45" fill="none" stroke-linecap="round"/><path d="M${n1(xf+T(3))} ${n1(y+T(2))} Q${n1(xf+T(5))} ${n1(y+h*.5)} ${n1(xf+T(2))} ${n1(y+h)}" stroke="#FFFFFF" stroke-width="${T(1.4)}" opacity=".35" fill="none" stroke-linecap="round"/>`}
 return `<path d="${d}" fill="${c1}"/>${folds}`};
SCN31.CFG.market56={n:126,sky:1,horizon:13,light:{idx:2,from:'tr',warm:'#FFE6A8'},glowR:260,
 far:{after:9,silAfter:9,sil:'asia',silC:'#A6B6D6',silA:.6,color:'#DCEBFF',a0:.5,a1:.04,top:0,seed:56},
 ground:{idx:13,tex:null,persp:{tw:72,a:.2,dJ:3.4,dMax:5,tint:.08,seed:56}},
 objs:[82,83,84,85,95,96],shadows:[97,98,99,100],shadowDy:2,   // 箱子只要接地陰影（少畫幾個遮罩）
 beams:{after:96,n:3,a:.3,spread:9},
 near:{before:105,fy:.82,a:.1},
 details:[
  // 左邊：疊起來的水果箱、箱子上睡覺的小貓
  {at:104,f:({W,H,T,s})=>{const x=.215*W,y=.80*H;const box=(bx,by,c)=>`<rect x="${n1(bx)}" y="${n1(by)}" width="${T(30)}" height="${T(18)}" rx="${T(2)}" fill="#C8925A"/><rect x="${n1(bx)}" y="${n1(by)}" width="${T(30)}" height="${T(4)}" fill="#E8B880"/><path d="M${n1(bx+T(3))} ${n1(by+T(10))} H${n1(bx+T(27))}" stroke="#A87444" stroke-width="${T(1)}"/>${[6,14,22].map(dx=>`<circle cx="${n1(bx+T(dx))}" cy="${n1(by-T(2))}" r="${T(4)}" fill="${c}"/><circle cx="${n1(bx+T(dx-1.2))}" cy="${n1(by-T(3.2))}" r="${T(1.2)}" fill="#FFFFFF" opacity=".6"/>`).join('')}`;
   return `<ellipse cx="${n1(x+T(28))}" cy="${n1(y+T(19))}" rx="${T(36)}" ry="${T(5)}" fill="#2A1A4A" opacity=".18"/>${box(x,y,'#FF8A3A')}${box(x+T(28),y,'#FFD24D')}${box(x+T(14),y-T(18),'#9FDB6A')}
    <g transform="translate(${n1(x+T(22))} ${n1(y-T(26))})"><ellipse cx="0" cy="${T(2)}" rx="${T(12)}" ry="${T(6)}" fill="#F2B880"/><circle cx="${T(-9)}" cy="${T(-1)}" r="${T(5.4)}" fill="#F2B880"/><path d="M${T(-13)} ${T(-4)} L${T(-12)} ${T(-10)} L${T(-9)} ${T(-6)}Z M${T(-8)} ${T(-6)} L${T(-5)} ${T(-10)} L${T(-5)} ${T(-4)}Z" fill="#F2B880"/><path d="M${T(-11)} ${T(-1)} q${T(1)} ${T(1)} ${T(2)} 0 M${T(-7.6)} ${T(-1)} q${T(1)} ${T(1)} ${T(2)} 0" stroke="#7A4A2A" stroke-width="${T(.8)}" fill="none" stroke-linecap="round"/><path d="M${T(10)} ${T(3)} q${T(6)} ${T(1)} ${T(5)} ${T(-5)}" stroke="#F2B880" stroke-width="${T(3)}" fill="none" stroke-linecap="round"/><path d="M${T(-2)} ${T(-3)} q${T(5)} ${T(-2)} ${T(9)} 0" stroke="#FFFFFF" stroke-width="${T(1.2)}" opacity=".5" fill="none"/><path d="M${T(-2)} ${T(-16)} h${T(4)} l${T(-4)} ${T(4)} h${T(4)} M${T(4)} ${T(-22)} h${T(3)} l${T(-3)} ${T(3)} h${T(3)}" stroke="#8A7AC8" stroke-width="${T(.9)}" fill="none" opacity=".8" stroke-linejoin="round"/></g>`}},
  // 黃色攤位前面的小黑板立牌（用粉筆畫水果，不寫字、不寫價錢）
  {at:104,f:({W,H,T})=>{const x=.60*W,y=.69*H;return `<ellipse cx="${n1(x)}" cy="${n1(y+T(1))}" rx="${T(16)}" ry="${T(3)}" fill="#2A1A4A" opacity=".18"/><path d="M${n1(x-T(12))} ${n1(y)} L${n1(x-T(6))} ${n1(y-T(30))} M${n1(x+T(12))} ${n1(y)} L${n1(x+T(6))} ${n1(y-T(30))}" stroke="#8A5428" stroke-width="${T(2.4)}" stroke-linecap="round"/>
   <path d="M${n1(x-T(13))} ${n1(y-T(28))} L${n1(x+T(13))} ${n1(y-T(28))} L${n1(x+T(11))} ${n1(y-T(4))} L${n1(x-T(11))} ${n1(y-T(4))}Z" fill="#C8925A"/><path d="M${n1(x-T(11))} ${n1(y-T(26))} L${n1(x+T(11))} ${n1(y-T(26))} L${n1(x+T(9.4))} ${n1(y-T(6))} L${n1(x-T(9.4))} ${n1(y-T(6))}Z" fill="#3E5A54"/>
   <circle cx="${n1(x-T(4))}" cy="${n1(y-T(17))}" r="${T(4)}" fill="none" stroke="#FF9AA8" stroke-width="${T(1.2)}"/><path d="M${n1(x-T(4))} ${n1(y-T(21))} q${T(2)} ${T(-3)} ${T(4)} ${T(-2)}" stroke="#9FDB8A" stroke-width="${T(1.2)}" fill="none" stroke-linecap="round"/>
   <path d="M${n1(x+T(2))} ${n1(y-T(12))} q${T(3)} ${T(-6)} ${T(7)} ${T(-8)} q${T(-1)} ${T(5)} ${T(-7)} ${T(8)}Z" fill="none" stroke="#FFE27A" stroke-width="${T(1.1)}" stroke-linejoin="round"/><path d="M${n1(x-T(8))} ${n1(y-T(9))} h${T(15)}" stroke="#FFFFFF" stroke-width="${T(.9)}" opacity=".6" stroke-dasharray="${T(2)} ${T(1.6)}"/>
   <path d="M${n1(x-T(10))} ${n1(y-T(25))} L${n1(x-T(3))} ${n1(y-T(25))}" stroke="#FFFFFF" stroke-width="${T(1)}" opacity=".18"/>`}},
  // 紫色攤位右邊：疊起來的竹籃（籃子的編織紋）
  {at:104,f:({W,H,T})=>{const x=.385*W,y=.665*H;const bk=(bx,by,w,h)=>`<path d="M${n1(bx-w/2)} ${n1(by-h)} H${n1(bx+w/2)} L${n1(bx+w*.4)} ${n1(by)} H${n1(bx-w*.4)}Z" fill="#D8A868"/>${[.3,.6].map(f=>`<path d="M${n1(bx-w*(.5-.1*f))} ${n1(by-h+h*f)} H${n1(bx+w*(.5-.1*f))}" stroke="#A87444" stroke-width="${T(1)}" opacity=".7"/>`).join('')}${[-.25,0,.25].map(f=>`<path d="M${n1(bx+w*f)} ${n1(by-h)} L${n1(bx+w*f*.8)} ${n1(by)}" stroke="#A87444" stroke-width="${T(.8)}" opacity=".5"/>`).join('')}<rect x="${n1(bx-w/2-T(1))}" y="${n1(by-h-T(2))}" width="${n1(w+T(2))}" height="${T(3)}" rx="${T(1.4)}" fill="#E8BC80"/>`;
   return `<ellipse cx="${n1(x+T(6))}" cy="${n1(y+T(1))}" rx="${T(24)}" ry="${T(3.5)}" fill="#2A1A4A" opacity=".18"/>${bk(x,y,T(24),T(12))}${bk(x+T(18),y+T(1),T(18),T(10))}${bk(x+T(3),y-T(12),T(20),T(10))}
    <circle cx="${n1(x-T(2))}" cy="${n1(y-T(23))}" r="${T(3.4)}" fill="#E8A040"/><circle cx="${n1(x+T(5))}" cy="${n1(y-T(23.5))}" r="${T(3.4)}" fill="#F2C060"/><circle cx="${n1(x+T(1.5))}" cy="${n1(y-T(26))}" r="${T(3)}" fill="#D89038"/><circle cx="${n1(x-T(3))}" cy="${n1(y-T(24.5))}" r="${T(1)}" fill="#FFFFFF" opacity=".5"/>`}},
  // 右邊：小板凳、盆栽
  {at:104,f:({W,H,T})=>{const x=.74*W,y=.70*H;return `<ellipse cx="${n1(x+T(18))}" cy="${n1(y+T(14))}" rx="${T(26)}" ry="${T(4)}" fill="#2A1A4A" opacity=".16"/><rect x="${n1(x)}" y="${n1(y)}" width="${T(36)}" height="${T(5)}" rx="${T(2)}" fill="#B8763A"/><rect x="${n1(x+T(3))}" y="${n1(y+T(5))}" width="${T(4)}" height="${T(10)}" fill="#8A5428"/><rect x="${n1(x+T(29))}" y="${n1(y+T(5))}" width="${T(4)}" height="${T(10)}" fill="#8A5428"/>
   <path d="M${n1(x+T(44))} ${n1(y+T(14))} l${T(3)} ${T(-14)} h${T(16)} l${T(3)} ${T(14)}Z" fill="#E8705A"/><rect x="${n1(x+T(45))} " y="${n1(y-T(2))}" width="${T(20)}" height="${T(4)}" rx="${T(1.4)}" fill="#F28A72"/>${[[50,-10,-30],[55,-14,0],[60,-10,30]].map(([dx,dy,a])=>`<ellipse cx="${n1(x+T(dx))}" cy="${n1(y+T(dy))}" rx="${T(4)}" ry="${T(9)}" fill="#5FB86A" transform="rotate(${a} ${n1(x+T(dx))} ${n1(y+T(dy))})"/>`).join('')}`}}],
 frame:[
  // 頭上的布棚邊（像站在攤位棚子下面往外看）：紅白條紋、有皺褶
  ({W,H,T,id,addDefs})=>{addDefs(lin(id('a31aw1'),[[0,'#C8384A'],[.5,'#F2606A'],[1,'#C8384A']],0,0,1,0)+lin(id('a31aw2'),[[0,'#E8D8C8'],[.5,'#FFFBF2'],[1,'#E8D8C8']],0,0,1,0));
   const sw=T(44);let g='';let i=0;for(let x=-W*.5;x<W*1.5;x+=sw,i++){const f=i%2?`url(#${id('a31aw2')})`:`url(#${id('a31aw1')})`;g+=`<path d="M${n1(x)} ${n1(-T(4))} H${n1(x+sw)} V${n1(T(20))} Q${n1(x+sw/2)} ${n1(T(34))} ${n1(x)} ${n1(T(20))}Z" fill="${f}"/>`}
   return `<g>${g}<path d="M${n1(-W*.5)} ${n1(T(20))} H${n1(W*1.5)}" stroke="#8A2A3A" stroke-width="${T(1.4)}" opacity=".35"/><rect x="${n1(-W*.5)}" y="${n1(-T(4))}" width="${n1(W*2)}" height="${T(8)}" fill="#7A2030" opacity=".35"/></g>`}],
 fr:['pot@bl']};

/* ================= 樣張 2：第九季 river53 高山、河流和湖泊 ================= */
// 最上層：1 天空、2 遠方小鳥、3～4 雲、5～19 三座山、21 草地、22～23 河、24～25 湖、26～50 五棵樹（影子、樹幹、三層葉子）、51～56 花叢、57 前景（小船等）
const BRANCH=(T,x,y,dir,c1,c2)=>{let g=`<path d="M${n1(x)} ${n1(y)} q${n1(dir*T(60))} ${T(30)} ${n1(dir*T(150))} ${T(46)}" stroke="#7A5A3A" stroke-width="${T(6)}" fill="none" stroke-linecap="round"/>`;
 [[30,12,-30],[60,22,-10],[90,30,10],[120,38,25],[145,44,40],[45,26,40],[100,42,55]].forEach(([d,dy,a],i)=>{const cx=x+dir*T(d),cy=y+T(dy);g+=`<ellipse cx="${n1(cx)}" cy="${n1(cy+T(8))}" rx="${T(9)}" ry="${T(17)}" fill="${i%2?c1:c2}" transform="rotate(${dir*a} ${n1(cx)} ${n1(cy+T(8))})"/><path d="M${n1(cx)} ${n1(cy-T(6))} V${n1(cy+T(20))}" stroke="#FFFFFF" stroke-width="${T(.8)}" opacity=".3" transform="rotate(${dir*a} ${n1(cx)} ${n1(cy+T(8))})"/>`});return g};
SCN31.CFG.river53={n:58,alt:{56:{shift:[[5,-1]]}},water:[22,24],sky:1,horizon:21,light:{fx:.14,fy:.1,from:'tl',warm:'#FFF0C0'},glowR:280,
 far:{after:19,silAfter:4,sil:'ridge',silC:'#C8D6EE',silA:.8,color:'#E2EEFF',a0:.5,a1:.02,top:.05,seed:53},
 ground:{idx:21,tex:null,tufts:{n:220,seed:53,avoid:[22,24],c:['#3A9446','#B4ECA0']}},
 objs:[[6,7,8,9],[11,12,13,14],[16,17,18,19],[28,29,30],[33,34,35],[38,39,40],[43,44,45],[48,49,50],[52]],shadowDy:0,
 beams:{after:50,n:4,a:.16,spread:9},
 near:{before:51,fy:.84,a:.1},
 details:[
  // 遠方山腳的小木屋和炊煙
  {at:19,f:({W,H,T,horizon})=>{const x=.70*W,y=horizon-T(2);return `<g opacity=".8"><rect x="${n1(x)}" y="${n1(y-T(12))}" width="${T(18)}" height="${T(12)}" fill="#C89A70"/><path d="M${n1(x-T(3))} ${n1(y-T(12))} L${n1(x+T(9))} ${n1(y-T(21))} L${n1(x+T(21))} ${n1(y-T(12))}Z" fill="#B85A4A"/><rect x="${n1(x+T(7))}" y="${n1(y-T(7))}" width="${T(4)}" height="${T(7)}" fill="#7A5A3A"/><rect x="${n1(x+T(13))}" y="${n1(y-T(23))}" width="${T(3)}" height="${T(6)}" fill="#8A6A5A"/>
    <path d="M${n1(x+T(14.5))} ${n1(y-T(24))} q${T(-4)} ${T(-6)} ${T(1)} ${T(-11)} q${T(5)} ${T(-5)} ${T(1)} ${T(-11)}" stroke="#FFFFFF" stroke-width="${T(2)}" fill="none" opacity=".6" stroke-linecap="round"/></g>`}},
  // 湖邊的小木頭碼頭、釣竿、小水桶（湖的右邊）
  {at:25,anchor:24,f:({anc,T})=>{if(!anc)return '';const x=anc.x+anc.w*.7,y=anc.y+anc.h*.35;return `<ellipse cx="${n1(x+T(20))}" cy="${n1(y+T(12))}" rx="${T(34)}" ry="${T(4)}" fill="#2A3A6A" opacity=".18"/><rect x="${n1(x)}" y="${n1(y)}" width="${T(46)}" height="${T(7)}" rx="${T(1.5)}" fill="#B8864A"/>${[0,1,2,3,4].map(i=>`<path d="M${n1(x+T(2+i*9))} ${n1(y+T(1))} V${n1(y+T(6))}" stroke="#8A5A2A" stroke-width="${T(.8)}" opacity=".6"/>`).join('')}<rect x="${n1(x+T(4))}" y="${n1(y+T(6))}" width="${T(3)}" height="${T(10)}" fill="#7A4A22"/><rect x="${n1(x+T(38))}" y="${n1(y+T(6))}" width="${T(3)}" height="${T(10)}" fill="#7A4A22"/>
    <path d="M${n1(x+T(30))} ${n1(y)} L${n1(x+T(6))} ${n1(y-T(30))}" stroke="#8A6A4A" stroke-width="${T(1.4)}" stroke-linecap="round"/><path d="M${n1(x+T(6))} ${n1(y-T(30))} Q${n1(x-T(6))} ${n1(y-T(14))} ${n1(x-T(8))} ${n1(y+T(12))}" stroke="#FFFFFF" stroke-width="${T(.6)}" fill="none" opacity=".8"/><circle cx="${n1(x-T(8))}" cy="${n1(y+T(12))}" r="${T(1.6)}" fill="#FF6A6A"/>
    <path d="M${n1(x+T(34))} ${n1(y-T(10))} h${T(9)} l${T(-1)} ${T(10)} h${T(-7)}Z" fill="#7FB8E8"/><path d="M${n1(x+T(34))} ${n1(y-T(10))} q${T(4.5)} ${T(-6)} ${T(9)} 0" stroke="#5A7AA8" stroke-width="${T(.8)}" fill="none"/>`}},
  // 樹上的小鳥屋（右邊第 3 棵樹）
  {at:40,anchor:37,f:({anc,T})=>{if(!anc)return '';const x=anc.x+anc.w/2,y=anc.y-T(8);return `<rect x="${n1(x-T(6))}" y="${n1(y-T(8))}" width="${T(12)}" height="${T(11)}" fill="#E8A86A"/><path d="M${n1(x-T(8))} ${n1(y-T(8))} L${n1(x)} ${n1(y-T(15))} L${n1(x+T(8))} ${n1(y-T(8))}Z" fill="#C8584A"/><circle cx="${n1(x)}" cy="${n1(y-T(3))}" r="${T(2.2)}" fill="#5A3A2A"/>`}},
  // 野餐墊（有皺褶的布）＋籃子（花叢左上方、河和石頭中間的草地）
  {at:50,anchor:52,f:({anc,T,W,H,wet})=>{if(!anc)return '';const cand=[[anc.x-T(84),anc.y-T(32)],[anc.x+anc.w+T(8),anc.y-T(12)],[anc.x-T(20),anc.y-T(62)],[anc.x+T(10),anc.y-T(100)]];
   const dry=([x,y])=>![[0,0],[64,0],[64,18],[0,18],[32,9]].some(([dx,dy])=>wet(x+T(dx),y+T(dy)));const pick=cand.find(dry);if(!pick)return '';const [x,y]=pick;
   return `<ellipse cx="${n1(x+T(30))}" cy="${n1(y+T(16))}" rx="${T(38)}" ry="${T(5)}" fill="#2A3A2A" opacity=".16"/><path d="M${n1(x)} ${n1(y)} L${n1(x+T(56))} ${n1(y-T(4))} L${n1(x+T(64))} ${n1(y+T(14))} L${n1(x+T(4))} ${n1(y+T(18))}Z" fill="#FF8FA8"/>
    <path d="M${n1(x+T(14))} ${n1(y-T(1))} L${n1(x+T(18))} ${n1(y+T(17))} M${n1(x+T(28))} ${n1(y-T(2))} L${n1(x+T(33))} ${n1(y+T(16))} M${n1(x+T(42))} ${n1(y-T(3))} L${n1(x+T(48))} ${n1(y+T(15))} M${n1(x+T(2))} ${n1(y+T(6))} L${n1(x+T(59))} ${n1(y+T(2))} M${n1(x+T(3))} ${n1(y+T(12))} L${n1(x+T(62))} ${n1(y+T(8))}" stroke="#FFFFFF" stroke-width="${T(1.6)}" opacity=".7"/>
    <path d="M${n1(x+T(20))} ${n1(y+T(4))} q${T(8)} ${T(3)} ${T(14)} ${T(-1)}" stroke="#D8607A" stroke-width="${T(1.6)}" fill="none" opacity=".7"/><path d="M${n1(x+T(34))} ${n1(y+T(10))} q${T(8)} ${T(3)} ${T(14)} ${T(-1)}" stroke="#D8607A" stroke-width="${T(1.4)}" fill="none" opacity=".6"/>
    <path d="M${n1(x+T(40))} ${n1(y+T(2))} h${T(16)} l${T(-2)} ${T(9)} h${T(-12)}Z" fill="#C8925A"/><path d="M${n1(x+T(42))} ${n1(y+T(2))} q${T(6)} ${T(-9)} ${T(12)} 0" stroke="#A87444" stroke-width="${T(1.4)}" fill="none"/><circle cx="${n1(x+T(46))}" cy="${n1(y)}" r="${T(2.4)}" fill="#FF5A5A"/><circle cx="${n1(x+T(51))}" cy="${n1(y)}" r="${T(2.2)}" fill="#9FDB6A"/>`}},
  // 河上的踏腳石
  {at:23,anchor:22,f:({anc,T})=>{if(!anc)return '';const x=anc.x+anc.w*.52,y=anc.y+anc.h*.42;return [[0,0],[T(10),T(-4)],[T(20),T(-8)]].map(([dx,dy])=>`<ellipse cx="${n1(x+dx)}" cy="${n1(y+dy+T(1))}" rx="${T(5)}" ry="${T(2.6)}" fill="#3A5A8A" opacity=".3"/><ellipse cx="${n1(x+dx)}" cy="${n1(y+dy)}" rx="${T(5)}" ry="${T(2.6)}" fill="#B8B4C8"/><ellipse cx="${n1(x+dx-T(1))}" cy="${n1(y+dy-T(.8))}" rx="${T(2.4)}" ry="${T(1)}" fill="#FFFFFF" opacity=".55"/>`).join('')}},
  // 水面的反光線
  {at:25,anchor:24,f:({anc,T})=>{if(!anc)return '';let g='';[[.2,.35,30],[.45,.55,44],[.3,.7,26],[.62,.3,22]].forEach(([fx,fy,w])=>{const x=anc.x+anc.w*fx,y=anc.y+anc.h*fy;g+=`<path d="M${n1(x)} ${n1(y)} h${T(w)}" stroke="#FFFFFF" stroke-width="${T(1.6)}" opacity=".5" stroke-linecap="round"/>`});return g}}],
 frame:[
  // 左上角、右上角伸進來的樹枝（近景比較深、比較大）
  ({W,H,T})=>`<g>${BRANCH(T,.08*W,-T(6),1,'#2E7A42','#3E9050')}</g><g>${BRANCH(T,.93*W,-T(10),-1,'#357F46','#2A7040')}</g>`],
 fr:['reeds@bl']};


/* ================= 第九、十季其他場景（auto:1）=================
 * 每張只寫：地面筆觸 tex、遠景剪影 sil、生活小東西 det（跟那一章主題有關，每章不同一組）、前景框景 fr。其他（天空、地面、地平線、水、太陽、要打光的物體、會動的角色）自動找。
 * det：[名字, fx, fy, {alt:[[fx,fy]…], k:大小倍數, flip:1}]；fx、fy 是想放的位置（畫面寬高的比例，fy＝東西的底），放不下（擋到角色、在水上、題目卡／主角那一角）會在附近自動找空地，找不到就不放。 */
Object.assign(SCN31.LIB,{
 sail:{w:36,h:42,wet:1,f:o=>p_('M-16 -5H16L11 0H-11Z',o.c||'#C8503A')+s_('M0 -5V-38','#6A4A2A',1.4)+p_('M1 -36L16 -9H1Z',WH)+p_('M-1 -30L-12 -9H-1Z','#FFE6C8')+p_('M1 -36L16 -9H9Z','#2A1A4A',OP(.08))+s_('M-18 2q5 2 10 0q5 -2 10 0q5 2 10 0',WH,1,OP(.55))},
 stonelamp:{w:22,h:36,f:()=>c_(0,-20,9,'#FFE6A0',OP(.22))+r_(-8,-4,16,4,'#A8A4B8',1)+r_(-3,-16,6,12,'#B4B0C4')+r_(-6.5,-24,13,8,'#C4C0D4',1)+r_(-3,-22,6,4,'#FFE6A0')+p_('M-11 -24L0 -32L11 -24Z','#9A96A8')+c_(0,-33,1.6,'#9A96A8')+r_(1,-16,2,12,'#2A1A4A',0,OP(.12))},
 woodpile:{w:40,h:24,f:()=>r_(-18,-8,36,8,'#9A6A3A',4)+r_(-14,-16,28,8,'#A8743E',4)+r_(-9,-24,18,8,'#9A6A3A',4)+[[-14,-4],[-4,-4],[6,-4],[16,-4],[-9,-12],[1,-12],[11,-12],[-4,-20],[6,-20]].map(([x,y])=>c_(x,y,3.6,'#E8C08A')+c_(x,y,1.6,'#C89A60')).join('')},
 cactuspot:{w:20,h:32,f:()=>r_(-3,-28,6,18,'#4A9A4A',3)+s_('M-3 -18h-4v-6M3 -16h4v-7','#4A9A4A',3)+r_(-1,-27,1.6,15,WH,.8,OP(.3))+c_(0,-29,2,'#FF6A8A')+p_('M-7 -10h14l-2 10h-10z','#D8704A')+p_('M3 -10h4l-2 10h-3z','#2A1A4A',OP(.12))}
});
const NIGHTC=['#24406A','#5A7AB0'],SAVC=['#7A8A3A','#E8E0A0'],DARKG=['#1E5A34','#6AAA6A'];
Object.assign(SCN31.CFG,{
 // 第 51 章 天空
 sky51:{auto:1,light:{fx:.93,fy:.1,from:'tr'},det:[['sunring',0,0],['glints',0,0,{n:20}],['waves',0,0,{n:10}],['isle',.62,.62,{k:.7,alt:[[.3,.62],[.5,.6]]}],['sail',.36,.66,{k:.5,alt:[[.7,.68]]}],['wisp',.2,.3],['wisp',.8,.46,{flip:1,k:.8}],['wisp',.5,.5,{k:.55}],['plane',.18,.38,{k:1.3,alt:[[.8,.3]]}],['kite',.84,.4,{alt:[[.9,.4],[.76,.4]]}],['kite',.3,.4,{c:'#7FC8F0',t:'#E8A040',k:.85,alt:[[.08,.4]]}],['birds',.76,.26]],fr:['cloudbig@tl','clouds2@bl']},
 sky51out:{auto:1,tex:'flowers',sil:'hills',fr:['cloudbig@tr'],det:[['windsock',.72,.84],['telescope',.3,.9,{alt:[[.5,.92]]}],['vane',.58,.8]],fr:['tallgrass@bl']},
 sky51rise:{auto:1,det:[['sunring',0,0],['wisp',.3,.5,{k:.7}],['plane',.18,.42],['plane',.82,.5,{flip:1,k:.8}],['birds',.2,.3]],fr:['cloudbig@tl','clouds2@bl']},
 sky51earth:{auto:1,night:1,hy:.96,haze:false,det:[['satellite',.18,.36],['comet',.8,.3,{alt:[[.82,.46]]}],['rocket',.14,.78]]},
 sky51night:{auto:1,water:false,tex:'grass',texC:NIGHTC,texN:120,det:[['telescope',.3,.9],['lamp',.62,.9,{k:.8}]],fr:['pine@tl']},
 // 第 52 章 地圖
 map52:{auto:1,hy:.98,sheen:1,det:[['boardshadow',0,0],['mapsea',0,0,{n:20,boat:1}],['compass',.13,.42,{k:1.8,alt:[[.87,.42],[.12,.36]]}],['plane',.84,.26,{k:1.3}],['birds',.24,.24]],fr:['cloudbig@tl','cloudbig@tr']},
 map52out:{auto:1,det:[['boardshadow',0,0],['plane',.82,.46,{alt:[[.86,.32],[.2,.3]]}],['compass',.14,.5,{k:1.4}]],fr:['clouds2@bl','cloudbig@tr']},
 map52sea:{auto:1,fr:['cloudbig@tr'],det:[['glints',0,0,{n:22}],['waves',0,0,{n:16}],['paperboat',.3,.8,{k:1.4}],['buoy',.66,.72,{k:1.3}],['bottle',.5,.92,{k:1.4}]]},
 map52asia:{auto:1,hy:.98,sheen:1,det:[['compass',.12,.82],['plane',.86,.44],['pin',.18,.46,{c:'#5A8AD8'}]]},
 map52pole:{auto:1,hazeA:.24,tex:'snow',sil:'ice',det:[['glints',0,0,{n:14}],['snowglints',0,0,{n:14}],['igloo',.2,.8],['fishhole',.62,.88],['pennant',.42,.74]]},
 // 第 53 章 山河（river53 是樣張，在上面）
 river53out:{auto:1,tex:'grass',sil:'ridge',det:[['backpack',.32,.88],['cairn',.68,.82]],fr:['pine@tr','rocks@bl']},
 river53peak:{auto:1,hy:.5,sil:'ridge',det:[['tent',.25,.86],['cairn',.42,.92]],fr:['pine@tl']},
 river53stream:{auto:1,tex:'grass',sil:'ridge',det:[['log',.3,.88],['backpack',.7,.86]],fr:['ferns@bl','branch@tr']},
 river53lake:{auto:1,tex:'grass',sil:'ridge',det:[['canoe',.4,.72],['lilypad',.6,.76],['flowerbed',.2,.88]],fr:['reeds@bl','branch@tr']},
 river53sea:{auto:1,tex:'grass',det:[['lighthouse',.3,.6,{alt:[[.2,.62]]}],['shells',.62,.92],['buoy',.86,.78]],fr:['beachgrass@bl']},
 // 第 54 章 生態
 biome54:{auto:1,hy:.55,maxObjs:4,light:{fx:.09,fy:.12,from:'tl'},noBeams:1,det:[['panelfx',0,0,{p:0,kind:'heat,ripples'}],['panelfx',0,0,{p:1,kind:'trees,tufts'}],['panelfx',0,0,{p:2,kind:'beams,leaves'}],['panelfx',0,0,{p:3,kind:'haze,glints'}],['jars',.12,.92,{k:1.2}],['mound',.42,.9],['mush',.62,.94,{k:1.3}],['iceblk',.88,.59,{alt:[[.84,.59]]}]]},
 biome54out:{auto:1,maxObjs:4,det:[['mound',.36,.86],['iceblk',.82,.84,{alt:[[.86,.62]]}]]},
 desert54:{auto:1,tex:'sand',sil:'dunes',det:[['heat',0,0],['tent',.24,.82],['steps',.46,.93]],fr:['palm@tl']},
 grass54:{auto:1,tex:'grass',texC:SAVC,sil:'acacia',det:[['heat',0,0],['mound',.3,.8],['bino',.66,.84],['hat',.18,.92]],fr:['tallgrass@bl']},
 rain54:{auto:1,tex:'grass',texC:DARKG,light:{fx:.7,fy:0,from:'tr'},det:[['mush',.3,.9],['log',.6,.9]],fr:['vines@tl','bigleaf@bl']},
 ice54:{auto:1,hazeA:.18,tex:'snow',sil:'ice',det:[['snowglints',0,0,{n:22}],['sled',.3,.86],['iceblk',.64,.82],['steps',.46,.94]],fr:['snowbank@bl']},
 // 第 55 章 火山與四季
 volcano55:{auto:1,tex:'leaves',texN:260,det:[['steam',0,0],['rocklight',0,0],['glints',0,0,{n:12}],['isle',.5,.55,{k:.8,alt:[[.56,.56],[.44,.54]]}],['isle',.6,.56,{k:.5,flip:1,alt:[[.66,.57]]}],['geo',.42,.92],['bino',.24,.84,{alt:[[.6,.9],[.5,.8]]}]],fr:['maple2@tr']},
 volcano55out:{auto:1,det:[['sail',.3,.8],['sail',.7,.7,{k:.7,c:'#4A7AC8'}]]},
 volcano55onsen:{auto:1,tex:'grass',det:[['onsenb',.3,.86],['geta',.62,.92],['stonelamp',.16,.8]],fr:['bamboo@tl']},
 volcano55spring:{auto:1,tex:'flowers',det:[['glints',0,0,{n:12}],['isle',.6,.52,{k:.6,alt:[[.5,.52]]}],['wcan',.3,.86],['sprouts',.46,.92],['kite',.18,.5]],fr:['blossom@tl','flowers2@bl']},
 volcano55summer:{auto:1,tex:'grass',det:[['glints',0,0,{n:14}],['sail',.62,.52,{k:.6,alt:[[.5,.52]]}],['bball',.36,.9],['melon',.52,.93]],fr:['palm2@tl']},
 volcano55autumn:{auto:1,tex:'leaves',texN:240,det:[['glints',0,0,{n:12}],['rocklight',0,0],['isle',.58,.52,{k:.6,alt:[[.48,.52]]}],['leafpile',.3,.88],['camp',.52,.92]],fr:['maple2@tl']},
 volcano55winter:{auto:1,tex:'snow',det:[['steam',0,0],['snowglints',0,0],['glints',0,0,{n:10}],['snowman',.3,.86],['stonelamp',.54,.9]],fr:['pine@tl']},
 fin55:{auto:1,tex:'flowers',det:[['gifts',.3,.9],['balloons',.56,.88]]},
 // 第 56 章 亞洲（market56 是樣張，在上面）
 bay56:{auto:1,tex:'sand',det:[['hat2',.26,.92],['rope',.42,.94],['fishnet',.64,.9]],fr:['bamboo@tl']},
 taj56:{auto:1,tex:'grass',det:[['pots',.24,.86],['lamps',.4,.93],['potplant',.6,.86]],fr:['arch@tl','arch@tr']},
 airport56:{auto:1,indoor:1,tex:'tile',light:{fx:.82,fy:.2,from:'tr'},det:[['suitcase',.3,.9],['trolley',.62,.88]]},
 // 第 57 章 歐洲
 square57:{auto:1,tex:'paving',sil:'city',det:[['cafe',.25,.86],['bike',.62,.88],['lamp',.12,.84,{k:.8}]],fr:['branch@tl']},
 gears57:{auto:1,indoor:1,wall:1,wallTex:'wallwood',light:{fx:.5,fy:.06,from:'tl'},det:[['workbench',.3,.94,{k:.85,alt:[[.4,.96],[.2,.96]]}],['oilcan',.62,.95],['gearpile',.72,.95]]},
 castle57:{auto:1,tex:'flowers',sil:'trees',det:[['well',.3,.86],['sign',.6,.84]],fr:['branch@tl']},
 train57:{auto:1,tex:'grass',sil:'hills',det:[['milkcans',.62,.92],['haystack',.22,.84],['xing',.4,.9]],fr:['flowers2@bl']},
 // 第 58 章 美洲
 falls58:{auto:1,det:[['mist',0,0],['flowlines',0,0],['mossrocks',0,0,{at:[.22,.76]}],['bino',.36,.92],['sign',.6,.92],['birds',.18,.3],['birds',.84,.26,{k:.8,flip:1}]],fr:['fernhang@tl','fernhang@tr']},
 market58:{auto:1,tex:'sand',det:[['rug',.36,.9],['maracas',.55,.92],['cactuspot',.2,.88]]},
 rain58:{auto:1,tex:'grass',det:[['hammock',.3,.8],['flowerbed',.6,.9]],fr:['ferns@bl','vines@tr']},
 maple58:{auto:1,tex:'grass',det:[['syrup',.3,.86],['woodpile',.56,.88],['canoe',.5,.72,{c:'#D8503A'}]],fr:['maple@tl']},
 // 第 59 章 非洲
 savanna59:{auto:1,tex:'grass',texC:SAVC,sil:'acacia',det:[['heat',0,0],['treebird',0,0],['mound',.6,.86,{alt:[[.44,.84]]}],['drum',.32,.9],['tent',.16,.84,{c:'#E8C080'}]],fr:['tallgrass2@bl']},
 boat59:{auto:1,tex:'sand',det:[['glints',0,0,{n:16}],['jars',.3,.92],['flowerbed',.56,.94]],fr:['papyrus@bl']},
 desert59:{auto:1,tex:'sand',sil:'dunes',det:[['heat',0,0],['teaset',.42,.92],['mlantern',.26,.9],['rugroll',.6,.94]],fr:['lights@band']},
 // 第 60 章 大洋洲與海
 beach60:{auto:1,tex:'sand',det:[['shore',0,0],['glints',0,0,{n:16}],['surf',.3,.86],['shellset',.42,.9,{k:1.3}],['steps',.62,.95],['starfish',.5,.94]],fr:['palm2@tl']},
 party60:{auto:1,tex:'sand',det:[['shore',0,0],['glints',0,0,{n:12}],['gifts',.3,.9],['confetti',.18,.46]],fr:['palm2@tr']},
 ship60:{auto:1,tex:'sand',det:[['shore',0,0],['glints',0,0,{n:12}],['lifering',.3,.88],['anchor',.55,.92],['starfish',.45,.95]],fr:['beachgrass@bl']},
 fin60:{auto:1,tex:'sand',det:[['shore',0,0],['confetti',.2,.46],['starfish',.4,.95]]}
});

/* ---------- 包起來 ---------- */
// CHBG[k] 和 BG51／BG56[k] 都包：哪一個先被叫到就由它升級；裡面再叫到的（BUSY）照原樣回傳，不會升級兩次
// 快取：key＋大小＋lite＋原圖的指紋（原圖跟著遊戲進度變的話，會重做一張，不會拿到舊的）
const sig=src=>{const t=src.replace(/(?:id="|url\(#|href="#)[^")]*/g,'');let h=2166136261;for(let i=0;i<t.length;i+=3){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return t.length+'.'+(h>>>0).toString(36)};
const BUSY={};
// 大場景（很多角色）變快：原圖裡放一個記號 <!--scn31-->，記號後面的（角色、前景）不解析、不量，原樣接在升級好的背景後面（框景前面）。
//   也可以讓原函式回傳 [背景, 上層] 或 {bg, top}（包起來以後一律變回字串）。記號後面那段每次用原函式新畫的，所以角色換了也對。
const CUT='<!--scn31-->';SCN31.CUT=CUT;
const split=r=>{if(typeof r==='string'){const i=r.indexOf(CUT);return i<0?{bg:r,top:''}:{bg:r.slice(0,i),top:r.slice(i+CUT.length)}}
 if(Array.isArray(r))return {bg:String(r[0]||''),top:r.slice(1).join('')};if(r&&typeof r==='object')return {bg:String(r.bg||''),top:String(r.top||'')};return {bg:r==null?'':String(r),top:''}};
function wrap(obj,k){if(!obj||typeof obj[k]!=='function'||obj[k].__s31)return false;const f=obj[k];
 const g=function(W,H){const args=arguments;const call=()=>{BUSY[k]=1;try{return f.apply(this,args)}finally{BUSY[k]=0}};
  if(BUSY[k]){const r=f.apply(this,args);if(typeof r==='string'||r==null)return r;const p=split(r);return p.top?p.bg+CUT+p.top:p.bg}   // 裡面那一層：照原樣（切好的圖層用記號接起來，外面那層再切）
  if(!SCN31.on||!SCN31.CFG[k]||typeof document==='undefined'||!document.body){const r=call();if(typeof r==='string'||r==null)return r;const p=split(r);return p.bg+p.top}
  const p=split(call());const src=p.bg;if(src.length<40)return src+p.top;
  const key=`${k}|${W}|${H}|${LITE()?1:0}|${Math.round(+SCN31.__band||0)}|${sig(src)}`;let t=CACHE.get(key);
  if(!t){try{t=make(k,W,H,src)}catch(e){console.log('scn31',k,e);return src+p.top}if(t.indexOf('§TOP§')<0)t+='§TOP§';CACHE.set(key,t);if(CACHE.size>90)CACHE.delete(CACHE.keys().next().value)}
  return inst(t).replace('§TOP§',()=>p.top)};
 g.__s31=1;g.__orig=f;obj[k]=g;return true}
SCN31.wrap=wrap;
SCN31.install=function(){let n=0;Object.keys(SCN31.CFG).forEach(k=>{[window.BG51,window.BG56,window.BG61].forEach(o=>{if(o&&wrap(o,k))n++});
 // CHBG[k]（外面可能還有別的 mod 包過，例如 2.7 的前景 a27fg）：設定的層號是照 CHBG 畫出來的量的
 try{if(typeof CHBG!=='undefined'&&wrap(CHBG,k))n++}catch(e){}});return n};
// 閒的時候先做好：同一章其他關卡的場景（第十季每一關換場景），第一次進那一關就不用等
SCN31.prewarm=function(keys,W,H){const todo=(keys||[]).filter(k=>SCN31.CFG[k]&&typeof CHBG!=='undefined'&&CHBG[k]);if(!todo.length)return;
 const idle=window.requestIdleCallback||(f=>setTimeout(()=>f({timeRemaining:()=>12}),200));
 const step=()=>idle(dl=>{if(!todo.length)return;try{if(S.screen!=='stage'&&S.screen!=='map')return;SCN31.__band=SCN31.lastBand||0;CHBG[todo.shift()](W,H)}catch(e){}finally{SCN31.__band=0}if(todo.length)step()});step()};

/* ---------- 第 51 章以後：闖關畫面的舊夜景暗紗調淡（第十一季也吃到） ----------
 * 原本 .rd40sbg 裡的 <i> 是一層中間比較深的暗紗（夜景用 .5、白天 .day 用 .26）。第 51 章以後的場景都是白天、亮的，
 * 改成很淡的一層（中間 .07），畫面明顯變亮；題目列、答案卡、按鈕都有自己的底色，字照樣清楚。夜景（key 有 night）留一點（中間 .18）。 */
(()=>{try{if(!document.getElementById('scn31css')){const st=document.createElement('style');st.id='scn31css';
  st.textContent='.stage>.rd40sbg.scn31v i{background:radial-gradient(ellipse 72% 62% at 50% 44%,rgba(12,10,44,.07),rgba(12,10,44,.02) 70%,rgba(12,10,44,0))!important}'
   +'.stage>.rd40sbg.scn31v.scn31n i{background:radial-gradient(ellipse 72% 62% at 50% 44%,rgba(12,10,44,.18),rgba(12,10,44,.08) 70%,rgba(12,10,44,.03))!important}'
   // 第 51～65 章：題號進度圓點加深色圓角底，靠左下角，不會看起來壓在場景角色身上
   +(()=>{const sel=Array.from({length:15},(_,i)=>'body[data-ch="'+(50+i)+'"] .stage .qdots').join(',');const S2=x=>sel.split(',').map(t=>t+x).join(',');return sel+'{background:rgba(30,22,80,.5);padding:4px 8px;border-radius:999px;box-shadow:0 1px 4px rgba(10,6,40,.22);align-self:flex-end;margin:0 0 2px 0;gap:5px;position:relative;z-index:3}'+'@media (max-width:600px),(max-height:500px){'+sel+'{padding:3px 6px;gap:4px;background:rgba(30,22,80,.36);box-shadow:none;transform:translate(-6px,8px)}'+S2(' i')+'{width:12px;height:12px;border-width:2px}}'+'.stage:has(>.play[data-s11p])>.cast{margin-top:auto;z-index:auto}'})();
  (document.head||document.documentElement).appendChild(st)}
 const R=window.RD40BG;if(!R||typeof R.stageBackdrop!=='function'||R.__scn31)return;R.__scn31=1;const _sb=R.stageBackdrop;
 // 題目列（幫手頭像＋題目卡）的下緣：闖關畫面座標；量不到就用畫面高的 24%
 const bandOf=stage=>{try{if(!(S.ch>=50)||!stage||!stage.classList||!stage.classList.contains('stage'))return 0;const sb=stage.getBoundingClientRect();if(!sb.height)return 0;let y=0;
   stage.querySelectorAll(':scope>.talk,:scope .talk .bubble,:scope .talk .helper').forEach(e=>{const b=e.getBoundingClientRect();if(b.height>0&&b.top-sb.top<sb.height*.4)y=Math.max(y,b.bottom-sb.top)});
   return Math.round(Math.min(sb.height*.42,Math.max(y+8,sb.height*.24)))}catch(e){return 0}};
 R.stageBackdrop=function(stage,key){SCN31.__band=bandOf(stage);let r;try{r=_sb.apply(this,arguments)}finally{const b=SCN31.__band;SCN31.__band=0;if(b)SCN31.lastBand=b}try{if(SCN31.veil!==false&&S.ch>=50&&stage&&stage.classList&&stage.classList.contains('stage')){const d=stage.querySelector(':scope>.rd40sbg');
   if(d){d.classList.add('scn31v');d.classList.toggle('scn31n',/night|fin\d/.test(String(key))&&!/^fin(55|60)$/.test(String(key)))}
   // 記住闖關畫面的大小；這一章其他關卡的場景先做好
   const sz=d&&d.querySelector('svg')&&d.querySelector('svg').getAttribute('viewBox');if(sz){const [,,w,h]=sz.split(' ').map(Number);SCN31.lastStage=[w,h];SCN31.prewarm(chKeys(S.ch),w,h)}}}catch(e){}return r}}catch(e){console.log('scn31 veil',e)}})();
function chKeys(ch){const ks=[];try{const m=CHAPTERS[ch]&&CHAPTERS[ch].bg;if(m)ks.push(m);if(window.__s10scene&&ch>=55&&ch<=59)[0,1,2,3].forEach(lv=>ks.push(window.__s10scene(ch+1,lv)))}catch(e){}return [...new Set(ks)]}
try{if(typeof SCREENS!=='undefined'&&typeof SCREENS.map==='function'&&!SCREENS.map.__s31){const _m=SCREENS.map;SCREENS.map=function(){const r=_m.apply(this,arguments);try{if(S.ch>=50&&SCN31.lastStage)SCN31.prewarm(chKeys(S.ch),SCN31.lastStage[0],SCN31.lastStage[1])}catch(e){}return r};SCREENS.map.__s31=1}}catch(e){}

// m8tb（BG51）、n30e（BG56）都排在這個檔前面：載入完就包起來；B31 的 BG61 在後面，等一下再包一次
SCN31.install();setTimeout(()=>SCN31.install(),0);
}catch(e){console.log('n31d3',e);window.__scn31err=String(e&&e.stack||e)}}).toString()+')()')})();
