// 獨立審查：抽查 2.5 規劃草稿的事實（只讀，不改程式）2026-12-03 星光工作室 Starlight Studio
const L=require('../../s7/lib');const fs=require('fs');const path=require('path');
const CR=JSON.parse(fs.readFileSync(path.join(__dirname,'../reward/chrw_princess.json')));
const CP=CR.map(r=>r.owned);
(async()=>{const b=await L.chromium.launch();const errs=[];const out={};
 try{
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv});
 await page.waitForFunction(()=>__ev('!!(typeof VO!=="undefined"&&VO.idx)'),null,{timeout:120000}).catch(()=>console.log('VO.idx not ready'));
 const ev=s=>page.evaluate(x=>__ev(x),s);
 // ---- 1. 隨機獎品模擬（用遊戲自己的 pickReward、ITEMS、roomLeft；新存檔開始；章末大獎照 chrw_princess.json） ----
 out.sim=await page.evaluate(CP=>__ev(`(()=>{
  const CP=${JSON.stringify(CP)};
  const o0=S.owned.slice(),r0=S.roomOwned.slice(),h0=S.rwHist.slice(),w0=S.wallet,scr0=S.screen;const s18=save18;save18=function(){};S.screen='sim';
  const base=o0.slice(),rbase=r0.slice();
  const boxPool=()=>ITEMS.filter(i=>(i.box||i.reward)&&!owns(i.id));
  const R=Math.random,pk=a=>a[Math.floor(R()*a.length)];
  const runs=[];
  for(let run=0;run<300;run++){S.owned=base.slice();S.roomOwned=rbase.slice();S.rwHist=[];
   const ev=[];const empty={};
   for(let ch=0;ch<55;ch++){for(let lv=0;lv<9;lv++){
     if(ch>=40&&[2,5,8].includes(lv)){ev.push([ch,'g22','g22']);continue}
     const t=pickReward();let got='gem';
     const giveBox=()=>{const p=boxPool();if(!p.length)return 'gem';const it=pk(p);S.owned.push(it.id);return 'item'};
     const giveRoom=()=>{const l=roomLeft();if(!l.length)return 'gem';const [k,v]=pk(l);S.roomOwned.push(k+':'+v);return 'room'};
     if(t==='pick'){const p=ITEMS.filter(i=>i.reward&&!owns(i.id));if(p.length){S.owned.push(pk(shuffle(p).slice(0,3)).id);got='item'}}
     else if(t==='box')got=giveBox();
     else if(t==='petgift'){const p=ITEMS.filter(i=>i.petgift&&!owns(i.id));if(p.length){S.owned.push(pk(p).id);got='petacc'}}
     else if(t==='room')got=giveRoom();
     else if(t==='balloon'){if(rwAvail('box')&&R()<.5&&R()<.5)got=giveBox()}
     else if(t==='wheel'){const k=Math.floor(R()*6);if(k===1&&rwAvail('box'))got=giveBox();else if(k===3&&rwAvail('room'))got=giveRoom();else if(k===5&&rwAvail('treat'))got='treat'}
     else if(t==='treat')got='treat';
     ev.push([ch,t,got]);
     for(const [nm,f] of [['pick',()=>rwAvail('pick')],['box',()=>rwAvail('box')],['pet',()=>rwAvail('petgift')],['room',()=>rwAvail('room')]])if(empty[nm]==null&&!f())empty[nm]=ch+1;
    }
    (CP[ch]||[]).forEach(id=>{if(!S.owned.includes(id))S.owned.push(id)})}
   runs.push({ev,empty})}
  // 全破後再重玩 50 關：拿到什麼
  const after={};for(let i=0;i<60;i++){const t=pickReward();after[t]=(after[t]||0)+1}
  S.owned=o0;S.roomOwned=r0;S.rwHist=h0;S.wallet=w0;S.screen=scr0;save18=s18;
  const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[Math.floor(a.length/2)]};const pct=(a,q)=>{a=a.slice().sort((x,y)=>x-y);return a[Math.floor(a.length*q)]};
  const emp={};['pick','box','pet','room'].forEach(k=>{const v=runs.map(r=>r.empty[k]||99);emp[k]={med:med(v),p10:pct(v,.1),p90:pct(v,.9)}});
  const dec=[[1,10],[11,20],[21,25],[26,30],[31,40],[41,55]];const rate={};
  dec.forEach(([a,z])=>{let n=0,it=0,g22=0;runs.forEach(r=>r.ev.forEach(([ch,t,got])=>{if(ch+1>=a&&ch+1<=z){n++;if(got==='g22')g22++;else if(got!=='gem'&&got!=='treat')it++}}));rate[a+'-'+z]={item:(it/n*100).toFixed(1)+'%',g22:(g22/n*100).toFixed(1)+'%'}});
  const last=med(runs.map(r=>{let m=0;r.ev.forEach(([ch,t,got])=>{if(got!=='gem'&&got!=='treat'&&got!=='g22')m=ch+1});return m}));
  const pools={reward:ITEMS.filter(i=>i.reward).length,box:ITEMS.filter(i=>i.box||i.reward).length,pet:ITEMS.filter(i=>i.petgift).length,room:(()=>{let n=0;for(const k in ROOMITEMS)ROOMITEMS[k].forEach(x=>{if(x[2]>0)n++});return n})(),startOwned:base.length};
  return {pools,emp,rate,lastItemChapterMedian:last,afterFull60:after}})()`),CP);
 console.log('SIM',JSON.stringify(out.sim));
 // ---- 2. 遊樂園禮物只在第一次過關（pickReward 包裝 + pendingNow） ----
 out.g22=await ev(`(()=>{const r={};const s0={ch:S.ch,level:S.level,prog:S.prog,scr:S.screen,pm:S.pmode,got:JSON.stringify(G22.st().got),own:JSON.stringify(G22.st().own),h:S.rwHist.slice()};
  try{setCh(40);G22.st().got={};G22.st().own={};S.screen='stage';
   S.level=2;S.prog=2;r.first=pickReward();
   S.level=2;S.prog=10;r.replay=pickReward();
   S.level=2;S.prog=2;S.pmode={k:'sos'};r.sosMode=pickReward();S.pmode=null;
   setCh(10);S.level=2;S.prog=2;r.ch11first=pickReward();
  }catch(e){r.err=e.message}
  finally{const g=G22.st();g.got=JSON.parse(s0.got);g.own=JSON.parse(s0.own);setCh(s0.ch);S.level=s0.level;S.prog=s0.prog;S.screen=s0.scr;S.pmode=s0.pm;S.rwHist=s0.h}
  r.src=String(G22.core.pendingNow).slice(0,400);return r})()`);
 console.log('G22',JSON.stringify(out.g22));
 // ---- 3. 房間、玩具 ----
 out.room=await ev(`(()=>({slots:ROOMSLOTS.map(x=>x[0]+':'+x[1]),toyN:(ROOMITEMS.toy||[]).length,toyType:typeof S.room.toy,toy:S.room.toy}))()`);
 console.log('ROOM',JSON.stringify(out.room));
 // ---- 4. 故事拆段 ----
 out.story=await ev(`(()=>{const P=window.__st19;const r={};for(const c of [0,5,7,12,14,15,17,20,24,34,46]){try{const p=P.plan(c);r[c+1]={n:p.n,hook:p.hook,segs:p.segs.map(s=>({at:s.at,t:s.pages.map(x=>x.t.slice(0,60))})),dep:p.dep?p.dep.t.slice(0,30):null}}catch(e){r[c+1]=e.message}}return r})()`);
 console.log('STORY',JSON.stringify(out.story));
 // ---- 5. 首頁小任務、遊樂園卡片 ----
 await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());hush();go('title')})()`);await page.waitForTimeout(2500);
 out.title=await page.evaluate(()=>{const q=document.querySelector('#quest');return {quest:q?q.innerText:null,btns:[...document.querySelectorAll('.title button')].map(b=>b.innerText.trim().slice(0,16))}});
 console.log('TITLE',JSON.stringify(out.title));
 // 首次進遊樂園：記錄 6 秒內跳出什麼、念什麼
 await page.evaluate(()=>{window.__said=[];const s=__ev('say');__ev('(()=>{const _s=say;say=function(p,o){try{window.__said.push(JSON.stringify(p).slice(0,80))}catch(e){}return _s.apply(this,arguments)}})()')});
 await ev(`go('park')`);await page.waitForTimeout(6000);
 out.park=await page.evaluate(()=>({said:window.__said.slice(),ov:[...document.querySelectorAll('.overlay .card, #rv181')].map(x=>(x.id||x.className)+':'+x.innerText.slice(0,40)),cards:[...document.querySelectorAll('#screen button, #screen [data-g]')].map(b=>b.innerText.trim().replace(/\s+/g,' ').slice(0,12)).filter(Boolean).slice(0,80)}));
 console.log('PARK',JSON.stringify(out.park));
 await page.screenshot({path:path.join(__dirname,'park_first.png')});
 // ---- 6. 題目背景暗紗：每章真的進 stage 看 ----
 const day=[];
 for(let c=0;c<55;c++){
  await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());hush();setCh(${c});S.level=0;S.q=0;S.lvMiss=0;go('stage')})()`);
  await page.waitForTimeout(1300);
  const r=await page.evaluate(()=>{const d=document.querySelector('.stage>.rd40sbg');if(!d)return {none:1};const i=d.querySelector('i');const bg=i?getComputedStyle(i).backgroundImage:'';const m=bg.match(/rgba\([^)]*\)/g)||[];
   return {cls:d.className,a:m.map(x=>x.split(',').pop().replace(')','').trim()).join('/'),op:i?getComputedStyle(i).opacity:''}});
  r.bg=await ev(`CHAPTERS[${c}].bg`);r.c=c+1;day.push(r)}
 out.day=day;console.log('DAY',day.map(r=>`${r.c}:${r.bg}:${(r.cls||'').replace('rd40sbg','').trim()||'-'}:${r.a||r.none}`).join(' | '));
 // ---- 7. 排隊、分餅乾、紅綠燈：真的在題目畫面裡畫 ----
 await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());hush();setCh(2);S.level=0;S.q=0;S.lvMiss=0;go('stage')})()`);await page.waitForTimeout(2500);
 out.emo=await page.evaluate(async()=>{const r={};const play=document.querySelector('.stage .play');document.querySelectorAll('.stage .overlay').forEach(o=>o.remove());
  for(const k of ['queue','share','traffic']){try{__ev(`S.q=0;BUILD.${k}(document.querySelector('.stage .play'),false)`);await new Promise(z=>setTimeout(z,900));
   const h=play.innerHTML;const em=[...new Set((h.replace(/<[^>]*>/g,' ').match(/\p{Extended_Pictographic}/gu)||[]))];r[k]=em.join('')}catch(e){r[k]='ERR '+e.message}}
  r.artAnimals=['🐰','🐻','🐱','🐶','🐷','🦊','🐼','🚗','🍪','🦕','🦄'].map(e=>e+(String(__ev(`art(${JSON.stringify(e)})`)).startsWith('<svg')||String(__ev(`art(${JSON.stringify(e)})`)).includes('<svg')?'=圖':'=字')).join(' ');
  return r});
 console.log('EMO',JSON.stringify(out.emo));
 await page.screenshot({path:path.join(__dirname,'queue_traffic.png')});
 }catch(e){console.log('ERR',e)}
 fs.writeFileSync(path.join(__dirname,'rv1.json'),JSON.stringify(out,null,1));
 console.log('errs',errs.filter(e=>!/promo|favicon/.test(e)).slice(0,8));
 await b.close()})();
