const {L,ok,mk}=require('./h.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 for(const [vp,nm] of [[{width:390,height:844},'sum_ph_card'],[{width:844,height:390},'sum_land_card']]){
 const {page,ctx}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,vp,save:L.save40('princess',{chDone:20,ch:19,progs:Array(20).fill(10).concat(Array(35).fill(0))}),v2:{gateTour:1,g25:{visit:{ch:4,round:1}}}});
 const {ev,w,until}=mk(page);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await ev(`go('visit25')`);await until(`!!document.querySelector('#v25play')`,6000);await w(1200);
 const ov=await page.evaluate(()=>{const s=document.querySelector('.v25stamp').getBoundingClientRect();const p=document.querySelector('.v25pct p.l1').getBoundingClientRect();const bt=document.querySelector('#v25play').getBoundingClientRect();
  // 字跟郵票重疊：用 Range 量 l1 每一行
  const r=document.createRange();r.selectNodeContents(document.querySelector('.v25pct p.l1'));const hit=[...r.getClientRects()].some(q=>q.right>s.left+1&&q.left<s.right&&q.bottom>s.top&&q.top<s.bottom);
  return {hit,btnIn:bt.bottom<=innerHeight&&bt.right<=innerWidth,btnH:bt.height}});
 ok(!ov.hit&&ov.btnIn,nm+' 明信片第一句不壓到郵票、按鈕在畫面內 '+JSON.stringify(ov));
 await page.screenshot({path:__dirname+'/'+nm+'.jpg',type:'jpeg',quality:70});await ctx.close()}
 console.log(errs.filter(e=>!/promo|TUNNEL/.test(e)));await b.close()})();
