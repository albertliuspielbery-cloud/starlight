// C32：每章場景大圖（照遊戲闖關畫面的整條流程畫，沒有題目和答案卡）：CHS=1,2… 或 KS=key；SZ、CW、OUT、ON=0；STG=1 用闖關時的框景位置；LOG=1 印小東西放在哪、為什麼沒放
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const logs=[];const [SW,SH]=(process.env.SZ||'1088x744').split('x').map(Number);const OUT=process.env.OUT||'big';fs.mkdirSync(OUT,{recursive:true});
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
page.on('console',m=>{if(/c32|n32d|scn31/.test(m.text()))logs.push(m.text())});
const ev=s=>page.evaluate(s=>__ev(s),s);const cw=+(process.env.CW||SW),ch=Math.round(cw*SH/SW);await page.setViewportSize({width:Math.max(cw,SW),height:Math.max(ch,SH)});await page.waitForTimeout(400);
const CHS=(process.env.CHS||Array.from({length:50},(_,i)=>i+1).join(',')).split(',').map(Number);const out=[];
for(const c of CHS){const r=await ev(`(()=>{SCN31.on=${process.env.ON!=='0'};SCN31.veil=SCN31.on;C32SCN.band0=${process.env.STG!=='1'};document.querySelectorAll('#c32big').forEach(e=>e.remove());const o=[S.ch,S.screen];const d=document.createElement('div');d.id='c32big';d.className='stage';d.style.cssText='position:fixed!important;left:0;top:0;right:auto;bottom:auto;margin:0;padding:0;border:0;border-radius:0;width:${SW}px;height:${SH}px;max-width:none;max-height:none;min-height:0;z-index:999999;background:#000;display:block';document.body.appendChild(d);let e='';
 try{S.ch=${c-1};S.screen='stage';RD40BG.stageBackdrop(d,CHAPTERS[${c-1}].bg)}catch(x){e='ERR '+x.message}finally{S.ch=o[0];S.screen=o[1];C32SCN.band0=false}
 const i=d.querySelector('i');if(i&&${process.env.VEIL!=='1'})i.remove();const A=window.A27BG&&A27BG[${c}];const k=A?'d27_${c}':CHAPTERS[${c-1}].bg;const g=(C32SCN.log||{})[k+'|${SW}x${SH}']||[];return e+'${c} '+k+': '+g.map(x=>x[1]==='ok'||/框景/.test(x[1])?'':x.join('/')).filter(Boolean).join('  ')})()`);out.push(r);
 if(process.env.SVG)fs.writeFileSync(`${OUT}/c${c}.svg`,await page.evaluate(()=>{const s=document.querySelector('#c32big svg');return s?new XMLSerializer().serializeToString(s):''}));
 await page.waitForTimeout(200);await page.screenshot({path:`${OUT}/c${c}.jpg`,type:'jpeg',quality:84,clip:{x:0,y:0,width:SW,height:SH}})}
if(process.env.LOG==='1')console.log(out.filter(x=>!/: $/.test(x)).join('\n'));console.log('LOGS',JSON.stringify([...new Set(logs)].slice(0,6)),'ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
