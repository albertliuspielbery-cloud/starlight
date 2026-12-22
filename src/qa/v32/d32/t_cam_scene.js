// 各種地方的樣子：node t_cam_scene.js ipad 1,6,7,…  每章換一種小驚喜
const L=require('../../s7/lib.js');const path=require('path');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390}};
(async()=>{const b=await L.chromium.launch();const errs=[];const w=process.argv[2]||'ipad';const C=(process.argv[3]||'1,6,7,8,10,20,30,36,42,48,60,63').split(',').map(Number);
 const o={};C.forEach(c=>o[c]=1);
 const {page}=await L.open(b,{ver:'app',owned:['full'],vp:VP[w],save:L.save40('princess',{chDone:70,progs:Array(70).fill(10)}),v2:{cam32:{lv:0,o}},errs});
 page.on('console',m=>{if(/cam32|n32j5|d32/.test(m.text()))console.log('LOG',m.text())});
 const ev=s=>page.evaluate(s=>__ev(s),s);await page.evaluate(()=>{__ev("S.lite=false;S.liteUser=true");document.body.classList.remove('lite')});
 const E=['balloon','ducks','butter','plane','pass','rainbow'];let n=0;
 for(const c of C){await ev("S.from='park';go('cam32')");await page.waitForTimeout(500);const t=Date.now();await page.evaluate(c=>{__cam32.go(c-1)},c);
  await page.waitForFunction(()=>__cam32.G()&&__cam32.G().q,null,{timeout:20000});const dt=Date.now()-t;await page.evaluate(n=>{const G=__cam32.G();G.dbg.startEv(G.dbg.Z.nw?['butter','balloon'][n%2]:['ducks','pass'][n%2])},n++);await page.waitForTimeout(3600);
  await page.screenshot({path:path.join(__dirname,`cs_${c}_${w}.jpg`),type:'jpeg',quality:80});
  if(process.argv[4]==='all'){await page.evaluate(()=>{const G=__cam32.G();G.qi=G.PL.Q.length-1;G.dbg.next()});await page.waitForTimeout(1200);await page.screenshot({path:path.join(__dirname,`cg_${c}_${w}.jpg`),type:'jpeg',quality:80})}
  console.log(c,dt+'ms',await page.evaluate(()=>{const G=__cam32.G();return G.F.map(f=>f.k+':'+f.act+'@'+Math.round(f.x)+','+Math.round(f.y)).join(' ')+' Q '+G.PL.Q.join(',')+' bg '+!!G.bg}))}
 console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))).slice(0,6));await b.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
