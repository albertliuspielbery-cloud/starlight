const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
const keys=JSON.parse(fs.readFileSync('dump.json')).ch.map(c=>c.bg).concat(['sky51','garden','p24beach','sky51rise','river53lake','party34','museum45','farm','festival19','sports','taiwan','world13']);
const r=await page.evaluate(async(keys)=>{const out={};for(const k of keys){try{const s=__ev(`CHBG[${JSON.stringify(k)}]?CHBG[${JSON.stringify(k)}](800,400):''`);if(!s){out[k]=-1;continue}
 const svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="100" viewBox="0 0 800 400">'+s+'</svg>';
 const u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));const im=new Image();await new Promise(r=>{im.onload=r;im.onerror=r;im.src=u});
 const c=document.createElement('canvas');c.width=200;c.height=100;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,200,100).data;let t=0;for(let i=0;i<d.length;i+=4)t+=.299*d[i]+.587*d[i+1]+.114*d[i+2];out[k]=Math.round(t/(d.length/4))}catch(e){out[k]='err '+e.message}}return out},keys);
console.log(JSON.stringify(r));await b.close()})();
