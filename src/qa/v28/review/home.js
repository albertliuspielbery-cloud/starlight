// 2.8 首頁整合：3 時段 × 3 尺寸 × 2 主角；版面、天空彩蛋、各按鈕進得去
const L=require('../../s7/lib.js');const D=__dirname+'/';
const VPS=[['iphone',{width:390,height:844}],['ipad',{width:1180,height:820}],['land',{width:844,height:390}]];
(async()=>{const b=await L.chromium.launch();let bad=[];const allErr=[];
 for(const hero of (process.env.HEROES||'princess,prince').split(','))for(const [vn,vp] of VPS){const errs=[];
  const {ctx,page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,vp,save:L.save40(hero,{chDone:30,ch:30,name:'小星',progs:Array(30).fill(10).concat(Array(25).fill(0)),tutWard:1})});
  await page.evaluate(()=>{window.__tts=0;try{SpeechSynthesis.prototype.speak=function(){window.__tts++}}catch(e){}});
  const E=s=>page.evaluate(s=>__ev(s),s);const w=ms=>page.waitForTimeout(ms);const clr=async()=>{for(let i=0;i<3;i++){await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await w(200)}};
  const toTitle=async h=>{await page.evaluate(h=>{window.__H28H=h},h);await E(`(S.lite=false,document.body.classList.remove('lite'),going=false,go('title'),1)`);await w(1300);await clr()};
  for(const h of [10,17,21]){await toTitle(h);
   const r=await page.evaluate(()=>{const R=s=>{const e=document.querySelector(s);if(!e||!e.getClientRects().length)return null;const b=e.getBoundingClientRect();return {x:b.x,y:b.y,r:b.right,b:b.bottom,w:b.width,h:b.height}};
    const els=['#pzone','.gembag','.title .logo','.title .sub','#go','#quest','#dress','#parkbtn'].map(s=>[s,R(s)]).filter(x=>x[1]);
    const out=[];for(const [s,b] of els){if(b.x<-1||b.y<-1||b.r>innerWidth+1||b.b>innerHeight+1)out.push('超出 '+s);if(/#go|#quest|#dress|#parkbtn|#pzone/.test(s)&&b.h<44)out.push('太小 '+s+' '+Math.round(b.h))}
    for(let i=0;i<els.length;i++)for(let j=i+1;j<els.length;j++){const a=els[i][1],c=els[j][1];if(a.x<c.r-2&&c.x<a.r-2&&a.y<c.b-2&&c.y<a.b-2)out.push('重疊 '+els[i][0]+'/'+els[j][0])}
    // 主角、寵物不被按鈕蓋、在畫面內
    for(const s of ['.title .pr','.title .petw']){const b=R(s);if(!b)out.push('看不到 '+s);else if(b.r<0||b.x>innerWidth||b.b>innerHeight+2)out.push('超出 '+s)}
    // 最小字（兒童畫面 iPhone 14 iPad 16）
    const minF=innerWidth<700?14:16;const small=[...document.querySelectorAll('.title button, .title .sub')].filter(e=>e.getClientRects().length&&e.textContent.trim()).map(e=>[e.id||e.className,parseFloat(getComputedStyle(e).fontSize)]).filter(x=>x[1]<minF);if(small.length)out.push('字小 '+JSON.stringify(small.slice(0,3)));
    return {ph:document.querySelector('.title')&&document.querySelector('.title').dataset.ph,out,ids:(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.length-new Set(ids).size})()}});
   const tag=`${hero}_${vn}_${h}`;console.log('home',tag,r.ph,r.out.join('；')||'OK','dupId',r.ids);if(r.out.length||r.ids)bad.push(tag+' '+r.out.join('；')+(r.ids?' dupId'+r.ids:''));
   await page.screenshot({path:D+'home_'+tag+'.jpg',type:'jpeg',quality:72});
   // 天空彩蛋：點左上空白、再點繼續冒險要能進
   if(h!==21||vn!=='land'){}
   const sky=await page.evaluate(()=>{const t=document.querySelector('.title');const go=document.querySelector('#go').getBoundingClientRect();
     // 找空白點：從上方往下掃
     for(let y=60;y<innerHeight*0.5;y+=17)for(let x=20;x<innerWidth-20;x+=23){const e=document.elementFromPoint(x,y);if(e&&t.contains(e)&&!e.closest('button,.pr,.petw,.logo,.sub,.gembag,#pzone'))return {x,y}}return null});
   if(sky){await page.mouse.click(sky.x,sky.y);await w(300);await page.mouse.click(sky.x,sky.y);await w(250)
    const block=await page.evaluate(()=>{const g=document.querySelector('#go').getBoundingClientRect();const e=document.elementFromPoint(g.x+g.width/2,g.y+g.height/2);return e&&(e.closest('#go')?'':e.tagName+'.'+e.className)});
    if(block)bad.push(tag+' 彩蛋擋住繼續冒險 '+block);}
  }
  // 各按鈕進得去（白天）
  const nav=[];for(const [sel,want] of [['#go',/map|world|stage|story/],['#quest',/./],['#dress',/wardrobe/],['#parkbtn',/park/]]){await toTitle(10);
   await page.locator(sel).first().click({timeout:4000}).catch(e=>nav.push(sel+' 點不到'));await w(1800);
   const s=await E('S.screen');const ov=await page.evaluate(()=>[...document.querySelectorAll('.overlay')].map(o=>o.textContent.trim().slice(0,14)).join('/'));nav.push(sel+'→'+s+(ov?'('+ov+')':''));if(s==='title'&&!ov)bad.push(`${hero}_${vn} ${sel} 沒反應`);
   if(sel==='#quest'||sel==='#go')await page.screenshot({path:D+`nav_${hero}_${vn}_${sel.slice(1)}.jpg`,type:'jpeg',quality:60})}
  await toTitle(21);await page.locator('#pzone').first().click({timeout:4000}).catch(e=>nav.push('#pzone 點不到'));await w(1000);
  const pz=await page.evaluate(()=>[...document.querySelectorAll('.overlay')].map(o=>o.textContent.trim().slice(0,8)).join('/'));nav.push('#pzone→'+pz);if(!/家長/.test(pz))bad.push(`${hero}_${vn} 家長專區沒出來`);
  if(vn==='land')await page.screenshot({path:D+`nav_${hero}_land_pzone.jpg`,type:'jpeg',quality:60});
  console.log('nav',hero,vn,nav.join(' | '),'TTS',await page.evaluate(()=>window.__tts));
  allErr.push(...errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)));await ctx.close()}
 console.log('問題',bad.length?bad.join('\n  '):'無');console.log('errs',JSON.stringify(allErr.slice(0,8)));await b.close()})();
