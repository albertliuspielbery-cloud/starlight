const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.argv[2]||'princess';
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],save:L.save40(hero,{chDone:59,ch:55,progs:Array(59).fill(10).concat([0])}),errs});
 const r=await page.evaluate(()=>__ev(`(()=>{const out={};try{for(const c of [55,56,57,58,59]){const p=plan(c);out[c]=(p.segs||[]).map(s=>s.at+':'+(s.pages||[]).map(x=>(x.t||'').slice(0,14)+(x.__s30?'*':'')).join('|'))}}catch(e){out.err=String(e)}return out})()`));
 console.log(JSON.stringify(r,null,1));console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed/.test(e)).slice(0,5)));await b.close()})();
