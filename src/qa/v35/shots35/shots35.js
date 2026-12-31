// 3.5 新增的商店畫面：換裝間、塗色本（塗一隻小貓）。DEVS=iphone,ipad ONLY=ward,color HERO DRESS CROWN  2027-01-01 星光工作室 Starlight Studio
const L=require('./lib'),E=process.env,OUT=__dirname+'/raw/',want=k=>!E.ONLY||E.ONLY.split(',').includes(k);
(async()=>{const b=await L.chromium.launch();for(const dev of (E.DEVS||'iphone,ipad').split(',')){const hero=E.HERO||'princess';
const p=await L.open(b,{dev,hero,save:L.save55(hero,{chDone:75,ch:74,progs:Array(75).fill(10),liteUser:true,lite:false}),v2:{festAutoOff:true,gateTour:1,parkTour:1}});const w=t=>p.waitForTimeout(t);
const shot=async k=>{await p.evaluate(()=>document.querySelectorAll('#toast,.toast,.coach,.coachmark,[class*="coach"]').forEach(o=>o.remove()));await p.screenshot({path:`${OUT}${dev}-${k}${hero==='prince'?'-b':''}.png`});console.log(dev,k)};
await L.clean(p);
if(want('ward')){await L.ev(p,`(()=>{S.tutWard=1;S.newPrize=null;${E.DRESS?`S.owned=[...new Set(S.owned.concat(['${E.DRESS}']))];S.look.dress='${E.DRESS}';`:''}S.from='park';go('wardrobe')})()`);await w(2800);await L.ev(p,'hush()');if(dev==='ipad')await p.evaluate(()=>{for(const [x,y] of [[36,36],[36,66]]){const e=document.elementFromPoint(x,y),b=e&&e.closest('button');if(b)b.style.visibility='hidden'}});await shot('ward')}
if(want('color')){await L.ev(p,"(()=>{S.from='park';go('coloring')})()");await w(1200);await L.ev(p,'colorPic(COLOR5.IDX.kitten)');await w(2000);
 const B=await p.evaluate(()=>{const r=document.querySelector('.cpaint').getBoundingClientRect();return [r.left,r.top,r.width,r.height]});const at=(x,y)=>[B[0]+(x-12)/1008*B[2],B[1]+(y-72)/1008*B[3]];
 const pick=async(k,sh)=>{await p.evaluate(k=>document.querySelector(`.c43dot[data-k="${k}"]`).click(),k);await w(350);if(sh!=null){await p.evaluate(i=>{const q=document.querySelector(`.c89sd[data-k="${i}"]`);q&&q.click()},sh);await w(250)}};
 // [顏色, 深淺（0 最淺）, 點的位置…]（用 iPad 畫面 1032×1376 的座標）
 for(const [k,sh,...q] of [[3,0,[60,300]],[1,1,[415,520],[242,430],[588,430],[270,880],[560,880],[725,790]],[2,0,[375,900],[455,900]],[8,1,[278,478],[552,478],[350,722],[480,722]],[0,null,[152,280]],[2,null,[152,535],[868,242]],[5,1,[740,240],[740,360],[860,400],[835,200]],[7,0,[80,965],[620,960],[650,960]],[2,0,[60,1040],[60,860]]]){await pick(k,sh);for(const [x,y] of q){const [X,Y]=at(x,y);await p.mouse.click(X,Y);await w(260)}}
 await pick(8,null);await w(900);await L.ev(p,'hush()');await shot('color')}
console.log(dev,'錯誤',p.errs);await p.ctx.close()}await b.close()})()
