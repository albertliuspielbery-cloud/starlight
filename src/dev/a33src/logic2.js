/* ================= 小手指、上一段的小圖、漏聽的段落補播（第 1～70 章都套用；接口在 patches/9zzk_a32.py） ================= */
/* 1. 小手指指誰：這一章自己畫的頁照這張表（數字＝那一排第幾個；[第幾個,橫,直]＝那個圖裡面的位置；{k,s}＝天上、地上的圖和它的位置），
 *    其他頁＝主角和小寵物以外的那一位朋友，沒有朋友就指小道具，再沒有才指主角。 */
const AIM33={0:[1,{k:'fireflies',s:[190,68,56,56]},{k:'ffpath',s:[164,82,56,56]},1],1:[1,2,2,2],2:[1,2,2,0],3:[1,{g:'paws',s:[196,148,60,40]},1,0],4:[1,{k:'bluecloud',s:[222,40,86,76]},1,1],5:[1,2,1,[1,.25,.5]],
 6:[1,{k:'flyline',s:[164,56,70,70]},{k:'balloon',s:[250,112,66,66]},{k:'heartcloud',s:[154,44,92,84]}],7:[1,{g:'yarn',s:[180,138,64,48]},1,[1,.28,.55]],8:[1,1,1,2],9:[1,1,1,{k:'stars',s:[156,48,48,48]}],10:[1,2,1,3],11:[1,2,2,1],12:[1,1,2,0],13:[1,1,1,2],
 14:[1,1,0,{k:'starfly',s:[164,30,106,100]}],45:[1,1,2,2],46:[1,2,1,0],47:[[1,.3,.76],[0,.21,.42],[1,.3,.76],1],48:[1,0,2,1],49:[1,2,2,[1,.3,.42]],50:[1,2,2,1],51:[1,0,[0,.62,.5],2],52:[1,2,[0,.51,.82],0],53:[2,0,1,1],54:[[1,.5,.78],[1,.79,.56],{k:'leaves',s:[254,22,74,74]},[1,.8,.14]]};
const aimOf=(c,j)=>(AIM33[c]||[])[j];
// 天上、地上的圖：放一塊看不見的按鈕，蓋在那個圖上面
const addPt=(sc,c,j)=>{const a=aimOf(c,j);if(!a||!a.s)return;const d=document.createElement('div');d.className='st19pt';d.dataset.a=c+':'+j;sc.appendChild(d)};
function placePt(sc){const d=sc&&sc.querySelector(':scope>.st19pt');if(!d)return null;const [c,j]=d.dataset.a.split(':').map(Number),a=aimOf(c,j);const sv=sc.querySelector(a.k?':scope>.st33sky':':scope>.st33gnd'),m=sv&&sv.getScreenCTM();if(!m)return d;const F=sc.getBoundingClientRect(),[x,y,w,h]=a.s;
 d.style.left=m.a*x+m.e-F.left+'px';d.style.top=m.d*y+m.f-F.top+'px';d.style.width=m.a*w+'px';d.style.height=m.d*h+'px';d.__g=sv.querySelector(`[data-k33="${a.k||a.g}"]`);return d}
const jumpG=g=>{try{if(g&&g.animate&&!document.body.classList.contains('lite')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)g.animate([{translate:'0 0'},{translate:'0 -14px',offset:.35},{translate:'0 0',offset:.65},{translate:'0 -5px',offset:.82},{translate:'0 0'}],{duration:620,easing:'ease-out'})}catch(e){}};
window.__st19aim=({p,actors,scene})=>{if(!scene)return null;const at=(el,fx,fy,o)=>{const s=el.tagName.toLowerCase()==='svg'?el:el.querySelector('svg')||el;const r=s.getBoundingClientRect();return r.width?Object.assign({el,x:r.left+r.width*fx,y:r.top+r.height*fy},o||{}):null};
 const q=IDX33[p.t];if(q&&scene.classList.contains('s33')){const a=aimOf(q[0],q[1]);if(a&&a.s){const d=placePt(scene);if(d){const r=d.getBoundingClientRect();if(r.width)return {el:d,glow:d.__g||d,jump:()=>jumpG(d.__g),x:r.left+r.width*.5,y:r.top+r.height*.5}}}else if(a!=null){const L=scene.querySelectorAll('.actors>.st33i');const [n,fx,fy]=Array.isArray(a)?a:[a,.5,.56];if(L[n]){const z=at(L[n],fx,fy);if(z)return z}}}
 const ok=e=>!e.classList.contains('fbempty')&&!e.classList.contains('st19comp')&&!e.classList.contains('st19pt')&&e.querySelector('svg')&&e.getBoundingClientRect().width>4;
 const fr=actors.find(e=>/^(span|div)$/i.test(e.tagName)&&!e.classList.contains('st27prop')&&ok(e));if(fr)return at(fr,.5,.56);
 const pr=actors.find(e=>e.classList.contains('st27prop'));if(pr)return at(pr,.5,.6);
 const he=actors.find(e=>e.tagName.toLowerCase()==='svg'&&!e.classList.contains('small'));return he?at(he,.5,.5):null};
