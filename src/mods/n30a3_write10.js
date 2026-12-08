/* ================= 第十季寫字：ㄢ ㄣ ㄤ ㄥ ㄦ、結合韻 ㄧㄠ ㄨㄛ ㄩㄝ（直式連寫）、小寫 t u v w x y z（n30a3_write10.js） =================
 * 2026-12-08 星光工作室 Starlight Studio 原創，著作權與 IP 屬於星光工作室
 * 照 m8td_write9.js：把新字的筆畫加進 __WR.CH／__WR.chars，三階段（① 描一描、② 虛線描、③ 自己寫）、判斷、提醒、紀錄全部沿用 m99x。
 *   關卡表：'write:ㄢ:1'、'write:t:1'、'write:ㄧㄠ:1'、'R:ㄢ|ㄣ:3'。u v w x z 跟大寫同形：'write:u:1' 自動改成 ②。
 * ── 筆順根據：教育部《國語注音符號手冊》韻符筆順圖（https://language.moe.gov.tw/001/Upload/files/site_content/M0001/juyin/html_en/ 的 images/30_1、30、31、32_1、32_2、32、33、34_1、34；2026-12-08 用雲端瀏覽器逐張看過） ──
 *   ㄢ 2 畫：① 上面的橫，到右邊轉往左下（橫撇，短）② 左邊往下、轉往右橫、再往左下撇（末筆不鉤）。
 *   ㄣ 1 畫：往下、轉往右橫、再往左下撇（一筆寫完）。※ 內容稿寫「ㄣ2、ㄥ2」，手冊筆順圖只有一張（31.png，沒有 31_1），所以照手冊收 1 畫，回報給主對話。
 *   ㄤ 3 畫：① 橫 ② 從上面往下穿過橫、往左下撇 ③ 豎、到底轉往右（末筆不鉤）。
 *   ㄥ 1 畫：往左下撇、轉往右（一筆寫完；手冊只有 33.png）。
 *   ㄦ 2 畫：① 左邊的撇 ② 右邊的豎、到底轉往右（末筆不鉤）（34_1、34）。
 *   結合韻直式連寫（第 2 輪，主對話決定照「一個符號占一格」）：直式上下兩格，上格寫 ㄧ（寫成橫的「一」，跟小一課本一樣）／ㄨ／ㄩ，下格寫 ㄠ／ㄛ／ㄝ；
 *     寫完上格自動換下格（示範也是一格一格），用的是遊戲已經核對過的 ㄧ ㄨ ㄩ ㄠ ㄛ ㄝ 筆畫。代碼照舊 'write:ㄧㄠ:1'、'R:ㄧㄠ|ㄨㄛ|ㄩㄝ:3'。
 * ── 形狀：粉圓字型（font/Huninn.ttf）的筆畫中心線，比例跟 ㄛ／ㄜ 一樣（1 格＝11.5 字型單位、外框置中 50,50），量法 qa/v30/a30/wr（glyph.py、route.py、overlay10.png）。
 * ── 英文小寫（台灣國小常見教法，跟 l～s 一樣不收往回描的一筆寫法；字形照遊戲的小寫字形 __LO7，四線格 12／38／64／90）：
 *   t：① 直線從上面往下、到底往右彎 ② 中間虛線上的橫。　u：① 往下、彎、往上（像杯子）② 右邊的直線往下。　v：一筆 ∨。
 *   w：一筆（下上下上）。　x：① 左上到右下 ② 右上到左下。　y：① 左上到中間 ② 右上往左下長長地掉下去、彎一點。　z：一筆（橫、斜、橫）。
 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){
try{
const L=(a,b,n=4)=>Array.from({length:n},(_,i)=>{const t=i/(n-1);return [+(a[0]+(b[0]-a[0])*t).toFixed(1),+(a[1]+(b[1]-a[1])*t).toFixed(1)]});
const PL=(...pts)=>{const o=[];for(let i=1;i<pts.length;i++){const s=L(pts[i-1],pts[i],Math.max(3,Math.round(Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])/8)+1));o.push(...(i>1?s.slice(1):s))}return o};
const ARC=(cx,cy,rx,ry,a0,a1,step=12)=>{const n=Math.max(3,Math.ceil(Math.abs(a1-a0)/step)+1);return Array.from({length:n},(_,i)=>{const a=(a0+(a1-a0)*i/(n-1))*Math.PI/180;return [+(cx+rx*Math.cos(a)).toFixed(1),+(cy+ry*Math.sin(a)).toFixed(1)]})};
const cat=(...ps)=>{const o=[];ps.forEach(p=>{if(o.length&&p.length&&Math.hypot(o[o.length-1][0]-p[0][0],o[o.length-1][1]-p[0][1])<.5)o.push(...p.slice(1));else o.push(...p)});return o};
const ZY10={"ㄢ":[[[20,18],[23,19.1],[66,19.2],[68.5,22],[66.5,30],[63.5,40],[61.5,45]],[[33,30],[28.6,42.8],[28.1,46.0],[29.2,49.2],[61.5,49.5],[66.0,49.5],[73.1,49.8],[75.2,51.5],[74.9,56.5],[73.5,61.8],[66,80]]],
 "ㄣ":[[[35,19],[26.6,41.6],[26.0,44.8],[28.5,47.1],[72.8,47.1],[74.4,47.5],[75.8,49.0],[74.5,58.5],[66,81]]],
 "ㄤ":[[[16,34],[80,34]],[[47,18],[47.0,34.0],[46.2,35.6],[45.5,45.5],[40.8,58.5],[36.5,65.5],[30.0,72.9],[23.9,77.9],[17,82]],[[52,47],[52.0,74.0],[53.6,79.2],[55.1,80.1],[60.0,80.9],[78.5,80.9],[80,80]]],
 "ㄥ":[[[51,22],[37.8,50.1],[26.4,69.6],[24.4,76.0],[26.0,78.8],[69.9,77.8],[79,77]]],
 "ㄦ":[[[36,20],[36.6,23.0],[36.5,44.0],[34.5,58.4],[32.9,63.2],[29.5,69.6],[26.5,73.6],[19.8,79.5],[19,81]],[[59,19],[58.8,66.4],[59.9,75.5],[61.6,77.8],[63.2,78.4],[78.4,78.9],[80,80]]]};
// 每一筆加密（路線上每 2 格一點），判斷比較穩
const dens=s=>{const o=[s[0]];for(let i=1;i<s.length;i++){const a=s[i-1],b=s[i];const n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/3));for(let k=1;k<=n;k++)o.push([+(a[0]+(b[0]-a[0])*k/n).toFixed(1),+(a[1]+(b[1]-a[1])*k/n).toFixed(1)])}return o};
const WRD10={};
Object.keys(ZY10).forEach(c=>{WRD10[c]=['zy','tian',[ZY10[c].map(dens)]]});
// 小寫 t～z（四線格：12 最上線、38 中間虛線、64 紅色基線、90 最下線；寬度跟 a～s 一致）
Object.assign(WRD10,{
 't':['en','four',[[cat(L([48,18],[48,57],6),ARC(56,57,8,7,180,90,15),L([56,64],[63,61],3)),L([37,38],[60,38],4)]]],
 'u':['en','four',[[cat(L([37,38],[37,53],4),ARC(50,53,13,11,180,0,15),L([63,53],[63,38],3)),L([63,38],[63,64],4)]]],
 'v':['en','four',[[PL([36,38],[50,64],[64,38])]]],
 'w':['en','four',[[PL([26,38],[37,64],[50,42],[63,64],[74,38])]]],
 'x':['en','four',[[L([37,38],[63,64],5),L([63,38],[37,64],5)]]],
 'y':['en','four',[[L([36,38],[50,62],4),cat(L([64,38],[46,82],6),ARC(38,82,8,7,0,110,20))]]],
 'z':['en','four',[[PL([37,38],[63,38],[37,64],[63,64])]]]});
const SKIP1=['u','v','w','x','z'];
// 結合韻（直式連寫）：用遊戲已經有的符號筆畫，上下縮小拼在同一格
const COMBO={'ㄧㄠ':['ㄧ','ㄠ'],'ㄨㄛ':['ㄨ','ㄛ'],'ㄩㄝ':['ㄩ','ㄝ']};
const tf=(pts,s,cy)=>pts.map(([x,y])=>[+(50+(x-50)*s).toFixed(1),+(cy+(y-50)*s).toFixed(1)]);
const NOTES10={'ㄢ':'教育部《國語注音符號手冊》2 畫：橫撇；豎、橫、撇（末筆不鉤）','ㄣ':'手冊 1 畫：豎、橫、撇一筆寫完','ㄤ':'手冊 3 畫：橫；撇；豎彎（不鉤）','ㄥ':'手冊 1 畫：撇、轉往右','ㄦ':'手冊 2 畫：撇；豎彎（不鉤）',
 'ㄧㄠ':'直式連寫：上面ㄧ寫成橫，下面ㄠ','ㄨㄛ':'直式連寫：上面ㄨ，下面ㄛ','ㄩㄝ':'直式連寫：上面ㄩ，下面ㄝ',t:'直線往下彎＋橫',u:'∪＋右邊直線，可跳過①',v:'一筆，可跳過①',w:'一筆，可跳過①',x:'左上到右下＋右上到左下，可跳過①',y:'左上到中間＋右上往下掉',z:'一筆，可跳過①'};
const W10=window.__WR10={ready:false,ver:'2026-12-08',chars:Object.keys(WRD10),data:WRD10,notes:NOTES10,skip1:SKIP1,combo:COMBO};
function reg(){const WR=window.__WR;if(!WR||!WR.CH||!WR.chars)return false;
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const plen=p=>{let s=0;for(let i=1;i<p.length;i++)s+=dist(p[i-1],p[i]);return s};
 function resample(p,step){if(p.length<2)return p.slice();const out=[p[0]];let acc=0;for(let i=1;i<p.length;i++){let a=p[i-1],b=p[i],d=dist(a,b);while(acc+d>=step){const r=(step-acc)/d;a=[a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r];out.push(a);d=dist(a,b);acc=0}acc+=d}const l=p[p.length-1];if(dist(out[out.length-1],l)>.01)out.push(l);return out}
 function prep(points){const d=resample(points,1);const Ln=plen(points);let acc=0;const t=d.map((q,i)=>{if(i)acc+=dist(d[i-1],q);return Ln?acc/Ln:0});return {points,start:points[0],end:points[points.length-1],dense:d,tt:t,len:Ln,cov:resample(points,2)}}
 for(const c in WRD10){const [kind,grid,forms]=WRD10[c];if(WR.CH[c])continue;
  WR.CH[c]={char:c,kind,grid,forms:forms.map(f=>f.map(prep))};WR.CH[c].P=WR.CH[c].forms[0];if(!WR.chars.includes(c))WR.chars.push(c)}
 // 結合韻不放進 CH：用直式上下兩格寫（見下面 comboBuild）
 // 家長報告：會寫的字（37 個注音、A～Z、a～z）
 const RCH=[...'ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄧㄨㄩㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦ',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ',...'abcdefghijklmnopqrstuvwxyz'];
 const _rr=WR.reportRow;
 WR.reportRow=function(){try{const lv=WR.wLevel,rec=(WR.rec&&WR.rec())||{};const any=RCH.some(c=>lv(c)!=='no');const nOK=RCH.filter(c=>lv(c)==='ok').length;
  let tip='';{let best=null;for(const c of RCH){const r=rec[c];if(!r)continue;for(const [k,t] of [['rev',`<b>${c}</b> 常從另一頭開始寫，可以陪孩子先找星星起點。`],['ord',`<b>${c}</b> 的筆順還在練，可以一起看「再看一次」的示範。`],['off',`<b>${c}</b> 寫的時候可以慢慢沿著線走。`]]){if((r[k]||0)>=3&&(!best||r[k]>best[0]))best=[r[k],t]}}if(best)tip=best[1]}
  return `<div class="lrgh"><span>會寫的字</span><b>${nOK}<small>／${RCH.length}</small></b></div><div class="lrgrid lgz wrgrid">${RCH.map(c=>{const s=lv(c);return `<i class="lrc ${s==='try'?'try':s}${/[a-z]/.test(c)?' lo7':''}" title="${s==='ok'?'會寫':s==='try'?'需要陪寫':s==='mid'?'練習中':'還沒寫'}">${c}</i>`}).join('')}</div>
  <p class="lrnote">${any?'在兩個不同的日子都自己寫、拿到三顆星，才算「會寫」。虛線框的字最近需要陪寫。小寫寫在四線格，有的住中間、有的往上長、有的往下掉。':'第二十六章開始學寫字，寫過的字會出現在這裡。'}${tip?'<br>'+tip:''}</p>`}catch(e){try{return _rr.apply(this,arguments)}catch(_){return ''}}};
 W10.ready=true;return true}
if(!reg()){let n=0;const iv=setInterval(()=>{if(reg()||++n>40)clearInterval(iv)},250)}
/* ---------- 結合韻：直式上下兩格（上格寫完自動換下格） ---------- */
const CB={on:false,i:0,c:'',parts:null,stage:1,play:null,sp:true,mo:null};
const gridSVG=(ink,label)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="6" fill="#FFFDF8" stroke="#D8C8F0" stroke-width="1.2"/><path d="M50 4 V96 M4 50 H96" stroke="#E6DCF6" stroke-width=".8" stroke-dasharray="2 2"/>${ink||''}${label?`<text x="50" y="60" text-anchor="middle" font-size="30" fill="#E0D4F4" font-family="Huninn,sans-serif">${label}</text>`:''}</svg>`;
const inkOf=c=>{try{const C=window.__WR.CH[c];return (C.forms[0]||C.P).map(E=>`<polyline points="${E.points.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#7A5CE0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}catch(e){return ''}};
function cbPlace(){try{if(!CB.on)return;const st=window.__WR.state&&__WR.state();const root=CB.play&&CB.play.querySelector('.wr99');const box=root&&root.querySelector('.wrbox');if(!st||!st.lay||!box)return;
 const [x,top,s]=st.lay.box;const stg=root.closest('.stage');const sr=stg?stg.getBoundingClientRect():{bottom:innerHeight};const port=!st.lay.land;
 const bot=Math.min(sr.bottom,innerHeight)-16-(port?62:0);const H=bot-top;let c=Math.floor(Math.min(port?innerWidth-36:s,(H-8)/2));c=Math.max(120,c);
 const cx=port?(innerWidth-c)/2:x+(s-c)/2;const y0=top,y1=top+c+8;const o=root.getBoundingClientRect();
 const want={left:(cx-o.left)+'px',top:((CB.i===0?y0:y1)-o.top)+'px',width:c+'px',height:c+'px'};
 if(Object.keys(want).some(k=>box.style[k]!==want[k]))Object.assign(box.style,want);
 let other=root.querySelector('.cb30cell');if(!other){other=document.createElement('div');other.className='cb30cell';root.appendChild(other)}
 Object.assign(other.style,{left:(cx-o.left)+'px',top:((CB.i===0?y1:y0)-o.top)+'px',width:c+'px',height:c+'px'});
 other.innerHTML=CB.i===0?gridSVG('',CB.parts[1]):gridSVG(inkOf(CB.parts[0]));
 if(port){const side=root.querySelector('.wrside');if(side){const t=(y1+c+10-o.top)+'px';if(side.style.top!==t)side.style.top=t}}}catch(e){console.log('cb30 place',e)}}
