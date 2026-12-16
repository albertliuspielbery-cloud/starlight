/* ================= 3.1 只有頭／方塊身體 → 圓潤全身（n31d2_round.js）—— 2026-12-15 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 家長 12/15 定案（contract2 第 7 點）。共用 window.roundBody(k,pose[,o])：
 *   B31 的 ROUND31 有那隻就用 ROUND31.body（pose：stand／wave／clap／push 推推車／hold 拿東西 o.item）；
 *   沒有就用 G25BODY（n25h 的圓潤全身；只有 stand／wave）；兩個都沒有回傳 ''（呼叫的地方保持原樣，不退回方塊身體 fullBody）。
 *   roundBody.has(k[,pose])：有沒有圓潤全身（pose:'push'／'hold'／'clap' 只有 ROUND31 那些動物有）。
 * 用到的地方（patches/9zzc_a31.py 換字）：
 *   1. base 的「自動把頭換成全身」（m99zzzzz convert、fbAt）：先用 roundBody；原本那些位置沒有圓潤全身的照舊（保持原樣）。
 *   2. 新加的位置（原本只有頭）：星光舞台的觀眾和伴舞（.ifan、.ipal）、2.9 小遊戲背景走路的動物（.gc9walk）、2.9 小客人（.gc9gb）、
 *      收銀台推車的客人（.gb9wb：站在推車後面推，pose push；客人換成 ROUND31 有推車動作的狗狗和獅子，沒有 B31 時照原本）。
 *      這些位置沒有圓潤全身就保持原本的頭（不用 fullBody）。
 * 角色不做整體放大縮小動畫；換掉的只是圖。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const R31=()=>window.ROUND31||null;
const GB=()=>window.G25BODY||{};
function roundBody(k,pose,o){pose=pose||'stand';
 try{const R=R31();if(R&&typeof R.has==='function'&&R.has(k)){const s=R.body(k,pose,o||{});if(s&&String(s).length>40)return String(s)}}catch(e){console.log('roundBody r31',k,e)}
 try{const f=GB()[k];if(typeof f==='function'){const s=f(pose==='wave'?'wave':'stand');if(s&&String(s).length>40)return String(s)}}catch(e){console.log('roundBody g25',k,e)}
 return ''}
roundBody.has=function(k,pose){try{const R=R31();const r=!!(R&&typeof R.has==='function'&&R.has(k));if(pose&&!['stand','wave'].includes(pose))return r&&!['kiwi30','gull30','bunny30','granny30','owl_teacher','alpaca61','raccoon62','zebra63','fox64'].includes(k);return r||typeof GB()[k]==='function'}catch(e){return false}};
// 收銀台：會推推車的客人（ROUND31 才有 push）
roundBody.pushers=function(){return ['dogshiba','dogcorgi','dogpoodle','dogdach','doghusky','lion'].filter(k=>roundBody.has(k,'push'))};
window.roundBody=roundBody;
const css=document.createElement('style');css.id='n31d2-css';css.textContent=`
.cashier .gb9wk.g31push .gb9cart{left:56%;bottom:2%;width:72%}
.ifan svg.fb99,.ipal svg.fb99{overflow:visible}`;document.head.appendChild(css);
}catch(e){console.log('n31d2',e);window.__round31err=String(e&&e.stack||e)}}).toString()+')()')})();
