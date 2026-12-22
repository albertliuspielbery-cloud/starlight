const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,voice:true,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`JSON.stringify(['牙刷髮夾，要用15顆寶石換嗎？','星星眼罩，要用15顆寶石換嗎？','牙刷徽章，要用15顆寶石換嗎？','要用15顆寶石換嗎？'].map(t=>{const u=voiceT(heroT(t));return [u,voSents(u),voSents(u).map(x=>voResolve(x))]}))`));
await b.close()})();
