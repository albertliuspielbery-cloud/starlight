/* ================= 3.2 地球儀「動物的家」（n32j_globe.js，D32）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 地球儀（m8_globe.js）「找找看」選單多一排「玩法」：找地方（原本的）／動物的家（新的）。原本的自由轉、找地方都照舊。
 * 動物的家：左邊出現一隻動物（遊戲現有的圓潤全身圖），念「〇〇住在哪裡呢？轉轉地球，找到牠的家！」。
 *   轉到對的地方（洲、北極，或台灣、澳洲、紐西蘭）那一塊會發光，點一下就答對：動物跳到那裡揮手（換姿勢，不放大縮小）。
 *   一定找得到：問完 8 秒還沒找到，地球自己轉過去、那裡一閃一閃；點錯念出那裡的名字＋「再找找看！」，第二次錯也直接轉過去發光。沒有扣分、沒有倒數。
 *   一局 3 題（3 個不同的家），每局抽不同動物；玩完寶石照地球儀原本的每日規則（globe8Day），再送一張動物貼紙（KEEP29 分類 globe32）。
 * 動物和家（查證出處寫在 dev/d32.txt）：企鵝→南極洲、北極熊→北極、長頸鹿／斑馬→非洲、台灣黑熊→台灣、奇異鳥→紐西蘭、鴨嘴獸→澳洲、樹懶→南美洲、浣熊→北美洲、小貓熊→亞洲。
 * 接法：patches/9zzh_d32.py 在 m8_globe 的 tap() 開頭問 window.__gl32tap，並在 window.__gl8 多放 GS／NAME／KIND。沒有掛鉤時這個檔不做事（地球儀照原本）。
 * 台詞 lines/GL32_globe.tsv（GL32_）；地名、「再找找看！」、寶石那句用地球儀原本錄好的句子。動畫只有移動、換姿勢、發光；減少動態／流暢模式不飛、不換姿勢。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||typeof SCREENS.globe8!=='function')return;
/*GL32LINES*/
const GL={
GL32_place:'找找看，這個地方在哪裡！',
GL32_card:'幫動物找到牠的家！',
GL32_who:'要先幫誰找家呢？',
GL32_next:'下一個要幫誰呢？',
GL32_q_penguin:'企鵝住在哪裡呢？轉轉地球，找到牠的家！',
GL32_q_polarbear:'北極熊住在哪裡呢？轉轉地球，找到牠的家！',
GL32_q_giraffe:'長頸鹿住在哪裡呢？轉轉地球，找到牠的家！',
GL32_q_zebra:'斑馬住在哪裡呢？轉轉地球，找到牠的家！',
GL32_q_blackbear:'台灣黑熊住在哪裡呢？轉轉地球，找到牠的家！',
GL32_q_kiwi:'奇異鳥住在哪裡呢？轉轉地球，找到牠的家！',
GL32_q_platypus:'鴨嘴獸住在哪裡呢？轉轉地球，找到牠的家！',
GL32_q_koala:'無尾熊住在哪裡呢？轉轉地球，找到牠的家！',
GL32_q_sloth:'樹懶住在哪裡呢？轉轉地球，找到牠的家！',
GL32_q_raccoon:'浣熊住在哪裡呢？轉轉地球，找到牠的家！',
GL32_q_redpanda:'小貓熊住在哪裡呢？轉轉地球，找到牠的家！',
GL32_ok1:'找到了！這裡就是牠的家！',
GL32_ok2:'答對了！牠開心地跟你揮揮手！',
GL32_hint:'看，一閃一閃的地方，就是牠的家！',
GL32_family:'哇！牠的家人也在家！',
GL32_star:'哇！抓到一顆流星，許個願吧！',
GL32_end:'動物們都回到家了！你好棒！',
GL32_stk:'送你一張動物貼紙！'
};
/*GL32END*/
// 地球儀原本錄好的句子（m8_globe 的 T 表）
const OLD={again:'再找找看！',gem3:'送你三顆寶石！',gem1:'送你一顆寶石！',keep:'放進我的家的收藏櫃囉！'};
// 動物：k＝圖（roundBody），home＝家（地球儀的代號），n＝名字
const ANI=[
 {id:'penguin',k:'penguin',n:'企鵝',home:'an'},
 {id:'polarbear',k:'polarbear',n:'北極熊',home:'arc'},
 {id:'giraffe',k:'giraffe',n:'長頸鹿',home:'af'},
 {id:'zebra',k:'zebra63',n:'斑馬',home:'af'},
 {id:'blackbear',k:'blackbear',n:'台灣黑熊',home:'tw'},
 {id:'kiwi',k:'kiwi30',n:'奇異鳥',home:'nz'},
 {id:'platypus',k:'platypus60',n:'鴨嘴獸',home:'au'},
 {id:'koala',k:'koala32',n:'無尾熊',home:'au'},
 {id:'sloth',k:'sloth',n:'樹懶',home:'sa'},
 {id:'raccoon',k:'raccoon62',n:'浣熊',home:'na'},
 {id:'redpanda',k:'redpanda44',n:'小貓熊',home:'as'}];
// 家的中心（經、緯）：看「轉到了沒」、提示時轉過去
const HOMEC={an:[null,-80],arc:[null,84],af:[20,4],sa:[-60,-16],na:[-100,45],as:[95,40],tw:[121,23.7],au:[134,-25],nz:[172,-41]};

