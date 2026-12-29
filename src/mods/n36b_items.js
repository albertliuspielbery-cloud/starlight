/* ================= 3.4 三位朋友送的配件（n36b_items.js，B34）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * gog36 米亞的護目鏡、band36 露比的髮帶在「頭飾」那一格（look.head）；gls36 里歐的圓眼鏡在「飾品」的 clip 那一格（look.clip），可以跟皇冠一起戴。公主、王子都能戴；畫在頭那一層，走路、跳舞、換髮型都跟著頭。
 * 不賣、不出現在商店；認識新朋友的時候送（n36a3_meet.js 放進 S.owned），有了才出現在換裝間。
 * window.CASTART36={item(id),NAME}；ITEM[id] 一直都有（給 n36a3 查名字），ITEMS 有了才放。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const C6=window.CAST36,W=C6&&C6.wear;if(!W)return;const {S:SL,P,C,E,R,T}=W;
const NAME={gog36:'米亞的護目鏡',gls36:'里歐的圓眼鏡',band36:'露比的髮帶'},SLOT={gog36:'head',gls36:'clip',band36:'head'},IDS=Object.keys(NAME);
// 帶子繞到頭後面：尾端收在頭髮外圈
const CL={g:'M33.600 56C30.800 27 41 15.800 60 15.800C79 15.800 89.200 27 86.400 56Z',b:'M36 56C32.500 26 41 13.500 60 13.500C79 13.500 87.500 26 84 56Z'};
/* 分成幾塊，轉圈的時候各自跟著頭轉（rigFix）：c36a＝正面的鏡片、c36k＝轉到背面才看得到的帶子（平常藏著）、c36c＝旁邊的小結 */
const wear=(id,boy)=>{const I=C6.Ink();let s='';
 if(id==='gog36'){const q=W.gog(I,CL[boy?'b':'g']),j=q.lastIndexOf('<g transform="rotate('),d='M42 33.200Q60 28.600 78 33.200';s=`<g transform="translate(0 ${boy?-.6:.6})">${q.slice(0,j)}<g class="c36k" opacity="0"><g transform="rotate(-7 60 31) translate(0 -2.2)">${SL(d,'#6E4020',6)+SL(d,'#B5764A',4.500)+SL('M42 31.700Q60 27.100 78 31.700M42 34.700Q60 30.100 78 34.700','#F0CCA0',.55,.8,' stroke-dasharray="1.600 1.300"')}</g></g><g class="c36a">${q.slice(j)}</g></g>`}
 else if(id==='gls36')s=W.gls(I,boy?-5.700:-3.700,9.200);
 else if(id==='band36')s=`<g clip-path="${I.clip(CL[boy?'b':'g'])}"><g transform="translate(60 ${boy?-4.600:-4}) scale(1.040 1) translate(-60 0)">${W.band(I)}</g></g><g class="c36c"><g transform="translate(${boy?-1:1} ${boy?-5:-4.500})">${W.bow(I)}</g></g>`;
 return `<g class="c36wr" data-w="${id}">${I.def()}${s}</g>`};
/* 加在頭那一層的最後面。骨架圖（data-rs）：要放進「頭」那一段裡面，跳舞歪頭、走路才會跟著（王子的頭後面還有道具，不能只找最後一個） */
const ins=(s,add)=>{s=String(s);const h=s.indexOf('<g data-rs="head">');if(h>=0){const re=/<g\b[^>]*>|<\/g>/g;re.lastIndex=h;let d=0,m;while((m=re.exec(s))){if(m[0]==='</g>'){if(!--d)return s.slice(0,m.index)+add+s.slice(m.index)}else if(!/\/>$/.test(m[0]))d++}}
 const i=s.lastIndexOf('</g>');return i>0?s.slice(0,i)+add+s.slice(i):s};
/* 這一身有戴哪幾樣（頭飾一樣、眼鏡一樣）；眼鏡畫在最上面，皇冠照原本的畫。
 * 先把這幾樣拿下來照「沒戴」畫，再加上去；拿下來的記在 __w36——跳舞時（RIG.prep）是照那時記的打扮重畫，沒有這個就會跳一跳不見 */
