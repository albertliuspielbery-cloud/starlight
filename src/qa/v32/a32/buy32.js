// 主對話 12/22：真的點換裝間、房間的第十二季商品，看畫面寫什麼、念什麼（VOICE 開著記 say）（A32）
const L=require('../../s7/lib.js');const fs=require('fs');
const KEYS=[];for(const f of fs.readdirSync('../../../lines').filter(f=>/_keys\.tsv$/.test(f)))fs.readFileSync('../../../lines/'+f,'utf8').split('\n').forEach(l=>{const c=l.split('\t');if(c[1])KEYS.push(c[1])});
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',hero:process.env.HERO||'princess',owned:['full'],errs,voice:true,save:L.save40(process.env.HERO||'princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:Number(process.env.WALLET||100),sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const shot=n=>page.screenshot({path:`shots/buy32_${n}.jpg`,type:'jpeg',quality:74});
await ev(`window.__said32=[];const _s=say;say=function(p,o){try{(Array.isArray(p)?p:[p]).forEach(x=>{if(typeof x==='string')__said32.push(x)})}catch(e){}return _s.apply(this,arguments)};V2.big31=Object.assign(V2.big31||{},{n:Number(${JSON.stringify(process.env.BIG||'3')})});save2()`);
const dump=async tag=>{const r=await ev(`JSON.stringify({said:__said32.splice(0),ov:[...document.querySelectorAll('.overlay .card')].map(c=>c.textContent.replace(/\\s+/g,' ').trim().slice(0,120))})`);console.log(tag,r)};
// 換裝間
await ev(`hush();go('wardrobe')`);await W(1500);
console.log('wardrobe tabs',await ev(`[...document.querySelectorAll('[data-slot],[data-tab],.wtab,.tab')].slice(0,14).map(x=>(x.dataset.slot||x.dataset.tab||'')+':'+x.textContent.trim().slice(0,6)).join(' | ')`));
const BOY=process.env.HERO==='prince';
for(const id of BOY?['b_dcoat32','b_run32']:['dcoat32','run32']){
 const found=await ev(`(()=>{const c=document.querySelector('[data-id="${id}"],[data-k="${id}"],[data-v="${id}"]');if(!c)return 'none';c.scrollIntoView();c.click();return c.className})()`);
 console.log(id,'tile',found);await W(1200);await dump(id+' 點了');await shot(id+'_ask');
 const yes=await ev(`(()=>{const y=[...document.querySelectorAll('.overlay .card button')].find(b=>/換/.test(b.textContent));if(y){y.click();return y.textContent}return ''})()`);await W(1500);await dump(id+' 按'+yes);await shot(id+'_yay');
 await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await W(300)}
for(const id of [BOY?'b_badge32':'clip32','mask32']){
 let found='none';for(const tb of await ev(`[...document.querySelectorAll('.tab,[data-slot]')].map((x,i)=>i)`)){found=await ev(`(()=>{const c=document.querySelector('.opt[data-id="${id}"]');if(!c)return 'none';c.scrollIntoView();c.click();return 'ok'})()`);if(found==='ok')break;await ev(`(()=>{const t=[...document.querySelectorAll('.tab,[data-slot]')][${tb}];if(t)t.click()})()`);await W(400)}
 await W(1000);await dump(id+' 點了('+found+')');const yes=await ev(`(()=>{const y=[...document.querySelectorAll('.overlay .card button')].find(b=>/換/.test(b.textContent));if(y){y.click();return y.textContent}return ''})()`);await W(1400);await dump(id+' 按'+yes);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await W(300)}
// 房間
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('room')`);await W(2600);await dump('進房間');await shot('room_new');
await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
console.log('room slots',await ev(`[...document.querySelectorAll('.rtab,[data-sel],[data-cat]')].slice(0,20).map(x=>(x.dataset.sel||x.dataset.cat||'')+':'+x.textContent.trim().slice(0,6)).join(' | ')`));
await ev(`SCREENS.room('h32')`);await W(1200);
console.log('h32 opts',await ev(`[...document.querySelectorAll('.ropt')].map(b=>b.dataset.v+':'+b.textContent.replace(/\\s+/g,'')).join(' | ')`));
for(const id of ['pillow32','guess32']){
 const f=await ev(`(()=>{const c=document.querySelector('.ropt[data-v="${id}"]');if(!c)return 'none';c.click();return 'ok'})()`);await W(1200);await dump(id+' 點了('+f+')');await shot(id+'_ask');
 const yes=await ev(`(()=>{const y=[...document.querySelectorAll('.overlay .card button')].find(b=>/換/.test(b.textContent));if(y){y.click();return y.textContent}return ''})()`);await W(1500);await dump(id+' 按'+yes);
 await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await W(300)}
for(const [scr,id] of [['bath24','brushrack32'],['bath24','sand32'],['farm','carrot32'],['pethouse','euca32']]){
 await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('${scr}')`);await W(1800);
 const f=await ev(`(()=>{const c=document.querySelector('.h32tile[data-id32="${id}"]');if(!c)return 'none:'+[...document.querySelectorAll('.h32tile')].map(x=>x.dataset.id32).join(',');c.click();return 'ok '+c.textContent.replace(/\\s+/g,'')})()`);await W(1200);await dump(id+' 點了('+f+')');
 const yes=await ev(`(()=>{const y=[...document.querySelectorAll('.overlay .card button')].find(b=>/換/.test(b.textContent));if(y){y.click();return y.textContent}return ''})()`);await W(1400);await dump(id+' 按'+yes);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await W(300)}
// 健康角落 body32 的鎖（身高尺、小夜燈）
await ev(`SCREENS.room('body32')`);await W(1000);console.log('body32 opts',await ev(`[...document.querySelectorAll('.ropt')].map(b=>b.dataset.v+':'+b.textContent.replace(/\\s+/g,'')).join(' | ')`));
console.log('wallet',await ev(`S.wallet+' big '+BIG31.n()`));
const D=await L.voiceDump(page);console.log('voiceDump said',D.said.length);
const res=await page.evaluate(([keys,said])=>__ev(`(()=>{const ex=new Set(${JSON.stringify(keys)});const o=VO.idx;VO.idx=new Proxy(o,{get(t,k){return t[k]||(typeof k==='string'&&ex.has(k)?[0]:undefined)}});const out=[];
 try{${JSON.stringify(said)}.forEach(s=>{if(s.ok)return;let t=s.t.replace(/\\(slow\\d\\)$/,'');let ok;
  if(/^EN:/.test(t))ok=false;else{const u=voiceT(heroT(t));ok=ex.has('z|'+u)||ex.has('z|'+voCk(u))||voSents(u).every(x=>voResolve(x).every(g=>typeof g==='string'))}
  out.push((ok?'待錄 ':'沒有台詞 ')+s.t)})}finally{VO.idx=o}return out})()`),[KEYS,D.said]);
console.log([...new Set(res)].join('\n'));
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
