# 3.2 D32 舊遊戲新玩法（2026-12-22 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 地球儀「動物的家」（mods/n32j_globe.js）要用到 m8_globe.js 裡面的區域變數，mod 排在後面拿不到，
# 所以跟 9m、9p、9zzc 同一招：在 window.__ev 包一層，m8_globe.js 交給 eval 之前換兩個地方（找不到就不動，照原本跑）：
#  1. tap(x,y) 一開頭先問 window.__gl32tap(x,y)：「動物的家」進行中時由 n32j 接手（回傳 true 就不做原本的念名字、跳小卡）。
#  2. window.__gl8 多放 GS（目前的模式）、NAME（地點名稱）、KIND（洲／國／洋），給 n32j 用。
# 沒有 n32j（或 __gl32tap 回傳 false）時，地球儀跟原本一模一樣。
def rep(o,n,c=1):
    global s
    assert s.count(o)==c,('patch9zzh 找不到或次數不對',o[:60],s.count(o));s=s.replace(o,n)
HOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;const done={};
 window.__ev=function(code){try{if(typeof code==='string'&&!done.gl&&code.indexOf('SCREENS.globe8=function(){')>=0&&code.indexOf(' function tap(x,y){if(!live())return;')>=0&&code.indexOf('window.__gl8={VW,FX,')>=0){done.gl=1;
  code=code.replace(' function tap(x,y){if(!live())return;',' function tap(x,y){if(!live())return;try{if(window.__gl32tap&&window.__gl32tap(x,y))return}catch(e){console.log("gl32 tap",e)}');
  code=code.replace('window.__gl8={VW,FX,','window.__gl8={GS,NAME:k=>NAME(k),KIND:k=>KIND(k),VW,FX,');
  code=code.replace('const clampP=p=>Math.max(-82,Math.min(82,p));','const clampP=p=>{const L=(window.__gl32lim&&window.__gl32lim())||82;return Math.max(-L,Math.min(L,p))};');
 }
 // 3.2 D32 第三階段：小小攝影師的旅行照片（k＝c32_章）在相簿、我的家看得到地方的名字（m8_photo 的 LI、n25e_home 的 photos）
 if(typeof code==='string'&&!done.ph&&code.indexOf('SCREENS.photo8=function(){')>=0&&code.indexOf('const LI=k=>Z.LIST.find(x=>x.k===k)||{')>=0){done.ph=1;code=code.replace('const LI=k=>Z.LIST.find(x=>x.k===k)||{','const LI=k=>Z.LIST.find(x=>x.k===k)||(window.__cam32LI&&window.__cam32LI(k))||{')}
 if(typeof code==='string'&&!done.al&&code.indexOf('const L=Z.find(x=>x.k===p.k)||{};')>=0&&code.indexOf('function photos(){')>=0){done.al=1;code=code.replace('const L=Z.find(x=>x.k===p.k)||{};','const L=Z.find(x=>x.k===p.k)||(window.__cam32LI&&window.__cam32LI(p.k))||{};')}
 if(typeof code==='string'&&!done.cap&&code.indexOf('function albumPut(a){a=a.slice(-MAXP);')>=0){done.cap=1;
  code=code.replace('function albumPut(a){a=a.slice(-MAXP);','function albumPut(a){a=window.__cam32cap?__cam32cap(a):a.slice(-MAXP);').replace('catch(e){a=a.slice(Math.min(5,a.length-1))}}return false}','catch(e){a=window.__cam32drop?__cam32drop(a):a.slice(Math.min(5,a.length-1))}}return false}');
  code=code.replace('<small>${a.length}／${MAXP}</small>',"<small>${window.__cam32cnt?__cam32cnt(a):a.length+'／'+MAXP}</small>").replace('最多 ${MAXP} 張，新的照片會把最舊的換掉。',"${window.__cam32note||('最多 '+MAXP+' 張，新的照片會把最舊的換掉。')}")}
 window.__d32hook=done;
 }catch(e){try{console.log('d32 hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", HOOK)

# ---- 3.2 D32 第二階段：房間窗外風景（base 的 m99zx9，2026-11-13 已經有「點窗戶換風景」）加強 ----
# 1. 第 1～11 章用 2.7 的白天版（window.A27BG，n27d_look.js）；其他章照原本 CHBG。由 mods/n32j3_window.js 的 window.__hm32scene(k,章index) 決定，沒有就照原本。
#    圖檔快取 key 從 w1 換 w5（以前存過的舊圖、C32 升級前的圖都會重畫）。
# 2. 選風景畫面改成一季一排、可以左右滑（列由 window.__hm32rows(tile,places) 排，沒有就照原本一格一格）。
# 3. 縮圖只畫看得到的那幾張（IntersectionObserver；不支援就照原本一張一張畫）。
# 4. 開放 window.__WIN9（給 n32j3 看現在選的是哪裡）；選好以後呼叫 window.__hm32winDone(k)（窗戶裡的雲和小鳥、念「換好了！」）。
rep("const VER='w1|'+","const VER='w5|'+")
rep("const sceneSVG=k=>{let body='';try{body=CHBG[k](SW,SH)}catch(e){body=''}",
    "const sceneSVG=k=>{let body='';try{const p=placeOf(k);const f=window.__hm32scene&&window.__hm32scene(k,p?p.c:-1);body=typeof f==='function'?f(SW,SH):CHBG[k](SW,SH)}catch(e){body=''}")
rep("const cur=()=>{const k=saved();return k&&okPlace(k)?k:''};",
    "const cur=()=>{const k=saved();return k&&okPlace(k)?k:''};\nwindow.__WIN9={places:()=>places(),cur:()=>cur(),okPlace:k=>okPlace(k),doneCh:i=>doneCh(i),ensure:(kind,k)=>ensure(kind,k)};")
rep("const tiles=[tile(null)].concat(P.map(tile)).join('');",
    "const tiles=(window.__hm32rows&&window.__hm32rows(tile,P))||[tile(null)].concat(P.map(tile)).join('');")
rep('<div class="win9g">${tiles}</div>','<div class="win9g${window.__hm32rows?\' hm32g\':\'\'}">${tiles}</div>')
rep("(async()=>{const ts=[...ov.querySelectorAll('.win9t:not(.lock)')];\n  for(const t of ts){if(!live())return;",
    "(async()=>{const ts=[...ov.querySelectorAll('.win9t:not(.lock)')];const vis=new Set();let io=null;\n  try{io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)vis.add(en.target);else vis.delete(en.target)}),{root:ov.querySelector('.win9g'),rootMargin:'40px'});ts.forEach(t=>io.observe(t))}catch(e){io=null}\n  const left=ts.slice();\n  while(left.length){if(!live()){try{io&&io.disconnect()}catch(e){}return}let j=io?left.findIndex(x=>vis.has(x)):0;if(j<0){await new Promise(r=>setTimeout(r,160));j=Math.max(0,left.findIndex(x=>vis.has(x)))}const t=left.splice(j,1)[0];")
rep("refresh(true);flash();","refresh(true);flash();try{window.__hm32winDone&&window.__hm32winDone(k)}catch(e){}")

# ---- 3.2 D32 審查後（2026-12-22 晚上） ----
# 小小郵差「寄我的畫」：這一局的封數（window.__pm32N）、不等開場（window.__pm32in 回傳開場那句的 Promise；沒有在寄畫就回傳 null，照原本）
rep("const PP_N=6;","let PP_N=6;window.__pm32N=n=>{PP_N=n||6};")
rep("  const fullIntro=V2.ppIntro!==today();V2.ppIntro=today();save2();\n  await Promise.race([say(fullIntro?['歡迎來到小小郵差！'","  const _mine=window.__pm32in?__pm32in():null;const fullIntro=V2.ppIntro!==today();if(!_mine){V2.ppIntro=today();save2()}\n  if(!_mine)await Promise.race([say(fullIntro?['歡迎來到小小郵差！'")
rep("if(window.__PP24){await __PP24.intro();if(!live())return}const O=ppOrder(H);","if(window.__PP24&&!_mine){await __PP24.intro();if(!live())return}const O=ppOrder(H);")
rep("   say(qv);let miss=0;\n","   let miss=0;if(r===0&&_mine)_mine.then(()=>{if(live()&&!miss&&L.dataset.k==want&&!houses[want].disabled)say([q])});else say(qv);\n")
# 回收分類：當天第一次開場三句要 9 秒，改成第一樣東西馬上出來，邊聽邊動手；開場說完（而且還沒動手）才念第一題
rep("  await Promise.race([say(fullIntro?['歡迎來到回收分類小幫手！'","  let _tch=0;itemEl.addEventListener('pointerdown',()=>{_tch=1},{once:true});const _in=Promise.race([say(fullIntro?['歡迎來到回收分類小幫手！'")
rep("再點桶子。']:['幫忙把東西放進對的桶子！']),wait(12000)]);if(!live())return;","再點桶子。']:['幫忙把東西放進對的桶子！']),wait(12000)]);")
rep("   {const qv=[rcQ(it)];qv.__pq=1;say(qv)} // __pq：題目（4.6 先聽完再作答，見 m96）\n   busy=false;armIdle();","   if(r===0){_in.then(()=>{if(live()&&cur===it&&!busy){if(!_tch&&!sel&&!miss)say([rcQ(it)]);armIdle()}})}else{const qv=[rcQ(it)];qv.__pq=1;say(qv)} // __pq：題目（4.6 先聽完再作答，見 m96）\n   busy=false;if(r)armIdle();")

# 窗外只放戶外：室內的章節（window.__hm32indoor）不能選；以前選了室內的，自動退回現在的天空（記錄不刪）
rep("const okPlace=k=>{const p=placeOf(k);return !!p&&doneCh(p.c)};","const okPlace=k=>{const p=placeOf(k);return !!p&&doneCh(p.c)&&!(window.__hm32indoor&&window.__hm32indoor(k))};")
# 風景亮一點、清楚一點：晚上的色調和玻璃反光調淡，窗戶大圖顏色鮮一點
rep("const tint={night:['#141E66',.3],late:['#0A0E40',.4],dusk:['#FF7A4A',.12],dawn:['#FFB8C8',.08]}[slot];","const tint={night:['#2A4AC0',.1],late:['#2238A8',.15],dusk:['#FF9A5A',.06],dawn:['#FFC8D4',.04]}[slot];")
rep('<path d="M540 50H600L540 128Z" fill="#fff" opacity=".1"/><path d="M676 50H690L620 190H606Z" fill="#fff" opacity=".1"/><path d="M698 50H703L633 190H628Z" fill="#fff" opacity=".12"/>','<path d="M540 50H574L540 94Z" fill="#fff" opacity=".1"/>')
rep("x.fillStyle='#BFE0FF';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);\n","x.fillStyle='#BFE0FF';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);if(w===WW)try{x.globalCompositeOperation='saturation';x.globalAlpha=.18;x.fillStyle='#FF0000';x.fillRect(0,0,w,h);x.globalAlpha=1;x.globalCompositeOperation='source-over'}catch(e){}\n")