const BOYS=()=>{try{return !!ISBOY}catch(e){return window.HERO==='prince'}};
/* 第 63 章王子版：「公主和王子在佈景的角落…」裡的公主會被換成王子（變成「王子和王子」，也對不到錄好的那句）→ 中間放一個看不見的字，就不會被換 */
try{if(BOYS()&&window.ST31&&ST31.NEW[62]&&/^〈伴〉/.test(ST31.NEW[62][2]))ST31.NEW[62][2]=ST31.NEW[62][2].replace('〈伴〉','公\u2060主')}catch(e){console.log('st33 63',e)}
/* 2. 聽過哪幾段（存在故事原本的紀錄裡：V2.st19p／st19b 的 ev＝[0,1,2]）。舊存檔沒有這個欄位：
 *    第 1～15、46～55 章的小事件是 7.2.1 才有的，一定還沒聽過；其他章看原本的 seen（第 3、6、9 關）。 */
const recOf=()=>{try{const o=V2['st19'+(BOYS()?'b':'p')];return o&&o.c===S.ch?o:null}catch(e){return null}};
const heard=c=>{const o=recOf();if(!o)return null;if(!Array.isArray(o.ev))o.ev=NEW33[c]?[]:[0,1,2].filter(j=>(o.seen||[]).includes([3,6,9][j]));return o.ev};
const markH=(c,js)=>{const h=heard(c);if(!h)return;js.forEach(j=>{if(j>=0&&j<3&&!h.includes(j))h.push(j)});try{save2()}catch(e){}};
const pageOf=(pl,t)=>{for(const s of (pl&&pl.segs)||[])for(const p of s.pages)if(p.t===t)return p;return null};
// 還沒聽過的前幾段（整頁）
const missed=(c,pl,upto)=>{const h=heard(c),N=(window.ST26&&ST26.NEW||{})[c];if(!h||!N)return [];const o=[];for(let j=0;j<upto;j++)if(!h.includes(j)){const p=pageOf(pl,N[j]);if(p)o.push(p)}return o};
const PASSM={c:-1};
function hookList(){const A=window.ST26;if(!A||A.__m33)return;A.__m33=1;const _l=A.list;A.list=function(mode,c,K,pl,P0,arg){const o=_l?_l.apply(this,arguments):null;try{const N=(A.NEW||{})[c];
  if(mode==='hook'){const r=recOf();if(r)r.ev=[];return o}
  if(!N)return o;
  if(mode==='seg'){const L=(o&&o.list)||((pl.segs[K]||{}).pages)||[];const i=L.findIndex(p=>{const j=N.indexOf(p.t);return j>=0&&j<3});if(i<0)return o;const j=N.indexOf(L[i].t);const m=missed(c,pl,j);markH(c,[0,1,2].slice(0,j+1));return m.length?Object.assign({},o||{},{list:L.slice(0,i).concat(m,L.slice(i))}):o}
  if(mode==='st33miss'){const m=missed(c,pl,3);markH(c,[0,1,2]);return {list:m,endLabel:'繼續',onEnd:()=>{PASSM.c=c;go((arg&&arg.to)||'chend')}}}
  if(/^st\d+end$/.test(mode)&&o&&o.list){const m=missed(c,pl,3);markH(c,[0,1,2]);return m.length?Object.assign({},o,{list:m.concat(o.list)}):o}}catch(e){console.log('st33 miss',e)}return o}}
