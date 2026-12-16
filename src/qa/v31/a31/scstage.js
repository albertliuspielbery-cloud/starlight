// 場景升級：闖關畫面背景上面疊了哪些層（A31）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`hush();setCh(56);S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`);await page.waitForTimeout(1500);
console.log(await ev(`(()=>{const st=document.querySelector('.stage');const out=[];const d=st.querySelector(':scope>.rd40sbg');out.push('sbg cls='+d.className+' op='+getComputedStyle(d).opacity+' filt='+getComputedStyle(d).filter);const i=d.querySelector('i');out.push('i bg='+getComputedStyle(i).backgroundImage.slice(0,120)+' op='+getComputedStyle(i).opacity);
 [...st.children].forEach(c=>{const cs=getComputedStyle(c);out.push(c.tagName+'.'+c.className+' z='+cs.zIndex+' bg='+cs.backgroundImage.slice(0,80)+' bgc='+cs.backgroundColor+' op='+cs.opacity)});
 const sv=d.querySelector('svg');out.push('svg op='+getComputedStyle(sv).opacity+' filt='+getComputedStyle(sv).filter);out.push('stage bg='+getComputedStyle(st).backgroundImage.slice(0,100)+' '+getComputedStyle(st).backgroundColor);
 const a=getComputedStyle(st,'::before'),b=getComputedStyle(st,'::after');out.push('before '+a.content+' '+a.backgroundImage.slice(0,100)+' op='+a.opacity);out.push('after '+b.content+' '+b.backgroundImage.slice(0,100)+' op='+b.opacity);
 const d2=getComputedStyle(d,'::after');out.push('sbg::after '+d2.content+' '+d2.backgroundImage.slice(0,100));return out.join(' || ')})()`));
await b.close()})();
