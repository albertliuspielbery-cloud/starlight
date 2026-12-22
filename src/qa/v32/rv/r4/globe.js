// 地球儀動物的家：三局，用手指左右滑慢慢找，發光才點（模擬不知道答案的小孩）
(async()=>{const H=await require('./h.js')({vp:process.env.VP,v2:{gl32m:'animal'}});const {page,ev,W,shot,mark,says,until,tap,rect,now,drag}=H;
await ev(`S.from='park';go('globe8')`);await mark();await W(1800);await shot('free');console.log('一進來可以按的',await ev(`[...document.querySelectorAll('#screen button')].filter(b=>b.offsetParent).map(b=>(b.innerText||b.getAttribute('aria-label')||'').trim().replace(/\\s+/g,' ')).join(' / ')`));
await tap('#gl8find');await W(900);await shot('menu');await W(700);await tap('.gl32m[data-m="animal"]');await W(1500);await tap('#gl8go');console.log('從進來到開始',now().toFixed(1),'s');
for(let R=0;R<3;R++){if(R){await W(1200);await tap('.gl32again')}await mark();console.log(`== 第${R+1}局 難度 ${await page.evaluate(()=>__GL32.st().lv)}`,await page.evaluate(()=>__GL32.st().pool.map(a=>a.n+'→'+a.home).join(' ')));const tm=[];let first=0;const wt=[];
 for(let i=0;i<3;i++){const a0=now();await until(`!!document.querySelector('.gl32pick:not([hidden]) .gl32pb')||!!(__GL32.st()&&__GL32.st().cur&&!__GL32.st().busy)`);wt.push((now()-a0).toFixed(1));
  if(await ev(`!!document.querySelector('.gl32pick:not([hidden]) .gl32pb')`)){await W(500);if(i===0)await shot('r'+R+'_who');await W(1000);await tap('.gl32pick:not([hidden]) .gl32pb');if(!first)first=now()}
  await until(`!!(__GL32.st()&&__GL32.st().cur&&!__GL32.st().busy)`);const s=now();const name=await page.evaluate(()=>__GL32.st().cur.n);await W(1300);if(i===0)await shot('r'+R+'_ask');let dr=0,star=0,how='自己找到';
  const G=await page.evaluate(()=>{const g=__gl8;const e=document.getElementById('gl8st').getBoundingClientRect();return [e.left+e.width/2,e.top+e.height/2,g.VW.R]});
  for(let z=0;z<40;z++){if(await ev(`!!document.querySelector('.gl32star')`)&&!star){star=1;await shot('r'+R+'_star');await page.evaluate(()=>{const b=document.querySelector('.gl32star');b&&b.click()})}
   const h=await page.evaluate(()=>{const g=__gl8,A=__GL32.st();if(!A||A.busy)return null;if(g.FX.hint){const H={an:[g.VW.lam,-75],arc:[g.VW.lam,84],af:[20,4],sa:[-60,-16],na:[-100,45],as:[95,40],tw:[121,23.7],au:[134,-25],nz:[172,-41]};const c=H[A.cur.home];const p=g.proj(c[0],c[1]);const r=document.getElementById('gl8st').getBoundingClientRect();return {x:p.X,y:p.Y,z:p.z,hint:A.hint}}return null});
   if(h&&h.z!==undefined&&(h.z>.05)){if(h.hint)how='發光提示才找到';await W(700);if(i<2)await shot('r'+R+'_lit'+i);
     // 用真的點
     const cv=await page.evaluate(()=>{const c=document.querySelector('#gl8st canvas').getBoundingClientRect();return [c.left,c.top]});await page.mouse.click(cv[0]+h.x,cv[1]+h.y);await W(350);if(await page.evaluate(()=>__GL32.st()&&__GL32.st().busy))break}
   if(dr<14){await drag([G[0]+150,G[1]],[G[0]-150,G[1]+(dr%4===3?60:0)],10);dr++}await W(500)}
  tm.push(`${name} ${(now()-s).toFixed(1)}s 轉${dr}下 ${how}${star?' 有流星':''}`);await W(900);if(i===0||R===0)await shot('r'+R+'_ok'+i);
  const a1=now();if(i<2)await until(`!!document.querySelector('.gl32pick:not([hidden]) .gl32pb')||!!(__GL32.st()&&__GL32.st().cur&&!__GL32.st().busy)`);else await until(`!!document.querySelector('.gl32got')`);wt.push('答對後'+(now()-a1+.9).toFixed(1))}
 console.log(`   第一個動作 ${first.toFixed(1)}s 一局 ${now().toFixed(0)}s；${tm.join('；')}；等待 ${wt.join(' ')}`);await W(900);await shot('r'+R+'_end');console.log('   結束',await ev(`document.querySelector('.gl32got').innerText`).then(x=>x.replace(/\n+/g,' | ')),'下一局難度',await ev('V2.gl32lv'));if(!R)await says()}
await H.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
