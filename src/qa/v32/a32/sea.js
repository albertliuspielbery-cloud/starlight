// 海底牙醫站：用大寶石換、換到以後換場地；第十二季商店資料（A32 2026-12-22）
const L=require('../../s7/lib.js');
const VPS={phone:{width:390,height:844},phoneL:{width:844,height:390}};const VP=VPS[process.env.VP]||{width:1180,height:820};const SFX=process.env.VP?'_'+process.env.VP.replace('phone','ph'):'';
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:68,ch:67,progs:Array(68).fill(10).concat([0,0])})});
page.on('pageerror',e=>console.log('STACK',(e.stack||'').slice(0,600)));
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const shot=n=>page.screenshot({path:`shots/s_${n}${SFX}.jpg`,type:'jpeg',quality:74});
console.log('ch68 shop',await ev(`JSON.stringify({sea:!!BIG31.SHOP.dent32_sea,list:SHOP12.list().filter(x=>x.open).map(x=>x.id).join(','),park:(()=>{go('park');return 1})()})`));await W(1200);
console.log('ch68 card',await ev(`(()=>{const c=document.querySelector('.pcard[data-k="dent32"]');return c?('lock='+c.classList.contains('lockd')+' '+c.textContent.replace(/\\s+/g,'')):'none'})()`));
await ev(`S.chDone=70;save();V2.big31=Object.assign(V2.big31||{},{n:3});save2();go('dent32')`);await W(1500);
console.log('ch70 shop',await ev(`JSON.stringify({sea:!!BIG31.SHOP.dent32_sea,big:SHOP12.list().filter(x=>x.unit==='big').map(x=>x.id+':'+(x.open?1:0)+(x.ready?1:0)).join(' '),gem:SHOP12.list().filter(x=>x.unit==='gem').map(x=>x.id+':'+(x.open?1:0)+(x.ready?1:0)).join(' '),n:BIG31.n()})`));
await ev(`document.querySelector('.dt32v[data-v="sea"]').click()`);await W(1200);await shot('buy');
console.log('buy ov',await ev(`JSON.stringify({ov:!!document.querySelector('.b31c'),txt:(document.querySelector('.b31c')||{}).textContent})`));
await ev(`document.querySelector('.b31yes').click()`);await W(1500);await shot('bought');await ev(`(()=>{const b=document.querySelector('.b31ok');if(b)b.click()})()`);await W(1500);
console.log('after',await ev(`JSON.stringify({own:BIG31.has('dent32_sea'),n:BIG31.n(),v:V2.dt32v,on:(document.querySelector('.dt32v.on')||{}).dataset&&document.querySelector('.dt32v.on').dataset.v})`));
await shot('seamenu');
await ev(`(()=>{const o=document.querySelector('.gc9opt[data-v="brush"]');if(o)o.click();document.querySelector('#gc9go').click()})()`);await W(1800);await shot('seabench');
for(let k=0;k<60;k++){await W(450);const s=JSON.parse(await ev(`JSON.stringify({end:!!document.querySelector('.dt32end'),cu:!!document.querySelector('.dt32cu .dt32gm'),cur:__dt32state().cur})`));if(s.end)break;if(s.cu&&k<40&&!globalThis.cs){globalThis.cs=1;await W(500);await shot('seaclose')}if(s.cur)await ev(`__dt32auto()`)}
await W(1000);await shot('seaend');
await require('./vchk.js')(page,'sea.js');console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
