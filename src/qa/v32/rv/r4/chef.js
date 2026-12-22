// 彩虹蔬菜捲：三種難度各一局，小孩速度
(async()=>{const H=await require('./h.js')({vp:process.env.VP});const {page,ev,W,shot,mark,says,until,tap,rect,now}=H;
await ev(`BIG31.own('ck32_roll');V2.parkSeen=Object.assign(V2.parkSeen||{},{chef5:5});save2()`);
for(const d of ['easy','mid','hard']){await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('chef5')`);await W(1300);if(d==='easy')await shot('menu');await tap('.c31c[data-c31="roll"]');await W(600);await tap(`#ch5diffs .ch5opt[data-v="${d}"]`);await W(500);await ev(`__CH31.pick('roll')`);await W(200);if(d==='easy')await shot('menu2');await tap('#ch5go');await mark();let last=Date.now(),mx=0,mxn='',first=0;const orders=[];let pn=-1,shots={};
 while(now()<200){const st=JSON.parse(await ev(`JSON.stringify(__CH31.state())`)||'null');if(!st||st.phase==='end')break;
  if(st.phase==='make'){if(st.n!==pn){pn=st.n;const w=(Date.now()-last)/1000;if(w>mx){mx=w;mxn='換客人'}orders.push(st.seq.join('+'));await W(700);await shot(d+'_o'+st.n);await W(900)}const want=st.seq[st.put.length];await W(900);if(d==='mid'&&st.n===0&&st.put.length===1&&!shots.bad){shots.bad=1;const o=await ev(`[...document.querySelectorAll('#ch5tray .ch5it')].map(b=>b.dataset.k).find(k=>k!=='${want}'&&k!=='wrap')`);await tap(`#ch5tray .ch5it[data-k="${o}"]`);await W(1200);await shot('mid_wrong')}await tap(`#ch5tray .ch5it[data-k="${want}"]`);if(!first)first=now();last=Date.now();await W(350);continue}
  if(st.phase==='ask'){const w=(Date.now()-last)/1000;if(w>mx){mx=w;mxn='捲起來到問幾種'}await W(900);if(st.n===0)await shot(d+'_ask');await W(900);await tap(`#ch5nums .ch5num[data-v="${st.ans}"]`);last=Date.now();await W(500);continue}
  if(st.phase==='eat'&&!shots[d]){shots[d]=1;await until(`document.querySelector('.ch5guest.happy')`,6000);await W(500);await shot(d+'_eat')}
  await W(120)}
 console.log(`== ${d} 一局 ${now().toFixed(0)}s 第一個動作 ${first.toFixed(1)}s 最長等 ${mx.toFixed(1)}s(${mxn}) 點菜 ${orders.join(' | ')}`);await W(1500);await shot(d+'_end');if(d==='easy')await says()}
await H.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
