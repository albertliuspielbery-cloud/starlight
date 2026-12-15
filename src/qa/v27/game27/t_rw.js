// 獎品限量：模擬第一次玩第 20 章 10 關、再重玩，數衣服／房間／寵物禮物（不畫卡）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const out={};
for(const hero of ['princess','prince']){
 const {page,ctx}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:19,progs:Array(19).fill(10).concat([0]),ch:19,owned:[]})});
 out[hero]=await page.evaluate(()=>__ev(`(()=>{const res={};const pool=()=>ITEMS.filter(i=>(i.box||i.reward)&&!owns(i.id)).length;res.pool0=pool();
  const fake={isConnected:true,innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]};
  const run=(replay)=>{const got={};for(let lv=0;lv<9;lv++){S.screen='stage';S.ch=19;S.level=lv;S.prog=replay?10:lv;S.pmode=null;
    const t=pickReward();got[t]=(got[t]||0)+1;
    if(t==='pick'||t==='box'){const it=ITEMS.find(i=>(i.box||i.reward)&&!owns(i.id));if(it){wearShow(document.createElement('div'),it,()=>{});S.owned.push(it.id)}}
    if(t==='petgift'){const it=ITEMS.find(i=>i.petgift&&!owns(i.id));if(it){wearShow(document.createElement('div'),it,()=>{});S.owned.push(it.id)}}
    if(t==='room'){try{REWARD.room(document.createElement('div'),()=>{})}catch(e){}}}
   return got};
  res.first=run(false);res.q1=JSON.stringify(V2.rwq27['20']);res.replay=run(true);res.q2=JSON.stringify(V2.rwq27['20']);
  res.roomBig=roomLeft().filter(([k,v])=>{const it=ROOMITEMS[k].find(x=>x[0]===v);return it&&it[2]>=20}).length;res.pool1=pool();
  res.sky=(ITEM.skyqueen||{}).name;res.c15=CHAPTERS[14].outfitName;return res})()`));
 await ctx.close()}
console.log(JSON.stringify(out,null,1));console.log('errs',errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
