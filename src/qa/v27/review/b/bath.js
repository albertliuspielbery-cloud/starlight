// 浴室主角臉截圖（2026-12-04 星光工作室）node bath.js hero WxH [OFF=1]
const L=require('../../../s7/lib');
const HERO=process.argv[2]||'princess',VP=(process.argv[3]||'1180x820').split('x').map(Number),PFX=process.env.OFF?'b':'a';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40(HERO,{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',hero:HERO,owned:['full'],errs,save:sv,v2:{s3pw:1,gateTour:1},vp:{width:VP[0],height:VP[1]}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 if(process.env.OFF)await ev(`window.N27J.off=1`);
 await ev(`(()=>{S.rest=0;try{TM.since=0;TM.restUntil=0;V2.dayLimit=0}catch(e){}})()`);
 const shot=async n=>{await page.waitForTimeout(900);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await page.screenshot({path:__dirname+`/${PFX}_${HERO}_${VP[0]}_${n}.jpg`,type:'jpeg',quality:78})};
 const open=async()=>{await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('bath24')})()`);await page.waitForSelector('#bt24go',{timeout:15000});await page.waitForTimeout(700)};
 const flow=async(k,n)=>{await open();await ev(`(()=>{if('${k}'==='hair')document.querySelector('#bt24opts .bt24opt[data-k="brush"]').click();const b=document.querySelector('#bt24opts .bt24opt[data-k="${k}"]');b.click();document.querySelector('#bt24go').click()})()`);await page.waitForTimeout(1600);await shot(n)};
 await open();await shot('0menu');
 await flow('brush','1brush');await flow('bath','2bath');await flow('wash','4wash');await flow('bed','5bed');await flow('hair','6hair');
 // 後面的步驟：直接畫同一個舞台
 const inj=async(js,n)=>{await ev(`(()=>{const A=__BT24.art;const st=document.getElementById('bt24stage');st.innerHTML='<svg class="bt24svg" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">'+(${js})+'</svg>';try{N27J.fix(st)}catch(e){}})()`);await shot(n)};
 await flow('bath','2bath');
 await inj(`A.sceneTub({hero:Object.assign(A.heroLook(),{wet:1,foam:3,eyes:'closed',mouth:'smile'}),foam:1})`,'2tubfoam');
 await inj(`A.sceneTub({hero:Object.assign(A.heroLook(),{wet:1,eyes:'happy',mouth:'open'}),foam:1})`,'2tubwet');
 await inj(`A.sceneBust({wear:'towel',c:'#AEE8FF',wet:1,eyes:'open',mouth:'smile'})`,'3towel');
 await inj(`A.sceneBust({wear:'robe',c:'#FFC0DA',fluffy:1,eyes:'happy',mouth:'open',hand:{x:120,y:150,k:'dryer'}})`,'3dryer');
 await inj(`A.sceneBust({wear:'pj',c:A.heroLook().boy?'#9FC8FF':'#FFC0DA',eyes:'closed',mouth:'smile',night:true})`,'5pj');
 console.log(HERO,VP.join('x'),'errs',errs.filter(e=>!/promo|Failed to load/.test(e)));await b.close()})();
