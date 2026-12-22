const H=require('./h.js');// 旅行拍照：真的點一下大人朋友，鏡頭自己移過去，再按快門，看照片裡有沒有頭
(async()=>{const o=await H.start('ipad',{v2:{cam32:{lv:0}}});const {ev,W,page}=o;
for(const vp of ['ipad','phone','land']){await o.setVP(vp);await o.clr();await ev(`hush();S.from='park';go('cam32')`);await W(1300);await page.evaluate(()=>{const b=document.querySelector('.cm32st.op');b&&b.click()});
 await page.waitForFunction(()=>window.__cam32&&__cam32.G()&&__cam32.G().q&&!__cam32.G().busy,null,{timeout:20000});await W(800);
 for(let t=0;t<2;t++){const j=await page.evaluate(()=>__cam32.G().F.findIndex(f=>f.z>1.1));console.log(vp,'大人',j,await page.evaluate(()=>JSON.stringify(__cam32.G().F.map(f=>[f.k,f.act,Math.round(f.x),f.y,f.z]))));if(j<0)break;
  await page.evaluate(j=>{const G=__cam32.G();G.F[j].act&&G.dbg&&0},j);
  const p=await page.evaluate(j=>{const f=__cam32.G().F[j];const e=[...document.querySelectorAll('.cmf[data-i]')].find(x=>x.dataset&&x.dataset.i==j);const r=e?e.getBoundingClientRect():null;return r?[r.left+r.width/2,r.top+r.height*.6,r.left,r.top,r.right,r.bottom].map(Math.round):null},j);
  console.log('rect',JSON.stringify(p));if(p&&p[0]>5&&p[0]<(await page.evaluate(()=>innerWidth))-5)await page.mouse.click(p[0],p[1]);else await page.evaluate(j=>{const f=__cam32.G().F[j];__cam32.G().dbg.goTo(f.x,f.y-108*f.z)},j);
  await W(900);await o.shot('cam2_aim'+t);console.log('判定',await page.evaluate(()=>JSON.stringify(__cam32.G().dbg.look(__cam32.G().dbg.frame()))),await page.evaluate(()=>{const f=__cam32.G().dbg.frame();return JSON.stringify([f.x,f.y,f.w,f.h].map(Math.round))}));
  await page.evaluate(()=>document.querySelector('#cmshut').click());await W(650);await o.shot('cam2_pho'+t);await W(2600)}
 await ev(`hush();go('park')`);await W(700)}
await o.done()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
