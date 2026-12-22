// A32 第一階段：第十二季有沒有接上、資料裡用到的圖示 ICONART 有沒有（2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log('init',await ev(`JSON.stringify({s12:window.__s12&&(window.__s12.off?'off':'on'),n:CHAPTERS.length,W:WORLD.length,arc:ARCS[ARCS.length-1].t,st:STAGES.map(s=>s[0]).slice(-2),err:window.__s12err||window.__s12terr||'',types:['ear32','body32','cvc32','hand32','sub32','cmp32','quest32'].map(t=>t+':'+typeof BUILD[t]).join(' '),art:window.__s12art&&__s12art().missing,g22:G22.ITEMS.filter(x=>x.game==='dent32').length})`));
console.log('icons',await ev(`(()=>{const out=new Set();const re=/^(?:[\\u2190-\\u2BFF\\u3297\\u3299\\u00A9\\u00AE]|[\\uD83C-\\uDBFF][\\uDC00-\\uDFFF]|\\d\\uFE0F)/;
 const walk=v=>{if(typeof v==='string'){if(v.length<=8&&re.test(v))out.add(v)}else if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')Object.values(v).forEach(walk)};walk(window.__s12data);
 const all=[...out];const miss=all.filter(e=>{try{return !ICONART[e]}catch(x){return true}});return JSON.stringify({n:all.length,miss})})()`));
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
