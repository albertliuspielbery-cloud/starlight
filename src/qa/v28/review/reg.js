// 2.8 整合回歸（2026-12-05 星光工作室）：HERO=princess|prince VP=ipad|iphone
const L=require('../../s7/lib.js');const HERO=process.env.HERO||'princess';const VPN=process.env.VP||'ipad';
const VP={ipad:{width:1180,height:820},iphone:{width:390,height:844}}[VPN];const D=__dirname+'/';const tag=HERO+'_'+VPN;
const TTS=`(()=>{window.__tts=0;try{const SP=SpeechSynthesis.prototype;const o=SP.speak;SP.speak=function(u){window.__tts++;try{u.onend&&u.onend(new Event('end'))}catch(e){}}}catch(e){}})()`;
(async()=>{const b=await L.chromium.launch();const errs=[];
 const ctx0=null;
 const {page}=await L.open(b,{ver:'app',hero:HERO,owned:['full'],errs,vp:VP,save:L.save40(HERO,{chDone:30,ch:30,progs:Array(30).fill(10).concat(Array(25).fill(0)),wallet:300,tutWard:1,look:{dress:HERO==='prince'?'b_basic':'basic',pet:'camel9'}})});
 await page.addInitScript(TTS);await page.evaluate(TTS);
 const E=s=>page.evaluate(s=>__ev(s),s);const w=ms=>page.waitForTimeout(ms);
 const clr=async()=>{for(let i=0;i<3;i++){await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await w(200)}};
 const scr=()=>E('S.screen');const log=(...a)=>console.log(tag,...a);
 const shot=n=>page.screenshot({path:D+tag+'_'+n+'.jpg',type:'jpeg',quality:70});
 const back=async()=>{const r=await page.evaluate(()=>{const bs=[...document.querySelectorAll('.ub22')].filter(e=>!e.hidden&&e.getClientRects().length);const x=bs[bs.length-1];if(x){x.click();return x.className||x.id}return 'none:'+[...document.querySelectorAll('[class*=back]')].map(e=>e.className).join('|').slice(0,200)});await w(1500);return r};
 await clr();
 // 1. 關卡：第 1 章第 1 關
 await E(`(setCh(30),going=false,go('map'),1)`);await w(1200);await clr();log('map',await scr());
 await E(`(going=false,startLevel(0),1)`);await w(1500);
 let qs=0;const Q=require('../../s7/qtest.js');for(let k=0;k<40;k++){const s=await scr();if(s!=='stage')break;
  const hasPlay=await page.evaluate(()=>!!document.querySelector('.stage .play'));
  if(!hasPlay||await page.evaluate(()=>!!document.querySelector('.stage .overlay button'))){await page.evaluate(()=>{const b=document.querySelector('.stage .overlay button,.overlay button.big');b&&b.click()});await w(1000);continue}
  if(await E('S.lock')){await w(600);continue}
  const r=await Q.answer(page);qs++;if(k===1)await shot('stage');if(!/OK|auto|click/.test(r))log('ans',r,await E('String(S.qs[S.q])'));await w(600)}
 log('答題次數',qs,'之後畫面',await scr(),'progs30',await E('S.progs[30]'));
 for(let k=0;k<10&&!/^map$/.test(await scr());k++){await page.evaluate(()=>{const b=document.querySelector('.overlay button.big,.overlay .go,.overlay button,.skip,[class*=skip],.ub22:not([hidden])');b&&b.click()});await w(1300)}if(await scr()!=='map'){log('故事沒跳完，直接回地圖',await scr());await E(`(going=false,go('map'),1)`);await w(1500)}
 log('破關後回到',await scr());await shot('aftermap');
 // 2. 換裝間：換衣服、寵物
 await clr();await E(`(going=false,go('title'),1)`);await w(1500);await clr();
 const ent=async(sel)=>{const ok=await page.evaluate(s=>{const e=document.querySelector(s);if(!e)return false;e.click();return true},sel);await w(1800);return ok+' → '+await scr()};
 await E(`(typeof ITEMS!=='undefined'&&ITEMS.forEach(i=>S.owned.includes(i.id)||S.owned.push(i.id)),1)`);log('首頁 換裝間',await ent('#dress'));await clr();
 const tabs=await page.evaluate(()=>[...document.querySelectorAll('button.w90tab')].map(e=>e.dataset.t));log('tabs',tabs.join(','));
 const d0=await E('JSON.stringify(S.look)');
 for(const t of tabs.filter(t=>/dress|cloth|pet|outfit|b_/i.test(t)).slice(0,3)){await page.evaluate(t=>{const x=[...document.querySelectorAll('button.w90tab')].find(e=>e.dataset.t===t);x&&x.click()},t);await w(600);await clr();
  const r=await page.evaluate(()=>{const o=[...document.querySelectorAll('button.opt:not(.locked)')].filter(e=>e.offsetParent);const x=o[o.length-1];if(!x)return 'no unlocked';x.click();return x.dataset.id});await w(900);await clr();log('tab',t,'點',r)}
 log('look 前',d0,'後',await E('JSON.stringify(S.look)'));
 log('寵物 now',await E('S.look.pet'),'dress',await E('S.look.dress'));
 await shot('ward');log('back',await back(),await scr());
 // 3. 房間
 await E(`(going=false,go('room'),1)`);await w(1800);await clr();log('房間',await scr(),await page.evaluate(()=>!!document.querySelector('.rpet svg')));
 await page.evaluate(()=>{const p=document.querySelector('.rpet');p&&p.click()});await w(1500);await shot('room');
 // 4. 遊樂園 3 個遊戲
 await E(`(going=false,go('park'),1)`);await w(2000);await clr();log('遊樂園',await scr());
 await page.evaluate(()=>{const z=document.querySelector('button.gzt[data-z=games]');z&&z.click()});await w(800);await clr();const gs=await page.evaluate(()=>[...document.querySelectorAll('button.pcard:not(.lockd)')].filter(e=>e.getClientRects().length).map(e=>e.dataset.k));log('park games',gs.join(','));
 for(const g of ['dance','cashier','rocket26'].filter(g=>gs.includes(g)).concat(gs).filter((v,i,a)=>a.indexOf(v)===i).slice(0,3)){await E(`(going=false,go('park'),1)`);await w(1500);await clr();
  await page.evaluate(()=>{const z=document.querySelector('button.gzt[data-z=games]');z&&z.click()});await w(600);await clr();for(let c=0;c<2&&await scr()==='park';c++){await page.locator(`button.pcard[data-k="${g}"]`).first().click({timeout:5000}).catch(e=>log('click fail',g));await w(1500)}await w(1000);if(await scr()==='park'){await page.evaluate(()=>{const b=document.querySelector('.overlay button.big,.overlay .go,.overlay button');b&&b.click()});await w(2000)}const s1=await scr();await clr();await shot('game_'+g);
  await page.evaluate(()=>{const c=document.querySelector('.overlay .gbtn,.overlay button');});const bk=await back();log('遊戲',g,'進入→',s1,'返回',bk,'→',await scr())}
 // 5. 浴室
 await E(`(going=false,go('bath24'),1)`);await w(2000);await clr();log('浴室',await scr());
 const bt=await page.evaluate(()=>[...document.querySelectorAll('button,[data-pet],[data-k]')].filter(e=>e.offsetParent).map(e=>(e.dataset.pet||e.dataset.k||e.className+':'+e.textContent.trim()).slice(0,24)).slice(0,25));log('浴室元素',bt.join(' | '));
 await page.evaluate(()=>{const b=document.querySelector('.bt24go');b&&b.click()});await w(1500);log('浴室開始後',await scr(),await page.evaluate(()=>document.querySelectorAll('svg.p8r').length+' 隻 p8r'));await shot('bath');
 // 6. 寵物小屋
 await E(`(going=false,go('pethouse'),1)`);await w(2000);await clr();log('寵物小屋',await scr(),await page.evaluate(()=>document.querySelectorAll('svg.p8r').length));await shot('pethouse');
 // 7. 家長專區
 await E(`(going=false,go('title'),1)`);await w(1500);await clr();
 await page.evaluate(()=>{const z=document.querySelector('#pzone');z&&z.click()});await w(1500);
 const pq=await page.evaluate(()=>{const o=document.querySelector('.overlay');if(!o)return 'no overlay';const m=o.textContent.match(/(\d+)\s*[×x]\s*(\d+)/);const i=o.querySelector('input');if(!m||!i)return 'no q';i.value=String(m[1]*m[2]);i.dispatchEvent(new Event('input',{bubbles:true}));const ok=[...o.querySelectorAll('button')].find(b=>/確定/.test(b.textContent));ok&&ok.click();return m[0]});await w(1500);
 log('家長專區',pq,'→',await scr(),await page.evaluate(()=>[...document.querySelectorAll('.overlay')].map(o=>o.className+':'+o.textContent.trim().slice(0,40)).join(' / ')));await shot('parent');
 log('TTS',await page.evaluate(()=>window.__tts));
 log('errs',JSON.stringify(errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).slice(0,8)));await b.close()})();
