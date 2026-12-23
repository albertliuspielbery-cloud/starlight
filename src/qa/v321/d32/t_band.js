// 我的小樂團走一輪：選單大卡→上台→四位演奏→換節奏→星星燈→換朋友→演出→自動重播→封面→存→結束→再聽；node t_band.js ipad|phone|land [hero]
const L=require('../../s7/lib.js');const path=require('path');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390},sp:{width:375,height:667},sl:{width:667,height:375}};
const w=process.argv[2]||'ipad',hero=process.argv[3]||'princess',quick=process.argv[4]==='q';
const MD=process.env.MD||'',LT=MD==='lite',HR=process.env.HERO||'princess';
(async()=>{const b=await L.chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],vp:VP[w],save:L.save40(hero,{chDone:70,progs:Array(70).fill(10),sound:true}),errs});
 page.on('console',m=>{if(/bd33|n33d/.test(m.text()))console.log('LOG',m.text())});
 const ev=s=>page.evaluate(s=>__ev(s),s);await page.evaluate(l=>{window.__LT=l},LT);if(MD==='rm')await page.emulateMedia({reducedMotion:'reduce'});const W=ms=>page.waitForTimeout(ms);const tag=w+(hero==='prince'?'_b':'')+(MD?'_'+MD:'');const shot=n=>page.screenshot({path:path.join(__dirname,`bd_${n}_${tag}.jpg`),type:'jpeg',quality:82});
 await ev(`S.lite=${LT};S.liteUser=true`);await page.evaluate(()=>document.body.classList.toggle('lite',window.__LT));
 await ev("S.from='park';go('idolstage')");await page.waitForSelector('.bd33card',{timeout:15000});await W(900);await ev(`S.lite=${LT}`);await page.evaluate(()=>document.body.classList.toggle('lite',window.__LT));await shot('menu');
 console.log('選單',await page.evaluate(()=>{const g=document.querySelector('#gc9go').getBoundingClientRect(),c=document.querySelector('.bd33card').getBoundingClientRect(),m=document.querySelector('.gc9mc');return JSON.stringify({card:[c.top|0,c.height|0],go:[g.top|0,g.bottom|0],H:innerHeight,scroll:[m.scrollHeight,m.clientHeight]})}));
 const t0=Date.now();await page.click('.bd33card');await page.waitForSelector('.bdm .bdhit',{timeout:15000});console.log('點大卡到可以點樂手',Date.now()-t0,'ms');await ev(`S.lite=${LT}`);
 await W(700);await shot('start');
 const at=async(sel)=>{const r=await page.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width,r.height]},sel);return r};
 const tap=async sel=>{const r=await at(sel);if(!r){console.log('找不到',sel);return}await page.mouse.click(r[0],r[1])};
 const st=()=>page.evaluate(()=>{const g=BAND33.G();return JSON.stringify({mode:g.mode,mem:g.mem.map(m=>m.id+(m.on?'▶':'·')+m.p),k:g.P.k,ev:g.ev.length,ac:BAND33.A.ac&&BAND33.A.ac.state,lv:+g.lv.toFixed(2)})});
 for(let i=0;i<4;i++){await tap(`.bdm.s${i} .bdhit`);await W(500);if(i===0){console.log(await st())}}
 await W(1500);await shot('all');console.log(await st());
 for(let i=0;i<4;i++){await tap(`.bdm.s${i} .bdbb`);await W(300)}console.log('換節奏',await st());
 for(let i=0;i<6;i++){await tap(`.bdky[data-i="${i}"]`);await W(120)}await W(100);await shot('keys');
 // 按鈕大小、重疊、超出畫面
 console.log('按鈕',await page.evaluate(()=>{const o=[];document.querySelectorAll('.bd33 button').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||e.classList.contains('p88back')||getComputedStyle(e).pointerEvents==='none')return;if(r.width<44||r.height<44||r.left<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)o.push(e.className+' '+[r.left,r.top,r.width,r.height].map(Math.round))});return o.join(' | ')||'都 44 以上、沒有超出'}));
 await tap('.bdw');await W(900);console.log('換朋友',await st());await shot('swap');
 for(const k of ['guest','bub','solo','star']){await page.evaluate(k=>BAND33.G().api.surprise(k),k);await W(k==='guest'?2600:k==='bub'?2200:1300);await shot('ev_'+k);if(k==='bub')await tap('.bdbub');if(k==='solo'){const i=await page.evaluate(()=>BAND33.G().spot);if(i!=null)await tap(`.bdm.s${i} .bdhit`)}if(k==='star'){await page.evaluate(()=>document.querySelector('.bdshoot')&&document.querySelector('.bdshoot').click());await W(350);await shot('fire')}}
 if(quick){console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))).slice(0,6));await b.close();return}
 await tap('#bdgo');await page.waitForFunction(()=>BAND33.G().mode==='show',null,{timeout:9000});await W(1500);
 for(let i=0;i<4;i++){const on=await page.evaluate(i=>BAND33.G().mem[i].on,i);if(on)await tap(`.bdm.s${i} .bdhit`);await W(200)}
 for(let i=0;i<4;i++){await tap(`.bdm.s${i} .bdhit`);await W(900);await tap(`.bdky[data-i="${i}"]`);await W(400)}await shot('show');
 await page.waitForFunction(()=>{const b=document.querySelector('#bddone');return b&&!b.disabled},null,{timeout:20000});await W(500);const ev0=await page.evaluate(()=>JSON.stringify(BAND33.G().ev));await tap('#bddone');
 await page.waitForFunction(()=>BAND33.G().mode==='replay',null,{timeout:20000});await W(5200);await shot('replay');console.log('重播',await st());const a=await page.evaluate(()=>{const g=BAND33.G();return JSON.stringify([g.cur.L,g.cur.e.length,g.song.length])});console.log('歌',a,'錄到',JSON.parse(ev0).length);
 await page.waitForSelector('.bdcv',{timeout:60000});await W(600);await shot('cover');await tap('.bdcv [data-c="rainbow"]');await page.waitForSelector('.bdend',{timeout:9000});await W(900);await shot('end');
 console.log('存檔',await ev("JSON.stringify({n:V2.bd33.n,s:V2.bd33.s.map(x=>[x.m,x.b.join(),x.L,x.c,x.e.length]),day:V2.idolDay})+' '+JSON.stringify(V2.bd33).length+'字 徽章'+KEEP29.list('stage').map(x=>x.name).join('、')"));
 await tap('#bdl');await page.waitForFunction(()=>BAND33.G().mode==='replay',null,{timeout:9000});await W(2500);await tap('#bdstop');await page.waitForSelector('.bdend',{timeout:9000});console.log('再聽一次→停→結束卡 OK');
 await tap('#bda');await W(1200);await tap('#bdmy');await W(700);await shot('mine');await tap('.bdcv [data-i="0"]');await page.waitForFunction(()=>BAND33.G().mode==='replay',null,{timeout:9000});await W(1200);await tap('#bdstop');await W(700);console.log('我的歌→停',await st());
 await tap('#bdback');await page.evaluate(()=>{const b=document.querySelector('#bdback');if(b&&BAND33.G())b.click()});await W(800);console.log('回到',await ev('S.screen'));
 if(process.env.VOICE==='1'){const V=await L.voiceDump(page);console.log('TTS',V.tts.length,'說過',V.said.length,'還沒錄',[...new Set(V.said.filter(x=>!x.ok).map(x=>x.t))].join('｜'))}
 console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))).slice(0,6));await b.close()})().catch(e=>{console.error('FAIL',e.message.split('\n')[0]);process.exit(1)});
