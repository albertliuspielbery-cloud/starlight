/* ================= 3.3 記憶體收拾（n34c6_mem.js，C33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 舊 iPad 一直換遊戲會越用越多記憶體，最後被系統關掉。兩個原因、兩個收法（畫面、玩法、存檔都不變）：
 *  1. 很多遊戲打開時會聽「螢幕大小變了」（resize），離開後要等下一次轉方向才會自己拿掉；一直不轉，整個舊畫面就一直留著。
 *     → 離開那個遊戲 1.5 秒後，替它叫一次（等於轉了一次方向）：它發現自己已經離開，就會把自己拿掉。只叫在別的畫面登記的，每個只叫一次。
 *  2. MENU34 畫的大場景（.m34cv）和主角小張（.m34h）從畫面拿掉後，圖的記憶體要等系統慢慢收 → 拿掉就馬上放掉。
 * window.__c6off=1 可以關掉（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const A=window.addEventListener,D=window.removeEventListener;const RZ=new Map();   // 這次登記的 resize：做事的函式 → 在哪個畫面登記的
window.addEventListener=function(t,f){try{if(t==='resize'&&typeof f==='function'&&(this==null||this===window)&&!RZ.has(f))RZ.set(f,{s:S.screen,n:0})}catch(e){}return A.apply(this==null?window:this,arguments)};
window.removeEventListener=function(t,f){try{if(t==='resize'&&(this==null||this===window))RZ.delete(f)}catch(e){}return D.apply(this==null?window:this,arguments)};
const wake=()=>{if(window.__c6off)return;const now=S.screen;[...RZ].forEach(([f,q])=>{if(q.s===now||q.n)return;q.n=1;try{f.call(window,new Event('resize'))}catch(e){console.log('c6 rz',q.s,e)}
  // 叫過了還留著的：不是離開就拿掉的那一種（全站共用的），以後不再管它
  RZ.delete(f)})};
const free=L=>L.forEach(c=>{if(c.isConnected||!c.width)return;try{if(c.parentNode&&c.parentNode.__m34k)c.parentNode.__m34k='';c.width=c.height=0}catch(e){}});
let tm=0,wait=[];const later=()=>{clearTimeout(tm);tm=setTimeout(()=>{const L=wait;wait=[];if(!window.__c6off)free(L);wake()},1500)};
const sc=document.getElementById('screen');if(sc)new MutationObserver(ms=>{let hit=0;ms.forEach(m=>m.removedNodes.forEach(n=>{if(n.nodeType!==1)return;hit=1;n.querySelectorAll('.m34cv,.m34h canvas').forEach(c=>wait.push(c))}));if(hit)later()}).observe(sc,{childList:true});
window.C6={RZ,wake};
}catch(e){console.log('n34c6',e)}}).toString()+')()')})();
