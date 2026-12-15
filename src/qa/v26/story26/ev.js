// 在遊戲頁面跑一段程式，印出結果（文字）
const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const [,,src,hero]=process.argv;const code=fs.readFileSync(src,'utf8');const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,hero:hero||'princess',save:L.save40(hero||'princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1})});
 const r=await page.evaluate(c=>__ev(c),code);console.log(typeof r==='string'?r:JSON.stringify(r,null,1));
 console.log('errs',errs.filter(e=>!/promo|favicon/.test(e)));await ctx.close();await b.close()})();