const G8=()=>window.__gl8||null;
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
const snd=k=>{try{sfx(k)}catch(e){}};
const sv=()=>{try{save2()}catch(e){}};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let UQ=0;const uid=p=>(p||'gl32')+(++UQ).toString(36)+Math.random().toString(36).slice(2,6);
// 一句一個錄音單位：句子中間停一下（不讓 say 併句）
function sayL(list){const a=(Array.isArray(list)?list:[list]).filter(x=>typeof x==='string'&&x);const q=[];a.forEach((t,i)=>{if(i)q.push({pause:300});q.push(t)});
 if(!q.length)return Promise.resolve();try{hush()}catch(e){}try{return Promise.resolve(say(q)).catch(()=>{})}catch(e){return Promise.resolve()}}
const race=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
// 圓潤全身（n31d2 的 roundBody：ROUND31 → G25BODY）；拿到 [viewBox, 內容]
// 浣熊收收（3.1）手上拿著沙鈴：拿掉沙鈴，變成空手（沙鈴是一串固定的 5 個元素：把手、圓球、白色鋸齒、亮點、小圓點）
const noMaraca=s=>String(s||'').replace(/<path d="M[\d. ]+L[\d. ]+" stroke="#C8925A"[^>]*\/><circle[^>]*r="5\.4"[^>]*\/><path d="M[\d. ]+ l2 -2 l2 2 l2 -2 l2 2 l2 -2"[^>]*\/><ellipse[^>]*\/><circle[^>]*r="1\.4"[^>]*\/>/g,'');
function body(k,pose){let s='';
 // 無尾熊：B32 的寵物呼呼（PET66，3.2），坐著抱小樹枝；揮手那張用開心的樣子
 if(k==='koala32'){try{const P=window.PET66;if(P){s=pose==='wave'?P.pose('koala32','eat',''):P.koala32('')}}catch(e){}return String(s||'')}
 try{if(typeof window.roundBody==='function')s=roundBody(k,pose||'stand')}catch(e){}
 if(k==='raccoon62')s=noMaraca(s);
 if(!s){try{const f=window.G25BODY&&G25BODY[k];if(typeof f==='function')s=f(pose==='wave'?'wave':'stand')}catch(e){}}return String(s||'')}
