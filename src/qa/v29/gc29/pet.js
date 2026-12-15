const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
const html=await page.evaluate(()=>__ev(`(()=>{const K=['dino','dragon','stardrake','unicorn','fox','moonrabbit','swan','dolphin'];
 let h='<div id=pv style="position:fixed;inset:0;z-index:9999;background:#fff;display:flex;flex-wrap:wrap;gap:4px;padding:4px">';
 for(const k of K){for(const f of ['stand','turn3']){let s='';try{s=PET28.demo(k,'R',f)}catch(e){s='ERR'}h+='<div style="width:280px;height:250px;position:relative;border:1px solid #ccc;font:12px sans-serif">'+k+' '+f+'<div style="position:absolute;inset:16px 0 0 0;background-image:linear-gradient(#eee 1px,transparent 1px),linear-gradient(90deg,#eee 1px,transparent 1px);background-size:10% 10%">'+s.replace('<svg','<svg style="width:100%;height:100%"')+'</div></div>'}}
 document.body.insertAdjacentHTML('beforeend',h+'</div>');return K.map(k=>{const s=petSVG(k,'');return k+' '+(s.match(/viewBox="[^"]*"/)||[''])[0]}).join('\\n')})()`));
console.log(html);await page.waitForTimeout(500);await page.screenshot({path:__dirname+'/pets_cur.jpg',type:'jpeg',quality:75});
for(const k of ['dino','dragon','stardrake']){const s=await page.evaluate(k=>__ev(`(()=>{const D=PET28.DEF['${k}'];return JSON.stringify({vb:(petSVG('${k}','').match(/viewBox="[^"]*"/)||[])[0]})+'\\n'+petSVG('${k}','').replace(/<defs>.*?<\\/defs>/s,'').slice(0,2600)})()`),k);console.log('====',k,'\n',s)}
await b.close()})();
