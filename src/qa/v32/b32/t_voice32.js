// 語音真檢查（VOICE=1，語音包載完、say 收到的每一句都記）：房間直接換雲朵抱枕、猜猜箱、放上去、寶石不夠；點房間和浴室的東西；紅蘿蔔買種子
// 印出：畫面實際送進 say 的字、有沒有錄音、沒有錄音的在不在台詞單、裝置語音（TTS）幾句
process.env.VOICE='1';const L=require('../../s7/lib.js');const fs=require('fs'),D=__dirname+'/../../../lines/';
const TSV={};fs.readdirSync(D).filter(f=>/\.tsv$/.test(f)).forEach(f=>fs.readFileSync(D+f,'utf8').split('\n').forEach(l=>{const c=l.split('\t');if(c[1]&&!/^(S12_keys)/.test(f))TSV[c[1].replace(/^z\|/,'').trim()]=f}));
const inT=(x)=>TSV[x.t]||((x.bad||[]).length&&x.bad.every(q=>TSV[String(q).trim()])?x.bad.map(q=>TSV[String(q).trim()]).join(','):'');
(async()=>{const b=await L.chromium.launch();const errs=[];const miss={};
 for(const hero of (process.env.HERO||'princess,prince').split(',')){
 const {page,ctx}=await L.open(b,{ver:'app',hero,owned:['full'],errs,voice:true});const W=t=>page.waitForTimeout(t);const ev=s=>page.evaluate(s=>__ev(s),s);
 console.log('=====',hero,'armed',await page.evaluate(()=>!!(window.__V&&__V.armed)));let m=0;const mark=async()=>{m=await page.evaluate(()=>__V.said.length)};
 const flush=async t=>{await W(800);const r=await page.evaluate(m=>__V.said.slice(m),m);await mark();r.forEach(x=>{const f=x.ok?'':inT(x);if(!x.ok&&!f)miss[x.t]=t;console.log('  '+t,'｜',x.t,'｜',x.ok?'有錄音':f?'待錄（'+f+'）':'★沒有錄音、台詞單也沒有')})};
 const click=async s=>page.evaluate(s=>{const o=document.querySelector(s);if(!o)return 'none';o.click();return 'ok'},s);
 await ev("S.chDone=Math.max(S.chDone|0,70);S.wallet=500;V2.big31={n:0,d:'',m:0};(()=>{try{const i=SHOP12.item('pillow32');if(i&&!/綿羊/.test(i.name)){i.name='小綿羊抱枕';window.__ovName=1}}catch(e){}})();S.roomOwned=(S.roomOwned||[]).filter(x=>!/^h32:|^lamp:/.test(x));SHOP12.sync();go('room')");await W(1500);await W(1500);await mark();console.log('A32 的資料還是舊名字，測試時換成新名字：',await page.evaluate(()=>!!window.__ovName));
 await click('.tab[data-s="lamp"]');await flush('對照：檯燈分頁');await click('.ropt[data-v="flower"]');await flush('對照：點花朵燈');await click('.ropt[data-v="flower"]');await flush('對照：再點一下花朵燈（4 顆）');await click('#ry');await flush('對照：換花朵燈');
 await click('.tab[data-s="h32"]');await flush('h32 分頁');
 for(const v of ['pillow32','guess32']){await ev("V2.big31.n=0");await click(`.ropt[data-v="${v}"]`);await flush(v+' 大寶石不夠');await click('.b31ok');await W(300);
  await ev("V2.big31.n=3");await click(`.ropt[data-v="${v}"]`);await flush(v+' 問要不要換');console.log('   按換：',await click('.b31yes'));await flush(v+' 換到');await click('.b31ok');await flush(v+' 關掉');
  console.log('   買到了',await ev(`S.roomOwned.includes('h32:${v}')+' 大寶石剩 '+V2.big31.n+' 寶石 '+S.wallet`))}
 await ev("SCREENS.room('h32')");await W(500);await mark();
 for(const v of ['pillow32','guess32','h32both','none']){await click(`.ropt[data-v="${v}"]`);await flush(v+' 點一下（預覽）');await click(`.ropt[data-v="${v}"]`);await flush(v+' 再點一下（換上）')}
 await ev("S.room.h32='h32both';SCREENS.room('h32')");await W(600);await mark();
 for(const id of ['pillow32','guess32']){await page.evaluate(id=>{const e=document.querySelector(`.rscene2 [data-id="${id}"]`);e&&e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))},id);await W(1800);await flush('點房間的 '+id)}
 await ev("V2.shop12={};go('farm')");await W(1200);await mark();await click('.h32fshop .h32tile');await flush('農場：紅蘿蔔種子');await click('.s32yes');await flush('農場：換到');await click('.s32ok');await W(900);await flush('農場：回來');
 console.log('   種子鈕',await page.evaluate(()=>[...document.querySelectorAll('.fmseed')].map(x=>x.dataset.k+':'+x.textContent.trim()).join(' ')));await page.screenshot({path:__dirname+`/shots/p4_farm_${hero}_a.jpg`,type:'jpeg',quality:80});await mark();
 await click('.fmseed[data-k="carrot32"]');await W(2500);await flush('種紅蘿蔔');
 for(let st=0;st<=3;st++){await ev(`(()=>{const F=V2.farm;F.cur=Object.assign({},F.cur||{s:'carrot32'},{s:'carrot32',st:${st}});F.wd='';SCREENS.farm()})()`);await W(900);await flush('紅蘿蔔階段 '+st);await page.screenshot({path:__dirname+`/shots/p4_farm_${hero}_s${st}.jpg`,type:'jpeg',quality:80})}
 await ev("V2.shop12=Object.assign({},V2.shop12,{brushrack32:1,sand32:1});BIG31.own('bath32_tub');BIG31.own('bath32_duck');document.querySelectorAll('.overlay').forEach(o=>o.remove());go('bath24')");await W(900);await page.evaluate(()=>{const o=[...document.querySelectorAll('#bt24opts button')].find(x=>/洗澡/.test(x.textContent)&&!/寵物/.test(x.textContent));o&&o.click();document.querySelector('#bt24go').click()});await W(1500);for(const k of ['water','wet','hair','body','rinse','dry','blow']){await click(`.bt24card[data-k="${k}"]:not(.gone)`);await W(200)}await W(6500);await mark();
 for(const id of ['bath32_duck','brushrack32','sand32','bath32_tub']){await page.evaluate(id=>{const e=document.querySelector(`.h32bt[data-k="${id}"]`);e&&e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))},id);await flush('點浴室的 '+id);await W(900)}
 const d=await L.voiceDump(page);console.log('裝置語音 TTS',d.tts.length,JSON.stringify(d.tts).slice(0,400),'say 句數',d.said.length);await ctx.close()}
 console.log('★沒有錄音也不在台詞單',JSON.stringify(miss));console.log('errs',errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,5));await b.close()})();