function inner(svg){const m=String(svg||'').match(/^\s*<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/);if(!m)return null;const vb=(m[1].match(/viewBox="([^"]+)"/)||[])[1]||'0 0 100 100';return {vb,body:m[2]}}

/* ---------- 圖：選單小卡、貼紙 ---------- */
function icPlace(){const u=uid('ip');return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${u}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9FDcFF"/><stop offset="1" stop-color="#3F86DA"/></radialGradient></defs>
 <circle cx="28" cy="30" r="22" fill="url(#${u})"/><path d="M14 20 Q22 12 30 17 Q28 25 20 27 Q13 26 14 20Z" fill="#F7C873"/><path d="M30 31 Q40 28 43 35 Q38 45 31 43 Q27 37 30 31Z" fill="#8FD68A"/><path d="M16 34 Q21 32 22 38 Q18 42 15 38Z" fill="#F5A66E"/>
 <ellipse cx="20" cy="18" rx="6" ry="3" fill="#fff" opacity=".45" transform="rotate(-30 20 18)"/>
 <circle cx="45" cy="44" r="9" fill="#E8F6FF" stroke="#5A3E9A" stroke-width="3.4"/><path d="M51.5 50.5 L58 57" stroke="#5A3E9A" stroke-width="4.4" stroke-linecap="round"/></svg>`}
function icAnimal(){const u=uid('ia');const b=inner(body('penguin','wave'));return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${u}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9FDCFF"/><stop offset="1" stop-color="#3F86DA"/></radialGradient></defs>
 <circle cx="24" cy="28" r="20" fill="url(#${u})"/><path d="M10 34 Q24 22 38 34 Q32 46 24 48 Q14 46 10 34Z" fill="#F2F8FF"/><path d="M16 16 Q22 11 28 15 Q26 21 20 22 Q15 21 16 16Z" fill="#8FD68A"/>
 <ellipse cx="17" cy="15" rx="5" ry="2.6" fill="#fff" opacity=".45" transform="rotate(-30 17 15)"/>
 ${b?`<svg x="30" y="22" width="34" height="40" viewBox="${b.vb}" preserveAspectRatio="xMidYMax meet">${b.body}</svg>`:''}
 <path d="M50 8 l1.6 3.6 3.6 1.6 -3.6 1.6 -1.6 3.6 -1.6 -3.6 -3.6 -1.6 3.6 -1.6Z" fill="#FFE27A"/></svg>`}
// 動物貼紙（收藏櫃用，100×100）：圓形貼紙＋白邊＋動物全身＋小地球
function sticker(a){const u=uid('st');const b=inner(body(a.k,'wave'))||inner(body(a.k,'stand'));const BG={an:'#BFE4FF',arc:'#D8F0FF',af:'#FFE0A8',tw:'#C8F0C0',nz:'#C8F0D8',au:'#FFD0B8',sa:'#FFD0E4',na:'#D8EFC0',as:'#FFE8B0'}[a.home]||'#E8E0FF';
 return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="${u}" cx=".4" cy=".32" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="${BG}"/></radialGradient>
 <radialGradient id="${u}g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9FDCFF"/><stop offset="1" stop-color="#3F86DA"/></radialGradient></defs>
 <circle cx="50" cy="51" r="46" fill="#3A2A5A" opacity=".12"/><circle cx="50" cy="49" r="46" fill="#FFFFFF"/><circle cx="50" cy="49" r="40" fill="url(#${u})"/>
 <ellipse cx="50" cy="80" rx="22" ry="4" fill="#3A2A5A" opacity=".14"/>
 ${b?`<svg x="9" y="7" width="82" height="80" viewBox="${b.vb}" preserveAspectRatio="xMidYMax meet">${b.body}</svg>`:''}
 <circle cx="80" cy="22" r="11" fill="url(#${u}g)"/><path d="M73 19 Q77 14 82 17 Q81 22 76 23 Q72 22 73 19Z M82 25 Q87 23 89 27 Q86 31 82 30Z" fill="#8FD68A"/><ellipse cx="76" cy="17" rx="4" ry="2" fill="#fff" opacity=".5" transform="rotate(-30 76 17)"/>
 <ellipse cx="32" cy="24" rx="10" ry="5" fill="#fff" opacity=".55" transform="rotate(-30 32 24)"/></svg>`}

/* ---------- 選單：玩法（找地方／動物的家） ---------- */
let MODE=null;  // 這次選的玩法
let A=null,aTok=0;
// 上下最多轉到 50 度（看得到北極、南極，但不會轉到正上方，方向不會亂掉）；patches/9zzh_d32.py 讓 m8_globe 的上下限制問這裡
const LIM=50;window.__gl32lim=()=>A?LIM:0;
function live(){return S.screen==='globe8'&&!!document.querySelector('#screen .gl8')}
function els(){return {root:document.querySelector('#screen .gl8'),st:document.getElementById('gl8st'),bub:document.getElementById('gl8bub'),pet:document.getElementById('gl8pet'),dots:document.getElementById('gl8dots'),card:document.getElementById('gl8card'),tags:document.getElementById('gl8tags'),menu:document.getElementById('gl8menu'),findB:document.getElementById('gl8find')}}
function setup(){const E=els();if(!E.root||!E.menu||E.root.__gl32)return;E.root.__gl32=1;const g=G8();if(!g||!g.GS)return;
 if(!MODE)MODE=V2.gl32m==='animal'?'animal':'place';
 const mc=E.menu.querySelector('.gl8mc'),lab=mc&&mc.querySelector('.gl8lab');if(!mc||!lab)return;
 lab.insertAdjacentHTML('beforebegin',`<div class="gl8lab gl32lab">玩法</div><div class="gl8row gl32modes"><button class="gl8opt gl32m" type="button" data-m="place"><span class="gl32mi">${icPlace()}</span><b>找地方</b></button><button class="gl8opt gl32m" type="button" data-m="animal"><span class="gl32mi">${icAnimal()}</span><b>動物的家</b></button></div>`);
 const sel=()=>{mc.querySelectorAll('.gl32m').forEach(b=>b.classList.toggle('sel',b.dataset.m===MODE));mc.classList.toggle('gl32ani',MODE==='animal')};sel();
 mc.querySelectorAll('.gl32m').forEach(b=>b.onclick=()=>{MODE=b.dataset.m;V2.gl32m=MODE;sv();sel();snd('pop');sayL([MODE==='animal'?GL.GL32_card:GL.GL32_place])});
 const go=document.getElementById('gl8go'),cancel=document.getElementById('gl8cancel');
 if(go){const og=go.onclick;go.onclick=function(e){if(MODE==='animal'){snd('pop');E.menu.hidden=true;try{hush()}catch(_){}startAnimal();return}if(A)stopAnimal();return og&&og.call(this,e)}}
 if(cancel)cancel.addEventListener('click',()=>{if(A)stopAnimal()});
 if(E.findB){const of=E.findB.onclick;E.findB.onclick=function(e){if(A){snd('pop');try{hush()}catch(_){}stopAnimal();return}return of&&of.call(this,e)}}
 if(E.st&&!E.st.__gl32t){E.st.__gl32t=1;['pointerdown','pointermove'].forEach(n=>E.st.addEventListener(n,e=>{if(A&&(n==='pointerdown'||e.buttons||e.pointerType==='touch'))A.touch=Date.now()},true))}
 // 離開：停掉計時
 const bk=document.getElementById('pback');if(bk)bk.addEventListener('click',()=>{if(A)stopAnimal(true)},true)}
{const _g=SCREENS.globe8;SCREENS.globe8=function(){A=null;const r=_g.apply(this,arguments);try{setup()}catch(e){console.log('gl32 setup',e)}return r}}

/* ---------- 動物的家：一局 ----------
 * 好玩檢查（features32 第〇節）：她先選要幫哪一隻（三選一，之後二選一）；每局一定有一題「牠的家人也在家」，另外隨機跳一跳或揮手；
 * 每局隨機飛過一顆流星（點到會亮晶晶）；玩完送貼紙、看得到收集了幾張、有「再玩一次」；
 * 難度跟著她（V2.gl32lv 0～2）：連續都沒點錯就升一級（轉到時發光變少、會出台灣／紐西蘭／澳洲），點錯多就降一級；卡住一定有發光提示。 */
function lvNow(){const v=+V2.gl32lv;return v>=0&&v<=2?v:0}
function pick3(lv){let last=[];try{last=Array.isArray(V2.gl32last)?V2.gl32last:[]}catch(e){}
 const pool=shuf(ANI.filter(a=>!last.includes(a.id))).concat(shuf(ANI.filter(a=>last.includes(a.id))));const out=[],homes=new Set();
 if(lv>=2){const sm=shuf(ANI.filter(a=>['tw','nz','au'].includes(a.home)))[0];if(sm){out.push(sm);homes.add(sm.home)}}
 for(const a of pool){if(out.length>=3)break;if(homes.has(a.home)||out.includes(a))continue;out.push(a);homes.add(a.home)}
 try{V2.gl32last=out.map(a=>a.id);sv()}catch(e){}return shuf(out)}
function tell(t,parts){const E=els();if(E.bub){E.bub.textContent=ht(t);E.bub.classList.remove('off')}petHop();return sayL(parts||[t])}
function petHop(){if(RM())return;const p=els().pet;if(!p)return;p.classList.remove('hop');void p.offsetWidth;p.classList.add('hop')}
function closeCard(){const c=els().card;if(c&&!c.hidden){const x=c.querySelector('.gl8x');if(x)x.click();else c.hidden=true}}
function setFind(txt,on){const b=els().findB;if(!b)return;const t=b.querySelector('b');if(t)t.textContent=txt;b.classList.toggle('on',!!on)}
function dotsInit(n){const d=els().dots;if(!d)return;d.hidden=false;d.innerHTML=Array.from({length:n},()=>'<i></i>').join('')}
function dotsNow(i){document.querySelectorAll('#gl8dots i').forEach((d,j)=>d.classList.toggle('now',j===i))}
function startAnimal(){const g=G8();if(!g||!live())return;stopAnimal(true);closeCard();
 const tok=++aTok,lv=lvNow();A={tok,lv,pool:pick3(lv),found:[],i:0,miss:0,busy:true,hint:0,t8:0,poll:0,zBack:null,misses:0,hints:0};A.famAt=Math.floor(Math.random()*A.pool.length);
 if(Math.abs(g.VW.phi)>LIM)g.panTo(g.VW.lam,Math.sign(g.VW.phi)*LIM,400);
 g.GS.mode='animal';g.FX.sel=null;g.FX.hint=null;g.need();dotsInit(A.pool.length);setFind('自由轉',true);
 const E=els();if(E.st){E.st.querySelectorAll('.gl32ask,.gl32pick,.gl32got').forEach(x=>x.remove());E.st.insertAdjacentHTML('beforeend',`<div class="gl32ask" aria-hidden="true"><span class="gl32q">？</span><div class="gl32fig"></div></div><div class="gl32pick" hidden></div>`)}
 A.poll=setInterval(poll,300);A.starT=setTimeout(()=>star(tok),5000+Math.random()*12000);choose()}
function stopAnimal(quiet){const g=G8();if(A){clearTimeout(A.t8);clearTimeout(A.starT);clearInterval(A.poll);if(A.zBack!=null&&g&&live())g.panTo(g.VW.lam,g.VW.phi,500,null,A.zBack)}A=null;aTok++;
 document.querySelectorAll('#screen .gl32ask,#screen .gl32fly,#screen .gl32got,#screen .gl32pick,#screen .gl32star').forEach(x=>x.remove());
 if(g&&g.GS&&g.GS.mode==='animal')g.GS.mode='free';if(g){g.FX.hint=null;try{g.need()}catch(e){}}
 const E=els();if(E.dots)E.dots.hidden=true;setFind('找找看',false);if(E.bub&&!quiet){E.bub.textContent='';E.bub.classList.add('off')}}
function figHTML(a,cls){const s=body(a.k,'stand'),w=body(a.k,'wave');return `<div class="gl32body ${cls||''}${w&&!RM()?' gl32swap':''}"><span class="gl32p1">${s}</span>${w?`<span class="gl32p2">${w}</span>`:''}</div>`}
// 她選下一隻要幫的動物（剩一隻就直接問）
function choose(){const g=G8();if(!A||!g||!live())return;const left=A.pool.filter(a=>!A.found.includes(a));A.busy=true;A.cur=null;g.FX.hint=null;dotsNow(A.i);
 const ask0=document.querySelector('#screen .gl32ask');if(ask0)ask0.classList.remove('in');
 if(left.length===1)return ask(left[0]);
 const P=document.querySelector('#screen .gl32pick');if(!P)return ask(left[0]);
 P.innerHTML=left.map(a=>`<button type="button" class="gl32pb" data-id="${a.id}" aria-label="${a.n}">${figHTML(a,'still')}<b>${a.n}</b></button>`).join('');P.hidden=false;P.classList.remove('in');void P.offsetWidth;P.classList.add('in');
 P.querySelectorAll('.gl32pb').forEach(b=>b.onclick=e=>{e.stopPropagation();if(!A)return;const a=left.find(x=>x.id===b.dataset.id);if(!a)return;snd('pop');P.hidden=true;try{hush()}catch(_){}ask(a)});
 tell(A.i===0?GL.GL32_who:GL.GL32_next)}
function ask(a){const g=G8();if(!A||!g||!live())return;A.cur=a;A.miss=0;A.hint=0;A.busy=false;g.FX.hint=null;g.FX.sel=null;dotsNow(A.i);
 if(A.zBack!=null){g.panTo(g.VW.lam,g.VW.phi,700,null,A.zBack);A.zBack=null}
 const f=document.querySelector('#screen .gl32ask .gl32fig');if(f){f.innerHTML=figHTML(a,'still');const box=f.closest('.gl32ask');box.classList.remove('in','gone');void box.offsetWidth;box.classList.add('in')}
 const tok=A.tok,i=A.i,wait=A.lv>=1?11000:8000;clearTimeout(A.t8);
 race(tell(GL['GL32_q_'+a.id]),7000).then(()=>{if(A&&A.tok===tok&&A.i===i&&!A.hint)arm(wait)})}
// 一直沒找到：先提示一次，之後每 11 秒再幫一次（第二次起地球自己慢慢轉到那邊、發光）。手指正在轉地球的時候先不搶，放開 1.5 秒再幫
function arm(ms){if(!A)return;const tok=A.tok,i=A.i;clearTimeout(A.t8);A.t8=setTimeout(()=>{if(!A||A.tok!==tok||A.i!==i||!A.cur||!live())return;
  if(A.busy||Date.now()-(A.touch||0)<1500)return arm(700);hint();tell(GL.GL32_hint);arm(11000)},ms)}
// 家的中心、面向我們的程度（1＝正中間）
function center(h){const g=G8();const c=HOMEC[h]||[0,0];return [c[0]==null?g.VW.lam:c[0],c[1]]}
function facing(h){try{const g=G8();const c=center(h);const p=g.proj(c[0],c[1]);return p&&p.z!=null?p.z:-1}catch(e){return -1}}
function hintAt(h){if(h==='arc')return [G8().VW.lam,86];return null}
function poll(){const g=G8();if(!A||!g||!live()){if(A&&!live()){clearInterval(A.poll)}return}if(A.busy||!A.cur)return;
 if(A.hint)return;const h=A.cur.home;const pol=h==='an'||h==='arc';const th=A.lv>=2?2:A.lv===1?(pol?.8:.9):(pol?.62:.74);const on=facing(h)>th;
 const cur=g.FX.hint&&g.FX.hint.k===h;if(on&&!cur){g.FX.hint={k:h,at:hintAt(h)};g.need()}else if(!on&&cur){g.FX.hint=null;g.need()}}
function hint(){const g=G8();if(!A||!g||!A.cur)return;const h=A.cur.home;const nth=(A.hint=(A.hint||0)+1);if(nth===1)A.hints++;clearTimeout(A.t8);const c=center(h);
 const lat=h==='an'?-LIM:h==='arc'?LIM:c[1];let z=null;
 if(g.KIND(h)==='ctry'){try{const I=g.ctr(h);const r0=I.rad/Math.max(.25,I.z||1);if(r0<16){z=Math.min(2.6,g.VW.zoom*28/Math.max(3,r0));if(A.zBack==null)A.zBack=g.VW.zoom}}catch(e){}}
 const on=()=>{if(A&&A.cur&&A.cur.home===h){g.FX.hint={k:h,at:hintAt(h)};g.need()}};
 // 轉過去的時候小孩碰到地球，動畫會停在半路（不會叫「轉好了」）：用時間放開 busy，一定不會卡住
 if(facing(h)>(nth>1?.93:.8)&&(z==null||nth>1))on();else{const tok=A.tok,i=A.i,ms=nth>1?2200:1100;A.busy=true;let dn=0;const end=()=>{if(dn)return;dn=1;if(!A||A.tok!==tok||A.i!==i)return;A.busy=false;on()};on();g.panTo(c[0],lat,ms,end,z);setTimeout(end,ms+250)}}
function tag(x,y,txt){const t=els().tags;if(!t)return;const el=document.createElement('span');el.className='gl8tag';el.textContent=txt;el.style.left=x+'px';el.style.top=y+'px';t.appendChild(el);
 while(t.children.length>3)t.firstChild.remove();setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),500)},1800)}
window.__gl32tap=function(x,y){if(!A||!live())return false;const g=G8();if(!g)return false;if(A.busy||!A.cur)return true;
 const want=A.cur.home;let j={ok:false,k:null};try{j=g.judge(x,y,want)}catch(e){}if(!j.k)return true;
 g.FX.ripple={x,y,t:performance.now()};g.need();
 if(j.ok)right(x,y);else wrong(j.k,x,y);return true};
function wrong(k,x,y){const g=G8();A.miss++;A.misses++;snd('wrong');g.FX.sel={k,t:performance.now()};g.need();const nm=g.NAME(k)||'';if(nm)tag(x,y,nm);
 const fig=document.querySelector('#screen .gl32ask .gl32fig');if(fig&&!RM()){fig.classList.remove('gl32no');void fig.offsetWidth;fig.classList.add('gl32no')}
 if(A.miss>=2&&(!A.hint||A.miss%2===0)){hint();arm(11000);const E=els();if(E.bub){E.bub.textContent=ht((nm?nm+'，':'')+GL.GL32_hint);E.bub.classList.remove('off')}petHop();sayL([nm,GL.GL32_hint]);return}
 const E=els();if(E.bub){E.bub.textContent=ht((nm?nm+'，':'')+OLD.again);E.bub.classList.remove('off')}petHop();sayL([nm,OLD.again])}
async function right(x,y){const g=G8();const a=A.cur,tok=A.tok;A.busy=true;clearTimeout(A.t8);snd('ding22');g.FX.hint=null;g.FX.sel={k:a.home,t:performance.now()};g.need();
 const d=document.querySelectorAll('#gl8dots i')[A.i];if(d){d.classList.add('on');try{burstEl(d,10)}catch(_){}}
 const nm=g.NAME(a.home)||'';tag(x,y,nm);const fam=A.i===A.famAt;const react=fam?'fam':(Math.random()<.5?'hop':'wave');
 const ok=A.i%2?GL.GL32_ok2:GL.GL32_ok1;const E=els();if(E.bub){E.bub.textContent=ht(nm+'，'+ok+(fam?' '+GL.GL32_family:''));E.bub.classList.remove('off')}petHop();
 const fl=fly(a,x,y,react);if(fl)setTimeout(()=>{try{burstEl(fl,14)}catch(_){}},RM()?0:850);
 const sp=race(sayL(fam?[nm,ok,GL.GL32_family]:[nm,ok]),9000);await Promise.all([sp,new Promise(r=>setTimeout(r,RM()?900:(fam?2800:2200)))]);
 if(!A||A.tok!==tok||!live())return;if(fl){fl.classList.add('out');setTimeout(()=>fl.remove(),400)}
 A.found.push(a);A.i++;if(A.i>=A.pool.length)return finish();setTimeout(()=>{if(A&&A.tok===tok)choose()},350)}
// 動物從左邊的卡片跳到點到的地方（只移動，不放大縮小）；到了揮手、跳一跳，或家人一起出來
function fly(a,x,y,react){const E=els();if(!E.st)return null;const box=E.st.querySelector('.gl32ask .gl32fig');const sr=E.st.getBoundingClientRect();
 let R=150;try{R=G8().VW.R||150}catch(e){}const w=Math.max(48,Math.min(110,R*.46));const el=document.createElement('div');el.className='gl32fly r-'+react;el.setAttribute('aria-hidden','true');
 const two=`<div class="gl32body gl32swap gl32wave"><span class="gl32p1">${body(a.k,'stand')}</span><span class="gl32p2">${body(a.k,'wave')||body(a.k,'stand')}</span></div>`;
 el.innerHTML=`<div class="gl32hopper">${two}</div>${react==='fam'?`<div class="gl32kid">${two}</div>`:''}<i class="gl32h">♥</i>`;
 el.style.width=w+'px';const tx=x-w/2,ty=y-w*1.02;E.st.appendChild(el);
 if(box)box.closest('.gl32ask').classList.add('gone');
 if(RM()||!box){el.style.left=tx+'px';el.style.top=ty+'px';el.classList.add('still');return el}
 const br=box.getBoundingClientRect();const x0=br.left-sr.left+(br.width-w)/2,y0=br.top-sr.top+(br.height-w)/2;el.style.left=tx+'px';el.style.top=ty+'px';
 const dx=x0-tx,dy=y0-ty;try{el.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx*.45}px,${dy*.45-70}px)`,offset:.5},{transform:'translate(0,0)'}],{duration:900,easing:'ease-in-out'})}catch(e){}
 return el}
