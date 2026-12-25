// 7.3.0（8980）和 7.3.1（8982）同畫面截圖：亂數固定、動畫定格
const L=require('../shots33/lib');const E=process.env;const dev=E.DEV||'iphone',tag=E.TAG;const lite=+E.LITE||0;
(async()=>{const b=await L.chromium.launch();const p=await L.open(b,{dev,save:L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75,lite:!!lite}),scale:1,v2:{festAutoOff:true}});
 if(E.LAND)await p.setViewportSize({width:956,height:440});
 await p.evaluate(()=>{window.__seed=()=>{let s=7;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}}});
 const S1=(E.SCR||'title,world,park,home29,room,wardrobe,cbook,play33,chef5,tower33,maze33,story19,pethouse,coloring,puzzle9,album,storyhouse,living31,bath24,study31,postgame,cashier,rocket26,visit25,band33,boat33,cookie34,dex,chapters').split(',');
 const act=S1.map(s=>[s,`go('${s}')`]).concat([[1,2],[8,4],[17,1],[23,6],[36,3],[44,7],[53,5],[60,2],[66,3],[72,1],[75,6]].map(([c,l])=>[`c${c}_${l}`,`(setCh(${c-1}),S.prog=${l},S.level=${l},go('stage'))`])).concat([['hub',"(go('title'),setTimeout(()=>homeHub(),900))"],['worldmid',"(go('world'),setTimeout(()=>{const w=document.querySelectorAll('.wnode')[30];w&&w.scrollIntoView({block:'center'})},1200))"],['worldtop',"(go('world'),setTimeout(()=>{const w=document.querySelectorAll('.wnode')[0];w&&w.scrollIntoView({block:'center'})},1200))"],['pp',"(go('title'),setTimeout(()=>parentPanel(),900))"]]);
 for(const [n,c] of act){try{await L.clean(p);await p.evaluate(()=>__seed());await L.ev(p,`(()=>{hush();going=false;S.from='park';try{${c}}catch(e){console.log('x',e)}})()`);await p.waitForTimeout(2600);
  await p.evaluate(()=>{document.getAnimations().forEach(a=>{try{a.pause();const t=a.effect.getComputedTiming();a.currentTime=(t.iterations===Infinity)?0:Math.min(t.endTime,1e6)}catch(e){}});document.querySelectorAll('svg').forEach(s=>{try{s.pauseAnimations();s.setCurrentTime(0)}catch(e){}})});
  await p.waitForTimeout(250);await p.screenshot({path:`${E.OUT}/${tag}_${n}.png`,timeout:30000})}catch(e){console.log(n,String(e).slice(0,120))}}
 console.log(tag,'errs',p.errs.slice(0,3));await b.close()})()
