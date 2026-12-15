// HOME28：選主角畫面、家長專區疊在新首頁上的樣子（2026-12-05 星光工作室）
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
 for(const [nm,vp] of [['ipad',{width:1180,height:820}],['iphone',{width:390,height:844}]]){
  const {ctx,page}=await L.open(b,{ver:'app',owned:['full'],vp,save:L.save40('princess',{name:'小星'})});
  const clr=async()=>{for(let i=0;i<6;i++){await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.waitForTimeout(250)}};
  await clr();await page.evaluate(()=>{window.__H28H=10;window.__ev('S.lite=false');document.body.classList.remove('lite');window.__ev('SCREENS.title()')});await clr();
  await page.evaluate(()=>window.__ev('heroChooser()'));await page.waitForTimeout(900);await page.screenshot({path:`${__dirname}/shots/ov_choose_${nm}.jpg`,type:'jpeg',quality:80});
  await clr();await page.evaluate(()=>window.__homeHub());await page.waitForTimeout(700);await page.screenshot({path:`${__dirname}/shots/ov_hub_${nm}.jpg`,type:'jpeg',quality:80});
  await ctx.close()}
 await b.close()})();
