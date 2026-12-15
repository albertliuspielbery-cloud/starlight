const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54}),v2:{gateTour:1,parkSeen:{}}});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 console.log(await ev(`(()=>{const B='V91 Q40 94 44 94';const o={};
  ['cat49','peacock45','bearcop47'].forEach(k=>{const s=G25BODY[k]('stand'),w=G25BODY[k]('wave');o[k]={r27:/r27/.test(s)&&/r27/.test(w),biped:s.includes(B)||w.includes(B),mineEq:s.includes(ROUND27.mine(k,'stand').slice(60,200))}});
  [45,47,49,50].forEach(c=>{const d=__v25.D(c);const p=String(G25PC[c]());o['pc'+c]={who:d.who,r27:/r27/.test(p),biped:p.includes(B)}});
  o.an={cat49:/r27/.test(String(AN.cat49&&(AN.cat49.svg?AN.cat49.svg():AN.cat49)))};
  return JSON.stringify(o)})()`));
 // 明信片盒大圖：塞幾張回信
 await ev(`(()=>{V2.g25=V2.g25||{};V2.g25.box=[45,49,50].map(c=>({ch:c,r:{s:[],k:[]},d:'2026-12-4'}));save2&&save2()})()`);
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));
 await b.close()})();