function cbStart(i){CB.i=i;const code='write:'+CB.parts[i]+':'+CB.stage;try{CB.build(CB.play,CB.sp,code)}catch(e){console.log('cb30',e)}
 try{if(CB.mo)CB.mo.disconnect();const box=CB.play.querySelector('.wrbox');if(box){CB.mo=new MutationObserver(()=>cbPlace());CB.mo.observe(box,{attributes:true,attributeFilter:['style']})}}catch(e){}
 cbPlace();setTimeout(cbPlace,60);setTimeout(cbPlace,400);cbKw();setTimeout(cbKw,80)}
// 題目字幕：「還記得怎麼寫 ㄧㄠ 嗎？」整個結合韻都出現，正在寫的那一格亮、另一格淡（語音照原本念正在寫的符號）
function cbKw(){try{if(!CB.on)return;const k=document.querySelector('.stage .prompt .kw');if(!k||k.dataset.cb30===CB.c+CB.i)return;k.dataset.cb30=CB.c+CB.i;
 k.innerHTML=CB.parts.map((p,j)=>j===CB.i?`<span class="cb30now">${p}</span>`:`<span class="cb30dim">${p}</span>`).join('')}catch(e){}}
function comboBuild(play,sp,combo,stage){CB.on=true;CB.c=combo;CB.parts=COMBO[combo];CB.stage=+stage||1;CB.play=play;CB.sp=sp;CB.build=CB.build||window.__WR.build;
 play.classList.add('cb30on');cbStart(0);return true}
