const H=require('./h.js');
(async()=>{const o=await H.start('ipad');const {ev,W,page}=o;
for(let c=66;c<=70;c++){await o.clr();await ev(`hush();setCh(${c-1});go('story19',{c:${c-1},mode:'full'})`);await W(900);
 for(let i=0;i<14;i++){if(await ev('S.screen')!=='story19')break;const pg=await page.evaluate(()=>{const e=document.querySelector('.st19pg'),t=document.querySelector('.st19text');return [e?e.textContent.trim():'',t?t.textContent.trim().slice(0,40):'']});const f=await page.$('.st19frame');if(!f)break;
  await W(350);await page.screenshot({path:`s/story${c}_${String(i+1).padStart(2,'0')}.jpg`,type:'jpeg',quality:80,clip:await f.boundingBox()});console.log(c,i+1,pg.join(' '));const [n,m]=pg[0].split('/').map(x=>+x);if(!m||n>=m)break;
  await page.evaluate(()=>{const n=document.querySelector('#next');if(n){n.disabled=false;n.click()}});await W(450)}}
await o.done()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
