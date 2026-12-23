const L=require('/home/claude/w/s7_c32/qa/s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),liteUser:true,lite:false})});const ev=s=>page.evaluate(s=>__ev(s),s);
const T=JSON.parse(await ev(`JSON.stringify(STORYBOOK.map((B,i)=>({i,id:B.id,t:B.t,p:B.p.map((p,j)=>[p[0],p[2],ART99.has(B.id,j)])})))`));fs.writeFileSync('bk_txt.json',JSON.stringify(T,null,1));
T.slice(0,23).forEach(B=>{console.log('#'+B.i+' '+B.id+' '+B.t);B.p.forEach((p,j)=>console.log('  '+j+' '+p[1]))});
// 真正的閱讀頁長什麼樣（一次只有一張）
fs.mkdirSync('bk0',{recursive:true});
for(const [i,pg] of [[2,0],[4,1],[12,1],[13,0],[6,3],[1,0]]){for(let t=0;t<3;t++){await L.closeOverlays(page);await ev(`hush();go('storyhouse')`);await page.waitForTimeout(900);await ev(`readStory(${i})`);await page.waitForTimeout(700);if(await page.$('.rscene'))break}
 for(let k=0;k<pg;k++){await ev(`document.querySelector('#rnext').click()`);await page.waitForTimeout(350)}await page.waitForTimeout(400);await page.screenshot({path:`bk0/r${i}_${pg}.jpg`,type:'jpeg',quality:82})}
console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,4)));await b.close()})();
