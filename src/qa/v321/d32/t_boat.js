// 小船載客走一輪：選單大卡→選紙船→上船→太重沉下去→游泳圈→再試→換木片船→吹風→小事件→數一數→全部載完→結束；node t_boat.js ipad|phone|land [hero] [事件]
const L=require('../../s7/lib.js');const path=require('path');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390},sp:{width:375,height:667},sl:{width:667,height:375}};
const w=process.argv[2]||'ipad',hero=process.argv[3]||'princess',evs=(process.argv[4]||'').split(',').filter(Boolean);
(async()=>{const b=await L.chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],vp:VP[w],save:L.save40(hero,{chDone:70,progs:Array(70).fill(10),sound:true}),v2:evs.length?{bt33:{ev:evs}}:{},errs});
 page.on('console',m=>{if(/bt33|n33d1/.test(m.text()))console.log('LOG',m.text())});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const tag=w+(hero==='prince'?'_b':'');const shot=n=>page.screenshot({path:path.join(__dirname,`bt_${n}_${tag}.jpg`),type:'jpeg',quality:82});
 const T0=Date.now();const el=()=>((Date.now()-T0)/1000).toFixed(1);
 await ev("S.lite=false;S.liteUser=true;S.from='park';go('floatsink')");await page.waitForSelector('.bt33card',{timeout:15000});await W(800);await ev("S.lite=false");await page.evaluate(()=>document.body.classList.remove('lite'));await shot('menu');
 console.log('選單',await page.evaluate(()=>{const g=document.querySelector('.gb9go').getBoundingClientRect(),c=document.querySelector('.bt33card').getBoundingClientRect(),m=document.querySelector('.gb9mc').getBoundingClientRect();return JSON.stringify({card:[c.top|0,c.height|0],go:[g.top|0,g.bottom|0],mc:[m.top|0,m.bottom|0],H:innerHeight})}));
 const t0=Date.now();await page.click('.bt33card');await page.waitForSelector('.btpk button',{timeout:15000});console.log('點大卡到可以選船',Date.now()-t0,'ms');await W(700);await shot('pick');
 const st=()=>page.evaluate(()=>{const g=__BT33.G();return JSON.stringify({s:g.state,b:g.boat,load:g.api.sum(),p:+g.p.toFixed(2),an:g.an.map(a=>a.k+a.w+':'+a.m).join(' ')})});
 const tapA=async i=>{const r=await page.evaluate(i=>{const r=__BT33.G().an[i].el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.6,r.width,r.height]},i);await page.mouse.click(r[0],r[1]);return r};
 const btns=()=>page.evaluate(()=>{const o=[];document.querySelectorAll('.bt33 button').forEach(e=>{let r=e.getBoundingClientRect();if(!r.width||e.classList.contains('p88back'))return;const b=getComputedStyle(e,'::before');let W=r.width,H=r.height;if(e.classList.contains('bta')){W=Math.max(W,parseFloat(b.width)||0);H=Math.max(H,parseFloat(b.height)||0)}if(W<44||H<44||r.left<-6||r.right>innerWidth+6||r.bottom>innerHeight+2)o.push(e.className+' '+[r.left,r.top,W,H].map(Math.round))});return o.join(' | ')||'都 44 以上、沒有超出'});
 console.log('按鈕(選船)',await btns());
 await page.click('.btpk [data-k="paper"]');await page.waitForFunction(()=>__BT33.G().state==='load');console.log('開始到可以點朋友',Date.now()-t0,'ms');await W(1500);await shot('load0');console.log('按鈕(岸邊)',await btns());
 const byW=await page.evaluate(()=>__BT33.G().an.map((a,i)=>[i,a.w]).sort((a,b)=>a[1]-b[1]));
 for(const [i,x] of byW.slice(0,3)){await tapA(i);await W(650)}await W(500);await shot('load3');console.log(await st());
 // 再放最重的：沉下去
 await tapA(byW[7][0]);await page.waitForFunction(()=>__BT33.G().state==='sink',null,{timeout:5000}).catch(()=>console.log('沒有沉'));await W(1100);await shot('sink1');await W(1300);await shot('sink2');console.log(await st());
 await page.waitForFunction(()=>__BT33.G().state==='load',null,{timeout:20000});console.log('沉了又好了，秒',el());await W(600);await shot('again');
 // 換木片船
 await page.click('#btsw');await page.waitForSelector('.btpk button');await W(500);await page.click('.btpk [data-k="wood"]');await W(1300);
 let trip=0;while(trip<6){trip++;const plan=await page.evaluate(()=>{const g=__BT33.G();const cap=__BT33.BO[g.boat].cap;let s=0;const o=[];g.an.map((a,i)=>[i,a.w,a.m]).filter(a=>a[2]==='shore').sort((a,b)=>b[1]-a[1]).forEach(([i,w])=>{if(s+w<=cap){s+=w;o.push(i)}});return o});
  for(const i of plan){await tapA(i);await W(420)}await W(700);if(trip===1)await shot('full');
  const wr=await page.evaluate(()=>{const r=document.querySelector('#btwh').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.35]});await page.mouse.move(wr[0],wr[1]);await page.mouse.down();await W(900);if(trip===1)await shot('blow');
  const e=await page.waitForFunction(()=>__BT33.G().state==='event'&&__BT33.G().ev,null,{timeout:9000}).then(h=>h.jsonValue()).catch(()=>null);await W(1700);if(e){await shot('ev_'+e);if(e==='rain'){for(let i=0;i<9;i++){const a=await page.evaluate(i=>{const a=__BT33.G().an[i];return a&&a.m==='boat'?1:0},i);if(a)await tapA(i)}await W(500);await shot('ev_rain2')}await page.mouse.move(wr[0],wr[1]);await page.mouse.down()}
  console.log('第',trip,'趟',e,await st());
  await page.waitForFunction(()=>['arrive','end','back'].includes(__BT33.G().state),null,{timeout:25000}).catch(async()=>console.log('沒到',await st()));await page.mouse.up();await W(4200);if(trip===1)await shot('arrive');
  await page.waitForFunction(()=>['load','end'].includes(__BT33.G().state)||(__BT33.G().state==='go'&&__BT33.G().boat==='turtle'),null,{timeout:30000});if(await page.evaluate(()=>__BT33.G().state)==='end')break;await W(500)}
 await W(1500);await shot('party');console.log('載完，秒',el());await page.waitForSelector('.btcard',{timeout:20000});await W(900);await shot('end');console.log('結束，秒',el(),await ev("JSON.stringify(V2.bt33)+' '+V2.fsDay+' '+KEEP29.list('float').filter(x=>/^bt33/.test(x.id)).map(x=>x.name+x.svg.length).join('、')"));
 if(process.env.VOICE==='1'){const V=await L.voiceDump(page);console.log('TTS',V.tts.length,'說過',V.said.length,'還沒錄',[...new Set(V.said.filter(x=>!x.ok).map(x=>x.t))].join('｜'))}
 await page.click('#btx1');await W(800);console.log('回',await ev('S.screen'));
 console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))).slice(0,6));await b.close()})().catch(e=>{console.error('FAIL',e.message.split('\n')[0]);process.exit(1)});
