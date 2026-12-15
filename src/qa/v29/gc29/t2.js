const L=require('../../s7/lib.js');
// node t2.js 'go:postgame;shot:m_pp;click:.gc9opt[data-v=rain];click:#gc9go;wait:5000;shot:g_pp_rain;eval:...' [ph]
(async()=>{const b=await L.chromium.launch();const vp=process.argv[3]==='ph'?{width:390,height:844}:process.argv[3]==='land'?{width:844,height:390}:{width:1180,height:820};
const {page,errs}=await L.open(b,{ver:'app',vp,owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)})});
page.on('console',m=>{const t=m.text();if(/gc29|n29d/.test(t))console.log('LOG',t)});
for(const st of process.argv[2].split(';;')){const i=st.indexOf(':');const k=st.slice(0,i),a=st.slice(i+1);
 try{if(k==='go'){await page.evaluate(g=>__ev(`S.from='park';go('${g}')`),a);await page.waitForTimeout(1500)}
 else if(k==='click'){await page.click(a,{timeout:4000})}
 else if(k==='drag'){const [a1,b1,a2,b2]=a.split(',').map(Number);await page.mouse.move(a1,b1);await page.mouse.down();for(let i=1;i<=12;i++){await page.mouse.move(a1+(a2-a1)*i/12,b1+(b2-b1)*i/12);await page.waitForTimeout(30)}await page.screenshot({path:__dirname+'/g_drag.jpg',type:'jpeg',quality:72});await page.mouse.up()}
 else if(k==='unlite')await page.evaluate(()=>{document.body.classList.remove('lite');__ev('S.lite=false')});
 else if(k==='wait')await page.waitForTimeout(+a);
 else if(k==='shot')await page.screenshot({path:__dirname+'/'+a+'.jpg',type:'jpeg',quality:72});
 else if(k==='eval')console.log('EV',JSON.stringify(await page.evaluate(a)));
 }catch(e){console.log('ERR',st,e.message.split('\n')[0])}}
console.log(errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).join('\n'));await b.close()})();
