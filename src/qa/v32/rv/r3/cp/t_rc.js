if(process.env.R3VP)process.exit(0);
// 回收材料變手作：回收分類結束送材料、回收材料箱、三件作品各做一次（flock /tmp/pw.lock）
const L=require('./lib.js');const path=require('path');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390}};
const shot=(page,n)=>page.screenshot({path:path.join(__dirname,'shots',n+'.jpg'),type:'jpeg',quality:78});
(async()=>{const b=await L.chromium.launch();const errs=[];const w=process.argv[2]||'ipad';const vp=VP[w];const only=process.argv[3]||'car,vase,roll,end';
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],vp,save:L.save40('princess',{chDone:65,progs:Array(65).fill(10)}),errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);
 // 回收分類結束卡（直接開遊戲、用跟原本一樣的結束卡）
 if(only.includes('end')){await ev("S.from='park';GC29.goRC=1;GC29.v.recyclesort='park';go('recyclesort')");await page.waitForTimeout(2500);
  await ev("overlay(screen,`<div class=\"card\"><div class=\"face big\">${princess(S.look)}</div><h2>回收分類完成了！</h2><p>你是環保小尖兵！<br>得到 3 顆寶石！</p><div class=\"row\"><button class=\"btn\" id=\"ragain\">再玩一次</button><button class=\"btn2\" id=\"rout\">離開回收站</button></div></div>`)");
  await page.waitForSelector('.rc32got',{timeout:8000});await page.waitForTimeout(1200);await shot(page,`rc_end_${w}`);
  console.log('mat',await ev("JSON.stringify(V2.rc32)"))}
 await ev("V2.rc32={m:{box:4,bottle:2,roll:2},n:1};V2.farm=Object.assign(V2.farm||{},{sill:['sun','tulip']});save2();S.from='park';go('craft23')");await page.waitForTimeout(1500);
 await page.waitForSelector('.rc32opt');await shot(page,`rc_menu_${w}`);
 const pt=async(x,y)=>page.evaluate(([x,y])=>{const s=document.getElementById('rc32svg');const r=s.getBoundingClientRect();return [r.left+x*r.width/200,r.top+y*r.height/200]},[x,y]);
 const drag=async(a,bb,steps=12)=>{await page.mouse.move(a[0],a[1]);await page.mouse.down();for(let i=1;i<=steps;i++){await page.mouse.move(a[0]+(bb[0]-a[0])*i/steps,a[1]+(bb[1]-a[1])*i/steps)}await page.mouse.up()};
 const glueAll=async()=>{for(let k=0;k<3;k++){const id=await page.evaluate(()=>{const b=document.querySelector('.cr23part');return b?b.dataset.id:null});if(!id)break;
   const at=await page.evaluate(id=>{const c=__RC32.NEWCR[Object.keys(__RC32.NEWCR).find(k=>__RC32.NEWCR[k].parts[id]&&document.querySelector('#rc32svg'))];return null},id);
   const r=await page.evaluate(()=>{const b=document.querySelector('.cr23part').getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]});
   const tg=await page.evaluate(id=>{const t=document.querySelector(`#rc32svg .cr23tg[data-id="${id}"] circle`);const r=t.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},id);
   await drag(r,tg,10);await page.waitForTimeout(500)}};
 const askAdult=async(n)=>{await page.click('#rc32ask');await page.waitForTimeout(1000);await shot(page,n);await page.waitForFunction(()=>__RC32.M()&&__RC32.M().step===2,null,{timeout:12000})};
 const finish=async(n)=>{await page.waitForSelector('#rc32room',{timeout:12000});await page.waitForTimeout(800);await shot(page,n);await page.click('#rc32room');await page.waitForTimeout(400);await page.click('#rc32again');await page.waitForTimeout(1200)};
 if(only.includes('car')){await page.click('.rc32opt');await page.waitForSelector('.rc32box');await page.waitForTimeout(400);await page.click('.rc32mat[data-m="bottle"]');await page.waitForTimeout(500);await shot(page,`rc_box_${w}`);
  await page.click('.rc32work[data-w="car"]');await page.waitForSelector('#rc32svg');await page.waitForTimeout(600);await shot(page,`rc_car1_${w}`);
  await drag(await pt(62,38),await pt(96,76));await page.waitForFunction(()=>__RC32.M().step===1,null,{timeout:8000});await page.waitForTimeout(400);await shot(page,`rc_car2_${w}`);
  await askAdult(`rc_car2b_${w}`);await page.click('.cr23pap[data-i="1"]');await page.waitForTimeout(300);await shot(page,`rc_car3_${w}`);await page.click('#rc32next');await page.waitForTimeout(500);await shot(page,`rc_car4_${w}`);
  await glueAll();await finish(`rc_cardone_${w}`)}
 if(only.includes('vase')){await page.click('.rc32opt');await page.waitForSelector('.rc32box');await page.click('.rc32work[data-w="vase"]');await page.waitForSelector('#rc32svg');await page.waitForTimeout(500);await shot(page,`rc_vase1_${w}`);
  const c=await pt(100,120);await page.mouse.move(c[0],c[1]);await page.mouse.down();for(let i=0;i<40;i++){const p=await pt(75+(i%2)*50,70+i*2.5);await page.mouse.move(p[0],p[1],{steps:3})}await page.mouse.up();
  await page.waitForFunction(()=>__RC32.M().step===1,null,{timeout:8000});await page.waitForTimeout(300);await askAdult(`rc_vase2_${w}`);await page.click('.cr23pap[data-i="5"]');await page.click('#rc32next');await page.waitForTimeout(400);
  await page.click('.rc32fpick[data-f="tulip"]');await page.waitForTimeout(400);await shot(page,`rc_vase4_${w}`);await page.click('#rc32next');await finish(`rc_vasedone_${w}`)}
 if(only.includes('roll')){await page.click('.rc32opt');await page.waitForSelector('.rc32box');await page.click('.rc32work[data-w="roll"]');await page.waitForSelector('#rc32svg');await page.click('.rc32pick[data-a="cat"]');await page.waitForTimeout(400);await shot(page,`rc_roll1_${w}`);
  await page.click('#rc32next');await page.waitForTimeout(400);await askAdult(`rc_roll2_${w}`);await page.click('.cr23pap[data-i="2"]');await page.click('#rc32next');await page.waitForTimeout(400);await shot(page,`rc_roll4_${w}`);
  await glueAll();await finish(`rc_rolldone_${w}`)}
 console.log('works',await ev("JSON.stringify(V2.craft23.w.slice(-3).map(x=>x.k+':'+x.c)+' show '+V2.craft23.show.length)"),'mat',await ev("JSON.stringify(V2.rc32.m)"));
 await ev("S.from='park';go('room')");await page.waitForTimeout(2000);await shot(page,`rc_room_${w}`);
 await ctx.close();console.log('errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)));await b.close()})();