// 最後一關前就更新的存檔：破關小劇場前，把沒聽過的補完（季末的章在結局頁前面補，不走這裡）
setTimeout(()=>{hookList();try{const _show=show;show=function(name,arg){try{if(name==='chend'&&!S.pmode&&!V2.st19off&&NEW33[S.ch]&&!ENDCH33.includes(S.ch)&&!(window.TH93&&TH93.TH&&(TH93.TH.big||TH93.TH.pass))){if(PASSM.c===S.ch)PASSM.c=-1;else{const h=heard(S.ch);if(h&&[0,1,2].some(j=>!h.includes(j)))return _show.call(this,'story19',{mode:'st33miss',c:S.ch,to:name})}}}catch(e){console.log('st33 missend',e)}return _show.apply(this,arguments)}}catch(e){}},0);
/* 3. 第 2、3 段開頭：像翻相簿，先看一下上一段那張（大約 1.2 秒，點一下就翻過去） */
window.__st19recap=({p,i,list,mode,c,pl,stage,fit})=>{if(mode!=='seg')return null;const N=(window.ST26&&ST26.NEW||{})[c];const j=N?N.indexOf(p.t):-1;if(j<1||j>2||(i>0&&list[i-1]&&list[i-1].t===N[j-1]))return null;const pv=pageOf(pl,N[j-1]);const s0=pv&&pv.scene;if(!s0)return null;
 const calm=document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches;const ov=document.createElement('div');ov.className='st33rc'+(calm?' calm':'');ov.setAttribute('role','button');ov.setAttribute('aria-label','上一段');
 ov.innerHTML=`<div class="rcpg"><span class="rcho" aria-hidden="true">${'<i></i>'.repeat(6)}</span><svg class="rcst a" viewBox="0 0 40 40" aria-hidden="true">${P(STARD(20,20,17,8.500),'#FFD66B')}</svg><svg class="rcst b" viewBox="0 0 40 40" aria-hidden="true">${HEART(20,20,15,'#FFB4D2')}</svg><svg class="rcst c" viewBox="0 0 40 40" aria-hidden="true">${FLOW(20,20,1.200,'#B8D8FF')}</svg><div class="rcph"><div class="st19stage"></div><b></b></div></div>`;
 const sc=s0.cloneNode(true);sc.querySelectorAll('.st19comp,.st19pt').forEach(e=>e.remove());sc.setAttribute('aria-hidden','true');ov.querySelector('.st19stage').appendChild(sc);stage.parentNode.appendChild(ov);requestAnimationFrame(()=>{try{fit(sc)}catch(e){}});
 let ok,shut=0;const done=new Promise(r=>ok=r);const close=()=>{if(shut)return;shut=1;clearTimeout(tm);try{sfx('whoosh')}catch(e){}ov.classList.add('out');setTimeout(()=>{ov.remove();ok()},calm?120:400)};
 ov.addEventListener('click',e=>{e.stopPropagation();close()});const tm=setTimeout(close,1200);return {ms:1600,done}};
{const st=document.createElement('style');st.id='st33css2';st.textContent=`.scene>.st19pt{position:absolute;z-index:3;cursor:pointer}.st19pt::after{content:'';position:absolute;inset:-26px}.st19pt.st19tap{outline:none}
.st33ob.hid{visibility:hidden}
.st33rc{position:absolute;inset:0;z-index:6;perspective:1500px;cursor:pointer;border-radius:inherit;overflow:hidden}
.st33rc .rcpg{position:absolute;inset:0;background:radial-gradient(circle at 24px 24px,#F6E2BE 3px,transparent 3.500px) 0 0/48px 48px,linear-gradient(160deg,#FFFAEE,#FFEFD2);display:grid;place-items:center;transform-origin:0 50%;animation:rc33in .26s ease-out;box-shadow:inset 26px 0 26px -20px rgba(160,110,60,.45)}
.st33rc.out .rcpg{transition:transform .4s ease-in,opacity .4s ease-in;transform:rotateY(-104deg);opacity:.25}.st33rc.calm.out .rcpg{transition:opacity .12s;transform:none;opacity:0}
@keyframes rc33in{from{opacity:0;translate:26px 0}to{opacity:1;translate:0 0}}.st33rc.calm .rcpg{animation:none}
.st33rc .rcph{position:relative;width:68%;height:68%;background:#FFFFFF;padding:2.400%;box-sizing:border-box;border-radius:10px;rotate:-3deg;box-shadow:0 8px 22px rgba(120,80,40,.35)}.st33rc .rcph>.st19stage{position:relative!important;inset:auto!important;width:100%!important;height:100%!important;border-radius:6px;overflow:hidden}
.st33rc .rcph>b{position:absolute;left:50%;top:-3.500%;width:30%;height:8%;translate:-50% 0;rotate:2deg;background:rgba(255,200,120,.75);border-radius:3px}
.st33rc .rcho{position:absolute;left:10px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:space-evenly}.st33rc .rcho i{width:14px;height:14px;border-radius:50%;background:#D9B98A;box-shadow:inset 0 2px 2px rgba(90,60,30,.35)}
.st33rc .rcst{position:absolute;width:11%}.st33rc .rcst.a{right:4%;top:5%;rotate:12deg}.st33rc .rcst.b{left:9%;bottom:5%;rotate:-10deg}.st33rc .rcst.c{right:6%;bottom:6%}`;document.head.appendChild(st)}
/* 4. 很矮的橫放手機（高 400 以下）：不管字多長，整段字和「下一頁」都要在畫面裡、「跳過」不蓋字。
 *    小手機（寬 700 以下）每一頁都用這個排法；寬一點的手機，原本的排法放得下就不動。
 *    做法：說話的人的頭像放進對話框左上角（字繞著它排），右邊寬一點，字從 20 一級一級縮到 15，還放不下再把右邊加寬。 */
