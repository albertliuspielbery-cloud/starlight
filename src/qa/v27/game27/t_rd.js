const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
 const r=await page.evaluate(()=>__ev(`(()=>{const R=window.RD41;const base={wall:'pink',bed:'basic',rug:'round',lamp:'desk',curtain:'pink',slot:'afternoon'};const o=k=>R.room(Object.assign({},base,k));
  return {a:o({}),cl:o({curtain:'lace'}),cs:o({curtain:'star'}),rn:o({rug:'s26none'}),lx:o({lamp:'zzz'}),lm:o({lamp:'moon'}),bx:o({bed:'zzz'}),wx:o({wall:'zzz'})}})()`));
 fs.writeFileSync('rd.json',JSON.stringify(r));await b.close()})();
