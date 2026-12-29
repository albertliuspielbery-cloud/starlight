const L=require('/home/claude/w/s7/qa/v33/shots33/lib');(async()=>{const b=await L.chromium.launch();const O='/home/claude/w/s7/qa/v34/main/';
for(const [hero,dev] of [['princess','ipad'],['prince','iphone']]){const p=await L.open(b,{dev,hero,owned:['full'],save:L.save55(hero,{look:{dress:hero==='prince'?'b_basic':'basic',pet:'unicorn'},progs:Array(75).fill(10),ch:5,chDone:75}),scale:.5});await L.clean(p);
 if(dev==='ipad')console.log(await L.ev(p,`(()=>{const P=__st19.capture(5);return P.map(x=>(x.t||'')+' '+(x.scene&&x.scene.className)).join('｜')})()`));
 for(const c of (process.argv[2]||'9,14,19,24,29,34,39,44,49,54,59,64,69,74').split(',').map(Number)){await L.ev(p,`(()=>{hush();going=false;S.ch=${c};go('story19',{mode:({19:'st26end',24:'st26end',29:'st27end',34:'st27end',39:'st27end',44:'st27end',59:'st30end',64:'st31end',69:'st32end',74:'st34end'})[${c}]||'st33end',c:${c},to:'park'})})()`);await p.waitForTimeout(900);
  for(let q=0;q<5;q++){if(await p.evaluate(()=>!!document.querySelector('.c36photo')))break;await p.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(b=>/下一頁|繼續|翻/.test(b.textContent+b.getAttribute('aria-label')));b&&b.click()});await p.waitForTimeout(700)}
  await p.waitForTimeout(500);
  if(c===9)console.log(dev,await p.evaluate(()=>{const a=document.querySelector('.c36photo .actors');const r=x=>{const q=x.getBoundingClientRect();return [q.x,q.y,q.width,q.height].map(Math.round).join(',')};const cs=getComputedStyle(a);return JSON.stringify({sc:r(a.parentNode),a:r(a),k:[...a.children].map(e=>r(e)+' svg '+(e.querySelector('svg')?r(e.querySelector('svg')):'')),gap:cs.gap,pos:cs.position,h:cs.height,pad:cs.padding,j:cs.justifyContent,cl:a.className})}));
  await p.screenshot({path:O+`ph_${dev}_${c+1}.png`})}
 console.log('錯誤',p.errs.slice(0,4).join('|')||'沒有');await p.close()}
await b.close()})()
