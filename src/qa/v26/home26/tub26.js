// 浴缸：7 樣浴室玩具都拿到時的樣子（直接用 m9zr 的畫法畫一張），點一下 bt26 玩具看反應
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.env.HERO||'princess';
const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:40,ch:39}),v2:{gateTour:1,parkSeen:{}}});
const ev=s=>page.evaluate(x=>__ev(x),s);
await ev(`(()=>{G25.ITEMS.filter(x=>x.kind==='bath').forEach(x=>G25.give(x.id,{quiet:true}))})()`);
const n=await ev(`(()=>{const A=__BT24.art;const s=A.sceneTub({hero:A.heroLook(),water:1,foam:1,duck:true,floats:' ',seed:3});const d=document.createElement('div');d.id='tubt';d.style.cssText='position:fixed;inset:0;z-index:9999;background:#fff';d.innerHTML='<svg viewBox="0 0 500 400" style="width:100%;height:100%">'+s+'</svg>';document.body.appendChild(d);return d.querySelectorAll('.h26tb').length+'/'+d.querySelectorAll('.h25tb').length+' tub:'+typeof window.G25TUB})()`);
console.log('items',n);
await page.screenshot({path:'tub26'+(hero==='prince'?'_pr':'')+'.jpg',type:'jpeg',quality:80});
const tb=await page.evaluate(()=>{const g=document.querySelector('#tubt .h26tb[data-k="bt26_rocket"]');const r=g.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
await ev(`(()=>{window.__said=[];const _s=say;say=function(p){window.__said.push(JSON.stringify(p));return _s.apply(this,arguments)}})()`);
await page.mouse.click(tb[0],tb[1]);await page.waitForTimeout(300);
console.log('spray',await page.evaluate(()=>document.querySelectorAll('#tubt .h26fx').length),await page.evaluate(()=>window.__said));
console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
