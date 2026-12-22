// 火箭下車走一走：三局（月亮：等念完再點；月亮：一直點；火星：點主角、點空地、點驚喜）
(async()=>{const H=await require('./h.js')({vp:process.env.VP});const {page,ev,W,shot,mark,says,until,tap,rect,now}=H;
await ev(`const _st=R29.step;R29.step=function(G){if(window.__rkfast&&G&&!G.done&&G.t<G.T-0.2){window.__flyT=G.T;G.t=G.T-0.1}return _st.apply(this,arguments)}`);
const plan=(process.env.PL||'moon:slow,moon:fast,mars:play,jupiter:slow').split(',');
for(let R=0;R<plan.length;R++){const [k,how]=plan[R].split(':');
 await ev(`hush();document.querySelectorAll('.overlay,.rk32').forEach(o=>o.remove());window.__rk24force='${k}';window.__rk32forceSur=null;window.__rkfast=1;S.from='park';go('rocket26')`);await W(1600);if(R===0)await shot('menu');
 await ev(`(()=>{const c=document.querySelector('.r29card[data-v="star"]')||document.querySelector('#r26go');if(c)c.click()})()`);
 const w0=await until(`!!document.querySelector('.rk32')`,30000);if(w0<0){console.log('沒有下車');await shot('fail');continue}await mark();
 console.log(`== 第${R+1}局 ${k} ${how}：原本要飛 ${await ev('window.__flyT')} 秒`);await W(900);await shot('r'+R+'_a');const st0=JSON.parse(await ev(`JSON.stringify(__rk32state())`));console.log('   ',JSON.stringify(st0));
 let first=0,last=now(),mx=0;const gaps=[];
 const items=()=>ev(`document.querySelectorAll('.rk32it:not(.got)').length`);const busy=()=>ev(`window.__r4.log.length&&(()=>{const e=window.__r4.log[window.__r4.log.length-1];return !e.cut&&(performance.now()-window.__r4.t0-e.t)<e.est})()`);
 let surShot=0,n=0;const end=()=>ev(`!window.__rk32state||__rk32state().ended||!document.querySelector('.rk32')`);
 if(how==='play'){await W(1500);await tap('.rk32hero');first=now();await W(500);await shot('r'+R+'_hop');await W(900);await page.mouse.click(700,700);await W(1500);await shot('r'+R+'_ground')}
 for(let t=0;t<400;t++){if(await end())break;
  if(!surShot&&await ev(`!!document.querySelector('.rk32sur>*')`)){surShot=now();await W(900);await shot('r'+R+'_sur');if(how==='play'){await ev(`(()=>{const v=document.querySelector('.rk32sur>*');console.log(v.outerHTML.slice(0,80))})()`);const r=await rect('.rk32sur>*');if(r){await page.mouse.click(r[0],r[1]);await W(400);await shot('r'+R+'_surtap')}}}
  if(await items()){ if(how!=='fast'&&(await busy())){await W(100);continue} await W(how==='fast'?500:1100);if(await end())break;const r=await rect('.rk32it:not(.got)');if(r){if(n===0)console.log('    東西大小',r.slice(2).map(Math.round).join('x'));await page.mouse.click(r[0],r[1]);if(!first)first=now();const g=now()-last;last=now();gaps.push(g.toFixed(1));n++;await W(how==='fast'?300:900);if(how!=='fast')await shot('r'+R+'_get'+n)}}
  await W(80)}
 const te=now();await until(`!document.querySelector('.rk32')`,15000);const tb=now();await until(`!!document.querySelector('.r26end')`,8000);await W(1000);await shot('r'+R+'_card');const tc=now();
 console.log(`   第一個動作 ${first.toFixed(1)}s，每樣間隔 ${gaps.join('/')}，驚喜出現 ${surShot.toFixed?surShot.toFixed(1):surShot}s，撿完 ${last.toFixed(1)}s，回火箭 ${tb.toFixed(1)}s（最後一次點到離開等 ${(tb-last).toFixed(1)}s）`);
 await says();console.log('   抵達卡',await ev(`(document.querySelector('.r26end')||{}).innerText||''`).then(x=>x.replace(/\n+/g,' | ')))}
await H.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