addEventListener('resize',()=>{if(CB.on)setTimeout(cbPlace,320)});
// 上格寫完：不換題，換下格；下格寫完：念「你會寫ㄧㄠ了！」再換題
{const _right=right;right=function(el,parts,extra){try{if(CB.on&&S.screen==='stage'&&CB.play&&CB.play.isConnected&&el&&CB.play.contains(el)){
   if(CB.i===0){const wn=CB.play.querySelector('.wrwin');setTimeout(()=>{if(wn)wn.remove();if(CB.on&&CB.play.isConnected)cbStart(1)},RM10()?300:900);return Promise.resolve()}
   CB.on=false;try{if(CB.mo)CB.mo.disconnect()}catch(e){}const t='你會寫'+CB.c+'了！';parts=[t];
   try{const h=`你會寫 <b class="kw">${CB.c}</b> 了！`;const pr=document.querySelector('.stage .prompt');if(pr)pr.innerHTML=h;const wb=CB.play.querySelector('.wrwin b');if(wb)wb.innerHTML=h}catch(e){}}}catch(e){console.log('cb30 right',e)}
  return _right.call(this,el,parts,extra)}}
const RM10=()=>{try{return !!reduced||!!S.lite}catch(e){return false}};
{const _rq=renderQ;renderQ=function(){try{if(CB.on){CB.on=false;if(CB.mo)CB.mo.disconnect()}}catch(e){}return _rq.apply(this,arguments)}}
const comboOf=code=>{const p=String(code||'').split(':');if(p[0]==='write'&&COMBO[p[1]])return [p[1],p[2]||1];if(p[0]==='R'){const L=String(p[1]||'').split('|').filter(Boolean);if(L.length&&L.every(c=>COMBO[c]))return [pick(L),3]}return null};
try{const WR=window.__WR;if(WR&&typeof WR.build==='function'){const _b=WR.build;CB.build=_b;WR.build=function(play,sp,code){try{const cb=comboOf(code);if(cb)return comboBuild(play,sp,cb[0],cb[1])}catch(e){console.log('cb30 build',e)}return _b.apply(this,arguments)}}}catch(e){}
if(typeof BUILD!=='undefined'){['write','R'].forEach(k=>{const _f=BUILD[k];if(typeof _f!=='function')return;BUILD[k]=function(play,sp,arg){try{const cb=comboOf(String(S.qs&&S.qs[S.q]||''));if(cb)return comboBuild(play,sp,cb[0],cb[1])}catch(e){console.log('cb30',k,e)}return _f.apply(this,arguments)}})}
window.__CB30={CB,comboBuild,place:cbPlace};
const st30=document.createElement('style');st30.textContent=`.stage .prompt .kw .cb30dim{opacity:.38}.stage .prompt .kw .cb30now{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:6px}
.cb30cell{position:absolute;pointer-events:none;z-index:1}.cb30cell svg{width:100%;height:100%;display:block}`;document.head.appendChild(st30);