// 每局一次：流星飛過（點到亮晶晶、許個願）
function star(tok){if(!A||A.tok!==tok||!live())return;const E=els();if(!E.st||E.st.querySelector('.gl32star'))return;
 const b=document.createElement('button');b.type='button';b.className='gl32star'+(RM()?' still':'');b.setAttribute('aria-label','流星');b.style.top=(8+Math.random()*16).toFixed(1)+'%';
 b.innerHTML=`<svg viewBox="0 0 120 40" aria-hidden="true"><defs><linearGradient id="${uid('sg')}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF6C0" stop-opacity="0"/><stop offset="1" stop-color="#FFF6C0"/></linearGradient></defs><path d="M4 22 L92 16 L92 24Z" fill="#FFF3B0" opacity=".7"/><path d="M98 6 l4 9 10 1 -8 6 3 10 -9 -5 -9 5 3 -10 -8 -6 10 -1Z" fill="#FFE27A"/><circle cx="98" cy="18" r="3" fill="#FFFFFF"/></svg>`;
 E.st.appendChild(b);let got=0;b.onclick=e=>{e.stopPropagation();if(got)return;got=1;snd('gem');try{burstEl(b,18)}catch(_){}petHop();b.classList.add('got');sayL([GL.GL32_star]);setTimeout(()=>b.remove(),700)};
 setTimeout(()=>{if(!got)b.remove()},RM()?6000:5600)}
