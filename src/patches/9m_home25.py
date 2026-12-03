# 2.5 我的家（HOME25）—— 2026-12-03 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 配合 mods/n25e_home.js（說明 dev/home25.txt）。
# 手作小工坊（m9zj）和浴室（m9zr）的作品表、浴缸畫法都是 mod 裡的區域變數，n25e 排在它們後面改不到，
# 所以在 window.__ev 加一層：那兩個 mod 的程式碼交給 eval 之前，插幾個「掛鉤」（找不到那幾行就不動，照原本跑）：
#  1. m9zj：把作品順序表、台詞表掛到 window.__H23ORD／__H23T；作品能不能做多看 G25.has（cr25_ 開頭的禮物）。
#  2. m9zr：浴缸畫完小鴨、漂浮玩具之後，呼叫 window.__H25tub(o,u,GEO,fm) 加 G25 浴缸玩具（沒有就什麼都不加）。
# 跟第九季（m8tc）的同一招；它包在我們外面，所以先換它的、再換我們的。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9m 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
HOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;const done={};const log=(k,e)=>{try{console.log('h25 hook '+k,e)}catch(_){}};
 window.__ev=function(code){try{if(typeof code==='string'){
  if(!done.cr&&code.indexOf('const ORDERC=[')>=0&&code.indexOf('const avail=k=>{const c=CR[k];return !!c&&(!c.gift||has22(c.gift))};')>=0&&code.indexOf('/*H23END*/')>=0){done.cr=1;
   code=code.replace(/const ORDERC=\[[^\]]*\];/,m=>m+'window.__H23ORD=ORDERC;')
    .replace('/*H23END*/','/*H23END*/window.__H23T=T;')
    .replace('const avail=k=>{const c=CR[k];return !!c&&(!c.gift||has22(c.gift))};','const avail=k=>{const c=CR[k];return !!c&&(!c.gift||has22(c.gift)||(/^cr25_/.test(c.gift)&&(()=>{try{return !!(window.G25&&G25.has(c.gift))}catch(e){return false}})()))};')}
  if(!done.bt&&code.indexOf('if(o.floats)d+=o.floats;')>=0&&code.indexOf('function sceneTub(')>=0){done.bt=1;
   code=code.replace('if(o.floats)d+=o.floats;','if(o.floats)d+=o.floats;if(window.__H25tub){try{d+=window.__H25tub(o,u,GEO,fm)||""}catch(e){console.log("h25tub",e)}}')}
 }}catch(e){log('rw',e)}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", HOOK)
