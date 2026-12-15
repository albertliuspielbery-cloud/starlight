// 2.9 整合測試共用（2026-12-05 星光工作室 Starlight Studio）
const L=require('../../s7/lib');
function save55(hero,x={}){return Object.assign({look:{dress:hero==='prince'?'b_basic':'basic',pet:'unicorn'},owned:[],wallet:200,progs:Array(55).fill(10),ch:54,chDone:55,diff:'mid',sound:false,music:false,voice:true,name:'',vo:true,rest:0,tutWard:1},x)}
async function open(b,o={}){const hero=o.hero||'princess';const errs=[];
 const r=await L.open(b,Object.assign({ver:'app',hero,owned:['full'],errs,save:save55(hero),v2:{gateTour:1,parkTour:1}},o,{errs}));
 r.page.errs=errs;
 await r.page.route(/promo\.json/,x=>x.fulfill({status:404,body:''})).catch(()=>{});
 return r}
const ev=(p,c)=>p.evaluate(x=>__ev(x),c);
const nolite=p=>ev(p,`(()=>{try{S.lite=false;document.body.classList.remove('lite')}catch(e){}})()`);
const clean=p=>ev(p,`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay,.coach,#toast,.toast').forEach(o=>o.remove());going=false;try{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0}catch(e){}})()`);
const shot=(p,n)=>p.screenshot({path:__dirname+'/'+n+'.jpg',type:'jpeg',quality:50});
const fe=e=>e.filter(x=>!/promo\.json|Failed to load resource.*(promo|favicon)/.test(x));
module.exports=Object.assign({},L,{save55,open,ev,nolite,clean,shot,fe});
