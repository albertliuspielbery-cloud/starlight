/* ================= 3.3 關卡開場卡、過關卡、禮物視窗換新樣子（n34a6_cards.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 只換樣子：句子、語音、寶石、星星、皇冠、禮物怎麼給、點一下就往下的速度都沒有動。卡片裡的東西還是原本那些（.card .rhead .rbody h2 #cont …），所以各檔加的小寶箱、心的小書、亂猜少寶石照舊。
 *  1 開場卡（.o34）：這一關的朋友大大的站在場景裡，說話泡泡就是卡片；關卡名字一塊牌子，自己量寬度，一行放得下就不斷行，放不下才在中間平均斷。
 *  2 過關卡（.d34）：奶油色卡片、紫色頭帶、三顆大星星；禮物區是有光芒的小舞台。主角和寵物露在卡片下面，會開心一下。
 *  3 幫忙成功、寶物徽章、考試結果、「遊樂園有新東西」（.c34）：同一套奶油色；禮物名字各放各的格子，不會疊在一起。
 * window.__a34oldcd=1 看改之前的樣子（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const Q=(s,r)=>r.querySelector(s);
const SP='M32 5.500c1.700 0 2.900 1 3.700 2.700l5.500 11.600 12.600 1.700c4 .6 5.300 4.200 2.500 7l-9.200 8.900 2.300 12.600c.7 3.800-2.600 6-5.900 4.200L32 48.100 20.500 54.200c-3.300 1.800-6.600-.4-5.900-4.200l2.300-12.600-9.200-8.900c-2.800-2.800-1.500-6.400 2.500-7l12.600-1.700 5.500-11.600c.8-1.700 2-2.700 3.700-2.700Z';
let n=0;const star=on=>{const g='c34s'+(++n);return `<svg viewBox="0 0 64 62" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${on?'#FFF2A0':'#B79AE8'}"/><stop offset="1" stop-color="${on?'#FFB42E':'#9A79D6'}"/></linearGradient></defs><path d="${SP}" fill="url(#${g})" stroke="${on?'#E08A1E':'#8A66CC'}" stroke-width="2.600" stroke-linejoin="round"/>${on?'<path d="M20 24Q26 22 29 14" fill="none" stroke="#FFFFFF" stroke-width="3.600" stroke-linecap="round" opacity=".85"/>':''}</svg>`};
/* ---------- 開場卡的名字：分成「第幾關」和名字，量到剛好一行 ---------- */
function title(ov){const h=Q('.card>h2',ov);if(!h)return;if(!h.dataset.t34){const m=/^(第\s*\d+\s*關)(・)(.+)$/.exec(h.textContent.trim());h.dataset.t34='1';if(m){const pr=/^(自由練習)・(.+)$/.exec(m[3]);h.innerHTML=`<small></small><i>${m[2]}</i><b></b>`;h.firstChild.textContent=pr?pr[1]:m[1];h.lastChild.textContent=pr?pr[2]:m[3]}else{const b=document.createElement('b');b.textContent=h.textContent;h.textContent='';h.appendChild(b)}}
 const b=h.querySelector('b'),c=h.parentNode;b.classList.remove('two');const mx=Math.min(44,Math.max(28,Math.round(Math.min(innerWidth*.085,innerHeight*.07)))),w=c.clientWidth-64;if(w<80)return;let f=mx;b.style.fontSize=f+'px';while(f>21&&b.scrollWidth>w)b.style.fontSize=(--f)+'px';if(b.scrollWidth>w){b.classList.add('two');if(window.PH34)PH34(b);b.style.fontSize='24px'}}
/* ---------- 開場卡：寵物不要躲在朋友（或卡片）後面 —— 直放時寵物站在朋友前面、朋友往左讓；橫放時整組往左讓；真的放不下才不畫寵物 ---------- */
const ink34=(v,x,y,w)=>{try{const q=v.viewBox.baseVal,b=v.getBBox(),k=w/q.width;return {l:x+(b.x-q.x)*k,r:x+(b.x+b.width-q.x)*k,t:y+(b.y-q.y)*k,b:y+(b.y+b.height-q.y)*k}}catch(e){return null}};
function petfit(ov){const f=Q(':scope>.face',ov),c=Q(':scope>.card',ov),st=ov.parentNode,pv=st&&Q('#pet svg',st),fv=f&&Q('svg',f);if(!c||!fv)return;f.style.translate=f.style.height=c.style.translate='';ov.classList.remove('nop34','pf34');if(!pv)return;
 const O=ov.getBoundingClientRect(),pr=pv.getBoundingClientRect();if(pr.width<4||!O.width)return;const P=ink34(pv,pr.left,pr.top,pr.width);if(!P)return;P.l=Math.max(P.l,pr.left);P.r=Math.min(P.r,pr.right);
 const F=()=>ink34(fv,O.left+f.offsetLeft,O.top+f.offsetTop,f.offsetWidth),C=()=>({l:O.left+c.offsetLeft,r:O.left+c.offsetLeft+c.offsetWidth,t:O.top+c.offsetTop,b:O.top+c.offsetTop+c.offsetHeight});const hit=A=>A&&A.t<P.b-6&&A.b>P.t+6&&A.l<P.r;const edge=O.left+8;
 const land=innerWidth>innerHeight&&innerHeight<=520;
 if(land){const A=C();let need=hit(A)?A.r-(P.l-4):0;const a=F();if(a&&hit(a))need=Math.max(need,a.r-(P.l-4));if(need>1){const room=Math.max(0,Math.min(a?a.l:1e4,A.l)-edge);if(need<=room){c.style.translate=f.style.translate=(-Math.ceil(need))+'px 0'}else ov.classList.add('nop34')}return}
 // 直放：主角和寵物站到朋友前面（整隻都看得到）；朋友往左讓，疊到太多才縮小一點
 const T=Q('#team',st);let a=F();if(!T||C().b>T.getBoundingClientRect().top+10){if(hit(C())||hit(a)&&a.r>P.l+4)ov.classList.add('nop34');return}ov.classList.add('pf34');if(!hit(a))return;
 const w=a.r-a.l,mx=(P.l-4-edge)/.58;if(a.r<=P.l-4)return;if(w>mx&&mx>40){f.style.height=Math.floor(f.offsetHeight*Math.max(.7,mx/w))+'px';a=F()}
 const mv=Math.min(a.r-(P.l-4),a.l-edge);if(mv>1)f.style.translate=(-Math.floor(mv))+'px 0'}
