const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const o={};
for(const hero of ['princess','prince']){const {page,ctx}=await L.open(b,{ver:'app',hero,owned:['full']});
 o[hero]=await page.evaluate(()=>__ev(`JSON.stringify({look:S.look,a:princess(Object.assign({},S.look,{head:'',prop:'',back:''})),b:princess(S.look),face:window.__BK8?__BK8.faceBig():''})`));await ctx.close()}
fs.writeFileSync(__dirname+'/hero.json',JSON.stringify(o));await b.close()})();
