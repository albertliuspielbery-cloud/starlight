const {L,fullSave,newSave,goScr}=require('./common');
(async()=>{const b=await L.chromium.launch();const errs=[];const {sv,v2}=fullSave();
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2});
 await goScr(page,'room',3500);
 await page.evaluate(()=>{const sc=document.querySelector('.rscene2');const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 800 400');s.setAttribute('preserveAspectRatio',sc.querySelector('svg.bg').getAttribute('preserveAspectRatio'));s.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:50;pointer-events:none';let h='';for(let x=0;x<=800;x+=50)h+=`<line x1="${x}" y1="0" x2="${x}" y2="400" stroke="${x%100?'#08f':'#f00'}" stroke-width="${x%100?.5:1}"/><text x="${x+2}" y="10" font-size="9" fill="#f00">${x}</text>`;for(let y=0;y<=400;y+=50)h+=`<line x1="0" y1="${y}" x2="800" y2="${y}" stroke="${y%100?'#08f':'#f00'}" stroke-width="${y%100?.5:1}"/><text x="2" y="${y-2}" font-size="9" fill="#f00">${y}</text>`;s.innerHTML=h;sc.appendChild(s)});
 await page.screenshot({path:__dirname+'/probe_full_room.png'});
 const r=await page.evaluate(()=>{const sc=document.querySelector('.rscene2').getBoundingClientRect();return [...document.querySelectorAll('.rscene2>*')].map(e=>{const b=e.getBoundingClientRect();return e.className.baseVal!=null?('svg.'+e.className.baseVal):e.className}).join(' | ')+' sc='+JSON.stringify([sc.left,sc.top,sc.width,sc.height])});console.log(r);
 console.log(errs.slice(0,5));await b.close()})();
