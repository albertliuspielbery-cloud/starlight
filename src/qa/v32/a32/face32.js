// 紙盤笑笑牙齒：不同紙盤顏色的成品放大看（A32 2026-12-22）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)})});
for(const c of [3,0,5,7]){const s=await page.evaluate(c=>__ev(`__H23.workSVG({k:'teeth32',c:${c},s:[],t:[]})`),c);fs.writeFileSync('/tmp/a32/face'+c+'.svg',s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))}
await b.close()})();
