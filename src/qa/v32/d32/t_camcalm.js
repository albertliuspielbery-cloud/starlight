// 減少動態：旅行拍照也能玩（朋友停在動作中間，照片拍得到）
const L=require('../../s7/lib.js');const path=require('path');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],vp:{width:1180,height:820},save:L.save40('princess',{chDone:40,progs:Array(40).fill(10)}),v2:{cam32:{lv:2}},errs});
 await page.emulateMedia({reducedMotion:'reduce'});await page.evaluate(()=>{__ev("S.lite=true");document.body.classList.add('lite');__ev("S.from='park';go('cam32')")});await page.waitForTimeout(1000);
 const run=await page.evaluate(()=>document.querySelector('.cm32st.op').click());await page.waitForFunction(()=>__cam32.G()&&__cam32.G().q&&!__cam32.G().busy,null,{timeout:15000});await page.waitForTimeout(1500);
 console.log('動畫數',await page.evaluate(()=>document.querySelector('.cmfr').getAnimations({subtree:true}).filter(a=>a.playState==='running').length));await page.screenshot({path:path.join(__dirname,'cm_calm.jpg'),type:'jpeg',quality:80});
 for(let n=0;n<3;n++){await page.waitForFunction(n=>{const G=__cam32.G();return G&&G.qi>=n&&!G.busy},n,{timeout:12000});for(let z=0;z<24;z++){const ok=await page.evaluate(()=>{const G=__cam32.G(),d=G.dbg,t=d.targets();d.aim(t);return d.look(d.frame()).q});if(ok)break;await page.waitForTimeout(400)}await page.click('#cmshut');await page.waitForTimeout(1500)}
 await page.waitForFunction(()=>__cam32.G().q==='all'&&!__cam32.G().busy,null,{timeout:9000});await page.waitForTimeout(400);await page.click('#cmshut');await page.waitForSelector('.cm32deco',{timeout:9000});console.log('照片',await page.evaluate(()=>document.querySelectorAll('.cmth').length));
 console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))));await b.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
