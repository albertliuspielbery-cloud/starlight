// 3.4 收尾檢查共用（2026-12-29 星光工作室 Starlight Studio）
const L=require('../../v33/shots33/lib.js');
const D={a:[1180,820,2],b:[820,1180,2],c:[402,874,3],d:[375,667,2],e:[874,402,3]};
const SV=(hero,o={})=>Object.assign({look:{dress:hero==='prince'?'b_basic':'basic',pet:'unicorn'},owned:['pet_puppy','pet_kitten'],wallet:3456,progs:Array(75).fill(10),ch:74,chDone:75,diff:'mid',sound:false,music:false,voice:false,name:'小星星',vo:false,rest:0},o);
const V2=o=>Object.assign({s3pw:1,seenWorld:1,tutDone:1,parkTour:1,parkTour34:1,onb:1,listenFirst:false,cast36:{m:{ruby:'2026-12-01',mia:'2026-12-01',leo:'2026-12-01'},d:''}},o||{});
async function open(b,k,{hero='princess',v2,save,ph,rtNow='2027-03-10T10:00',scale=1}={}){const [w,h]=D[k];L.DEV.__x={viewport:{width:w,height:h},deviceScaleFactor:scale,isMobile:k!=='a'&&k!=='b'};
 const p=await L.open(b,{dev:'__x',hero,save:save||SV(hero),v2:V2(v2),rtNow});if(ph)await p.evaluate(x=>{window.__TOD36=x;try{dispatchEvent(new Event('tod36'))}catch(e){}},ph);p.k=k;return p}
const go=(p,s)=>L.ev(p,`(()=>{try{hush()}catch(e){}going=false;S.from='park';go(${JSON.stringify(s)})})()`);
const w=(p,ms)=>p.waitForTimeout(ms);
const shot=(p,n)=>p.screenshot({path:'/tmp/cz/'+n+'.png'});
module.exports={L,D,open,go,w,shot,ev:L.ev,clean:L.clean,chromium:L.chromium,SV,V2};
