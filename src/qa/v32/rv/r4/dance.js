// 編舞：連玩三場舞會，量秒數
(async()=>{const H=await require('./h.js')({vp:process.env.VP});const {page,ev,W,shot,mark,says,until,tap,rect,now}=H;
for(let R=0;R<3;R++){await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('dance')`);await mark();
 await until(`!!document.querySelector('#gc9go')`);await W(900);if(R===0)await shot('menu');await tap('#gc9go');let q=0,t0=now(),dn=0;const qt=[];let lastA=Date.now();
 while(now()<180){const s=JSON.parse(await ev(`JSON.stringify({dn:!!document.querySelector('.dn32c'),end:!!document.querySelector('#dagain'),t:window.__dq||'',b:document.querySelectorAll('.dbub:not(.win)').length,hud:(document.querySelector('.dball .phead')||{}).innerText||''})`));
  if(s.end)break;
  if(s.dn&&!dn){dn=now();console.log(`== 第${R+1}場 編舞出現在 ${dn.toFixed(0)}s（答 ${q} 題後）；每題間隔 ${qt.join('/')}`);await W(400);const lk=await says(false);console.log('   開場說:',lk.slice(-1)[0].txt,lk.slice(-1)[0].est);await shot('r'+R+'_pick');console.log('   舞步卡',await ev(`[...document.querySelectorAll('.dn32c small')].map(x=>x.textContent).join(' ')`),'卡片大小',JSON.stringify((await rect('.dn32c')).slice(2)));
   for(let i=0;i<3;i++){await W(1300);const n=await ev(`document.querySelectorAll('.dn32c').length`);await tap(`.dn32c:nth-child(${1+(i*2)%n})`);if(i===0){await W(500);await shot('r'+R+'_prev')}}
   await W(900);await shot('r'+R+'_full');await tap('.dn32go');const d0=Date.now();for(let i=0;i<3;i++){await W(i?1900:700);if(R===0)await shot('r'+R+'_step'+i)}
   await until(`!!document.querySelector('.dn32cont')`);console.log('   按跳舞→跳完',((Date.now()-d0)/1000).toFixed(1));await W(700);await shot('r'+R+'_party');await W(1200);console.log('   跳完',await ev(`document.querySelector('.dn32').innerText`).then(x=>x.replace(/\n+/g,' | ')),'驚喜',await ev('V2.dn32ev'));
   if(R===1){await tap('.dn32new');await W(700);await shot('r1_new');for(let i=0;i<3;i++){await W(1000);await tap(`.dn32c:nth-child(${2+i})`)}await W(700);await tap('.dn32go');await until(`!!document.querySelector('.dn32cont')`);await W(600);await shot('r1_party2')}
   console.log('   編舞這段',(now()-dn).toFixed(0),'s');await W(1200);await tap('.dn32cont');lastA=Date.now();continue}
  if(s.b&&s.t&&!s.dn){await W(1500);const ok=await tap(`.dbub[data-v="${s.t}"]:not(.win)`);if(q===0&&R===0)await shot('q');if(ok){q++;qt.push(((Date.now()-lastA)/1000).toFixed(1));lastA=Date.now()}await W(700);continue}
  await W(120)}
 console.log(`   整場 ${now().toFixed(0)}s 答 ${q} 題 每題 ${qt.join('/')}`);await W(1200);await shot('r'+R+'_end');console.log('   結束卡',await ev(`(document.querySelector('#dagain')?document.querySelector('#dagain').closest('.card,.overlay,div').parentNode.innerText:'')`).then(x=>x.replace(/\n+/g,' | ').slice(0,200)));if(R===0)await says()}
await H.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