const has=L=>L?[...new Set([...(L.__w36||[]),SLOT[L.head]==='head'?L.head:'',SLOT[L.clip]==='clip'?L.clip:''])].filter(Boolean):[];
const bare=(fn,self,args,k)=>{const L=args[0],h=L.head,c=L.clip,w=L.__w36;try{if(SLOT[h]==='head')L.head='';if(SLOT[c]==='clip')L.clip='';L.__w36=k;return fn.apply(self,args)}finally{if(L.head!==h)L.head=h;if(L.clip!==c)L.clip=c;if(w)L.__w36=w;else delete L.__w36}};
const HB=()=>window.HERO==='prince';
/* 王子版的 princess() 會再去叫 boySVG()：在 boySVG 那一層加，不要加兩次 */
const wrapP=fn=>function(L){const k=has(L);if(!k.length||HB()&&!L.__wantPR)return fn.apply(this,arguments);return ins(bare(fn,this,arguments,k),k.map(x=>wear(x,false)).join(''))};
const wrapB=fn=>function(L){const k=has(L);if(!k.length)return fn.apply(this,arguments);return ins(bare(fn,this,arguments,k),k.map(x=>wear(x,true)).join(''))};
Object.assign(window.CASTART36=window.CASTART36||{},{NAME,wrapP,wrapB,wear});
/* 第七季以後的帽子（貝雷帽、消防帽、安全帽、探險帽、耳罩、廚師帽…、星星眼罩、毛線帽）是另外包一層畫的，原本有三個問題，在這裡一起補（不動原本的檔）：
 *  1. 毛線帽要先拿下來再畫，跳舞用的打扮就記成沒戴，一跳就不見 → 記在 __h36，骨架圖照記的戴回去
 *  2. 王子版公主那一層和王子那一層各畫一頂 → 只留王子那一層畫的
 *  3. 王子的骨架圖最後一段是道具，帽子掉在「頭」外面，歪頭、走路不會跟 → 搬進頭那一段；胸前的徽章搬進身體那一段 */
const HATS=['beret43','firehat46','helmet49','explorerhat9','earmuff9','cap31','mask32','knit33'];
const hatP=fn=>function(L){const h=L&&L.head;if(!HATS.includes(h)||HB()&&L.__wantPR)return fn.apply(this,arguments);const w=L.__h36;try{L.__h36=h;if(HB())L.head='';return fn.apply(this,arguments)}finally{if(L.head!==h)L.head=h;if(w)L.__h36=w;else delete L.__h36}};
const hatB=fn=>function(L){if(!L||!L.__h36||L.head)return fn.apply(this,arguments);const b=[...arguments];b[0]=Object.assign({},L,{head:L.__h36});return fn.apply(this,b)};
const endOf=(s,i)=>{const re=/<g\b[^>]*>|<\/g>/g;re.lastIndex=i;let d=0,m;while((m=re.exec(s))){if(m[0]==='</g>'){if(!--d)return [m.index,m.index+4]}else if(!/\/>$/.test(m[0]))d++}return null};
const moveHat=fn=>function(){let s=String(fn.apply(this,arguments));try{const h0=s.indexOf('<g data-rs="head">');if(h0<0)return s;const re=/<g class="s\d+hat[" ]/g,B=[];let m;while((m=re.exec(s))){const h=endOf(s,h0),e=endOf(s,m.index);if(!h||!e)break;if(m.index>h0&&m.index<h[0]){re.lastIndex=e[1];continue}B.push(s.slice(m.index,e[1]));s=s.slice(0,m.index)+s.slice(e[1]);re.lastIndex=0}
  B.forEach(x=>{const c=/<circle cx="([\d.]+)" cy="([\d.]+)"/.exec(x),k=c&&+c[2]>80?s.lastIndexOf('<g data-rs="body">'):s.indexOf('<g data-rs="head">'),e=k<0?null:endOf(s,k);const at=e?e[0]:s.lastIndexOf('</g>');s=s.slice(0,at)+x+s.slice(at)})}catch(e){console.log('n36b3 hat',e)}return s};
