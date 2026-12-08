# 3.0 B30（美術和我的家）—— 2026-12-08 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 配合 mods/n30e_art.js、n30f_guests.js、n30g_clock.js、n30h_home.js、n30i_books.js（說明 dev/b30.txt）。
#  1. 房間點牆上的時鐘：念時間改由 CLOCK30.speak（只念 C30 真人錄音句；沒有 CLOCK30 時照原本）。
#  3. 收藏櫃（n29e）加一格「護照章」（KEEP29 的 stamp30，A30 蓋章時放進來），圖示是一本小護照。
#  2. 跟 9p 同一招在 window.__ev 包一層：n25g 的 LAST 55 → 60（小客人輪到第 60 章）；手作「能不能做」也認 cr30_ 開頭的禮物。
#     這層在 9p 裡面：9p 先換（20→55），再交給我們換（55→60）。找不到就不動，照原本跑。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zb_b30 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
rep("say([rtTimeText(d)+'。',RTSAY[rtSlot(d)]])};","if(window.CLOCK30&&CLOCK30.speak){CLOCK30.speak(d)}else{say([rtTimeText(d)+'。',RTSAY[rtSlot(d)]])}};")
HOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;const done={};
 window.__ev=function(code){try{if(typeof code==='string'){
  if(!done.v&&code.indexOf('const LAST=55;')>=0&&code.indexOf('round')>=0){done.v=1;code=code.replace('const LAST=55;','const LAST=60;')}
  if(!done.cr&&code.indexOf('(/^cr2[5-7]_/.test(c.gift)&&')>=0){done.cr=1;code=code.replace('(/^cr2[5-7]_/.test(c.gift)&&','(/^cr(2[5-7]|30)_/.test(c.gift)&&')}
  if(!done.kp&&code.indexOf("{id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},")>=0&&code.indexOf(' stamp:`<rect x="-20" y="-22"')>=0){done.kp=1;
   code=code.replace("{id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},","{id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},\n {id:'pass30',n:'護照章',cats:['stamp30'],c:'#8A9AF0'},")
    .replace(' stamp:`<rect x="-20" y="-22"',' pass30:`<rect x="-17" y="-23" width="34" height="46" rx="5" fill="#FFF"/><rect x="-17" y="-23" width="7" height="46" rx="2" fill="#D8D0F8"/><circle cx="3" cy="-3" r="11" fill="none" stroke="#7A8AE8" stroke-width="3"/><path d="M3 -11 l2.4 4.8 5.2 .8 -3.8 3.6 .9 5.2 -4.7 -2.5 -4.7 2.5 .9 -5.2 -3.8 -3.6 5.2 -.8Z" fill="#FFC94A"/><rect x="-6" y="13" width="18" height="3" rx="1.5" fill="#C8C0F0"/>`,\n stamp:`<rect x="-20" y="-22"')}
 }}catch(e){try{console.log('b30 hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", HOOK)
