// 第三階段：去旅行拍照 走一輪（選單→地圖→免費地方→三張任務→合照→相框貼紙→相簿）；node t_cam.js ipad|phone|land [lv]
const L=require('../../s7/lib.js');const path=require('path');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390}};
const shot=(page,n)=>page.screenshot({path:path.join(__dirname,n+'.jpg'),type:'jpeg',quality:80});
(async()=>{const b=await L.chromium.launch();const errs=[];const w=process.argv[2]||'ipad';const lv=+(process.argv[3]||0);
 const {page}=await L.open(b,{ver:'app',owned:['full'],vp:VP[w],save:L.save40('princess',{chDone:70,progs:Array(70).fill(10)}),v2:{cam32:{lv}},errs});
 page.on('console',m=>{if(/cam32|n32j5|d32/.test(m.text()))console.log('LOG',m.text())});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
 const lite=()=>page.evaluate(()=>{try{__ev("S.lite=false;S.liteUser=true");document.body.classList.remove('lite')}catch(e){}});
 await lite();console.log('hook',await page.evaluate(()=>JSON.stringify(window.__d32hook||0)),'api',await page.evaluate(()=>typeof window.__cam32LI));
 await ev("S.from='park';go('photo8')");await W(1500);await lite();await shot(page,`cm_menu_${w}`);
 console.log('card',await page.evaluate(()=>{const c=document.querySelector('.cam32card');return c?c.textContent:'none'}));
 await page.click('.cam32card');await W(1200);await shot(page,`cm_map_${w}`);
 console.log('screen',await ev('S.screen'),'stamps',await page.evaluate(()=>document.querySelectorAll('.cm32st').length+' op '+document.querySelectorAll('.cm32st.op').length));
 await W(2500);await shot(page,`cm_map_${w}`);const t0=Date.now();await page.click(".cm32st.op");await W(350);await shot(page,`cm_fly_${w}`);
 await page.waitForFunction(()=>window.__cam32&&__cam32.G()&&__cam32.G().q&&!__cam32.G().busy,null,{timeout:15000});console.log('到開始可以拍',Date.now()-t0,'ms');
 await W(1200);await shot(page,`cm_go_${w}`);
 const info=()=>page.evaluate(()=>{const G=__cam32.G();return JSON.stringify({q:G.q,Q:G.PL.Q,F:G.F.map(f=>f.k+':'+f.act+'@'+Math.round(f.x)),ev:G.ev,wow:!!G.wow,shots:G.shots.length,W:G.W})});
 console.log(await info());
 // 只框到身體、沒有頭：不算拍到（每一位都試）
 console.log('沒有頭算不算拍到',await page.evaluate(()=>{const G=__cam32.G(),d=G.dbg;return G.F.map((f,j)=>{if(f.act==='peek')return '';d.aim([j]);const a=d.look(d.frame()).who.includes(j);const q=d.frame();const h=d.headOf(j);const b=d.look({x:q.x,y:h[0]+45,w:q.w,h:q.h}).who.includes(j);return f.k+' 整個人'+(a?'算':'不算')+'／沒頭'+(b?'算':'不算')}).join('，')}));
 console.log('躲起來的朋友',await page.evaluate(async()=>{const G=__cam32.G(),d=G.dbg,j=G.F.findIndex(f=>f.act==='peek');if(j<0)return '這局沒有';const e=document.querySelectorAll('.cmPk')[0],an=e.getAnimations()[0];const q0=G.q;G.q='peek';d.aim([j]);const o=[];an.pause();for(const t of [600,3600]){an.currentTime=t;await new Promise(r=>setTimeout(r,60));const r=d.look(d.frame());o.push((t<2000?'躲著':'探頭')+' 拍到='+r.q+' 要說等一下='+r.spot)}an.play();G.q=q0;return o.join('；')}));
 // 先拍一張空的（看提示），再照任務拍
 await page.evaluate(()=>{__cam32.G().dbg.goTo(700,150)});await W(200);await page.click('#cmshut');await W(1500);console.log('miss tip',await page.evaluate(()=>document.querySelector('#cmtip').textContent));
 for(let n=0;n<3;n++){let t=0;for(;t<4;t++){await page.waitForFunction(()=>__cam32.G()&&__cam32.G().q&&!__cam32.G().busy,null,{timeout:9000});const k=await page.evaluate(()=>__cam32.G().shots.length);if(k>n)break;
  for(let z=0;z<30;z++){const ok=await page.evaluate(()=>{const G=__cam32.G(),d=G.dbg;const t=d.targets();if(!t.length)return 'no';d.aim(t);return d.look(d.frame()).q});if(ok===true)break;await W(250)}
  if(n===0&&!t){await W(400);await shot(page,`cm_aim_${w}`)}await page.click('#cmshut');await W(700);if(await page.evaluate(()=>document.querySelector('.ph8vf.dev,.dev')?1:0))await shot(page,`cm_dev${n}_${w}`);await W(1300);
  if(await page.evaluate(()=>__cam32.G().shots.length)>n){t++;break}console.log('  沒拍到，提示：',await page.evaluate(()=>document.querySelector('#cmtip').textContent))}
  console.log('after',n,'拍了幾次',t,await info())}
 await page.waitForFunction(()=>__cam32.G()&&__cam32.G().q==='all'&&!__cam32.G().busy,null,{timeout:9000});await W(900);await shot(page,`cm_all_${w}`);
 console.log('stray',await page.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>innerWidth*.35&&r.width<innerWidth*.55&&r.top>innerHeight*.78&&r.top<innerHeight}).map(e=>e.tagName+'.'+(e.className.baseVal??e.className)+'#'+e.id+' '+['left','top','width','height'].map(k=>Math.round(e.getBoundingClientRect()[k]))).slice(0,8).join(' | ')));
 await page.click('#cmshut');await page.waitForSelector('.cm32deco',{timeout:9000});await W(700);await shot(page,`cm_deco0_${w}`);
 await page.click('.cmfrb[data-k="flower"]');await page.click('.cmskb[data-k="crown"]');await page.click('.cmskb[data-k="rain"]');await page.click('.cmskb[data-k="star"]');await W(400);await shot(page,`cm_deco_${w}`);
 console.log('deco box',await page.evaluate(()=>{const c=document.querySelector('.cm32deco'),r=c.getBoundingClientRect();const o=document.querySelector('.cmok').getBoundingClientRect();return JSON.stringify([r.top,r.bottom,innerHeight,c.scrollHeight,c.clientHeight,o.top,o.bottom].map(Math.round))}));
 await page.evaluate(()=>document.querySelector('.cmok').scrollIntoView());await page.click('.cmok');await page.waitForSelector('.cm32end',{timeout:9000});await W(1900);await shot(page,`cm_end_${w}`);
 console.log('大章有沒有蓋到字',await page.evaluate(()=>{const a=document.querySelector('.cmstp').getBoundingClientRect(),g=document.querySelector('.cm32end .ph8gem');let r=0;const w=document.createTreeWalker(g,4);while(w.nextNode()){const R=document.createRange();R.selectNodeContents(w.currentNode);const b=R.getBoundingClientRect();if(b.width)r=Math.max(r,b.right)}return JSON.stringify({textRight:Math.round(r),stampLeft:Math.round(a.left),ok:r<=a.left+4})}));
 console.log('album',await page.evaluate(()=>JSON.stringify(__PH8.albumGet().map(p=>[p.k,p.d.length]))),await ev("JSON.stringify(V2.cam32)"),'keep',await ev("JSON.stringify(Object.keys((V2.keep29||{}).cam32||{}))+' '+(((V2.keep29||{}).cam32||{}).c70||{s:''}).s.length"));
 await page.click('#cmalb');await W(2600);await shot(page,`cm_album_${w}`);console.log('album names',await page.evaluate(()=>[...document.querySelectorAll('.ph8th b')].map(b=>b.textContent).join(',')));
 console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))).slice(0,6));await b.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