/* 積木塔的禮物：小圖示空的時候補上去（遊戲還沒打開的章，核心拿不到畫面代號） */
const gi34=r=>{try{r.querySelectorAll('.g22where .gi,.g22bfi .gi').forEach(g=>{if(g.firstElementChild||!/積木塔/.test((g.parentNode.textContent||'')))return;const s=ICONART['i:tower33'];if(s)g.innerHTML=s})}catch(e){}};
try{const _g=REWARD.g22;if(typeof _g==='function')REWARD.g22=function(card){const r=_g.apply(this,arguments);try{const mo=new MutationObserver(()=>gi34(card));mo.observe(card,{childList:true,subtree:true});setTimeout(()=>mo.disconnect(),20000);gi34(card)}catch(e){}return r}}catch(e){}
/* ---------- 「選一件禮物」的小圖：只畫那一件（衣服掛衣架、鞋子、項鍊、氣球都跟換裝間一樣，B33 的 __b33cl）；帽子、髮夾、髮型戴在整個頭上；耳環畫一對大的 ---------- */
const ONE34=['head','prop','neck','ear','clip','back','wrist','shoe'];
const lk34=it=>{const L=Object.assign({},S.look);ONE34.forEach(k=>{if(k!==it.slot)L[k]=''});L[it.slot]=it.id;const b=window.HERO==='prince';if(it.slot==='dress'&&!b)L.hs='bun';if(it.slot==='shoe'&&b&&ITEM.b_tee)L.dress='b_tee';return L};
const calm34=h=>String(h).replace(/<animate[\s\S]*?(?:\/>|<\/animate(?:Transform)?>)/g,'').replace(/ class="(?:breathe|bob|sway)"/g,'');
function ear34(it){const g='e34'+(++n),dr=e=>{const d=document.createElement('div');d.innerHTML=calm34(princess(Object.assign(lk34(it),{ear:e,__g:g}),'','0 0 120 172'));return d.firstElementChild};const A=dr(it.id),N=dr('');if(!A||!N)return '';
 const lv=v=>[...v.querySelectorAll('path,circle,ellipse,rect,polygon,line,polyline,text,use')].filter(e=>!e.closest('defs,clipPath,mask,filter'));const M={};lv(N).forEach(e=>{const k=e.outerHTML;M[k]=(M[k]||0)+1});lv(A).forEach(e=>{const k=e.outerHTML;if(M[k]>0){M[k]--;e.remove()}});
 const L=lv(A);if(!L.length||L.length>160)return '';const box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:120px;height:172px;visibility:hidden;pointer-events:none;overflow:hidden';A.setAttribute('width','120');A.setAttribute('height','172');box.appendChild(A);document.body.appendChild(box);
 const o=A.getBoundingClientRect(),B=[null,null];L.forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return;const x=r.left-o.left,y=r.top-o.top,i=x+r.width/2<60?0:1,b=B[i];B[i]=b?[Math.min(b[0],x),Math.min(b[1],y),Math.max(b[2],x+r.width),Math.max(b[3],y+r.height)]:[x,y,x+r.width,y+r.height]});box.remove();if(!B[0]||!B[1])return '';
 const z=Math.max(...B.map(b=>Math.max((b[2]-b[0])*1.5,b[3]-b[1])))+2;if(z>40)return '';const v=B.map(b=>[(b[0]+b[2])/2-z/3,(b[1]+b[3])/2-z/2,z/1.5,z].map(q=>q.toFixed(2)).join(' '));
 return `<svg viewBox="0 0 100 100" class="p34"><svg x="4" y="17" width="44" height="66" viewBox="${v[0]}">${A.innerHTML}</svg><svg x="52" y="17" width="44" height="66" viewBox="${v[1]}">${A.innerHTML}</svg></svg>`}
