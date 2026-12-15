// T30 遊樂園 A：護照蓋章（鎖、每章多一洲、玩一局、護照書）、故事屋兩本、房間時鐘（念時間、時段一天一次、換款式）、存錢小豬換時鐘
const T=require('./t30lib.js');
const hero=process.env.HERO||'princess';const VP=process.env.VP||'ipad';const PART=process.env.PART||'abcd';
(async()=>{const b=await T.L.chromium.launch();
const {page,ev,W,shot,kill,audit,tts,errs}=await T.open(b,{hero,vp:VP,sound:true,save:T.L.save40(hero,{chDone:55,ch:54,progs:Array(55).fill(10).concat([0,0,0,0,0]),wallet:50})});
const log=(...a)=>console.log(...a);
await page.evaluate(()=>__ev(`(()=>{window.__SAID=[];const _s=say;say=function(p,o){try{window.__SAID.push((Array.isArray(p)?p:[p]).map(x=>x==null?'':typeof x==='string'?x:x.pause?'|':x.hw?'HW:'+x.hw:x.zh||x.en||JSON.stringify(x)).join(''))}catch(e){}return _s.apply(this,arguments)}})()`));
const said=async()=>{const r=await ev(`window.__SAID.splice(0)`);return r};
if(PART.includes('a')){
// A1 第 55 章破關、第 56 章還沒破：護照「看一看」
await ev(`S.from='park';go('pass30')`);await W(2200);log('peek55:',await ev(`S.screen+' | '+((document.querySelector('.ps30mcard h3')||{}).textContent||'')+' open='+document.querySelectorAll('.ps30cc:not(.lockd)').length`));await shot('pa_peek55');
// A2 第 56 章破了：只開亞洲；第 58 章：三洲
for(const cd of [56,58,60]){await ev(`hush();S.chDone=${cd};go('park')`);await W(1200);await kill();await ev(`go('pass30')`);await W(1800);
 log('chDone',cd,'open:',await ev(`[...document.querySelectorAll('.ps30cc:not(.lockd)')].map(b=>b.dataset.c).join(',')`),(await audit()).join(';'))}
await shot('pa_menu60');
// 鎖住的洲點了會說
await ev(`S.chDone=57;go('park')`);await W(1000);await kill();await ev(`go('pass30')`);await W(1800);await said();
await ev(`document.querySelector('.ps30cc.lockd').click()`);await W(600);log('lock tap said:',JSON.stringify(await said()));
// A3 玩一局歐洲
await ev(`document.querySelector('.ps30cc[data-c="eu"]').click()`);await W(2600);
for(let i=0;i<40;i++){await W(900);const r=await ev(`(()=>{const ck=e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true}));const st=document.querySelector('.ps30stage');if(document.querySelector('.ps30end'))return 'END';
  const h=st.querySelector('.ps30heart');if(h){ck(h);return 'heart '+(st.querySelector('.s10hb')||{}).textContent}
  const os=[...st.querySelectorAll('.ps30o')];if(os.length){const vt=st.querySelector('.ps30vt');if(vt.dataset.busy)return 'busy';const k=+(vt.dataset.tk||0);vt.dataset.tk=k+1;ck(os[k%os.length]);return 'opt'+k}
  const sl=st.querySelector('.ps30slot.want');if(sl){ck(sl);return 'stamp'}return 'wait'})()`);
 if(/^heart|^stamp/.test(r))log('  ',r);if(i===3)await shot('pa_play');if(r==='END')break}
await W(1500);await shot('pa_end');log('end:',await ev(`(document.querySelector('.ps30ecard')||{}).innerText`),(await audit()).join(';'));
log('stamps:',await ev(`JSON.stringify(PASS30.list())`),'keep:',await ev(`JSON.stringify((KEEP29.list?KEEP29.list('stamp30'):[]).map(x=>x.id||x))`));
await ev(`document.querySelector('#ps30book').click()`);await W(1500);await shot('pa_book');log('book aud',(await audit()).join(';'));await kill();
}
if(PART.includes('b')){
// B 故事屋兩本：第 56 章破了開第一本、第 59 章破了開第二本
await ev(`hush();S.chDone=56;go('storyhouse')`);await W(1800);await kill();
log('books:',await ev(`JSON.stringify({idx:window.__books30&&__books30.idx,open:(window.__books30&&__books30.idx||[]).map(i=>typeof storyOpen==='function'?storyOpen(i):'?')})`));
log('shelf txt:',await ev(`((document.querySelector('#screen')||{}).innerText||'').replace(/\\s+/g,' ').slice(0,300)`));await shot('pb_shelf56');
await ev(`hush();S.chDone=60;go('storyhouse')`);await W(1800);await kill();
for(const n of (process.env.BOOKS||'0,1').split(',').map(Number)){await ev(`hush();readStory(__books30.idx[${n}])`);await W(1800);const pages=[];
 for(let k=0;k<12;k++){const t=await ev(`((document.querySelector('.rtext,.rdtext,.rpage p,#rtxt')||{}).textContent||'').trim().slice(0,40)`);pages.push(t);const nx=await ev(`(()=>{const n=document.getElementById('rnext');if(n&&n.offsetParent){n.click();return 1}return 0})()`);if(!nx)break;await W(900);if(k===6)await shot('pb_book'+n+'_p8')}
 await W(1500);log('book',n,pages.join(' / '));await shot('pb_book'+n+'_end');log(' aud',(await audit()).join(';'),'| screen txt:',await ev(`((document.querySelector('.overlay')||document.querySelector('#screen')).innerText||'').replace(/\\s+/g,' ').slice(0,160)`));await kill()}
}
if(PART.includes('c')){
// C 房間時鐘
await ev(`hush();S.chDone=60;go('park')`);await W(2500);
log('park gift card:',await ev(`!!document.querySelector('.g25card')`),await ev(`((document.querySelector('.overlay')||{}).innerText||'').replace(/\\s+/g,' ').slice(0,100)`));await shot('pc_parkgift');
await ev(`(()=>{const b=document.querySelector('.g25ok,.g25go,.overlay .btn');if(b)b.click()})()`);await W(2500);log('after gift:',await ev(`S.screen`),'owned',await ev(`JSON.stringify(CLOCK30.owned())+' cur='+CLOCK30.current()`));
await kill();await ev(`go('room')`);await W(2500);await kill();await said();
const ckc=await ev(`(()=>{const c=document.querySelector('.rscene2 .rtclock');if(!c)return null;const r=c.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).join(',')+' '+c.className})()`);log('clock el:',ckc);
const cases=[[7,32],[9,5],[9,24],[9,34],[9,35],[9,50],[11,52],[12,2],[13,10],[17,40],[18,0],[21,0],[3,10],[7,45]];
for(const [h,m] of cases){await ev(`window.__rtNow=new Date(2026,11,8,${h},${m}).getTime();document.querySelectorAll('.c30pick').forEach(x=>x.remove())`);await page.click('.rscene2 .rtclock',{force:true});await W(2600);
 log(`  ${h}:${String(m).padStart(2,'0')} →`,JSON.stringify(await said()))}
await W(2500);log('picker:',await ev(`(()=>{const p=document.querySelector('.c30pick');if(!p)return 'none';const r=p.getBoundingClientRect();return p.children.length+' ['+[r.x,r.y,r.width,r.height].map(Math.round)+'] '+p.innerText.replace(/\\s+/g,' ')})()`));await shot('pc_picker');
for(const id of ['cuckoo','bear','cloud']){await ev(`CLOCK30.own('${id}');CLOCK30.set('${id}')`);await W(400);await shot('pc_clock_'+id,{clip:await page.evaluate(()=>{const r=document.querySelector('.rscene2 .rtclock').getBoundingClientRect();return {x:Math.max(0,r.x-50),y:Math.max(0,r.y-20),width:r.width+100,height:r.height+110}})})}
// 咕咕鐘整點跳出來
await ev(`CLOCK30.set('cuckoo');window.__rtNow=new Date(2026,11,8,15,0,5).getTime()`);await page.click('.rscene2 .rtclock',{force:true});await W(1000);await shot('pc_cuckoo_hour');
await ev(`CLOCK30.set('starmoon')`);await W(300);await shot('pc_room');log('room aud',(await audit()).join(';'));
// lite：秒針不動
log('lite anim:',await ev(`(()=>{document.body.classList.add('lite');const c=document.querySelector('.rscene2 .rtclock');const a=[...c.querySelectorAll('*')].map(e=>getComputedStyle(e).animationName).filter(x=>x&&x!=='none');document.body.classList.remove('lite');return JSON.stringify(a)})()`));
}
if(PART.includes('h')){
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(56);S.lock=false;startLevel(0)`);await W(1500);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
await ev(`(()=>{hush();S.lock=false;S.qs=['pass30:de'];S.q=0;renderQ()})()`);await W(1500);
for(let i=0;i<10;i++){const t=await ev(`(()=>{if(document.querySelector('.ps30sttask'))return 'ST';if(S.__step&&!document.querySelector('.ps30task[data-busy]'))S.__step();return 'step'})()`);if(t==='ST')break;await W(1300)}
await W(800);log('level hint:',await ev(`(()=>{const h=document.querySelector('.ps30hint');if(!h)return 'none';const c=getComputedStyle(h);return h.textContent+' color='+c.color+' bg='+c.backgroundColor})()`));await shot('ph_hint_level');
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('pass30')`);await W(1800);await ev(`document.querySelector('.ps30cc[data-c="as"]').click()`);await W(2600);
for(let i=0;i<25;i++){await W(900);const r=await ev(`(()=>{const ck=e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true}));const st=document.querySelector('.ps30stage');if(st.querySelector('.ps30sttask'))return 'ST';const h=st.querySelector('.ps30heart');if(h){ck(h);return 'h'}const os=[...st.querySelectorAll('.ps30o')];if(os.length){const vt=st.querySelector('.ps30vt');if(vt.dataset.busy)return 'b';const k=+(vt.dataset.tk||0);vt.dataset.tk=k+1;ck(os[k%os.length]);return 'o'}return 'w'})()`);if(r==='ST')break}
await W(600);log('park hint:',await ev(`(()=>{const h=document.querySelector('.ps30stage .ps30hint');if(!h)return 'none';const c=getComputedStyle(h);return h.textContent+' color='+c.color+' bg='+c.backgroundColor})()`));await shot('ph_hint_park');
}
if(PART.includes('d')){
// D 存錢小豬：小熊擺鐘 20、雲朵鬧鐘 30（家長確認）
await ev(`hush();S.chDone=60;V2.pig={bal:60,goal:'c30:bear',seenHi:1,got:[],log:[]};save2();go('piggy5')`);await W(2500);await kill();await shot('pd_piggy');
log('goals:',await ev(`(window.PIGGY_GOALS||[]).map(g=>g.id+':'+g.price+':'+g.has()).join(',')`));
log('pig btns:',await ev(`[...document.querySelectorAll('#screen button')].filter(b=>b.offsetParent).map(b=>(b.id||'')+'='+b.textContent.trim().slice(0,8)).join(' | ')`));
const r=await ev(`(()=>{const b=[...document.querySelectorAll('#screen button')].find(b=>b.offsetParent&&/換|問|爸爸媽媽/.test(b.textContent));if(!b)return 'no btn';b.click();return b.textContent})()`);log('click',r);await W(1500);
for(let i=0;i<3;i++){const g=await ev(`(()=>{const q=document.querySelector('.overlay .gold');const inp=document.querySelector('#pg');if(q&&inp){const [a,b]=q.textContent.split('×').map(x=>+x.trim());inp.value=a*b;document.querySelector('#pgok').click();return 'gate'}const y=document.querySelector('#pg5yes');if(y){const t=y.closest('.card').innerText.replace(/\\s+/g,' ').slice(0,120);y.click();return 'yes '+t}const o=document.querySelector('.overlay .btn');if(o){const t=o.closest('.card').innerText.replace(/\\s+/g,' ').slice(0,80);o.click();return 'btn '+t}return 'none'})()`);log('  ',g);await W(1500);if(i===1)await shot('pd_after')}
log('owned after:',await ev(`JSON.stringify(CLOCK30.owned())+' cur='+CLOCK30.current()+' bal='+V2.pig.bal`));
}
log('TTS',JSON.stringify(await tts()));log('ERRS',JSON.stringify(T.clean(errs).slice(0,12)));await b.close()})();
