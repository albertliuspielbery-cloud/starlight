// 藝術節場景 iPad 截圖（場景＋主角穿新衣服＋角色，模擬故事頁）：node t_scenes.js
const L=require('../../s7/lib.js');const O='/home/claude/w/s7_b31/qa/v31/b31/shots/';
const SH=[['music61','princess','cond31','owl_teacher','conduct'],['rehearsal62','prince','b_dance31','raccoon62','happy'],['theater64','princess','dance31','fox64','wave'],['stage65','prince','b_cond31','alpaca61','happy'],['class61','princess','cond31','alpaca61','wave'],['garden63','prince','b_dance31','zebra63','stand']];
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 for(const [k,hero,dress,fr,pose] of SH){
  const r=await page.evaluate(([k,hero,dress,fr,pose])=>__ev(`(()=>{try{S.lite=false}catch(e){};document.body.classList.remove('lite');let d=document.getElementById('a31shot');if(d)d.remove();d=document.createElement('div');d.id='a31shot';
   d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;overflow:hidden';const W=innerWidth,H=innerHeight;
   const hs=${JSON.stringify(hero)}==='prince'?boySVG({dress:${JSON.stringify(dress)}}):princess(Object.assign({},S.look,{dress:${JSON.stringify(dress)},head:'',prop:'',pet:''}));
   d.innerHTML='<div style="position:absolute;inset:0">'+ART31.scene(${JSON.stringify(k)},W,H)+'</div>'+
    '<div style="position:absolute;right:3%;bottom:2%;height:48%;aspect-ratio:120/172">'+hs.replace('<svg ','<svg style="width:100%;height:100%" ')+'</div>'+
    '<div style="position:absolute;right:23%;bottom:3%;height:34%;aspect-ratio:1">'+ART31.friend(${JSON.stringify(fr)},${JSON.stringify(pose)}).replace('<svg ','<svg style="width:100%;height:100%" ')+'</div>'+
    '<div style="position:absolute;left:3%;top:3%;padding:6px 14px;border-radius:12px;background:rgba(255,255,255,.85);font-size:18px;color:#3A2A5C">'+(ART31.SCENE_NAME[${JSON.stringify(k)}]||'')+'</div>';
   d.querySelector('div svg').style.cssText='width:100%;height:100%';document.body.appendChild(d);return 'ok'})()`),[k,hero,dress,fr,pose]);
  await page.waitForTimeout(1200);await page.screenshot({path:O+`fest_${k}.jpg`,type:'jpeg',quality:78});console.log(k,r)}
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,6)));await b.close()})();
