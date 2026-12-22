// 3.2 主對話：第十二季沒接到的地方（小客人排到 70、徽章 70、獎狀牆 9 個、第二輪明信片、關於頁）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page:p}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1180,height:820},voice:true,save:Object.assign(L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),name:'小美'}),{liteUser:true})});
 await p.waitForTimeout(2500);
 const r=await p.evaluate(()=>__ev(`(()=>{const o={};o.n=CHAPTERS.length;o.done=S.chDone;o.ver=APP_VERSION;
  const v={day:'x',ch:65,round:1,r2:0};const q=__v31q.next(v,70,'2026-12-23');o.next=q;o.q=v.q31&&v.q31.slice(0,6);
  o.g=[66,67,68,69,70].map(c=>{const d=__v25data.ch[c];return d&&d.name});
  o.r2=[66,67,68,69,70].map(c=>(__v31r2.ch[c]||[]).length);
  o.tr=[66,70].map(c=>__s11data.TR31['TR31_c'+c]);o.bad=TR31.badge(66).length>500;
  return o})()`));
 console.log(JSON.stringify(r));
 await p.evaluate(()=>__ev(`go('living31')`));await p.waitForTimeout(1500);
 console.log('cert',await p.evaluate(()=>{const e=document.querySelector('.l31cert');return e.className+' n='+e.children.length+' '+[...e.children].map(x=>{const r=x.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)+(x.querySelector('svg')&&x.querySelector('svg').childNodes.length?'':'空')}).join(',')}));
 await p.screenshot({path:'qa/v32/m32/living.jpg',type:'jpeg',quality:70});
 await p.evaluate(()=>__ev(`go('dex','tre')`));await p.waitForTimeout(1200);
 console.log('dex',await p.evaluate(()=>document.querySelectorAll('.tr31r .titem').length));
 console.log('errs',errs.filter(e=>!/promo|403|net::/.test(e)));await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
