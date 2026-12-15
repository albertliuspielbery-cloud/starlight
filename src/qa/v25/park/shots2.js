const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv});
 const info={};
 await page.evaluate(()=>__ev(`(()=>{const st=G22.st();G22.ITEMS.forEach(x=>{if(Array.isArray(st.own)){if(!st.own.includes(x.id))st.own.push(x.id)}else{st.own=st.own||{};st.own[x.id]=1}});st.fresh={};save2()})()`));
 const dismiss=async()=>{for(let i=0;i<3;i++){const c=await page.evaluate(()=>{const b=[...document.querySelectorAll('.overlay button')].find(x=>/好棒|知道|關閉|好/.test(x.textContent));if(b){b.click();return 1}return 0});if(!c)break;await page.waitForTimeout(700)}};
 const clickT=async(re)=>page.evaluate((re)=>{const r=new RegExp(re);const b=[...document.querySelectorAll('button')].find(x=>r.test(x.textContent.trim()));if(b){b.click();return b.textContent.trim()}return 'none'},re);
 // pethouse toys
 await page.evaluate(()=>__ev(`go('pethouse')`));await page.waitForTimeout(2500);await dismiss();
 info.petbtns=await page.evaluate(()=>[...document.querySelectorAll('button')].map(b=>(b.getAttribute('aria-label')||'')+'|'+b.textContent.trim()).filter(t=>t.length>1).slice(0,30));
 info.pettoy=await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/玩具/.test((x.getAttribute('aria-label')||'')+x.textContent));if(b){b.click();return 'clicked'}return 'none'});
 await page.waitForTimeout(1500);
 info.pettoys=await page.evaluate(()=>[...document.querySelectorAll('.overlay button, .ptpanel button')].map(b=>(b.getAttribute('aria-label')||'')+'|'+b.textContent.trim()).slice(0,30));
 await page.screenshot({path:__dirname+'/s7_pethouse.jpg',type:'jpeg',quality:72});
 // room
 await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());__ev(`go('room')`)});await page.waitForTimeout(2500);await dismiss();
 info.roomopen=await clickT('佈置');await page.waitForTimeout(1200);await dismiss();
 info.roomtabs=await page.evaluate(()=>[...document.querySelectorAll('button')].map(b=>b.textContent.trim()).filter(t=>t&&t.length<8));
 await page.screenshot({path:__dirname+'/s8_room.jpg',type:'jpeg',quality:72});
 info.roomtoy=await clickT('^玩具$');await page.waitForTimeout(1200);
 info.toyn=await page.evaluate(()=>document.querySelectorAll('.rmopt, .ritem, .roomopt').length);
 await page.screenshot({path:__dirname+'/s6_roomtoy.jpg',type:'jpeg',quality:72});
 fs.writeFileSync(__dirname+'/shots2_info.json',JSON.stringify(info,null,1));
 console.log(JSON.stringify(info,null,1));
 await b.close()})();