/* 量實際看得到的範圍，放大放正中間（有的配件會縮在角落） */
const fit34=h=>{const d=document.createElement('div');d.innerHTML=h;const v=d.firstElementChild,q=((v&&v.getAttribute('viewBox'))||'').split(/[\s,]+/).map(Number);if(q.length!==4||!(q[2]>0))return h;v.setAttribute('width','200');v.setAttribute('height',200*q[3]/q[2]);d.style.cssText='position:fixed;left:0;top:0;visibility:hidden;pointer-events:none';document.body.appendChild(d);const o=v.getBoundingClientRect(),k=q[2]/200;let b=null;v.querySelectorAll('path,circle,ellipse,rect,polygon,line,polyline').forEach(e=>{if(e.closest('defs,clipPath,mask,filter'))return;const c=getComputedStyle(e);if(c.display==='none'||c.fill==='none'&&c.stroke==='none')return;for(let p=e;p&&p!==v;p=p.parentNode)if(+getComputedStyle(p).opacity===0)return;const t=e.getBoundingClientRect();if(t.width<.4&&t.height<.4)return;const x=(t.left-o.left)*k,y=(t.top-o.top)*k,X=x+t.width*k,Y=y+t.height*k;b=b?[Math.min(b[0],x),Math.min(b[1],y),Math.max(b[2],X),Math.max(b[3],Y)]:[x,y,X,Y]});d.remove();if(!b)return h;
 const z=Math.max(b[2]-b[0],b[3]-b[1],3)*1.2;v.removeAttribute('width');v.removeAttribute('height');v.setAttribute('viewBox',[q[0]+(b[0]+b[2])/2-z/2,q[1]+(b[1]+b[3])/2-z/2,z,z].map(x=>x.toFixed(2)).join(' '));return v.outerHTML};
const head34=it=>calm34(princess(lk34(it),'class="p34 hd34"',it.slot==='head'&&window.W5&&W5.hvb&&W5.on()&&W5.hvb(it.id,window.HERO==='prince',[14,-9,92,92])||'14 -9 92 92'));
const pic34=it=>{try{if(['ear','head','clip','hair','hs'].includes(it.slot))return it.slot==='ear'&&ear34(it)||head34(it);const h=window.__b33cl&&window.__b33cl(it,lk34,L=>calm34(princess(L,'',it.slot==='dress'?'4 66 112 108':'0 0 120 172')));const h2=h&&/^(prop|neck|back)$/.test(it.slot)?fit34(String(h).trim()):h;return h2?String(h2).replace(/^\s*<svg\b/,`<svg class="p34${it.slot==='back'?' bk34':''}"`):calm34(princess(lk34(it),'class="p34"','0 -6 120 180'))}catch(e){console.log('a34 pic',e);return ''}};window.__pic34=pic34;
/* 「戴上水手服了」→「穿上水手服了」：只改卡片上的字，念的那句本來就是「得到…了」 */
const on34=it=>it.slot==='dress'||it.slot==='shoe'?'穿上':it.slot==='prop'?'拿到':it.slot==='hair'?'換上':it.slot==='back'?(/披風/.test(it.name)?'披上':/背包/.test(it.name)?'背上':'戴上'):'戴上';
try{const _w=wearShow;wearShow=function(card,it,finish,msg){try{if(it&&msg==='戴上'+it.name+'了！')msg=on34(it)+it.name+'了！'}catch(e){}return _w.call(this,card,it,finish,msg)}}catch(e){}
try{const _pk=REWARD.pick;if(typeof _pk==='function')REWARD.pick=function(card){const r=_pk.apply(this,arguments);if(!window.__a34oldcd)try{card.querySelectorAll('.gift[data-id]').forEach(b=>{const it=ITEM[b.dataset.id],v=b.querySelector('svg'),h=it&&v&&pic34(it);if(h)v.outerHTML=h})}catch(e){console.log('a34 pick',e)}return r}}catch(e){}
function dress(ov,host){const c=Q(':scope>.card',ov);if(!c||window.__a34oldcd)return;const st=!!(host&&host.classList&&host.classList.contains('stage'));if(!st&&!c.matches('.g22bf,.tr31card'))return;
 ov.classList.add('v34');c.classList.add('c34');gi34(ov);
 if(st&&Q(':scope>.rhead',c)){ov.classList.add('d34');const s=Q('.rstars',c);if(s){const off=Q('i',s),k=off?off.textContent.length:0,on=Math.max(0,3-k);s.innerHTML=[0,1,2].map(i=>`<span class="s34${i<on?' on':''}" style="--k:${i}">${star(i<on)}</span>`).join('');s.setAttribute('role','img');s.setAttribute('aria-label',on+' 顆星')}
  const rb=Q('.rbody',c);if(rb&&window.PH34){const w=()=>rb.querySelectorAll(':scope>h2,:scope>p').forEach(x=>PH34(x));w();new MutationObserver(w).observe(rb,{childList:true})}
  setTimeout(()=>{try{if(ov.isConnected&&!RM()&&!document.body.classList.contains('lite')&&typeof prHappy==='function')prHappy()}catch(e){}},350)}
 else if(st&&Q(':scope>.face+h2',c)&&!c.matches('.eaend,.exres')&&Q(':scope>.btn',c)){ov.classList.add('o34');const f=Q(':scope>.face',c);ov.appendChild(f);c.querySelectorAll(':scope>p').forEach(x=>{if(/！一共五題，加油喔！$/.test(x.textContent.trim())&&!x.firstElementChild)x.innerHTML=x.innerHTML.replace('！一共五題','！<br>一共五題');window.PH34&&PH34(x)});const go=()=>{if(!ov.isConnected)return;title(ov);if(!window.__a34oldpet)try{petfit(ov)}catch(e){console.log('a34 petfit',e)}};Promise.resolve().then(go);requestAnimationFrame(()=>requestAnimationFrame(go));try{document.fonts&&document.fonts.ready.then(go)}catch(e){}setTimeout(go,300)}
 else if(st){ov.classList.add('y34');if(window.PH34)c.querySelectorAll(':scope>p').forEach(x=>PH34(x))}}
