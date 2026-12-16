// 3.1 審查第 4 輪：答案卡人物（大人／小朋友）、名單小圖、一起玩愛心——iPad／iPhone 實際畫面
const L=require('../../../s7/lib.js');const O=__dirname+'/shots/';const TAG=process.env.TAG||'after';
const VP=process.env.VP==='ph'?{width:390,height:844}:{width:1180,height:820};const TG=process.env.VP||'L';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:VP,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),name:'小美'})});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
 const RX=['刀子，誰可以拿','藥要由誰拿給你','八月八號是父親節','坐汽車的時候，小朋友要坐哪裡','放學的時候，誰來接你'];
 const list=JSON.parse(await ev(`JSON.stringify(${JSON.stringify(RX)}.map(r=>{const i=QUIZ.findIndex(q=>q[1].includes(r));return {k:'quiz',i,r}}))`));
 list.push({k:'syn',r:'筆尖',data:{cat:'文具店',q:'削好的鉛筆尖尖的，要注意什麼？',opts:[['🙌','筆尖不對著別人'],['🤺','拿筆尖戳人'],['👅','舔一舔筆尖']]}});
 list.push({k:'syn',r:'大人小孩',data:{cat:'家人',q:'誰是大人？',opts:[['🧑','大人'],['🧒','小朋友'],['👨','爸爸']]}});
 list.push({k:'syn',r:'媽媽',data:{cat:'家人',q:'誰是媽媽？',opts:[['👩','媽媽'],['👧','妹妹'],['👦','弟弟']]}});
 const res=[];
 for(const it of list){
  await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());hush();clearEnd&&clearEnd();setCh(63);S.level=1;S.prog=1;S.q=0;S.diff='mid';S.qs=['quiz:樂器教室','quiz:樂器教室'];go('stage')})()`);
  await W(1000);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(900);
  await ev(`(()=>{hush();const it=${JSON.stringify(it)};const play=document.querySelector('.play');let d;
    if(it.k==='quiz'){const [cat,q,ans,wr,why]=QUIZ[it.i];d={cat,q,opts:[ans,...wr.slice(0,2)],ans,why}}else d=Object.assign({ans:it.data.opts[0],why:''},it.data);
    d.sp=[];renderChoice(play,d)})()`);await W(700);await ev('hush()');
  const m=await page.evaluate(()=>[...document.querySelectorAll('.play button')].map(b=>{const s=b.querySelector('svg');const r=s?s.getBoundingClientRect():null;return (s?Math.round(r.width)+'x'+Math.round(r.height):'NOSVG')+' '+b.textContent.trim().slice(0,8)}));
  const nm=`card_${TG}_${it.r}_${TAG}.jpg`;await page.screenshot({path:O+nm,type:'jpeg',quality:82});res.push(nm+' | '+m.join(' | '))}
 res.forEach(r=>console.log(r));
 // 家長區小朋友名單
 await ev(`(()=>{try{const P=window.PROF;if(P.kids.length<2){P.kids.push({id:'c2',hero:'prince',chosen:1});P.next=3;profSave&&profSave()}}catch(e){console.log(e)}document.querySelectorAll('.overlay').forEach(o=>o.remove());go('world');setTimeout(()=>parentPanel(),400)})()`);await W(1800);
 await page.evaluate(()=>{const el=[...document.querySelectorAll('.overlay *')].find(e=>e.children.length<=3&&/^孩子資料/.test(e.textContent.trim())&&e.closest('button,[role="button"],.pcat,a,li,div[onclick]'));const t=el&&el.closest('button,[role="button"],.pcat,a,li')||el;if(t)t.click()});
 await W(900);const pf=await page.evaluate(()=>{const pb=document.querySelector('.profbox');if(pb)pb.scrollIntoView({block:'center'});return [...document.querySelectorAll('.pfn')].map(e=>{const s=e.querySelector('svg');const r=s?s.getBoundingClientRect():null;const pr=e.getBoundingClientRect();return (s?'svg '+Math.round(r.width)+'px':'NOSVG')+' row'+Math.round(pr.height)+' '+e.textContent.trim()})});
 await W(300);console.log('pfn',JSON.stringify(pf));await page.screenshot({path:O+`parentkids_${TG}_${TAG}.jpg`,type:'jpeg',quality:82});
 const pb=await page.evaluate(()=>{const e=document.querySelector('.proflist');if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round)});
 if(pb)await page.screenshot({path:O+`pfn_${TG}_${TAG}.png`,clip:{x:pb[0],y:pb[1],width:Math.min(pb[2],VP.width-pb[0]),height:Math.min(pb[3],140)}});
 // 寵物小屋「一起玩」
 await ev(`(()=>{try{ITEMS.filter(x=>x.slot==='pet').map(x=>x.id).slice(0,6).forEach(id=>{if(!owns(id))S.owned.push(id)});save()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());hush();go('pethouse')})()`);await W(2000);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 const ph=await page.evaluate(()=>{const l=document.querySelector('.ph30fr .lb');if(!l)return 'none';l.scrollIntoView({block:'center'});const s=l.querySelector('svg');const fr=document.querySelector('.ph30fr').getBoundingClientRect();return (s?'svg '+Math.round(s.getBoundingClientRect().width)+'px':'NOSVG')+' '+l.textContent.trim()+' fr '+[fr.left,fr.top,fr.width,fr.height].map(Math.round).join(',')+' vw'+innerWidth});
 console.log('ph30fr',ph);await W(300);await page.screenshot({path:O+`pethouse_${TG}_${TAG}.jpg`,type:'jpeg',quality:82});
 const fr=await page.evaluate(()=>{const e=document.querySelector('.ph30fr');if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round)});
 if(fr)await page.screenshot({path:O+`ph30fr_${TG}_${TAG}.png`,clip:{x:Math.max(0,fr[0]-6),y:Math.max(0,fr[1]-6),width:Math.min(fr[2]+12,VP.width),height:fr[3]+12}});
 console.log('errs',errs.filter(e=>!/promo\.json/.test(e)));await b.close()})();
