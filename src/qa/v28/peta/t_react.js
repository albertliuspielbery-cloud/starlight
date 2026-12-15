// 首頁點寵物反應：pk6 反應 → svg 有 p8x-名稱、時間到拿掉、外層沒有 scale
const L=require('../../s7/lib.js');const PET=process.env.PET||'kitty';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54,look:{dress:'basic',pet:PET}})});
 const E=s=>page.evaluate(s=>__ev(s),s);await E(`(S.lite=false,document.body.classList.remove('lite'),document.querySelectorAll('.overlay').forEach(o=>o.remove()),go('title'),1)`);await page.waitForTimeout(1200);
 for(const c of ['pk6hop','pk6stretch','pk6hug','pk6roar','pk6pounce','pk6fluff','pk6five','pk6frog','pk6bunny']){
  await E(`(()=>{const w=document.querySelector('.pk6w');w.classList.remove('${c}');void w.offsetWidth;w.classList.add('${c}');return 1})()`);await page.waitForTimeout(300);
  const mid=await page.evaluate(()=>{const w=document.querySelector('.pk6w');const sv=w.querySelector('svg');const m=getComputedStyle(w).transform;let sc='';if(m.startsWith('matrix(')){const v=m.slice(7,-1).split(',').map(Number);sc=Math.hypot(v[0],v[1]).toFixed(2)+'/'+Math.hypot(v[2],v[3]).toFixed(2)}
   return [...sv.classList].filter(x=>/^p8x/.test(x)).join(',')+' 外層縮放 '+(sc||'無')+' 部位動畫 '+sv.getAnimations({subtree:true}).filter(a=>/^p8x/.test(a.animationName)).length});
  await page.waitForTimeout(1300);const after=await page.evaluate(()=>[...document.querySelector('.pk6w svg').classList].filter(x=>/^p8x/.test(x)).join(',')||'已拿掉');
  await E(`(document.querySelector('.pk6w').classList.remove('${c}'),1)`);console.log(c,'|',mid,'|',after)}
 console.log('errs',errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
