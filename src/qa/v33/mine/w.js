const L=require('../../s7/lib.js');const R='/home/claude/w/s7/qa/v33/mine/';
(async()=>{const b=await L.chromium.launch();for(const [vn,w,h] of [['p',402,874],['i',1180,820]]){
 const cd=52,ch=52,pg=4;const progs=Array(75).fill(0).map((_,i)=>i<cd?10:i===ch?pg:0);const stars={};for(let i=0;i<cd;i++)for(let l=0;l<10;l++)stars[i+'-'+l]=(i+l)%7?3:2;
 const {ctx,page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs:[],vp:{width:w,height:h},save:L.save40('princess',{chDone:cd,ch,progs,stars,wallet:300,liteUser:true,name:'小美'}),v2:{gateTour:1,festAutoOff:true,seenWorld:1}});
 if(vn==='p'){const s=await ctx.newCDPSession(page);await s.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:62,topMax:62,bottom:34,bottomMax:34}})}
 const ev=x=>page.evaluate(x=>__ev(x),x),W=t=>page.waitForTimeout(t);await W(1200);
 const clr=()=>ev(`document.querySelectorAll('.overlay,.toast').forEach(o=>o.remove());0`);
 await clr();await ev(`(()=>{hush();going=false;go('world')})()`);await W(2300);await clr();
 await page.addStyleTag({content:'.overlay,.toast{display:none!important}'});const top=async a=>{await ev(`(()=>{const b=document.querySelector('.wbody'),x=b.querySelector('.arc[data-a="${a}"]');b.scrollTop+=x.getBoundingClientRect().top-b.getBoundingClientRect().top})()`);await W(1300);await page.screenshot({path:R+`w_${vn}_${a}.jpg`,type:'jpeg',quality:88})};
 for(const a of (vn==='p'?[0,1,3,6,7,8,10]:[0,10]))await top(a);
 if(vn==='p'){await clr();await ev(`(()=>{hush();going=false;S.from='park';show('dex')})()`);await W(1800);await clr();await page.screenshot({path:R+'dex0.jpg',type:'jpeg',quality:88});const t=await page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(b=>/寶物/.test(b.textContent));if(x)x.click();return !!x});await W(1500);await page.screenshot({path:R+'dex1.jpg',type:'jpeg',quality:88});console.log('dex',t)}
 await ctx.close()}await b.close()})();
