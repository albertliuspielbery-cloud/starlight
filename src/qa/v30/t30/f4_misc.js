// T30 其他：小客人 56～60、房間（奇異鳥、世界地圖牆、紀念品架、注音名牌）、收藏櫃護照章、舞會、星光舞台、挖化石、腳踏車、舊章節抽查、浴室、寵物小屋
const T=require('./t30lib.js');
const hero=process.env.HERO||'princess';const VP=process.env.VP||'ipad';const PART=process.env.PART||'grhdo';
(async()=>{const b=await T.L.chromium.launch();
const {page,ev,W,shot,kill,audit,tts,errs}=await T.open(b,{hero,vp:VP,sound:true,save:T.L.save40(hero,{chDone:60,ch:59,progs:Array(60).fill(10),look:{dress:hero==='prince'?'b_basic':'basic',pet:'kiwi30'}})});
const log=(...a)=>console.log(...a);
if(PART.includes('g')){
for(const CH of [56,57,58,59,60]){
 await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());(()=>{const v=G25.st().visit;v.ch=${CH-1};v.round=1;v.step=0;v.done=false;try{save2()}catch(e){}})();go('visit25')`);await W(3200);
 const seen=[];for(let i=0;i<9;i++){const r=await ev(`(()=>{const ck=e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true}));const bs=[...document.querySelectorAll('#screen button, .overlay button')].filter(x=>x.offsetParent&&!/p88back|回遊樂園|回家|xclose/.test(x.className+x.textContent));
   const t=((document.querySelector('.overlay')||document.querySelector('#screen')).innerText||'').replace(/\\s+/g,' ').slice(0,110);const b=bs.find(x=>/明信片|打開|看看|好|繼續|收下|謝謝|下一/.test(x.textContent))||null;if(b){const bt=b.textContent.trim().slice(0,8);ck(b);return bt+' :: '+t}return 'none :: '+t})()`);
  seen.push(r);if(i===1||i===3)await shot(`pg_visit${CH}_${i}`);if(/^none/.test(r))break;await W(2300)}
 log('visit',CH,'\n   '+seen.join('\n   '));log('  aud',(await audit()).join(';'))}
}
if(PART.includes('r')){
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());['tw','vn','gb','ke','au','br'].forEach(c=>PASS30.add(c));['bt30_elephant','clk30_cuckoo','rm30_friends','cr30_passport'].forEach(id=>{try{G25.give(id,{quiet:true})}catch(e){}});S.room=S.room||{};S.room.world30='world30both';['world30:world30both','world30:worldmap30','world30:shelf30'].forEach(k=>{if(!S.roomOwned.includes(k))S.roomOwned.push(k)});save();go('room')`);await W(3000);await kill();
log('room:',await ev(`JSON.stringify({pet:S.look.pet,p28:!!(window.PET28&&PET28.has&&PET28.has('kiwi30')),wm:!!document.querySelector('[class*=worldmap],[data-id*=worldmap30],.s10rm'),ck:!!document.querySelector('.rscene2 .rtclock')})`));
const p1=await ev(`(()=>{const p=document.querySelector('.rscene2 .rpet, .rscene2 [class*=pet28], .rscene2 .p28');if(!p)return 'nopet';const r=p.getBoundingClientRect();return p.className+' @'+Math.round(r.x)+','+Math.round(r.y)})()`);await W(5000);
const p2=await ev(`(()=>{const p=document.querySelector('.rscene2 .rpet, .rscene2 [class*=pet28], .rscene2 .p28');if(!p)return 'nopet';const r=p.getBoundingClientRect();return p.className+' @'+Math.round(r.x)+','+Math.round(r.y)})()`);log('pet move:',p1,'→',p2);
await shot('pr_room');log('room aud',(await audit()).join(';'));
// 注音名牌
await page.click('.rmhit[aria-label="書架"]',{force:true}).catch(e=>log('click',e.message));await W(900);log('zn tag:',await ev(`(document.querySelector('.zn30tag')||{}).textContent||'none'`));
await page.click('.rscene2 .rtclock',{force:true}).catch(()=>{});await W(900);await page.screenshot({path:T.OUT+'pr_tagzoom.jpg',type:'jpeg',quality:85,clip:await page.evaluate(()=>{const t=document.querySelector('.zn30tag');if(!t)return {x:0,y:0,width:10,height:10};const r=t.getBoundingClientRect();return {x:r.x-10,y:r.y-10,width:r.width+20,height:r.height+20}}),scale:'device'}).catch(e=>log('tagzoom',e.message));log('zn html:',await ev(`(document.querySelector('.zn30tag')||{}).innerHTML||''`));
log('zn tag clock:',await ev(`(document.querySelector('.zn30tag')||{}).textContent||'none'`),'pick:',await ev(`!!document.querySelector('.c30pick')`));await shot('pr_tag');
// 寵物小屋
await ev(`hush();go('pethouse')`);await W(3000);await kill();await shot('pr_pethouse');log('pethouse aud',(await audit()).join(';'));
}
if(PART.includes('h')){
await ev(`hush();go('home29')`);await W(2500);await kill();
const cab=await ev(`(()=>{const e=[...document.querySelectorAll('#screen [aria-label]')].find(x=>/收藏櫃/.test(x.getAttribute('aria-label')));if(!e)return 'no cab';e.dispatchEvent(new MouseEvent('click',{bubbles:true}));return e.getAttribute('aria-label')})()`);await W(1800);log('cab:',cab);
log('cab tabs:',await ev(`[...document.querySelectorAll('.h29cab button, .h29cab [data-c]')].map(x=>x.textContent.trim().slice(0,5)).filter(Boolean).join('|')`));
await ev(`(()=>{const t=[...document.querySelectorAll('.h29cab button, .h29cab [data-c]')].find(x=>/護照/.test(x.textContent));if(t)t.click()})()`);await W(1200);await shot('ph_cab_stamp');log('cab aud',(await audit()).join(';'),'items:',await ev(`document.querySelectorAll('.h29cab svg').length`));
await kill();await ev(`hush();go('bath24')`);await W(3000);await kill();await shot('ph_bath');log('bath aud',(await audit()).join(';'),await ev(`S.screen`));
}
if(PART.includes('d')){
await ev(`hush();go('dance')`);await W(2500);log('dance hooks:',await ev(`JSON.stringify({dn30:typeof window.__DN30,txt:(document.querySelector('#screen').innerText||'').replace(/\\s+/g,' ').slice(0,120)})`));await shot('pd_dance_menu');
await ev(`hush();S.from='park';go('idolstage')`);await W(2200);log('stage songs:',await ev(`document.querySelectorAll('.og30so').length+' '+[...document.querySelectorAll('.og30so')].map(x=>x.textContent.trim()).join('|')`));await shot('pd_stage_menu');
await ev(`hush();go('fossil26')`);await W(2200);log('fossil:',await ev(`S.screen+' OG30:'+typeof window.OG30`));
await ev(`hush();go('bike8')`);await W(2200);log('bike:',await ev(`S.screen+' hooked:'+!!(window.__BK30&&__BK30.hooked)`));await kill();
}
if(PART.includes('o')){
for(const [c,lv] of [[1,2],[20,5],[45,8],[51,3]]){
 await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${c-1});S.lock=false;startLevel(${lv})`);await W(1500);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(600);
 const Q=JSON.parse(await ev(`JSON.stringify(S.qs)`));const res=[];
 for(let k=0;k<Q.length;k++){await ev(`(()=>{hush();document.querySelectorAll('.stage .overlay').forEach(o=>o.remove());S.lock=false;S.q=${k};renderQ()})()`);await W(1300);
  const h=await ev(`(()=>{const p=document.querySelector('.stage .play');return p?p.innerHTML.length:-1})()`);res.push(Q[k]+':'+h)}
 log('old ch',c,'lv',lv+1,res.join(' | '),(await audit()).join(';'));await shot(`po_ch${c}`)}
}
log('TTS',JSON.stringify((await tts()).filter(x=>!/^speakOne/.test(x))),'speakOne n=',(await tts()).length);log('ERRS',JSON.stringify(T.clean(errs).slice(0,12)));await b.close()})();
