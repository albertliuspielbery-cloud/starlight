// T30 修正驗證 2：左右一樣不出西班牙、玉山圖、手機橫放拼字卡、iPad 大結局按鈕
const T=require('./t30lib.js');
(async()=>{const b=await T.L.chromium.launch();const log=(...a)=>console.log(...a);
{const {page,ev,W,shot,kill,audit,errs,ctx}=await T.open(b,{save:T.L.save40('princess',{chDone:60,ch:59,progs:Array(60).fill(10)})});
 await page.evaluate(()=>__ev(`(()=>{window.__SAID=[];const _s=say;say=function(p,o){try{window.__SAID.push((Array.isArray(p)?p:[p]).map(x=>x==null?'':typeof x==='string'?x:x.pause?'|':x.zh||'').join(''))}catch(e){}return _s.apply(this,arguments)}})()`));
 await ev(`hush();setCh(56);S.lock=false;startLevel(5)`);await W(1400);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
 let es=0,n=0;for(let i=0;i<12;i++){const r=await ev(`(()=>{window.__SAID.splice(0);hush();S.lock=false;S.qs=['same30:auto'];S.q=0;renderQ();const h=document.querySelector('.stage .play').innerHTML.toUpperCase();return {es:h.includes('#F1BF00'),cards:document.querySelectorAll('.stage .play .qcard').length,said:window.__SAID.length,ans:S.ans}})()`);n++;if(r.es)es++;if(i<2)log('  render',JSON.stringify(r))}
 log('same30:auto renders',n,'with Spain',es);await W(800);await shot('pv2_same');
 log('tw land:',await ev(`(()=>{const s=ART30.land('tw');return s.slice(0,60)+' name='+ART30.LAND_NAME.tw})()`));
 // 遊樂園亞洲：一直玩到出現台灣
 await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('pass30')`);await W(1800);
 let got=false;for(let round=0;round<4&&!got;round++){await ev(`document.querySelector('.ps30cc[data-c="as"]').click()`);await W(2600);
  for(let i=0;i<40;i++){await W(800);const r=await ev(`(()=>{const ck=e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true}));const st=document.querySelector('.ps30stage');if(st.querySelector('.ps30end')){const a=st.querySelector('.ps30again');if(a)a.click();return 'END'}
    const nm=(st.querySelector('.ps30pn b')||{}).textContent||'';const os=[...st.querySelectorAll('.ps30o')];if(nm==='台灣'&&os.some(o=>o.innerHTML.includes('t30ys')))return 'TWLAND';
    const h=st.querySelector('.ps30heart');if(h){ck(h);return 'h'}if(os.length){const vt=st.querySelector('.ps30vt');if(vt.dataset.busy)return 'b';const k=+(vt.dataset.tk||0);vt.dataset.tk=k+1;ck(os[k%os.length]);return 'o:'+nm}const sl=st.querySelector('.ps30slot.want');if(sl){ck(sl);return 's'}return 'w'})()`);
   if(r==='TWLAND'){got=true;await W(600);await shot('pv2_yushan');break}if(r==='END')break}}
 log('saw Taiwan land question:',got);
 // iPad 大結局
 await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(59);S.prog=10;go('chend')`);await W(2500);
 for(let i=0;i<8;i++){const r=await ev(`(()=>{if(document.querySelector('.fin10'))return 'F';const ck=e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true}));const n=document.querySelector('#next');if(S.screen==='story19'&&n){if(!n.classList.contains('on')){const a=document.querySelector('.st19tap');if(a)ck(a);return 't'}n.click();return 'n'}return S.screen})()`);if(r==='F')break;await W(1500)}
 await W(6500);await kill();log('fin btns:',await ev(`(()=>{const r=document.querySelector('.fin10 .endbtns').getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).join(',')})()`));await shot('pv2_fin10');
 log('ERRS',JSON.stringify(T.clean(errs).slice(0,6)));await ctx.close()}
{const {page,ev,W,shot,audit,errs,ctx}=await T.open(b,{vp:'land',save:T.L.save40('princess',{chDone:60,ch:59,progs:Array(60).fill(10)})});
 await ev(`hush();setCh(58);S.lock=false;startLevel(0)`);await W(1400);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
 await ev(`(()=>{hush();S.lock=false;S.qs=['pin30:sp:ㄧㄠ|ㄨㄛ|ㄩㄝ'];S.q=0;renderQ()})()`);await W(1800);log('land pinsp:',(await audit()).filter(x=>/OUT/.test(x)).join(';')||'ok');await shot('pv2_pinsp_land');
 log('ERRS',JSON.stringify(T.clean(errs).slice(0,6)));await ctx.close()}
await b.close()})();
