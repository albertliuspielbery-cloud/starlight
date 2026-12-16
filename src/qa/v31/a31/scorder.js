// 場景升級：霧、柔光、光束都在角色後面（角色顏色不會變淡）；打光遮罩沒有用到角色（A31）
// KS 沒設：SCN31.CFG 裡全部（第九、十、十一季），CHBG 沒有的用 BG61
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const [SW,SH]=(process.env.SZ||'800x400').split('x').map(Number);
console.log(await ev(`(()=>{SCN31.mark=1;SCN31.clear();const out=[];let bad=0;const KS0=${JSON.stringify((process.env.KS||'').split(',').filter(Boolean))};const KS=KS0.length?KS0:Object.keys(SCN31.CFG);for(const k of KS){const fn=(typeof CHBG!=='undefined'&&CHBG[k])||(window.BG61||{})[k]||(window.BG56||{})[k]||(window.BG51||{})[k];if(!fn){out.push(k+' 沒有這張');continue}const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;width:${SW}px;height:${SH}px';d.innerHTML='<svg viewBox="0 0 ${SW} ${SH}" width="${SW}" height="${SH}">'+fn(${SW},${SH})+'</svg>';document.body.appendChild(d);
 const sv=d.firstChild;const kids=[...sv.children];let lastFx=-1,firstAct=-1;kids.forEach((e,i)=>{if(e.matches('[data-s31]')||e.querySelector('[data-s31]'))lastFx=Math.max(lastFx,i)});
 // 角色：有 class（眨眼、走路…）而且不是整片的
 for(let i=0;i<kids.length;i++){const e=kids[i];if(e.matches('[data-s31]'))continue;if(/blink|a30x(wk|bf)|walk/i.test(e.getAttribute('class')||'')||e.querySelector('[class*="link"],[class*="a30xwk"],[class*="walk"]')){const r=e.getBoundingClientRect();if(r.width<${SW}*.5){firstAct=i;break}}}
 const masks=[...sv.querySelectorAll('mask use')].map(u=>sv.querySelector(u.getAttribute('href'))).filter(Boolean);const mAct=masks.filter(e=>e.getAttribute('class')||e.querySelector('[class]')).length;
 const ok=(firstAct<0||lastFx<firstAct)&&!mAct;if(!ok)bad++;out.push(k+(ok?' ok':' 注意 lastFx='+lastFx+' firstActor='+firstAct+' maskActors='+mAct));d.remove()}SCN31.mark=0;SCN31.clear();return 'bad='+bad+' || '+out.join(' || ')})()`));
await b.close()})();
