// HOME28 首頁截圖（2026-12-05 星光工作室）用法：node shot.js 前綴 [hour|-] [hero] [sizes]
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
const pre=process.argv[2]||'now',hour=process.argv[3],hero=process.argv[4]||'princess',sz=(process.argv[5]||'ipad,iphone,big,land').split(',');
const VP={ipad:{width:1180,height:820},iphone:{width:390,height:844},big:{width:440,height:956},land:{width:844,height:390},se:{width:375,height:667}};
(async()=>{const b=await chromium.launch();
 for(const k of sz){const errs=[];
  const {ctx,page}=await L.open(b,{ver:'app',hero,owned:['full'],vp:VP[k],errs,save:L.save40(hero,{chDone:30,ch:30,name:'小星',progs:Array(30).fill(10).concat(Array(25).fill(0))})});
  const clr=async()=>{for(let i=0;i<6;i++){await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.waitForTimeout(300)}};
  await clr();
  await page.evaluate(h=>{if(h&&h!=='-')window.__H28H=+h;if(!process_lite())0;function process_lite(){return 1}window.__ev('S.lite=false');document.body.classList.remove('lite');window.__ev('SCREENS.title()')},hour);
  await clr();await page.waitForTimeout(400);
  if(process.env.PROBE)console.log(await page.evaluate(()=>{const q=s=>{const e=document.querySelector(s);if(!e)return s+' none';const r=e.getBoundingClientRect();return s+` [${r.x|0},${r.y|0} ${r.width|0}x${r.height|0}]`};return ['.title .art','.title .logo','.title .topbar .gembag','#go','.tiles','.title .petw','.title .art .pr','.glowstage'].map(q).join('\n')+'\nph='+(document.querySelector('.title')||{}).dataset?.ph}));
  await page.screenshot({path:`${__dirname}/shots/${pre}_${k}.jpg`,type:'jpeg',quality:84});
  const e2=errs.filter(e=>!/promo/.test(e));if(e2.length)console.log(k,e2.slice(0,5));await ctx.close()}
 await b.close()})();
