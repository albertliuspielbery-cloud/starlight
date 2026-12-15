// 2.8：各畫面走一遍，收 mod 自己 catch 後 console.log 的錯誤（lib 只收 error）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();
 for(const H of ['princess','prince']){const errs=[],logs=[];
  const ctxp=await L.open(b,{ver:'app',hero:H,owned:['full'],errs,vp:{width:390,height:844},save:L.save40(H,{tutWard:1,chDone:56,ch:54,progs:Array(55).fill(10),look:{dress:H==='prince'?'b_royal':'royal',head:H==='prince'?'b_crown':'crown',prop:'wand',back:H==='prince'?'b_redcape':'fairy',pet:'dragon',petacc:'pbow'}})});
  const page=ctxp.page;page.on('console',m=>{const t=m.text();if(m.type()!=='error'&&/Error|n2[5-8]|undefined|null/.test(t))logs.push(t.slice(0,160))});
  const E=s=>page.evaluate(s=>__ev(s),s);const w=ms=>page.waitForTimeout(ms);
  for(const [h,scr] of [[10,'title'],[17,'title'],[21,'title'],[10,'wardrobe'],[10,'room'],[21,'room'],[10,'park'],[10,'bath24'],[10,'pethouse'],[10,'map'],[10,'world'],[10,'coloring'],[10,'dex'],[10,'storyhouse']]){
   await page.evaluate(h=>{window.__H28H=h},h);await E(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),S.lite=false,document.body.classList.remove('lite'),going=false,go('${scr}'),1)`);await w(1600);
   await page.evaluate(()=>{const p=document.querySelector('.rpet,.petw,.pbig');p&&p.click()});await w(700)}
  console.log(H,'logs',JSON.stringify([...new Set(logs)].slice(0,10)),'errs',JSON.stringify(errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).slice(0,6)));await ctxp.ctx.close()}
 await b.close()})();
