// C33：金框換畫、大結局（含直放）、關掉升級（SCN31.on=false）、800×450／500、省電版
const L=require('/home/claude/w/s7_c32/qa/s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const OUT='extra';fs.mkdirSync(OUT,{recursive:true});
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),liteUser:true,lite:false})});const ev=s=>page.evaluate(s=>__ev(s),s);
const shot=async(expr,W,H,name)=>{const cw=W>=H?1000:420;await page.setViewportSize({width:cw,height:Math.round(cw*H/W)});const n=await ev(`(()=>{document.querySelectorAll('#c33v').forEach(e=>e.remove());let s='';try{s=${expr}}catch(x){return 'ERR '+x.message}const d=document.createElement('div');d.id='c33v';d.style.cssText='position:fixed;inset:0;z-index:999999;background:#000';d.innerHTML='<svg viewBox="0 0 ${W} ${H}" style="display:block;width:100%;height:100%">'+s+'</svg>';document.body.appendChild(d);return s.length})()`);await page.waitForTimeout(150);await page.screenshot({path:`${OUT}/${name}.jpg`,type:'jpeg',quality:84});return n};
// 1 金框換畫
console.log('painted',await ev(`(()=>{const i=PICS.findIndex(p=>p&&p.r&&p.r.length>3);S.colors=S.colors||{};S.colors[i]={};PICS[i].r.forEach((r,k)=>{S.colors[i][k]=['#FF3355','#22BB66','#3377FF','#FFCC11'][k%4]});return i+' mypic='+ST26.myPic()})()`));
for(const k of ['home41','museum45','museum45kids','museum45sculpt','museum45lobby','museum45out']){const r=await ev(`(()=>{const s=CHBG['${k}'](800,400);const n=(s.match(/class="cr"/g)||[]).length;const raw=(s.match(/#FF3355/gi)||[]).length;return n+' 塊（她的顏色原樣 '+raw+'）'})()`);console.log('金框',k,r);await shot(`CHBG['${k}'](800,400)`,800,400,'art_'+k)}
await ev('S.colors={};SCN31.clear()');
// 2 大結局
for(const [W,H] of [[1180,500],[1088,744],[844,400],[358,771],[390,400]]){console.log('fin',W,H,await shot(`BG41.fin45(${W},${H})`,W,H,`fin45_${W}x${H}`),await shot(`BG46.fin50(${W},${H})`,W,H,`fin50_${W}x${H}`))}
// 3 其他比例
for(const k of ['home41','library42kids','clinic43out','museum45kids','fire46out','police47out','pool48out','park49bridge','home50a','castle','camp40night'])for(const [W,H] of [[800,450],[800,500]]){const n=await ev(`CHBG['${k}']?1:0`);if(n)await shot(`CHBG['${k}'](${W},${H})`,W,H,`r_${k}_${H}`)}
// 4 關掉
console.log('off',await ev(`(()=>{SCN31.on=false;const bad=[];Object.keys(C33SCN.D).forEach(k=>{const f=(/^d27_/.test(k)?RD40BG:CHBG)[k]||(window.BG41||{})[k]||(window.BG46||{})[k];try{const s=f(800,400);if(!s||s.length<200||/data-s31|§/.test(s))bad.push(k)}catch(e){bad.push(k+e.message)}});SCN31.on=true;return 'bad='+bad.join(',')})()`));
// 5 不合法數字、重複 id
console.log('nan',await ev(`(()=>{const bad=[];const dup=[];[[800,400],[1088,744],[358,771]].forEach(([W,H])=>Object.keys(C33SCN.D).forEach(k=>{const f=(/^d27_/.test(k)?RD40BG:CHBG)[k]||(window.BG41||{})[k]||(window.BG46||{})[k];const s=f(W,H);const m=s.match(/[^"]{0,30}(NaN|undefined)[^"]{0,20}/);if(m)bad.push(k+W+':'+m[0]);const ids=(s.match(/ id="[^"]+"/g)||[]);const u=new Set(ids);if(u.size!==ids.length)dup.push(k+W+':'+(ids.length-u.size))}));return 'bad='+bad.slice(0,8).join(' | ')+' dup='+dup.slice(0,12).join(' ')})()`));
console.log('miss',await ev('JSON.stringify(C33SCN.miss||[])'),'ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