const _ov=overlay;overlay=function(host){const ov=_ov.apply(this,arguments);try{dress(ov,host)}catch(e){console.log('n34a6 dress',e)}return ov};
addEventListener('resize',()=>{try{document.querySelectorAll('.overlay.o34').forEach(o=>{title(o);petfit(o)})}catch(e){}});
window.CARD34={title,dress,star};
const css=document.createElement('style');css.id='a34css6';css.textContent=`
/* 共同：奶油色卡片 */
.overlay.v34{background:radial-gradient(circle at 50% 42%,rgba(255,238,190,.20),rgba(44,24,100,.46) 78%)}
.overlay>.card.c34{--gold:#8A46B4;--goldline:#F0CC84;color:#4A3560;background:linear-gradient(180deg,#FFFEF9,#FFF3DC);border:4px solid #F4C65E;border-radius:32px;box-shadow:0 0 0 3px rgba(255,244,206,.55),0 14px 34px rgba(40,18,90,.42),inset 0 0 0 3px #FFFFFF}
.overlay>.card.c34 p{color:#4A3560;text-wrap:balance}.overlay>.card.c34 p.small{color:#79658E}
.overlay>.card.c34 h2{color:#8A46B4;text-wrap:balance;line-height:1.25}
.overlay>.card.c34 .earn b{color:#C8551E}
/* 1 開場卡 */
.overlay.o34{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:10px 12px 12px;background:linear-gradient(180deg,rgba(255,236,190,.10),rgba(44,24,100,.16) 70%,rgba(44,24,100,0))}
.stage:has(>.v34)>.talk,.stage:has(>.v34)>.play,.stage:has(>.o34) .qdots{visibility:hidden}
.o34>.card.c34{position:relative;overflow:visible;flex:none;max-width:560px;margin:34px 0 26px;padding:0 20px 20px;gap:12px;border-color:#F4C65E}
.o34>.card.c34::after{content:'';position:absolute;left:22%;bottom:-21px;width:34px;height:34px;background:#FFF3DC;border-right:4px solid #F4C65E;border-bottom:4px solid #F4C65E;border-radius:0 0 8px 0;transform:skewX(18deg) rotate(45deg);clip-path:polygon(calc(100% - 9px) 0,100% 0,100% 100%,0 100%,0 calc(100% - 9px))}
.o34>.card.c34>h2{box-sizing:border-box;width:calc(100% + 10px);margin:-34px -5px 2px;padding:7px 12px 10px;display:flex;flex-direction:column;align-items:center;color:#fff;text-shadow:0 2px 0 rgba(120,20,60,.45);background:linear-gradient(180deg,#FF93BA,#E25782);border:4px solid #FFE7A0;border-radius:26px;box-shadow:0 0 0 2px #E0A83A,0 7px 14px rgba(90,20,60,.28);line-height:1.2}
.o34>.card.c34>h2 small{font-size:clamp(17px,2.200vmin,24px);opacity:.96}.o34>.card.c34>h2 i{display:none}
.o34>.card.c34>h2 b{font-weight:400;white-space:nowrap;max-width:100%}.o34>.card.c34>h2 b.two{white-space:normal;text-wrap:balance}
.o34>.card.c34>p{font-size:clamp(21px,2.900vmin,29px);line-height:1.5;text-wrap:balance}
.o34>.card.c34>p.small{font-size:clamp(16px,2vmin,20px);background:#F3E9FF;color:#6A4A96;border-radius:999px;padding:4px 16px;line-height:1.35;text-wrap:balance}
.o34>.card.c34>.btn{min-width:min(100%,230px);min-height:64px;font-size:clamp(26px,3.600vmin,36px)}
.o34>.face{flex:0 1 auto;height:clamp(140px,31vh,330px);min-height:0;align-self:flex-start;margin-left:5%;animation:c34in .5s ease-out both;pointer-events:none}
.stage:has(>.o34.nop34) #pet{visibility:hidden}.stage:has(>.o34.pf34)>.cast{z-index:6;pointer-events:none}
.o34>.face svg{height:100%;width:auto;display:block;overflow:visible;filter:drop-shadow(0 6px 8px rgba(40,20,80,.28))}
@keyframes c34in{from{opacity:0;translate:-26px 0}to{opacity:1;translate:0 0}}
/* 2 過關卡 */
.overlay.d34{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px 12px 8px}
.stage>.overlay.v34:not(.o34)::after{content:'';flex:0 1000 clamp(84px,19vh,168px)}
.d34>.card.c34{position:relative;padding:0 0 16px;gap:10px;max-width:540px;flex:0 1 auto;min-height:0}
.d34>.card.c34>*{flex-shrink:0}
.d34>.card.c34>.rhead{box-sizing:border-box;width:100%;padding:8px 16px 10px;border:0;display:grid;grid-template-columns:minmax(64px,1fr) auto minmax(64px,1fr);align-items:center;gap:0 10px;border-radius:26px 26px 0 0;background:radial-gradient(60% 120% at 50% 0,rgba(255,240,190,.55),rgba(255,240,190,0)),linear-gradient(180deg,#B98CF2,#8D5FDB)}
.d34 .rhead>div{display:contents}
.d34 .rhead .rstars{grid-column:1 / -1;grid-row:1;display:flex;justify-content:center;align-items:flex-end;gap:4px;letter-spacing:0;font-size:0}
.d34 .s34{width:clamp(50px,7vmin,72px);animation:c34star .45s ease-out both;animation-delay:calc(.15s + var(--k)*.16s)}.d34 .s34:nth-child(2){width:clamp(64px,9vmin,92px);margin:0 -2px 4px}.d34 .s34 svg{display:block;width:100%;height:auto;filter:drop-shadow(0 3px 3px rgba(70,30,120,.35))}
@keyframes c34star{from{opacity:0;translate:0 -18px}to{opacity:1;translate:0 0}}
.d34 .rhead b{grid-row:2;grid-column:2;color:#fff;font-size:clamp(24px,3.400vmin,34px);text-shadow:0 2px 0 rgba(70,30,130,.55);white-space:nowrap}
.d34 .rhead .rgem{grid-row:2;grid-column:1;justify-self:start;width:46px}
.d34 .rhead .earn{grid-row:2;grid-column:3;justify-self:end;flex-wrap:nowrap;gap:3px;background:#FFFDF6;border-radius:999px;padding:2px 11px 2px 6px;box-shadow:0 2px 0 rgba(70,30,130,.35)}.d34 .rhead .earn svg{width:26px;height:26px}.d34 .rhead .earn b{font-size:23px;color:#C8551E;text-shadow:none}
.d34 .lvbonus{margin:0 12px;gap:8px}.d34 .lvbonus b{background:linear-gradient(180deg,#FFF6D2,#FFE29A);border:2px solid #F0B73E;color:#7A4600;font-size:17px;padding:2px 14px}.d34 .lvbonus b.lfpen{background:#EFE8F8;border-color:#CDBCE6;color:#6A5684}
.d34>.card.c34>.fnew{margin:0 14px}.c34 .fnew b{color:#8A46B4;text-shadow:none}
.d34>.card.c34>.rbody{box-sizing:border-box;width:calc(100% - 28px);margin:0 14px;padding:14px 12px 16px;border-radius:24px;min-height:178px;gap:10px;position:relative;box-shadow:inset 0 0 0 3px #FFE3A2;
 background:radial-gradient(circle at 50% 42%,rgba(255,255,255,.96),rgba(255,255,255,0) 62%),linear-gradient(180deg,rgba(255,214,228,0) 74%,#FFD9E6 74%,#FFC6DA),repeating-conic-gradient(from 7deg at 50% 42%,#FFF6D4 0 15deg,#FFE9AE 15deg 30deg)}
.d34>.card.c34>.rbody:has(>.scroll),.d34>.card.c34>.rbody:has(.s13nb),.d34>.card.c34>.rbody:has(.s12nb){background:none;box-shadow:none;padding:8px 4px 4px;width:calc(100% - 16px);margin:0 8px}
.d34 .rbody>.gembig{width:clamp(112px,17vmin,150px);filter:drop-shadow(0 8px 6px rgba(120,60,100,.28))}
.d34 .rbody>h2{font-size:clamp(24px,3.400vmin,34px)}
.d34 .rbody>p{font-size:clamp(19px,2.500vmin,23px);font-weight:400;text-wrap:balance}.d34 .rbody>p.small{font-size:17px}
.d34 .rbody>.btn{min-height:58px;min-width:210px}
.d34 .petshow{height:clamp(130px,22vh,190px)}
.d34 .gifts{gap:10px}.d34 .gift{background:linear-gradient(180deg,#FFFFFF,#FFF0F7);border:3px solid #F7A9C8;border-radius:22px;box-shadow:0 5px 0 rgba(226,87,130,.28);padding:8px 5px 10px}.d34 .gift:nth-child(2){background:linear-gradient(180deg,#FFFFFF,#EAF6FF);border-color:#8CC4F2;box-shadow:0 5px 0 rgba(60,130,200,.28)}.d34 .gift:nth-child(3){background:linear-gradient(180deg,#FFFFFF,#EFFBEA);border-color:#93D68A;box-shadow:0 5px 0 rgba(70,160,70,.26)}.d34 .gift svg.p34{border-radius:18px;background:linear-gradient(180deg,#D9CDF6,#C6B6EE)}.d34 .gift svg.bk34{background:linear-gradient(180deg,#D3ECFB,#B2D8F4)}.d34 .gift svg.hd34{background:linear-gradient(180deg,#E9E1FB,#D3C6F3)}.d34 .gift span{color:#4A3560;font-size:clamp(16px,2.200vmin,20px);line-height:1.25;text-wrap:balance}
.d34 .chests{flex-wrap:nowrap;gap:3%;width:100%}.d34 .chest{width:min(31%,150px);filter:drop-shadow(0 6px 5px rgba(120,60,100,.28))}
.d34 .rbox{width:clamp(140px,22vmin,190px);filter:drop-shadow(0 8px 6px rgba(120,60,100,.28))}
.d34 .rainfield{border:3px solid #FFFFFF;background:radial-gradient(60px 26px at 18% 16%,#fff 96%,transparent),radial-gradient(44px 22px at 28% 13%,#fff 96%,transparent),radial-gradient(70px 28px at 80% 24%,#fff 96%,transparent),radial-gradient(46px 22px at 69% 21%,#fff 96%,transparent),radial-gradient(120% 60px at 50% 100%,#BFE8A8 97%,transparent),linear-gradient(180deg,#9FD6FF,#E2F5FF 80%);box-shadow:0 0 0 2px #9CCBEE}
.c34 .rcount{color:#C8551E}.d34 .whl{width:min(290px,60vw)}.d34 .rwmini{width:min(330px,68vw)}.d34 .bin b{color:#C8551E}
.d34 .tr31chest{right:5px;bottom:6px;width:60px;height:56px}.d34 .rbody>.btn{max-width:calc(100% - 112px)}
.v34>.card.c34 .ld21nx{box-shadow:0 4px 0 #B97A1A,0 6px 12px rgba(120,60,20,.3)}
/* 幫忙成功 */
.overlay.y34{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px 12px 8px}
.y34>.card.c34:not(.exres):not(.eaend){flex:0 1 auto;min-height:0;padding:18px 20px 20px;background:radial-gradient(circle at 50% 38%,rgba(255,255,255,.96),rgba(255,255,255,0) 56%),repeating-conic-gradient(from 7deg at 50% 38%,#FFF8DC 0 15deg,#FFEDB8 15deg 30deg)}
.y34>.card.c34:not(.exres):not(.eaend)>h2{font-size:clamp(28px,4.400vmin,40px)}.y34 .petshow{height:clamp(150px,28vh,240px)}.y34 .petshow .bob{display:block;height:100%}.y34 .petshow .bob svg{height:100%;width:auto}.y34 .btn{min-height:62px;min-width:220px}
/* 遊樂園大禮物 */
.card.c34.g22card{padding:0 0 14px!important}.c34 .g22tag{background:linear-gradient(180deg,#FFF6D2,#FFE29A);border:2px solid #F0B73E;margin-top:0}
.card.c34.g22card .g22tap{color:#B24A0E}.card.c34.g22card .g22name{color:#D2417A;text-shadow:0 2px 0 #fff}.card.c34.g22card .g22where{color:#4A3560}.card.c34.g22card .g22where b{color:#8A46B4}.card.c34.g22card .g22where .gi,.c34 .g22bfi .gi{background:#F1E6FF}.card.c34.g22card .g22keep{color:#6E5A86}
/* 3 遊樂園有新東西 */
.overlay.v34.g22bfov,.overlay.v34.tr31ov{position:fixed;inset:0;border-radius:0;z-index:30}
.card.c34.g22bf{width:min(600px,94%);max-width:none;overflow:visible;gap:12px;padding:0 16px 20px!important}
.card.c34.g22bf .g22tag{order:1}.card.c34.g22bf h2{order:0;box-sizing:border-box;width:calc(100% + 6px);margin:-30px -3px 0;padding:9px 10px 12px;color:#fff;font-size:clamp(27px,4.400vmin,38px);text-shadow:0 2px 0 rgba(120,20,60,.45);background:linear-gradient(180deg,#FF93BA,#E25782);border:4px solid #FFE7A0;border-radius:26px;box-shadow:0 0 0 2px #E0A83A,0 7px 14px rgba(90,20,60,.28)}
.card.c34.g22bf .g22bfrow{order:2;flex-wrap:nowrap;align-items:stretch;gap:10px}.card.c34.g22bf .g22ok{order:3;min-width:200px;min-height:62px}
.c34 .g22bfi{flex:1 1 0;min-width:0;width:auto;max-width:190px;box-sizing:border-box;padding:10px 6px 9px;gap:6px;border-radius:22px;background:linear-gradient(180deg,#FFFFFF,#FFF0F7);border:3px solid #F7A9C8;box-shadow:0 5px 0 rgba(226,87,130,.24)}
.c34 .g22bfi:nth-child(2){background:linear-gradient(180deg,#FFFFFF,#EAF6FF);border-color:#8CC4F2;box-shadow:0 5px 0 rgba(60,130,200,.24)}.c34 .g22bfi:nth-child(3){background:linear-gradient(180deg,#FFFFFF,#EFFBEA);border-color:#93D68A;box-shadow:0 5px 0 rgba(70,160,70,.24)}
.c34 .g22bfi .pic{width:100%;max-width:140px;height:auto;aspect-ratio:1;background:none;box-shadow:none;border-radius:16px}.c34 .g22bfi .pic svg{width:92%;height:92%}
.c34 .g22bfi b{flex:1 1 auto;display:flex;align-items:center;justify-content:center;color:#4A3560;font-size:clamp(17px,2.600vmin,23px);line-height:1.22;text-wrap:balance;text-align:center}
.c34 .g22bfi small{flex-direction:row!important;flex-wrap:wrap;justify-content:center;gap:2px 5px;color:#6A4A96;font-size:clamp(15px,2vmin,18px);line-height:1.2;text-align:center}
.card.c34.tr31card{padding:18px 20px 22px}
.stage .card.c34.exres .exscore b{color:#C8551E}.overlay>.card.c34 .lab{color:#6A4A96}.overlay>.card.c34 p.rstars{color:#FFB400;font-size:28px;line-height:1.2}.overlay>.card.c34.exres{gap:8px;padding:14px 20px 16px}.c34.exres .promcard.done{box-sizing:border-box;background:#FFF6DC;border:2px dashed #F0B73E;padding:5px 88px 6px 18px;margin:4px 0}.c34.exres .promcard.done .lab{letter-spacing:0;white-space:nowrap}.c34.exres .row .btn,.c34.exres .row .btn2{flex:0 1 auto;min-width:0;white-space:nowrap}.c34.exres .row .btn{padding-left:44px;padding-right:44px}.c34.exres .pstamp{right:8px;top:50%;translate:0 -50%;font-size:17px}.c34.exres .exwrong{margin:4px 0}.c34.exres .exwrong .lab{width:100%;text-align:center;font-size:16px}
.c34.exres>.row{flex-wrap:nowrap;justify-content:center;gap:12px;position:sticky;bottom:-16px;z-index:2;width:100%;box-sizing:border-box;margin-bottom:-16px;padding:8px 0 14px;background:linear-gradient(180deg,rgba(255,243,220,0),#FFF3DC 26%)}.c34 .rstars{color:#FFB400}.c34 .rstars i{color:#D9CDEB}
/* 直放平板：卡片寬一點 */
@media (min-width:700px) and (orientation:portrait){.d34>.card.c34,.o34>.card.c34{max-width:640px}}
/* 矮一點的直放手機：主角不用全部露出來 */
@media (orientation:portrait) and (max-height:760px){.o34>.card.c34{gap:9px;padding-bottom:14px;margin-bottom:22px}.o34>.card.c34>.btn{min-height:58px}.o34>.face{height:26vh}}
@media (orientation:portrait) and (max-height:760px){
 .d34>.card.c34{gap:7px;padding-bottom:10px}.d34>.card.c34>.rhead{padding:3px 12px 5px}.d34 .s34{width:36px}.d34 .s34:nth-child(2){width:46px;margin:0 -1px 2px}.d34 .rhead b{font-size:23px}.d34 .rhead .rgem{width:38px}
 .d34>.card.c34>.rbody{padding:9px 10px 10px;gap:7px;min-height:150px}.d34 .rbody>h2{font-size:24px;margin:0}.d34 .rbody>p{margin:0}.d34 .rbody>.btn{min-height:52px}
 .d34 .lvbonus b{font-size:16px;padding:0 12px}.d34 .rcount{font-size:24px}
}
@media (orientation:portrait) and (max-height:760px){.overlay>.card.c34.exres{gap:4px;padding:10px 14px 12px}.c34.exres>h2{font-size:25px;margin:0}.c34.exres .exscore{margin:0;font-size:22px}.c34.exres .exscore b{font-size:28px}.overlay>.card.c34.exres p.rstars{font-size:24px;margin:0}.c34.exres .exbadge svg{width:62px;height:62px}.c34.exres>p{font-size:17px;line-height:1.35;margin:0}.c34.exres .mnemo2{font-size:16px;padding:0 8px}.c34.exres>.row{bottom:-12px;margin-bottom:-12px;padding:6px 0 10px}.c34.exres .row .btn,.c34.exres .row .btn2{min-width:0;min-height:48px;font-size:21px}}
/* 橫放手機 */
@media (orientation:landscape) and (max-height:520px){
 .stage>.overlay.o34{flex-direction:row-reverse;align-items:center;justify-content:center;padding:4px 92px 4px 6px;gap:20px}
 .stage>.overlay.o34>.card.c34{display:flex;flex-direction:column;flex:0 1 470px;margin:18px 0 0;padding:0 14px 10px;gap:6px;max-width:470px}
 .stage>.overlay.o34>.card.c34>*{grid-column:auto}
 .o34>.card.c34::after{left:-17px;bottom:26%;width:26px;height:26px;border:0;border-left:4px solid #F4C65E;border-bottom:4px solid #F4C65E;border-radius:0 0 0 8px;transform:skewY(-18deg) rotate(45deg);clip-path:polygon(0 0,9px 0,100% calc(100% - 9px),100% 100%,0 100%)}
 .stage>.overlay.o34>.card.c34>h2{flex-direction:row;justify-content:center;align-items:baseline;gap:10px;margin:-20px -5px 0;padding:4px 12px 6px;font-size:22px}
 .o34>.card.c34>h2 small{font-size:18px;white-space:nowrap}
 .stage>.overlay.o34>.card.c34>p{font-size:19px;line-height:1.4}.stage>.overlay.o34>.card.c34>p.small{font-size:16px;padding:2px 14px}
 .o34>.card.c34>.btn{min-height:50px;font-size:24px}
 .o34>.face{height:min(74%,230px);align-self:flex-end;margin:0}
 .stage>.overlay.d34,.stage>.overlay.y34{padding:4px}.stage>.overlay.v34:not(.o34)::after{display:none}
 .d34>.card.c34{max-width:min(620px,100%);gap:6px;padding-bottom:8px;max-height:100%}
 .d34>.card.c34>.rhead{grid-template-columns:auto auto 1fr auto;padding:4px 14px 5px;gap:0 12px}.d34 .rhead .rgem{grid-row:1;width:36px}.d34 .rhead b{grid-row:1;font-size:23px}.d34 .rhead .rstars{grid-row:1;grid-column:3;justify-content:flex-start}.d34 .rhead .earn{grid-row:1;grid-column:4}
 .d34 .s34,.d34 .s34:nth-child(2){width:36px;margin:0}
 .d34>.card.c34>.rbody{min-height:0;padding:8px 12px 10px;gap:6px}
 .d34 .rbody>h2{font-size:23px}.d34 .rbody>p{font-size:17px;line-height:1.35}.d34 .rbody>.btn{min-height:48px;font-size:22px}
 .d34 .chest{width:min(24%,96px)}.d34 .rbox{width:104px}.d34 .rbody>.gembig{width:100px}.d34 .petshow{height:34vh}
 .d34 .gifts{max-width:440px}.d34 .gift{padding:4px 4px 6px;border-radius:16px}.d34 .gift svg{width:auto;height:min(26vh,92px);margin:0 auto}.d34 .gift span{font-size:16px}
 .d34 .lvbonus:not(:has(b:nth-child(2))){position:absolute;top:9px;right:96px;margin:0;z-index:2}
 .d34 .rbody:has(>.rainfield){display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:14px;row-gap:4px;align-items:center;padding:8px 10px}.d34 .rbody:has(>.rainfield)>*{grid-column:1;max-width:150px}.d34 .rbody>.rainfield{grid-column:2;grid-row:1 / span 3;height:50vh;max-width:none}
 .d34 .rbody:is(:has(>.face):has(>h2),:has(>.petshow):has(>h2),:has(>.gembig):has(>h2)){display:grid;grid-template-columns:auto minmax(0,auto);column-gap:26px;row-gap:5px;align-items:center;align-content:center;justify-content:center;justify-items:center}
 .d34 .rbody:is(:has(>.face):has(>h2),:has(>.petshow):has(>h2),:has(>.gembig):has(>h2))>*{grid-column:2}
 .d34 .rbody:has(>h2)>:is(.face,.petshow,.gembig){grid-column:1!important;grid-row:1 / span 4;align-self:center}.d34 .rbody:has(>h2)>:is(.face.big,.petshow){width:auto;height:46vh}.d34 .rbody>.face.big svg{height:100%;width:auto}
 .d34 .rbody>.btn{max-width:none}
 .d34 .rbody:is(:has(>.whl),:has(>.rwmini),:has(>.trt)){display:grid;grid-template-columns:auto minmax(0,auto);column-gap:30px;row-gap:5px;align-items:center;align-content:center;justify-content:center;justify-items:center}.d34 .rbody:is(:has(>.whl),:has(>.rwmini),:has(>.trt))>*{grid-column:2}.d34 .rbody>:is(.whl,.rwmini,.trt){grid-column:1!important;grid-row:1 / span 5;margin:0}
 .d34 .blns{grid-template-columns:repeat(6,1fr)!important;max-width:none}.d34 .rbody>.whl{width:min(50vh,190px)}.d34 .rbody>.rwmini{width:min(280px,42vw)}
 .y34>.card.c34:not(.exres):not(.eaend):has(>.petshow){display:grid;grid-template-columns:auto auto;column-gap:36px;row-gap:6px;align-content:center;justify-content:center;justify-items:center;align-items:center;padding:12px 22px;max-width:560px}.y34>.card.c34:has(>.petshow)>*{grid-column:2}.y34>.card.c34>.petshow{grid-column:1!important;grid-row:1 / span 3;height:52vh}
 .card.c34.g22card{padding:0 0 8px!important}
 /* 考試結果：左邊分數、星星、獎章，右邊字和按鈕，一頁看完 */
 .overlay>.card.c34.exres{display:grid;grid-template-columns:auto minmax(0,1fr);grid-auto-rows:min-content;align-content:center;align-items:center;justify-items:center;column-gap:22px;row-gap:3px;max-width:min(640px,100%);width:100%;max-height:100%;padding:8px 18px 8px;overflow:auto}
 .c34.exres>*{grid-column:2;margin:0!important}.c34.exres>h2{grid-column:1 / -1;font-size:24px;line-height:1.15}.c34.exres>.exscore{grid-column:1;grid-row:2;font-size:21px}.c34.exres>.exscore b{font-size:28px}.overlay>.card.c34.exres>p.rstars{grid-column:1;grid-row:3;font-size:25px}.c34.exres>.exbadge{grid-column:1;grid-row:4 / span 4;align-self:start}.c34.exres .exbadge svg{width:74px;height:74px}
 .c34.exres>p{font-size:17px;line-height:1.35}.c34.exres>p br{display:none}.c34.exres .promcard.done{padding:3px 86px 3px 16px;font-size:16px;line-height:1.3}.c34.exres .exwrong{gap:4px 6px}.c34.exres .exwrong .lab{width:100%;font-size:15px;text-align:center}.c34.exres .mnemo2{font-size:16px;padding:0 8px}
 .c34.exres>.row{bottom:-8px;margin-bottom:-8px!important;padding:5px 0 8px;gap:12px;flex-wrap:nowrap;justify-content:center}.c34.exres .row .btn,.c34.exres .row .btn2{min-height:46px;min-width:0;font-size:20px;padding-top:4px;padding-bottom:4px}
 .card.c34.g22bf{gap:7px;padding:0 14px 10px!important;margin-top:16px}.card.c34.g22bf h2{margin-top:-18px;padding:4px 10px 6px;font-size:24px}.c34 .g22bfi{padding:6px 5px 5px;gap:3px}.c34 .g22bfi .pic{width:min(26vh,96px)}.c34 .g22bfi b{font-size:17px}.card.c34.g22bf .g22ok{min-height:48px;font-size:22px}
}
@media (orientation:landscape) and (max-height:520px) and (max-width:720px){.stage>.overlay.o34{padding-right:70px;gap:16px}.o34>.face{height:min(62%,180px)}}
body.lite .v34 *{animation-duration:.01s!important;animation-delay:0s!important}body.lite .o34>.face svg,body.lite .d34 .s34 svg,body.lite .d34 .chest,body.lite .d34 .rbox,body.lite .d34 .rbody>.gembig{filter:none}
@media (prefers-reduced-motion:reduce){.o34>.face,.d34 .s34{animation:none}}
`;document.head.appendChild(css);
}catch(e){console.log('n34a6',e)}}).toString()+')()')})();