async function finish(){const g=G8();const tok=A.tok;const found=A.found.slice();A.busy=true;clearInterval(A.poll);clearTimeout(A.starT);try{confetti()}catch(e){}
 // 難度跟著她
 let lv=A.lv;if(A.misses===0&&A.hints===0)lv=Math.min(2,lv+1);else if(A.misses>=3||A.hints>=2)lv=Math.max(0,lv-1);try{V2.gl32lv=lv;sv()}catch(e){}
 let n=1;try{const P5=window.__P5;n=P5&&typeof P5.gems==='function'?P5.gems('globe8Day'):1}catch(e){}
 // 貼紙：這一局找到的動物裡，還沒有的先給
 const K=window.KEEP29;let give=found.find(a=>K&&!K.has('globe32',a.id))||found[Math.floor(Math.random()*found.length)];let st='none';
 try{if(K)st=K.add('globe32',give.id,{name:give.n+'貼紙',svg:sticker(give)})}catch(e){console.log('gl32 keep',e)}
 let have=0;try{have=ANI.filter(a=>K&&K.has('globe32',a.id)).length}catch(e){}
 document.querySelectorAll('#gl8dots i').forEach(d=>d.classList.remove('now'));
 const E=els();document.querySelectorAll('#screen .gl32ask,#screen .gl32pick,#screen .gl32star').forEach(x=>x.remove());
 if(E.st){const c=document.createElement('div');c.className='gl32got'+(st==='new'?' new':'');
  c.innerHTML=`<button type="button" class="gl32gx" aria-label="關閉">✕</button><span class="gl32gi">${sticker(give)}</span><span class="gl32gt"><small>${st==='new'?'收藏櫃新收藏':'收藏櫃'}</small><b>${give.n}貼紙</b><small class="gl32gn">動物貼紙 ${have}／${ANI.length}</small></span><button type="button" class="btn gl32again">再玩一次</button>`;
  E.st.appendChild(c);c.querySelector('.gl32gx').onclick=()=>{snd('pop');c.remove()};c.querySelector('.gl32again').onclick=()=>{snd('pop');try{hush()}catch(_){}c.remove();startAnimal()}}
 if(E.bub){E.bub.textContent=ht(GL.GL32_end);E.bub.classList.remove('off')}petHop();
 const parts=[GL.GL32_end,n>=3?OLD.gem3:OLD.gem1].concat(st==='new'?[GL.GL32_stk,OLD.keep]:[]);
 await race(sayL(parts),12000);if(!A||A.tok!==tok||!live())return;
 const z=A.zBack;clearTimeout(A.t8);A=null;aTok++;if(g&&g.GS)g.GS.mode='free';if(g){g.FX.hint=null;if(z!=null)g.panTo(g.VW.lam,g.VW.phi,500,null,z);g.need()}
 if(E.dots)E.dots.hidden=true;setFind('再找一次',false);if(E.bub){E.bub.textContent=ht(n>=3?OLD.gem3:OLD.gem1);E.bub.classList.remove('off')}}

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='n32j-globe';css.textContent=`
.gl32pick{position:absolute;z-index:5;left:8px;right:8px;top:76px;display:flex;gap:8px;justify-content:center;pointer-events:none}
.gl32pick[hidden]{display:none}.gl32pick.in{animation:gl32in .4s ease-out both}
.gl32pb{pointer-events:auto;width:clamp(84px,24vmin,120px);display:flex;flex-direction:column;align-items:center;gap:0;padding:6px 4px 6px;border:3px solid #FFE27A;border-radius:20px;background:rgba(255,253,246,.97);color:#3A2A55;font:inherit;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.25)}
.gl32pb .gl32body{width:80%}.gl32pb b{font-weight:400;font-size:clamp(15px,3.4vmin,18px);white-space:nowrap}
.gl8.land .gl32pick{right:auto;left:8px;top:50%;transform:translateY(-50%);flex-direction:column;width:clamp(96px,20vmin,150px)}
.gl8.land .gl32pb{width:100%;flex:none;min-height:56px;flex-direction:row;gap:4px;padding:4px 6px;box-sizing:border-box}.gl8.land .gl32pb .gl32body{width:52%;flex:none}
/* 手機橫放：三顆一樣大、一樣高（至少 56），動物的圖都是 48×48，名字長也不會把圖擠小 */
@media (max-height:500px){.gl8.land:has(.gl32pick:not([hidden])) .gl8pet{opacity:0}.gl8.land .gl32pick{width:auto;gap:8px;top:54%}.gl8.land .gl32pb{width:138px;height:58px;padding:2px 8px 2px 4px;border-radius:18px}.gl8.land .gl32pb .gl32body{width:50px;height:50px}.gl8.land .gl32pb b{font-size:16px}}
.gl32fly .gl32hopper{position:relative}
.gl32fly.r-hop .gl32hopper{animation:gl32jump .7s ease-in-out .95s 3}
@keyframes gl32jump{0%,100%{transform:translateY(0)}45%{transform:translateY(-16px)}}
.gl32fly .gl32kid{position:absolute;left:78%;bottom:0;width:62%;animation:gl32in .5s ease-out .95s both}
.gl32fig.gl32no{animation:gl32shake .45s ease-in-out}
@keyframes gl32shake{25%{transform:translateX(-6px) rotate(-4deg)}75%{transform:translateX(6px) rotate(4deg)}}
.gl32star{position:absolute;z-index:5;left:-130px;width:120px;height:40px;padding:0;border:0;background:none;cursor:pointer;animation:gl32star 5.4s linear forwards}
.gl32star svg{width:100%;height:100%;display:block}.gl32star.got{opacity:0;transition:opacity .5s}
.gl32star.still{left:auto;right:70px;animation:none}
@keyframes gl32star{to{left:calc(100% + 10px)}}
.gl32gx{position:absolute;top:-10px;right:-10px;width:36px;height:36px;border-radius:50%;border:0;background:#EEE6F8;color:#5A4A86;font-size:16px;cursor:pointer}
.gl32got .gl32gn{font-size:13px;color:#8A7AA8}
.gl32got .gl32again{min-height:48px;padding:0 10px;font-size:17px;margin-top:4px;white-space:nowrap;align-self:stretch}
.gl32modes .gl8opt{flex-direction:row;gap:6px;min-height:68px}
.gl32mi{width:52px;height:52px;flex:none;display:block}.gl32mi svg{width:100%;height:100%;display:block}
.gl8mc.gl32ani #gl8diffs,.gl8mc.gl32ani .gl32lab~.gl8lab:not(.gl32lab){display:none}
.gl32ask{position:absolute;z-index:3;left:8px;top:78px;width:clamp(84px,21vmin,168px);pointer-events:none;opacity:0;transition:opacity .35s}
.gl32ask.in{opacity:1}.gl32ask.gone{opacity:0}
.gl32ask::before{content:'';position:absolute;left:4%;right:4%;top:10%;bottom:-2%;border-radius:50%;background:radial-gradient(circle at 50% 45%,rgba(255,255,255,.95),rgba(255,255,255,.55) 60%,rgba(255,255,255,0) 72%)}
.gl32fig{position:relative;animation:gl32bob 2.4s ease-in-out infinite}
@keyframes gl32bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
.gl32fly.still .gl32p1{opacity:0}.gl32fly.still .gl32p2{opacity:1}
.gl32q{position:absolute;right:-6px;top:-8px;z-index:2;width:34px;height:34px;border-radius:50%;background:#FFE27A;color:#5A3E9A;display:grid;place-items:center;font-size:22px;box-shadow:0 3px 0 rgba(0,0,0,.2)}
.gl8.land .gl32ask{top:50%;margin-top:calc(clamp(84px,21vmin,168px) * -.6)}
.gl32body{position:relative;width:100%;aspect-ratio:1}
.gl32body>span{position:absolute;inset:0;display:block}.gl32body svg{width:100%;height:100%;display:block}
.gl32body>.gl32p2{opacity:0}
.gl32body.gl32swap.gl32wave>.gl32p1{animation:gl32a .8s steps(1) infinite}.gl32body.gl32swap.gl32wave>.gl32p2{animation:gl32b .8s steps(1) infinite}
@keyframes gl32a{0%{opacity:0}50%{opacity:1}}@keyframes gl32b{0%{opacity:1}50%{opacity:0}}
.gl32fly{position:absolute;z-index:4;pointer-events:none;transition:opacity .35s}
.gl32fly.out{opacity:0}
.gl32fly .gl32h{position:absolute;right:-4px;top:-10px;color:#FF6F9E;font-style:normal;font-size:20px;animation:gl32hh 1.2s ease-out infinite}
@keyframes gl32hh{0%{transform:translateY(4px);opacity:0}30%{opacity:1}100%{transform:translateY(-14px);opacity:0}}
.gl32got{position:absolute;z-index:6;top:14px;right:14px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 8px 8px;border-radius:18px;border:0;background:rgba(255,246,218,.97);color:#3A2A55;width:124px;box-sizing:border-box;text-align:center;font:inherit;box-shadow:0 4px 0 rgba(0,0,0,.18);animation:gl32in .5s ease-out both;transition:opacity .45s;cursor:pointer}
.gl32got.new{box-shadow:0 0 0 3px #FFC24D,0 0 16px rgba(255,194,77,.6)}.gl32got.out{opacity:0}
.gl32got .gl32gi{width:72px;height:72px}.gl32got .gl32gi svg{width:100%;height:100%;display:block}
.gl32gt{display:flex;flex-direction:column}.gl32got small{font-size:14px;color:#6A5A8A;line-height:1.2}.gl32got b{font-weight:400;font-size:17px;line-height:1.2}
@keyframes gl32in{from{opacity:0;margin-top:-12px}to{opacity:1;margin-top:0}}
.gl8:not(.land) .gl32got{top:78px;right:auto;left:50%;transform:translateX(-50%);flex-direction:row;width:auto;max-width:calc(100% - 20px);gap:8px;padding:6px 14px 6px 8px;text-align:left}
.gl8:not(.land) .gl32got .gl32gi{width:60px;height:60px}.gl8:not(.land) .gl32got{flex-wrap:wrap;justify-content:center;width:min(330px,calc(100% - 20px))}.gl8:not(.land) .gl32got .gl32again{flex-basis:100%}
.gl8.land .gl32got{top:auto;bottom:66px;right:66px}
@media (max-height:460px){.gl32modes .gl8opt{min-height:52px}.gl32mi{width:40px;height:40px}.gl32got{width:108px}.gl32got .gl32gi{width:56px;height:56px}.gl8.land .gl32got{bottom:8px;right:60px}}
@media (prefers-reduced-motion:reduce){.gl32body.gl32swap>span,.gl32fig,.gl32hopper,.gl32kid,.gl32star{animation:none!important}.gl32fly .gl32h{animation:none}}
body.lite .gl32body.gl32swap>span,body.lite .gl32fig,body.lite .gl32hopper{animation:none!important}body.lite .gl32fly .gl32h{animation:none}`;document.head.appendChild(css);
window.__GL32={GL,ANI,sticker,body,start:()=>startAnimal(),stop:()=>stopAnimal(),st:()=>A};
}catch(e){console.log('n32j_globe',e)}}).toString()+')()')})();