const LO33=()=>innerWidth>innerHeight&&innerHeight<=400;
const loFits=sd=>{const k=[...sd.children].filter(e=>e.offsetHeight);const g=parseFloat(getComputedStyle(sd).rowGap)||0;return k.reduce((t,e)=>t+e.offsetHeight,0)+g*(k.length-1)<=sd.clientHeight+.5};
window.__st19lo=root=>{if(!root)return;const sd=root.querySelector('.st19side');if(!sd)return;root.classList.remove('lo');root.style.removeProperty('--lofs');root.style.removeProperty('--low');if(!LO33())return;if(innerWidth>700&&loFits(sd))return;
 root.classList.add('lo');for(const [w,a,b] of [[38,20,17],[44,18,16],[50,17,15],[56,16,15]])for(let f=a;f>=b;f--){root.style.setProperty('--low',w+'%');root.style.setProperty('--lofs',f+'px');if(loFits(sd))return}};
addEventListener('resize',()=>{try{if(S.screen==='story19')window.__st19lo(document.querySelector('#screen .st19'))}catch(e){}},true);
{const st=document.createElement('style');st.id='st33css3';st.textContent=`.st19.lo{gap:4px;padding-top:calc(env(safe-area-inset-top,0px) + 4px)!important;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 6px)!important}
.st19.lo .st19top{min-height:46px}.st19.lo .st19main{gap:14px;padding-bottom:0!important}.st19.lo .st19side{flex:0 0 var(--low,38%)!important;gap:8px;justify-content:center}.st19.lo .st19side>*{flex:none}
.st19.lo .st19say{position:relative;display:block;margin-left:0}.st19.lo .st19av{position:absolute;left:-7px;top:-7px;width:46px;height:46px;z-index:1;border-width:2px}
.st19.lo .st19bub{padding:9px 12px;border-radius:18px!important}.st19.lo .st19bub::before{display:none}
.st19.lo .st19text,.st19.lo .st19say.st19sp .st19text{font-size:var(--lofs,20px);line-height:1.4}.st19.lo .st19text::before{content:'';float:left;width:34px;height:27px}.st19.lo .st19nm{padding-left:34px;font-size:16px}
.st19.lo .st19tip{font-size:16px;line-height:1.3;padding:4px 8px 4px 38px}
.st19.lo .st19next,.st19.lo .st19next.st19big{min-height:46px;min-width:150px;font-size:20px;letter-spacing:.04em;padding-top:4px;padding-bottom:4px}
.st19.lo .snames{gap:6px;margin:0}.st19.lo .sname{font-size:17px;min-height:44px;padding:4px 13px}`;document.head.appendChild(st)}
