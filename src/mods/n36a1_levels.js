/* ================= 3.4 主角群出題（n36a1_levels.js）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 有些關卡換成米亞、里歐、露比出題：只換出題的人，開場句、題目、獎品都不動（挑的都是開場句沒提到自己是誰、也沒有動物叫聲的關，不用重錄）。
 * 不換：第 5、19、20 章第 1 關（開場句會說「點一下發光的小兔子」）、第 1、11、14、71、72 章、第 56～60 章、水裡和太空和下雪的關、每章第 10 關、警察和消防員等教安全的關。
 * 原本的朋友記在 level.h0：圖鑑「見過的朋友」照舊算（patches/9zzzd_main34.py）。要有 CAST36 而且 animal('mia36') 畫得出來才換。window.__c36off=1 不換。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){
const L36={
mia:'4-5 9-6 10-6 15-2 15-7 22-2 22-6 24-8 26-3 26-9 31-9 32-7 32-9 33-9 34-3 35-4 38-3 39-3 40-2 43-3 49-2 63-6 63-9 64-6 67-6 67-9 74-6 7-5 5-7',
leo:'5-9 8-8 10-4 12-9 15-6 18-4 18-6 19-5 21-3 22-8 23-4 23-5 28-4 28-7 29-2 29-7 30-9 36-4 37-2 37-3 40-8 42-5 42-9 51-9 53-2 53-9 54-4 66-6 67-3 69-7 70-3',
ruby:'9-5 12-4 13-3 15-9 17-4 18-5 18-9 19-2 20-2 20-9 21-9 26-2 33-2 33-5 36-8 41-9 49-8 53-5 54-9 62-9 65-6 65-8 66-7 67-7 68-3 73-3 73-7 75-3'};
window.L36=L36;
/* 登記：AN（animal()、題目、圖示）、roundBody（全身） */
const IDS={mia36:'mia',leo36:'leo',ruby36:'ruby'},PS={stand:'stand',wave:'wave',happy:'wave',up:'wave',hold:'hold',point:'point',run:'run',sit:'sit',hip:'stand',down:'point'};
const reg=()=>{const C=window.CAST36;if(!C||!C.svg)return;const dr=(k,pose)=>{const q=PS[pose]||'stand';let ps=null;try{ps=typeof C.POSES==='function'?C.POSES(IDS[k]):C.POSES}catch(e){}return C.svg(IDS[k],{pose:ps&&!ps.includes(q)?'stand':q})};
 Object.keys(IDS).forEach(k=>{if(!Object.prototype.hasOwnProperty.call(AN,k))try{Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){return dr(k,'stand')}})}catch(e){console.log('an36',e)}});
 try{const R=window.roundBody;if(typeof R==='function'&&!R.__c36){const nr=function(k,pose){if(IDS[k])return dr(k,pose);return R.apply(this,arguments)};Object.keys(R).forEach(x=>{nr[x]=R[x]});nr.has=(k,p)=>!!IDS[k]||(R.has?R.has(k,p):false);nr.__c36=1;window.roundBody=nr}}catch(e){console.log('round36',e)}
 try{if(typeof ANN!=='undefined'){ANN.mia36='米亞';ANN.leo36='里歐';ANN.ruby36='露比'}}catch(e){}};
const MAIN=TRY=>{try{if(window.__c36off)return;reg();let ok=false;try{ok=!!(window.CAST36&&animal('mia36')&&animal('leo36')&&animal('ruby36'))}catch(e){}
 if(!ok){if(TRY<60)setTimeout(()=>MAIN(TRY+1),TRY<4?0:100);else console.log('n36a1: 還沒有三位的圖，出題的人先照舊');return}
 let n=0;Object.keys(L36).forEach(id=>L36[id].split(' ').forEach(k=>{const [c,l]=k.split('-').map(Number);const L=(CHAPTERS[c-1]&&CHAPTERS[c-1].levels||[])[l-1];if(!L||L.h0)return;L.h0=L.helper;L.helper=id+'36';n++}));window.L36N=n}catch(e){console.log('n36a1',e)}};
MAIN(0)}).toString()+')()')})();
