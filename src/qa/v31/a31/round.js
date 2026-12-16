// 第二階段 b ⑤：圓潤全身（roundBody）：收銀台推車客人、星光舞台觀眾、2.9 小客人、背景走路的動物、自動換身體（A31 2026-12-15）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';
const {page}=await L.open(b,{vp:VPH?{width:390,height:844}:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),wallet:60})});
if(process.env.B31!=='0')for(const f of ['n31e_art.js','n31g_pets.js']){const p='/home/claude/w/s7_b31/mods/'+f;if(fs.existsSync(p))await page.addScriptTag({path:p}).catch(e=>console.log('addB',f,e.message))}
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const SH=new Set((process.env.SHOT||'').split(','));const shot=n=>page.screenshot({path:`shots/rb_${n}${process.env.B31==='0'?'_noB':''}${VPH?'_ph':''}.jpg`,type:'jpeg',quality:74});
console.log('init',await ev(`JSON.stringify({err:window.__round31err||'',r31:!!window.ROUND31,push:roundBody.pushers(),lion:roundBody('lion','push').length,bunny:roundBody('bunny').length,none:roundBody('octopus').length})`));
await ev(`V2.parkSeen=Object.assign(V2.parkSeen||{},{cashier:5,idolstage:5,photo8:5});S.from='park';go('cashier')`);await W(2500);
await ev(`(()=>{const bs=[...document.querySelectorAll('#screen button')];const st=bs.find(b=>/水果店|花店|文具店|玩具店|糖果店/.test(b.textContent));if(st)st.click();setTimeout(()=>{const go=[...document.querySelectorAll('#screen button')].find(b=>/開始/.test(b.textContent));if(go)go.click()},300)})()`);await W(3500);
console.log('cashier:',await ev(`JSON.stringify({scr:S.screen,walk:document.querySelectorAll('.gb9wk').length,push:document.querySelectorAll('.gb9wk.g31push').length,fb:document.querySelectorAll('.gb9wb svg.fb99').length,heads:document.querySelectorAll('.gb9wb svg[data-an]:not(.fb99)').length})`));
if(SH.has('cashier'))await shot('cashier');
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('idolstage')`);await W(2000);
await ev(`(()=>{const b=document.querySelector('.gc9card,[data-v] .gc9c, .ch5go, #isgo');if(b)b.click()})()`);await W(2500);
console.log('idol:',await ev(`JSON.stringify({scr:S.screen,fan:document.querySelectorAll('.ifan').length,fb:document.querySelectorAll('.ifan svg.fb99,.ipal svg.fb99').length,heads:document.querySelectorAll('.ifan svg[data-an]:not(.fb99)').length})`));
if(SH.has('idol'))await shot('idol');
// 2.9 小客人、背景走路的動物：直接叫 GC29 的小客人
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('cashier')`);await W(1500);
await ev(`(()=>{const h=document.querySelector('#screen .dball')||document.querySelector('#screen');window.GC29&&GC29.guest&&GC29.guest(h,()=>true,{min:10,max:20,who:['kitten','dog']})})()`);await W(1500);
console.log('guest29:',await ev(`JSON.stringify({g:document.querySelectorAll('.gc9guest').length,fb:document.querySelectorAll('.gc9gb svg.fb99').length,gc:typeof window.GC29})`));
if(SH.has('guest'))await shot('guest29');
// 自動換身體：小遊戲裡說話的朋友位置（.fhelp）
await ev(`(()=>{const d=document.createElement('div');d.className='fhelp';d.id='t31fh';d.style.cssText='position:fixed;left:10px;top:120px;width:120px;height:120px;z-index:9999';d.innerHTML=animal('bear');document.body.appendChild(d)})()`);await W(500);
console.log('fhelp convert:',await ev(`(()=>{const s=document.querySelector('#t31fh svg');return s?(s.classList.contains('fb99')+' '+s.dataset.fb+' round='+(s.outerHTML.length>2000)):'none'})()`));
// 自動換身體：第 3 章開場故事
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(2);S.prog=0;go('story')`);await W(2500);
console.log('story ch3:',await ev(`JSON.stringify({fb:[...document.querySelectorAll('svg.fb99')].map(s=>s.dataset.fb+(s.innerHTML.indexOf('fb1221')>=0?'(block)':'')).slice(0,6),g25:document.querySelectorAll('svg.fb99').length})`));
if(SH.has('story'))await shot('story3');
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