princess=wrapP(princess);boySVG=wrapB(boySVG);
if(window.RIG&&RIG.girl){RIG.girl=wrapP(RIG.girl);if(RIG.boy)RIG.boy=wrapB(RIG.boy)}
/* 後面幾季的帽子是載入完才掛上去的（setTimeout 0），所以這一層也等它們掛好，再包在最外面 */
const own36=f=>{f.__b36=1;return f};
const top36=()=>{try{if(!princess.__b36)princess=own36(hatP(princess));if(!boySVG.__b36)boySVG=own36(hatB(boySVG));if(window.RIG&&RIG.girl){if(!RIG.girl.__b36)RIG.girl=own36(hatB(RIG.girl));if(RIG.boy&&!RIG.boy.__b36)RIG.boy=own36(hatB(moveHat(RIG.boy)))}}catch(e){console.log('n36b3 top',e)}};
setTimeout(top36,0);setTimeout(top36,500);
/* 走路側一點、轉圈的時候：眼鏡跟眼睛一起滑（用臉那一層的動作和圓形裁切），護目鏡的鏡片、髮帶的小結轉到後面就藏起來，背面只看得到帶子 */
const NS='http://www.w3.org/2000/svg';
const rigFix=o=>{if(typeof o!=='string'||!o.includes('c36wr'))return o;try{const t=document.createElement('template');t.innerHTML=o;const v=t.content.querySelector('svg');if(!v||v.querySelector('.c36rg'))return o;
 v.querySelectorAll('g.c36wr').forEach((g,i)=>{const z=g.closest('.rj-hz');if(z&&z.children.length===1)z.replaceWith(g);g.classList.add('c36rg');const id=g.dataset.w;
  if(id==='gls36'){const w=v.querySelector('.rz-fcl'),f=v.querySelector('.rz-fcl>.rj-fc');if(!w||!f)return;const w2=w.cloneNode(false),f2=f.cloneNode(false);while(g.firstChild)f2.appendChild(g.firstChild);w2.appendChild(f2);g.appendChild(w2)}
  const hz=(q,c)=>{const e=g.querySelector(q);if(!e)return;e.setAttribute('class','rj-j rj-hz '+c);e.setAttribute('style','--hr:20');e.removeAttribute('opacity');return e};
  if(id==='gog36'){hz('.c36k','rz-bk rz-b9');const e=hz('.c36a','rz-b0'),u='c36cp'+Math.random().toString(36).slice(2,8);if(e){const c=document.createElementNS(NS,'clipPath');c.id=u;c.innerHTML='<ellipse cx="60" cy="46" rx="31" ry="34"/>';const o2=document.createElementNS(NS,'g');o2.setAttribute('clip-path',`url(#${u})`);e.replaceWith(o2);o2.appendChild(e);o2.before(c)}}
  if(id==='band36')hz('.c36c','rz-b2')});return t.innerHTML}catch(e){console.log('n36b3 rig',e);return o}};
if(window.RIG&&RIG.rig){const _r=RIG.rig;RIG.rig=function(){return rigFix(_r.apply(this,arguments))}}
/* 換裝間的格子：放展示圖（公主版的格子是在這個檔之前就包好的畫法，畫不到這三樣） */
{const _c=window.__b33cl;if(typeof _c==='function')window.__b33cl=function(it){return it&&NAME[it.id]?ic(it.id):_c.apply(this,arguments)}}
/* 展示圖（100×100） */
const ic=(id)=>{const I=C6.Ink();let s=E(50,88,30,4,'#3A2A5A',' opacity=".16"');
 if(id==='gog36')s+=T(50,50,0,SL('M-34 4Q-38 -26 0 -28Q38 -26 34 4','#6E4020',8)+SL('M-34 4Q-38 -26 0 -28Q38 -26 34 4','#8E5A34',5.500)+SL('M-35 2Q-37 -23 0 -25.500Q37 -23 35 2','#E8C294',.9,.8,' stroke-dasharray="2.600 2"'))+`<g transform="translate(50 60) scale(2.060) rotate(7) translate(-60 -28.800)">${W.gog(I)}</g>`.replace(/<path d="M30 [^>]*>/g,'').replace(/<rect x="3[56][^>]*>/g,'');
 else if(id==='gls36')s+=SL('M12 46Q8 30 20 26M88 46Q92 30 80 26','#A95A17',4.500)+`<g transform="translate(50 54) scale(2.050) translate(-60 -57)">${W.gls(I,0,9.700)}</g>`.replace(/<path d="M41[^>]*>/,'');
 else if(id==='band36')s+=E(50,46,36,20,'none',' stroke="#B93E36" stroke-width="9"')+`<g transform="translate(50 60) scale(1.500 1.420) translate(-60 -34) translate(0 68) scale(1 -1)">${W.band(I).replace(/<path d="M40.5[^>]*>/,'')}</g>`+`<g transform="translate(58 46) scale(1.700) translate(-68 -26)">${W.bow(I)}</g>`;
 return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="c36it" aria-hidden="true">${I.def()}${s}</svg>`};
CASTART36.item=id=>NAME[id]?ic(id):'';
/* 換裝間：有了才放進清單 */
IDS.forEach(id=>{if(!ITEM[id])ITEM[id]={id,slot:SLOT[id],name:NAME[id],price:0,cast36:1}});
const sync=()=>{try{IDS.forEach(id=>{const on=(S.owned||[]).includes(id),i=ITEMS.findIndex(x=>x.id===id);if(on&&i<0)ITEMS.push(ITEM[id]);else if(!on&&i>=0)ITEMS.splice(i,1);if(!on&&S.look&&S.look[SLOT[id]]===id)S.look[SLOT[id]]=''});if(S.look&&S.look.head==='gls36'){S.look.head='';S.look.clip='gls36'}}catch(e){}};sync();CASTART36.sync=sync;
{const _w=SCREENS.wardrobe;if(typeof _w==='function'){const f=function(){sync();return _w.apply(this,arguments)};Object.assign(f,_w);SCREENS.wardrobe=f}}
}catch(e){console.log('n36b3',e);window.__c36b3err=String(e&&e.stack||e)}}).toString()+')()')})();
