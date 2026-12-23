// C33：列出 CHBG 沒設定升級的場景、倒出每張的 SVG 字串（三種大小）
const L=require('/home/claude/w/s7_c32/qa/s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);
const info=JSON.parse(await ev(`(()=>{const all=Object.keys(CHBG);const no=all.filter(k=>!SCN31.CFG[k]);const o={};['BG21','BG26','BG31','BG36','BG41','BG46','BG51','BG56','BG61','BG66','RD40BG','SCN5'].forEach(n=>{const x=window[n];if(x)o[n]=Object.keys(x).filter(k=>typeof x[k]==='function'&&!SCN31.CFG[k]&&!CHBG[k])});const main=CHAPTERS.map(c=>c.bg);return JSON.stringify({all:all.length,no,o,main,cfg:Object.keys(SCN31.CFG)})})()`));
console.log(info.all,'沒設定',info.no.length,info.no.join(' '));console.log(JSON.stringify(info.o));
const KS=(process.env.KS||'').split(',');
for(const [W,H] of [[800,400],[1088,744],[358,771]]){for(const k of KS){const s=await ev(`(()=>{const o=SCN31.on;SCN31.on=false;try{return C32SCN.flat(CHBG['${k}'](${W},${H}))}catch(e){return 'ERR '+e.message}finally{SCN31.on=o}})()`);fs.writeFileSync(`raw/${k}_${W}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}">${s}</svg>`)}
 for(const k of []){const s=await ev(`(()=>{const o=SCN31.on;SCN31.on=false;try{return C32SCN.flat(RD40BG['${k}'](${W},${H}))}finally{SCN31.on=o}})()`);fs.writeFileSync(`raw/${k}_${W}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}">${s}</svg>`)}}
console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,3)));await b.close()})();
