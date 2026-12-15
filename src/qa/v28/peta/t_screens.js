// 接畫面測試：房間來回走、地圖跟主角走、小屋轉圈反應（PET=寵物）
const L=require('../../s7/lib.js');const PET=process.env.PET||'puppy';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:process.env.VPW?{width:390,height:844}:{width:1180,height:820},save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54,look:{dress:'basic',pet:PET}})});
 const E=s=>page.evaluate(s=>__ev(s),s);
 await page.clock.setFixedTime(new Date(2026,11,4,10,0));if(process.env.RM)await page.emulateMedia({reducedMotion:'reduce'});await E(`(S.lite=false,document.body.classList.remove('lite'),1)`);
 const snap=async(sel)=>page.evaluate(sel=>{const sv=document.querySelector(sel);if(!sv)return 'none';const r=sv.getBoundingClientRect();let fl=0;for(let e=sv;e&&e!==document.body;e=e.parentElement){const m=getComputedStyle(e).transform;if(m.startsWith('matrix(')&&+m.slice(7).split(',')[0]<0)fl++}
   return Math.round(r.left)+' '+[...sv.classList].filter(c=>/^p8(w|flip|dL|s\d|tn)$|g7on/.test(c)).join(',')+' 整張翻面'+fl},sel);
 if(process.env.ONLY!=='spin'){
 await E(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),go('room'),1)`);await page.waitForTimeout(800);await E(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),1)`);
 const seen=new Set();for(let i=0;i<45;i++){const s=await snap('.rpet svg');seen.add(s.replace(/^\d+ /,''));if(i%5===0)console.log('房間',i*200,'ms',s);await page.waitForTimeout(200)}
 console.log('房間出現過的狀態',[...seen].join(' | '));
 await E(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),1)`);await page.waitForTimeout(1500);await page.screenshot({path:'room_walk_'+PET+(process.env.VPW||'')+'.jpg',type:'jpeg',quality:72});
 // 點寵物：跑過去
 await E(`(document.querySelector('.rpet').click(),1)`);for(let i=0;i<6;i++){console.log('點寵物',await snap('.rpet svg'));await page.waitForTimeout(250)}
 // 地圖：沿路走
 await E(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),S.ch=0,S.prog=Math.max(1,S.progs[0]||1),S.progs[0]=10,S.prog=5,S.walkFrom=4,go('map'),1)`);const m=new Set();
 for(let i=0;i<14;i++){const s=await snap('#token svg.p8r');m.add(s.replace(/^\d+ /,''));if(i%3===0)console.log('地圖',s);await page.waitForTimeout(180)}
 console.log('地圖出現過的狀態',[...m].join(' | '));
 }
 // 首頁：轉圈
 await E(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),go('title'),1)`);await page.waitForTimeout(900);await E(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),1)`);
 const has=await E(`(()=>{const w=document.querySelector('.pk6w svg.p8r');if(!w)return 'no pk6w';const p=w.closest('.pk6w');p.classList.add('pk6spin');return 'ok '+p.className})()`);console.log('小屋',has);
 const sp=new Set();for(let i=0;i<14;i++){const s=await snap('.pk6w svg.p8r');sp.add(s.replace(/^\d+ /,''));await page.waitForTimeout(100)}console.log('轉圈出現過的狀態',[...sp].join(' | '));
 console.log('errs',errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
