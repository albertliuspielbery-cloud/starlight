/* ======================================================================
 * 4. 「去看看」帶到房間：擺飾架上的那一樣正在發亮（.h25glow，約 6 秒）時，
 *    「房間有新東西！」那張卡先不要跳出來（連同彩帶和語音一起晚一點），發亮結束再出現，不會擋住。
 * 做法：包主程式的 overlay()：只有這張卡、只有在發亮的時候才延後；其他卡完全照舊。
 * ====================================================================== */
try{if(typeof overlay==='function'&&!overlay.__g26){const _ov=overlay;
 overlay=function(host,html){if(typeof html==='string'&&html.indexOf('<h2>房間有新東西！</h2>')>=0&&S.screen==='room'&&document.querySelector('.h25glow')){
   const ov=document.createElement('div');ov.className='overlay';ov.innerHTML=html;
   // 主程式接著會呼叫 confetti() 和 say(...)：這一次先記下來，等卡片出現再做
   const _cf=confetti,_sy=say;let held=null;confetti=function(){confetti=_cf};say=function(a,o){say=_sy;held=[a,o];return Promise.resolve()};
   setTimeout(()=>{if(confetti!==_cf)confetti=_cf;if(say!==_sy)say=_sy},0);
   const t0=Date.now();const wait=()=>{if(S.screen!=='room'){return}if(document.querySelector('.h25glow')&&Date.now()-t0<9000){setTimeout(wait,400);return}
    if(document.querySelector('.overlay')){setTimeout(wait,600);return}host.appendChild(ov);try{_cf()}catch(e){}if(held)try{_sy(held[0],held[1])}catch(e){}};
   setTimeout(wait,600);return ov}
  return _ov.apply(this,arguments)};overlay.__g26=1}}catch(e){console.log('g26 visit',e)}
