// 盤點：各畫面的寵物 svg 會不會移動、上層有沒有整張翻面
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54,look:{dress:'basic',pet:'unicorn'}})});
 for(const sc of (process.argv[2]||'title,room,pethouse,world,map,park,bath24,wardrobe,visit25').split(',')){
  await page.evaluate(sc=>__ev(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),(SCREENS['${sc}']?go('${sc}'):0))`),sc).catch(e=>console.log(sc,'ERR',e.message.slice(0,80)));await page.waitForTimeout(1200);
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
  const samp=[];for(let t=0;t<12;t++){samp.push(await page.evaluate(()=>[...document.querySelectorAll('svg.g7pm')].map(s=>{const r=s.getBoundingClientRect();const pr=s.parentElement.getBoundingClientRect();
    let flip=0;for(let e=s;e&&e!==document.body;e=e.parentElement){const m=getComputedStyle(e).transform;if(m&&m.startsWith('matrix(')){const a=+m.slice(7).split(',')[0];if(a<0)flip++}}
    return [s.dataset.g7k,Math.round(r.left),Math.round(r.top),Math.round(r.width),flip,(s.parentElement.className.baseVal??s.parentElement.className)+'<'+(s.parentElement.parentElement&&s.parentElement.parentElement.className)]})));await page.waitForTimeout(400)}
  const agg={};samp.forEach(a=>a.forEach((x,i)=>{const k=i+':'+x[0]+':'+x[5];const g=agg[k]=agg[k]||{xs:[],ys:[],w:x[3],flip:0};g.xs.push(x[1]);g.ys.push(x[2]);g.flip=Math.max(g.flip,x[4])}));
  console.log('== '+sc+' ('+(samp[0]||[]).length+' 隻)');Object.entries(agg).slice(0,12).forEach(([k,g])=>{const dx=Math.max(...g.xs)-Math.min(...g.xs),dy=Math.max(...g.ys)-Math.min(...g.ys);console.log('  ',k.slice(0,90),'w',g.w,'動x',dx,'動y',dy,'翻面',g.flip)})}
 console.log(errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
