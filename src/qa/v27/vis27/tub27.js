// 2.7 VIS27 浴缸（照 2.6 tub26.js）：10 樣浴室玩具都拿到時的樣子（直接用 m9zr 的畫法畫一張），點一下 bt26 玩具看反應
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.env.HERO||'princess';
const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:55,ch:54}),v2:{gateTour:1,parkSeen:{}}});
const ev=s=>page.evaluate(x=>__ev(x),s);
await ev(`(()=>{G25.ITEMS.filter(x=>x.kind==='bath').forEach(x=>G25.give(x.id,{quiet:true}))})()`);
const n=await ev(`(()=>{const A=__BT24.art;const s=A.sceneTub({hero:A.heroLook(),water:1,foam:1,duck:true,floats:' ',seed:3});const d=document.createElement('div');d.id='tubt';d.style.cssText='position:fixed;inset:0;z-index:9999;background:#fff';d.innerHTML='<svg viewBox="0 0 500 400" style="width:100%;height:100%">'+s+'</svg>';document.body.appendChild(d);return d.querySelectorAll('.h27tb').length+'/'+d.querySelectorAll('.h25tb').length+' tub:'+typeof window.G25TUB})()`);
console.log('items',n);
await page.evaluate(()=>{const s=document.querySelector('#tubt svg');s.style.width='1000px';s.style.height='800px'});await page.screenshot({path:'tub27'+(hero==='prince'?'_pr':'')+'.jpg',type:'jpeg',quality:80});
const tb=await page.evaluate(()=>{const g=document.querySelector('#tubt .h27tb[data-k="bt27_otter"]');const r=g.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
await ev(`(()=>{window.__said=[];const _s=say;say=function(p){window.__said.push(JSON.stringify(p));return _s.apply(this,arguments)}})()`);
console.log('hits',await page.evaluate(()=>['bt27_firetruck','bt27_otter','bt27_drop','bt26_watercan'].map(id=>{const g=document.querySelector('#tubt [data-k="'+id+'"]');if(!g)return id+':none';const r=g.getBoundingClientRect();const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height*.6);return id+':'+(e&&e.closest('[data-k]')?e.closest('[data-k]').dataset.k:(e?e.tagName+'.'+(e.getAttribute('class')||'')+'.'+(e.getAttribute('fill')||''):'null'))}).join(' ')));console.log('hit',await page.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&(e.closest('.h27tb')?'h27tb':e.tagName+'.'+(e.getAttribute('class')||''))},tb));await page.mouse.click(tb[0],tb[1]);await page.waitForTimeout(300);
console.log('spray',await page.evaluate(()=>document.querySelectorAll('#tubt .h27fx').length),await page.evaluate(()=>window.__said));
await ev(`(()=>{document.getElementById('tubt').remove();window.__H23&&0})()`);
// 手作小工坊：兩樣新作品出現在選單、能點開
await ev(`(()=>{['cr27_bookmark','cr27_balloon'].forEach(id=>G25.give(id,{quiet:true}));document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('craft23')})()`);await page.waitForTimeout(1800);
console.log('craft opts',await page.evaluate(()=>['bookmark27','balloon27'].map(k=>{const b=document.querySelector('.cr23opt[data-k="'+k+'"]');return k+':'+(b?(b.disabled?'disabled':'ok'):'none')}).join(' ')));
await page.evaluate(()=>{const b=document.querySelector('.cr23opt[data-k="balloon27"]');if(b)b.click()});await page.waitForTimeout(1500);
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/開始做/.test(x.textContent));if(b)b.click()});await page.waitForTimeout(2500);await page.screenshot({path:'craft27.jpg',type:'jpeg',quality:75});
console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
