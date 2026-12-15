const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv});
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};
 try{o.g22=G22.ITEMS.map(x=>({id:x.id,ch:x.ch,lv:x.lv,game:x.game,name:x.name}))}catch(e){o.g22=e.message}
 try{o.spare=G22.SPARE.map(x=>({id:x.id,game:x.game,name:x.name}))}catch(e){o.spare=e.message}
 try{o.LVS=G22.LVS;o.need=G22.NEEDCH23}catch(e){}
 try{o.pics=PICS.map((p,i)=>{const x={i};for(const k in p){const v=p[k];if(typeof v!=='function'&&!(typeof v==='string'&&v.length>60))x[k]=v}return x})}catch(e){o.pics=e.message}
 o.roomLeftFresh=null;
 o.screens=Object.keys(SCREENS);
 o.globals=Object.getOwnPropertyNames(window).filter(k=>/^(__|[A-Z])/.test(k)&&k.length<14).slice(0,400);
 o.chPrize=CHAPTERS.map((c,i)=>({ch:i+1,prize:c.prize,prizeName:c.prizeName,outfit:c.outfit,outfitName:c.outfitName,stamp:c.stamp,gift:c.gift}));
 return o})()`));
 fs.writeFileSync('dump2.json',JSON.stringify(r,null,1));console.log(errs.slice(0,5));
 await b.close()})();