// 跟大寫同形的小寫：① 描一描 換成 ② 虛線描
if(typeof BUILD!=='undefined'&&BUILD.write){const _w=BUILD.write;BUILD.write=function(play,sp,arg){try{const f=String(S.qs&&S.qs[S.q]||'');const p=f.split(':');
  if(p[0]==='write'&&SKIP1.includes(p[1])&&p[2]==='1'&&WRD10[p[1]]){p[2]='2';S.qs[S.q]=p.join(':')}}catch(e){}return _w.apply(this,arguments)}}
// 自由練習「描描寫寫」：第十季學過的字也會出（n29a 的選單照「學過的字」挑；這裡補第十季）
const LEARN10={56:['ㄢ','ㄣ','t'],57:['ㄤ','ㄥ','u','v'],58:['ㄦ','w','x'],59:['ㄧㄠ','ㄨㄛ','ㄩㄝ','y','z']};
window.__wr10learned=()=>{try{return [56,57,58,59].filter(c=>S.chDone>=c||(S.ch===c-1&&(S.progs[c-1]||0)>=8)).flatMap(c=>LEARN10[c])}catch(e){return []}};
try{const W29=window.__w29;if(W29&&typeof W29.pool==='function'){const _p=W29.pool;W29.pool=function(kind){const r=_p.apply(this,arguments);try{const add=window.__wr10learned().filter(c=>window.__WR&&__WR.CH[c]&&(kind==='en'?/^[a-z]$/.test(c):!/^[a-z]$/.test(c)));if(Array.isArray(r)){add.forEach(c=>{if(!r.includes(c))r.push(c)})}}catch(e){}return r}}}catch(e){console.log('wr10 pool',e)}
if(typeof BUILD!=='undefined'&&BUILD.wfree){const _wf=BUILD.wfree;BUILD.wfree=function(play,sp){try{if(W10.ready&&!window.__w29&&Math.random()<.35){const L10=window.__wr10learned().filter(c=>window.__WR&&__WR.CH[c]);
   if(L10.length&&typeof window.__WR.build==='function'){const t=pick(L10);return window.__WR.build(play,sp,'write:'+t+':'+(S.diff==='easy'?2:3))}}}catch(e){console.log('wr free10',e)}return _wf.apply(this,arguments)}}
}catch(e){console.log('write10',e)}
}).toString()+')()')})();
