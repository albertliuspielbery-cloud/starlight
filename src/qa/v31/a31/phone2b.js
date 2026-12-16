// 第二階段 b：iPhone 直放最後驗一次（存錢小豬、寶石袋、小小廚師選單和一樣新點心、手作選單、塗色本大寶石分類、農場三盆、隊形題）（A31 2026-12-15）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:390,height:844},ver:'app',owned:['full'],errs,v2:{pig:{bal:45,goal:null,got:[],log:[]}},save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),wallet:60})});
for(const f of ['n31e_art.js','n31g_pets.js','n31h_home.js']){const p='/home/claude/w/s7_b31/mods/'+f;if(fs.existsSync(p))await page.addScriptTag({path:p}).catch(e=>console.log('addB',f,e.message))}
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const shot=n=>page.screenshot({path:`shots/ph2b_${n}.jpg`,type:'jpeg',quality:72});
await ev(`__SHOP31.addAlbums();try{LIV31S.reg()}catch(e){};V2.parkSeen=Object.assign(V2.parkSeen||{},{chef5:5,craft23:5,farm:5});BIG31.add(6,'t')`);
await ev(`S.from='park';go('piggy5')`);await W(1500);await shot('pig_cv');await ev(`document.querySelector('#p31cvok')&&document.querySelector('#p31cvok').click()`);await W(900);for(let k=0;k<7;k++){await ev(`__pig31feed()`);await W(120)}await W(600);await shot('pig');
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());BIG31.openBag()`);await W(800);await shot('bag');
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('chef5')`);await W(1200);await shot('chef_menu');
await ev(`BIG31.own('ck31_jelly');SCREENS.chef5()`);await W(900);await ev(`__CH31.pick('jelly');document.querySelector('#ch5go').click()`);await W(2500);for(let k=0;k<3;k++){const st=JSON.parse(await ev(`JSON.stringify(__CH31.state())`));if(st.phase!=='make')break;await ev(`__CH31.place('${'${'}x${'}'}')`.replace('${x}',''))}
await ev(`(()=>{const st=__CH31.state();for(let k=0;k<6&&st&&__CH31.state().phase==='make';k++){const s=__CH31.state();__CH31.place(s.seq[s.put.length])}})()`);await W(2200);await shot('chef_jelly');
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('craft23')`);await W(1200);await shot('craft_menu');
await ev(`V2.c47cat='alb31';S.from='park';go('coloring')`);await W(1300);await shot('col_alb');
await ev(`V2.farm={sill:[],cur:{s:'sun',st:3},cur2:{s:'tom',st:2},cur3:{s:'str',st:1}};save2();S.from='park';go('farm')`);await W(2200);await shot('farm');
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
