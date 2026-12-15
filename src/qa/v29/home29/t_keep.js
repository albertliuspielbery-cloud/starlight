const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const {page,errs}=await L.open(b,{ver:'app',owned:['full']});
const r=await page.evaluate(()=>{const K=window.KEEP29;if(!K)return 'none';
 const a=K.add('fossil','t1',{name:'測試',svg:'<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="red"/></svg>'});
 return [a,K.add('fossil','t1',{name:'x'}),K.has('fossil','t1'),JSON.stringify(K.list('fossil')),JSON.parse(localStorage.getItem('pp4v2')).keep29?'saved':'nosave'].join(' | ')});
console.log(r,errs.slice(0,3));await b.close()})();
