// 蜜蜂飛、倉鼠走的連拍（iPad 1180×820）：node t_bee.js
const L=require('../../s7/lib.js');const O='/home/claude/w/s7_b31/qa/v31/b31/shots/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const r=await page.evaluate(()=>__ev(`(()=>{try{S.lite=false}catch(e){};document.body.classList.remove('lite');
  const ck=k=>JSON.stringify(PET28.check(k));const out={bee:ck('bee31'),ham:ck('hamster31'),icon:!!ICONPET.bee31&&petSVG('bee31','').slice(0,120),dress:!!DRESS.gym31&&!!BFIT.b_gym31};
  const d=document.createElement('div');d.id='p31sheet';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#FFF8EC;padding:12px 16px;overflow:hidden;color:#3A2A5C;font-size:16px';
  const cell=(svg,t,lab,id)=>'<div style="width:118px;text-align:center"><div id="'+id+'" style="width:118px;height:118px;background:#fff;border-radius:12px">'+svg+'</div><div style="font-size:14px;margin-top:2px">'+lab+'</div></div>';
  let h='<style>#p31sheet svg{width:100%;height:100%}</style><div style="font-size:21px;font-weight:700">蜜蜂嗡嗡「飛」、小倉鼠豆豆「走」連拍（2026-12-15 星光工作室 Starlight Studio，原創，著作權與 IP 屬於星光工作室）</div><div style="font-size:14px;margin:2px 0 8px">每格是動畫的不同瞬間（停住拍）。只動部位：翅膀、觸角、眼睛、身體上下飄和傾斜；整隻沒有放大縮小。</div>';
  const rows=[['蜜蜂 停在空中（翅膀一直拍、身體輕飄）',[['bee31','R','stand',0,'飄 1'],['bee31','R','stand',.5,'飄 2'],['bee31','R','stand',.95,'飄 3'],['bee31','R','stand',.07,'翅膀往上']]],
   ['蜜蜂 往前飛（身體往前傾、飄高）',[['bee31','R','walk0',0,'飛 1'],['bee31','R','walk1',.14,'飛 2'],['bee31','R','walk2',.28,'飛 3'],['bee31','R','walk3',.42,'飛 4']]],
   ['蜜蜂 轉彎（頭先轉、身體傾斜、換方向）',[['bee31','R','turn1',0,'轉 1'],['bee31','R','turn2',0,'轉 2'],['bee31','R','turn4',0,'轉 3'],['bee31','L','walk1',.2,'往左飛']]],
   ['蜜蜂 停在花上（翅膀收起來）',[['land','',0,0,'停下來'],['land','',2.5,0,'拍一拍']]],
   ['小倉鼠豆豆 坐著（鬍鬚抖、鼻子動、捧種子啃、眨眼）',[['hamster31','R','stand',0,'坐著'],['hamster31','R','stand',1.3,'啃種子'],['hamster31','R','stand',2.1,'鬍鬚抖']]],
   ['小倉鼠豆豆 走路（站起來、腳交替）',[['hamster31','R','walk0',0,'走 1'],['hamster31','R','walk1',.14,'走 2'],['hamster31','R','walk2',.28,'走 3'],['hamster31','R','walk3',.42,'走 4'],['hamster31','R','turn2',0,'轉身'],['hamster31','L','walk1',.14,'往左走']]]];
  let n=0,cssx='';rows.forEach(([t,cs])=>{h+='<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><div style="width:250px;font-size:15px">'+t+'</div>';
   cs.forEach(([k,dir,fr,tt,lab])=>{const id='p31c'+(n++);let sv;if(k==='land'){sv=PET61.land('');tt=fr}else if(fr==='stand')sv=petSVG(k,'');else sv=PET28.demo(k,dir,fr);
    h+=cell(sv,tt,lab,id);cssx+='#'+id+' *{animation-play-state:paused!important;animation-delay:-'+(tt+.001)+'s!important}'});h+='</div>'});
  d.innerHTML='<style>'+cssx+'</style>'+h;document.body.appendChild(d);
  d.querySelectorAll('svg').forEach(s=>s.classList.add('p31on'));
  return JSON.stringify(out)})()`));
 console.log(r);await page.setViewportSize({width:1180,height:960});await page.waitForTimeout(700);
 await page.screenshot({path:O+'bee_fly_strip.jpg',type:'jpeg',quality:80});
 console.log(errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,6).join('\n'));await b.close()})();
