// C32：拆層前後畫出來要一樣（KS，SZ）→ 每張存兩張圖，python 比
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const [SW,SH]=(process.env.SZ||'1088x744').split('x').map(Number);
const {page}=await L.open(b,{vp:{width:SW,height:SH},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);
for(const k of (process.env.KS||'d27_1').split(',')){for(const m of ['orig','flat']){
 const info=await ev(`(()=>{document.querySelectorAll('#fc').forEach(e=>e.remove());const O=/^d27_/.test('${k}')?RD40BG:CHBG;let f=O['${k}'];while(f&&f.__orig)f=f.__orig;const o=f.__c32o||f;const raw=o(${SW},${SH});const s='${m}'==='flat'?C32SCN.flat(raw):raw;
  const d=document.createElement('div');d.id='fc';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#000';d.innerHTML='<svg viewBox="0 0 ${SW} ${SH}" width="${SW}" height="${SH}" style="display:block">'+s.replace(/class="[^"]*"/g,'')+'</svg>';document.body.appendChild(d);return raw.length+'→'+s.length})()`);
 await page.waitForTimeout(300);await page.screenshot({path:`/tmp/fc_${k}_${m}.png`});console.log(k,m,info)}}
console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
