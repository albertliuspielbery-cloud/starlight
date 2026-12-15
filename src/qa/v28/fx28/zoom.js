// 樣張（放大）：每一欄一件配件，上面 3 列是 3 個時間點（各效果自己的亮點時刻），最下面一列是全身小圖
const L=require('../../s7/lib.js');const fs=require('fs');
const H=process.env.H||'princess',OFF=process.env.OFF==='1';const SETS=JSON.parse(process.env.SETS);
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',hero:H,owned:['full'],errs});
await page.evaluate(([sets,off,H])=>__ev(`(()=>{document.body.classList.remove('lite');try{S.lite=false}catch(e){}FX8.max=99;FX8.off=${off?1:0};document.querySelectorAll('.overlay').forEach(o=>o.remove());
 const K='${H==='prince'?'b':'g'}';const S0={dress:K==='b'?'b_royal':'royal',hair:K==='b'?'black':'brown'};
 const sets=${JSON.stringify(sets)};
 const box=document.createElement('div');box.id='fxs';box.style.cssText='position:fixed;left:0;top:0;width:1180px;height:820px;z-index:9999;background:#F6F0FF;display:grid;grid-template-columns:repeat('+sets.length+',1fr);gap:6px;padding:6px;box-sizing:border-box;font:15px sans-serif;color:#4A3A8A';
 let h='';sets.forEach(([lab,look,slot,zm,BX])=>{const id=look[slot];const B=BX||FX8.BB[K+':'+slot+':'+id]||[30,40,60,60];
  const cw=180,ch=178;const k=Math.min(zm||3.2,(cw-16)/B[2],(ch-16)/B[3]);const cx=B[0]+B[2]/2,cy=B[1]+B[3]/2;
  let col='';for(let f=0;f<3;f++)col+='<div style="position:relative;height:'+ch+'px;overflow:hidden;border-radius:12px;background:linear-gradient(#DCEBFF,#FFF0F8)"><div class="fxf" data-f="'+f+'" style="position:absolute;left:'+(cw/2-cx*k)+'px;top:'+(ch/2-cy*k)+'px;width:'+(120*k)+'px;height:'+(172*k)+'px">'+princess(Object.assign({},S0,look),'style="width:100%;height:100%;overflow:visible"')+'</div></div>';
  col+='<div style="height:150px;text-align:center">'+princess(Object.assign({},S0,look),'style="height:130px;width:auto"')+'<div>'+lab+'</div></div>';
  h+='<div style="display:flex;flex-direction:column;gap:6px">'+col+'</div>'});
 box.innerHTML=h;document.body.appendChild(box);FX8.check()})()`),[SETS,OFF,H]);
await page.waitForTimeout(800);
// 每種效果的亮點時刻（3 格）
await page.evaluate(()=>{const PH={fx8tw:[.82,.86,.9],fx8sw:[.69,.75,.81],fx8up:[.12,.32,.55],fx8tw2:[.12,.32,.55],fx8ps:[.25,.55,.8],fx8pb:[.3,.5,.65],fx8cp:[.28,.5,.72],fx8wg:[0,.25,.5],fx8gl:[.5,.25,0],fx8wk:[.1,.18,.3],fx8bs:[.2,.35,.6]};
 document.querySelectorAll('.fxf').forEach(fr=>{const f=+fr.dataset.f;fr.getAnimations({subtree:true}).forEach(a=>{try{const n=a.animationName||'';const t=a.effect.getTiming();const d=+t.duration||0;const ph=(PH[n]||[.3,.5,.7])[f];a.pause();a.currentTime=(+t.delay||0)+ph*d}catch(e){}})})});
await page.waitForTimeout(200);
await page.screenshot({path:(process.env.OUT||'z')+'.jpg',type:'jpeg',quality:86,clip:{x:0,y:0,width:1180,height:740}});
console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,8));await b.close()})();
