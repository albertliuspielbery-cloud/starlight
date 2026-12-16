/* ================= 3.1 重新打開 App：回到上次的章節、小任務從全部打開的章挑（n31z1_reopen.js）—— 2026-12-15 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 問題（3.0 就有）：開機時 base 的進度保護（m99zz）先跑，那時完整版還只算到第 20 章，chDone 先被收小、S.ch 被收成第 20 章；
 *   各季「重新打開回到第 X 章」的程式比的是 c<=S.chDone，當下不成立就不還原；之後 chDone 放回來，沒有東西把 S.ch 放回去。
 * 做法（不改 base）：
 *   1. window.__progUnsettled()：收起來的進度（V2['bkHold_'+主角].chDone）比現在的 chDone 大＝進度還沒確定（開機 20 秒內）。
 *      小客人排隊（n31d_visit.js）在這段時間先不排、不存。
 *   2. 開機時記下存檔裡的章（window.__svCh41，base 讀存檔前就記好）；進度放回來以後，那章 ≤ chDone 而且有打開，就 setCh 回去。
 *      小朋友已經自己選了別的章、或已經進關卡，就不動。
 *   3. 今天的小任務、朋友求救：進度還沒確定時挑的先記號 tmp；確定以後還沒做的就重挑（從全部打開的章挑）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const T0=performance.now();
const HK=()=>'bkHold_'+(window.HERO==='prince'?'prince':'princess');
const held=()=>{try{const H=V2[HK()];return H&&typeof H.chDone==='number'?H.chDone:0}catch(e){return 0}};
const unsettled=()=>{try{return held()>(+S.chDone||0)&&performance.now()-T0<20000}catch(e){return false}};
window.__progUnsettled=unsettled;

// ---- 2. 回到上次的章節 ----
const want=typeof window.__svCh41==='number'?window.__svCh41:null;
const PLAY=['map','stage','chend','story','story19','guide','walk','theater93'];
const MENU=['title','world'];
let done=want==null,bootCh=null;try{bootCh=S.ch}catch(e){}
const chOk=c=>{try{if(!(c>=0&&c<CHAPTERS.length))return false;if(c>(+S.chDone||0))return false;
  if(c>=20&&!(typeof s3Ok==='function'?s3Ok():(typeof IS_APP!=='undefined'&&IS_APP)))return false;
  if(typeof window.__chOpen==='function'&&!window.__chOpen(c))return false;
  if(typeof IS_APP!=='undefined'&&IS_APP&&typeof window.__appOpen==='function'&&!window.__appOpen(c))return false;return true}catch(e){return false}};
const redraw=()=>{try{if(MENU.includes(S.screen)&&!document.querySelector('.overlay'))go(S.screen)}catch(e){}};
function restore(){if(done)return false;try{
  if(S.ch===want){done=true;return false}
  if(PLAY.includes(S.screen)){done=true;return false}              // 已經進章節／關卡：不動
  if(bootCh!=null&&S.ch!==bootCh&&S.ch!==want&&S.ch!==19){done=true;return false}   // 自己選了別的章
  if(!chOk(want))return false;
  setCh(want);try{save()}catch(e){}done=true;window.__reopenCh={from:bootCh,to:want,ms:Math.round(performance.now()-T0)};return true}catch(e){console.log('reopen ch',e);return false}}

// ---- 3. 小任務／朋友求救：進度還沒確定時挑的，確定後重挑 ----
const tagTmp=(k,r)=>{try{if(unsettled()&&r&&V2[k]===r&&!r.done&&!r.tmp){r.tmp=1;save2()}}catch(e){}return r};
if(typeof questToday==='function'){const _q=questToday;questToday=function(){return tagTmp('quest',_q.apply(this,arguments))}}
if(typeof sosToday==='function'){const _s=sosToday;sosToday=function(){return tagTmp('sos',_s.apply(this,arguments))}}
function repick(){try{if(unsettled())return false;let ch=false;['quest','sos'].forEach(k=>{const q=V2[k];if(q&&q.tmp){if(q.done)delete q.tmp;else delete V2[k];ch=true}});if(ch)save2();return ch}catch(e){return false}}

function tick(){const a=restore(),b=repick();if(a||b)redraw()}
// 換畫面前先檢查（進度放回來以後，下一個畫面就是對的章）
{const _sh=show;show=function(){try{const a=restore(),b=repick();void a;void b}catch(e){}return _sh.apply(this,arguments)}}
const iv=setInterval(()=>{tick();if(done&&performance.now()-T0>25000&&!V2.quest?.tmp&&!V2.sos?.tmp)clearInterval(iv)},500);
setTimeout(()=>clearInterval(iv),60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(tick,2600)});
tick();
}catch(e){console.log('n31z1',e);window.__n31z1err=String(e&&e.stack||e)}}).toString()+')()')})();
