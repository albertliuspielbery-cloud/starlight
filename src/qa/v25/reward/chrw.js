// 每章大獎：逐章呼叫 REWARD.chapter，記下 owned／roomOwned／V2／look 的差別和卡片上的字
const L=require('../../s7/lib');const fs=require('fs');
const hero=process.argv[2]||'princess';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40(hero,{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,hero});
 await page.evaluate(()=>__ev(`(()=>{window.__sayLog=[];const _s=say;say=function(p,o){try{window.__sayLog.push((Array.isArray(p)?p:[p]).map(x=>typeof x==='string'?x:(x&&x.zh)||'').join(' '))}catch(e){}return Promise.resolve()};window.confetti=function(){};})()`));
 const out=[];
 for(let c=0;c<55;c++){
  const r=await page.evaluate(async(c)=>{return await __ev(`(async()=>{const c=${c};
   try{go('map')}catch(e){}
   setCh(c);S.chDone=c;S.prog=9;
   const base=['basic','star','rose'];S.owned=S.owned.filter(x=>false).concat([]);S.roomOwned=[];S.wallet=100;
   const V2b=JSON.stringify(V2);const lookB=JSON.stringify(S.look);
   window.__sayLog=[];
   const host=document.createElement('div');host.className='overlay';host.innerHTML='<div class="card"><div class="rbody"></div></div>';document.body.appendChild(host);
   const card=host.querySelector('.rbody');let fin=false;const texts=[];
   try{REWARD.chapter(card,()=>{fin=true})}catch(e){texts.push('ERR '+e.message)}
   for(let k=0;k<40&&!fin;k++){await new Promise(r=>setTimeout(r,250));
     const h=[...host.querySelectorAll('h2,h3,.small,p')].map(x=>x.textContent.trim()).filter(Boolean).join(' / ');if(h&&texts[texts.length-1]!==h)texts.push(h);
     const bt=host.querySelector('#next,#cont,#ok,.btn');if(bt&&!bt.disabled){bt.click()}}
   host.remove();
   const V2a=JSON.parse(JSON.stringify(V2)),V2o=JSON.parse(V2b);const v2d={};for(const k in V2a){if(JSON.stringify(V2a[k])!==JSON.stringify(V2o[k]))v2d[k]=JSON.stringify(V2a[k]).slice(0,160)}
   return {ch:c+1,fin,owned:S.owned.slice(),names:S.owned.map(id=>(ITEM[id]||{}).name||id),slots:S.owned.map(id=>(ITEM[id]||{}).slot||'?'),room:S.roomOwned.slice(),wallet:S.wallet-100,v2d,texts:texts.slice(0,6),said:window.__sayLog.slice(0,4)}})()`)},c);
  out.push(r);console.log(r.ch,r.fin,r.names.join(','),r.room.join(','),'gem+'+r.wallet,Object.keys(r.v2d).join(','));
 }
 fs.writeFileSync('chrw_'+hero+'.json',JSON.stringify(out,null,1));console.log(errs.filter(e=>!/promo/.test(e)).slice(0,8));
 await b.close()})();
