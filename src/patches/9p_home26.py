# 2.6 小客人第 21～40 章、我的家新手作（HOME26）—— 2026-12-03 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 配合 mods/n26a_core.js、n26b_vdata.js、n26e_home.js（說明 dev/home26.txt）。跟 9m_home25.py 同一招：在 window.__ev 再包一層，
# 別的 mod 的程式碼交給 eval 之前換幾個字（找不到就不動，照原本跑）：
#  1. n25g_visit.js：LAST 20 → 55（小客人輪到第 55 章；2.6 是 40，2.7 VIS27 改成 55，配合 mods/n27a_core.js、n27b_vdata.js）。
#     舊 2.5 存檔已經進第二輪（round=2）、可是第 21 章以後還沒來過而且她已經破關 → 先回第一輪來新章節；40 章都來過才回第二輪（接著原本的 r2）。
#  2. m9zj（9m 換過以後）：手作「能不能做」也認 cr26_、cr27_ 開頭的禮物（G25.has；cr27_ 是 2.7 VIS27 加的）。
# 我們這層在 9m 裡面：9m 先換、再交給我們換、再 eval。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9p 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
HOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;const done={};
 window.__ev=function(code){try{if(typeof code==='string'){
  if(!done.v&&code.indexOf('const LAST=20;   // 2.5 先做第 1～20 章')>=0&&code.indexOf('const round=+v.round||1;')>=0){done.v=1;
   code=code.replace('const LAST=20;   // 2.5 先做第 1～20 章','const LAST=55;   // 2.7 輪到第 55 章（patches/9p_home26.py；2.6 是 40，VIS27 改成 55）')
    .replace('const round=+v.round||1;','let round=+v.round||1;if(round>=2&&(+v.ch||0)<LAST&&(+v.ch||0)+1<=max)round=1;')}
  if(!done.cr&&code.indexOf('(/^cr25_/.test(c.gift)&&')>=0&&code.indexOf('const ORDERC=[')>=0){done.cr=1;
   code=code.replace('(/^cr25_/.test(c.gift)&&','(/^cr2[5-7]_/.test(c.gift)&&')}
 }}catch(e){try{console.log('h26 hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", HOOK)
