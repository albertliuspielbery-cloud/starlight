const L=require('../../s7/lib.js');
// node t1.js game1:v1,game2:v2  [vp]
(async()=>{const b=await L.chromium.launch();const vp=process.argv[3]==='ph'?{width:390,height:844}:{width:1180,height:820};
const {page,errs}=await L.open(b,{ver:'app',vp,owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)})});
page.on('console',m=>{const t=m.text();if(/gc29|n29d/.test(t))console.log('LOG',t)});
for(const gv of process.argv[2].split(',')){const [g,v,menu]=gv.split(':');await page.evaluate(g=>__ev(`S.from='park';go('${g}')`),g);await page.waitForTimeout(1500);
 if(menu)await page.screenshot({path:__dirname+`/m_${g}${vp.width<500?'_ph':''}.jpg`,type:'jpeg',quality:72});
 if(v){await page.click(`.gc9opt[data-v="${v}"]`,{timeout:3000}).catch(e=>console.log('noopt',g,v));await page.waitForTimeout(300);await page.click('#gc9go',{timeout:3000}).catch(e=>console.log('nogo'));await page.waitForTimeout(+process.env.W||6000);
 await page.screenshot({path:__dirname+`/g_${g}_${v}${vp.width<500?'_ph':''}.jpg`,type:'jpeg',quality:72})}}
console.log(errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).join('\n'));await b.close()})();
