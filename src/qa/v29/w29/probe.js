const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page,errs}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
const r=await page.evaluate(()=>__ev(`(()=>{const o={};
 o.s4=__s4Learned();o.s5=__s5Learned();o.s6=__s6Learned();
 o.d7=window.__s7&&__s7.CH7.map(c=>c+':'+__s7.D7[c].learn);o.d8=window.__s8&&__s8.CH8.map(c=>c+':'+__s8.D8[c].learn);
 o.d9=window.__s9data&&Object.entries(__s9data.S9D).map(([c,d])=>c+':'+d.learn);
 o.chars=__WR.chars.join('');o.wfree=String(BUILD.wfree).slice(0,300);o.pt=PTOPICS.filter(t=>/write/.test(t[0])).map(t=>t[0]);
 return JSON.stringify(o)})()`));
console.log(r);console.log(errs.slice(0,5));await b.close()})();
