// R4 共用：真的滑鼠點、量秒數、每句話用字數估念完的時間（每秒 4 個字）
const L=require('/home/claude/w/s7_a31/qa/s7/lib.js');const path=require('path');const fs=require('fs');
const VPS={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390}};
module.exports=async function(opt={}){
 const b=await L.chromium.launch();const errs=[];const hero=opt.hero||'princess';const cd=opt.ch||70;
 const {page,ctx}=await L.open(b,{vp:VPS[opt.vp||'ipad'],ver:'app',hero,owned:['full'],errs,voice:true,v2:opt.v2||{},save:L.save40(hero,Object.assign({chDone:cd,ch:cd-1,progs:Array(cd).fill(10),sound:true,liteUser:true,wallet:200},opt.save||{}))});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
 await ev(`S.lite=false;S.liteUser=true;document.body.classList.remove('lite')`);
 await ev(`(()=>{if(window.__r4)return;const R=window.__r4={log:[],t0:performance.now()};
  const dur=p=>{if(p==null||p==='')return 0;if(typeof p==='object'){if(p.pause)return +p.pause;if(p.en!=null)return 350*String(p.en).split(/\\s+/).length+300;if(p.ph!=null)return 600;if(p.zh!=null)return dur(p.zh)*(p.slow?1.4:1);return 500}
   const t=String(p).replace(/<[^>]*>/g,'');const n=(t.match(/[\\u4e00-\\u9fff\\u3105-\\u3129]|\\d+|[A-Za-z]+/g)||[]).length;return n*250+(t.match(/[，、。！？]/g)||[]).length*60};
  R.dur=dur;const _s=say;say=function(parts,o){const a=(Array.isArray(parts)?parts:[parts]).filter(x=>x!=null&&x!=='');let r;try{r=_s.apply(this,arguments)}catch(e){}
   if(!a.length)return Promise.resolve(r);const ms=a.reduce((t,p)=>t+dur(p),0);const g=sayGen;const e={t:performance.now()-R.t0,txt:a.map(p=>typeof p==='string'?p:p.pause?'…':(p.zh||p.en||JSON.stringify(p))).join(''),est:Math.round(ms),cut:0};if(ms>0)R.log.push(e);
   return new Promise(res=>{const st=performance.now();const iv=setInterval(()=>{const d=performance.now()-st;if(sayGen!==g){clearInterval(iv);e.cut=Math.round(d);res()}else if(d>=ms){clearInterval(iv);res()}},40)})}})()`);
 const T0={v:Date.now()};const now=()=>((Date.now()-T0.v)/1000);
 const g=(process.env.G||path.basename(process.argv[1],'.js'));let sn=0;
 const shot=async n=>{sn++;const f=`s/${g}_${String(sn).padStart(2,'0')}_${n}.jpg`;await page.screenshot({path:path.join('/tmp/a33/bk',f.slice(2)),type:'jpeg',quality:72});return f};
 const mark=()=>{T0.v=Date.now();return ev(`window.__r4.log.length=0;window.__r4.t0=performance.now()`)};
 const says=async(pr=true)=>{const l=JSON.parse(await ev(`JSON.stringify(window.__r4.log)`));if(pr)l.forEach(x=>console.log(`   說 ${(x.t/1000).toFixed(1)}s 估${(x.est/1000).toFixed(1)}s${x.cut?` 被切在${(x.cut/1000).toFixed(1)}s`:''} ${x.txt.slice(0,70)}`));return l};
 // 等到某個條件成立，回傳等了幾秒
 const until=async(expr,max=20000)=>{const s=Date.now();while(Date.now()-s<max){if(await ev(expr))return (Date.now()-s)/1000;await W(80)}return -1};
 const rect=async sel=>page.evaluate(sel=>{const e=typeof sel==='string'?document.querySelector(sel):null;if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width,r.height]},sel);
 const tap=async sel=>{const r=await rect(sel);if(!r){console.log('   !! 找不到',sel);return false}const top=await page.evaluate(([x,y,s])=>{const e=document.elementFromPoint(x,y);const t=document.querySelector(s);return !!(e&&t&&(t===e||t.contains(e)||e.contains(t)))},[r[0],r[1],sel]);if(!top)console.log('   !! 被蓋住',sel);await page.mouse.click(r[0],r[1]);return true};
 const drag=async(a,c,steps=14)=>{await page.mouse.move(a[0],a[1]);await page.mouse.down();for(let i=1;i<=steps;i++){await page.mouse.move(a[0]+(c[0]-a[0])*i/steps,a[1]+(c[1]-a[1])*i/steps);await W(16)}await page.mouse.up()};
 const close=async()=>{console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,6));await b.close()};
 return {page,ctx,ev,W,shot,mark,says,until,rect,tap,drag,now,close,errs,L}};
