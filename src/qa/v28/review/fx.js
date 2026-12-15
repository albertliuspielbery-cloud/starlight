// 2.8 配件效果整合：換裝間公主皇冠＋魔法棒＋翅膀、王子王冠＋披風；主角整體不縮放；答題畫面不動。VP=ipad|iphone
const L=require('../../s7/lib.js');const D=__dirname+'/';const VPN=process.env.VP||'ipad';
const VP={ipad:{width:1180,height:820},iphone:{width:390,height:844}}[VPN];
(async()=>{const b=await L.chromium.launch();const bad=[];
 for(const H of ['princess','prince']){const errs=[];
  const look=H==='prince'?{dress:'b_royal',head:'b_crown',back:'b_redcape',pet:'unicorn'}:{dress:'royal',head:'crown',prop:'wand',back:'fairy',pet:'unicorn'};
  const {page}=await L.open(b,{ver:'app',hero:H,owned:['full'],errs,vp:VP,save:L.save40(H,{tutWard:1,look,owned:Object.values(look)})});
  const E=s=>page.evaluate(s=>__ev(s),s);const w=ms=>page.waitForTimeout(ms);
  await E(`(S.lite=false,document.body.classList.remove('lite'),document.querySelectorAll('.overlay').forEach(o=>o.remove()),going=false,go('wardrobe'),1)`);await w(1500);await L.closeOverlays(page);await E(`(S.lite=false,document.body.classList.remove('lite'),1)`);
  const st=await page.evaluate(()=>{const sv=document.querySelector('#pv svg[data-fx8h]');if(!sv)return {none:1};const o={on:sv.classList.contains('fx8on'),big:sv.classList.contains('fx8big')};
   for(const k of ['head','prop','back','shoe','neck']){const g=sv.querySelectorAll('.fx8-'+k);o[k]=g.length;const an=[...sv.querySelectorAll('.fx8-'+k+' *, .fx8-'+k)].map(e=>getComputedStyle(e).animationName).filter(a=>a&&a!=='none');o[k+'Anim']=[...new Set(an)].slice(0,3).join(',')}
   return o});
  console.log(H,VPN,'換裝間',JSON.stringify(st));if(!st.on)bad.push(H+' 換裝間沒有 fx8on');
  if(!st.headAnim)bad.push(H+' 頭飾沒動畫');if(!st.backAnim)bad.push(H+' 背後沒動畫');if(H==='princess'&&!st.propAnim)bad.push(H+' 魔法棒沒動畫');
  // 主角整體：外框與祖先 transform 10 秒內不變（不縮放）
  const sz=new Set(),scl=new Set();for(let i=0;i<20;i++){const r=await page.evaluate(()=>{const sv=document.querySelector('#pv svg[data-fx8h]');const b=sv.getBoundingClientRect();const sc=[];for(let e=sv;e&&e!==document.body;e=e.parentElement){const m=getComputedStyle(e).transform;if(m&&m.startsWith('matrix(')){const v=m.slice(7).split(',').map(Number);const s=Math.hypot(v[0],v[1]);if(Math.abs(s-1)>.01)sc.push(e.tagName+'.'+e.getAttribute('class')+':'+s.toFixed(3))}}
   // 主角本體（不含配件）的 g 有沒有被 scale
   const kids=[...sv.children].filter(c=>c.tagName==='g'&&!/fx8/.test(c.getAttribute('class')||''));for(const k of kids){const m=getComputedStyle(k).transform;if(m&&m!=='none'){const v=m.slice(7).split(',').map(Number);if(Math.abs(Math.hypot(v[0],v[1])-1)>.01)sc.push('g.'+k.getAttribute('class')+':'+m)}}
   return [b.width.toFixed(1)+'x'+b.height.toFixed(1),sc.join(' ')]});sz.add(r[0]);if(r[1])scl.add(r[1]);
   if(i===4||i===13)await page.screenshot({path:D+`fx_${H}_${VPN}_${i}.jpg`,type:'jpeg',quality:78,clip:await page.evaluate(()=>{const r=document.querySelector('#pv').getBoundingClientRect();return {x:Math.max(0,r.x),y:Math.max(0,r.y),width:Math.min(innerWidth-Math.max(0,r.x),r.width),height:Math.min(innerHeight-Math.max(0,r.y),r.height)}})});
   await w(250)}
  console.log(H,'主角外框',[...sz].join(' '),'縮放',[...scl].slice(0,3).join(' | ')||'無');if(sz.size>1)bad.push(H+' 主角外框變 '+[...sz].join(' '));if(scl.size)bad.push(H+' 主角有縮放 '+[...scl][0]);
  // 答題畫面：不動
  await E(`(()=>{hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(2);S.level=0;S.q=0;S.qs=LEVELS[0].qs.slice();going=false;show('stage')})()`);await w(1500);
  await page.evaluate(()=>{const o=document.querySelector('.stage .overlay');if(o){const b=o.querySelector('button');b&&b.click()}});await w(1200);
  const sg=await page.evaluate(()=>({scr:window.__ev('S.screen'),on:document.querySelectorAll('svg.fx8on').length,anim:[...document.querySelectorAll(".stage .fx8 *")].filter(e=>getComputedStyle(e).animationName!=="none"&&getComputedStyle(e).animationName!=="tw"&&getComputedStyle(e).opacity!=="0").map(e=>getComputedStyle(e).animationName+":"+(e.getAttribute("class")||e.tagName)+":"+(e.closest("[class*=fx8]")||e).getAttribute("class")+":"+(e.closest("svg").closest(".stage *")||{}).className).slice(0,8)}));
  console.log(H,'答題畫面',JSON.stringify(sg));if(sg.on||sg.anim.length)bad.push(H+' 答題畫面有效果在動 '+JSON.stringify(sg));
  await page.screenshot({path:D+`fx_${H}_${VPN}_stage.jpg`,type:'jpeg',quality:60});
  const e2=errs.filter(e=>!/promo|ERR_TUNNEL/.test(e));if(e2.length)bad.push(H+' errs '+e2.slice(0,3).join(' | '));await page.close()}
 console.log('問題',bad.length?bad.join(' ; '):'無');await b.close()})();
