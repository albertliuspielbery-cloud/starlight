// 送願望星（改過）、迷宮大冒險地圖、紙偶第五步、五人合照、大地圖晚上
const R=require('./r2');(async()=>{const b=await R.launch();const k0='pal36';
for(const k of (process.argv[2]||'ace').split('')){const hero=k==='b'||k==='d'?'prince':'princess';
 const p=await R.open(b,k,{hero,save:{name:'小星星',wallet:3456},v2:{festAutoOff:1,wish36:{l:[['r','12/28'],['w','12/27']],n:2,c:{r:1,w:1},q:[],d:'',k:0},mz36:{lv:1,d:[]}}});
 await R.go(p,'title');await R.w(p,900);await R.ev(p,`(()=>{document.querySelectorAll('.overlay').forEach(x=>x.remove());WISH36.openParent()})()`);await R.w(p,700);await R.shot(p,`v3_${k}_wish`);await R.clr(p);
 for(const lv of [1,8,12]){await R.ev(p,`(()=>{V2.mz36=V2.mz36||{};V2.mz36.lv=${lv};V2.mz36.d=Array(${lv-1}).fill(1);1})()`);await R.go(p,'maze33');await R.w(p,1300);await R.clr(p);await p.evaluate(()=>{const e=document.querySelector('.mzk.adv36');e&&e.click()});await R.w(p,1800);await R.shot(p,`v3_${k}_mz${lv}`)}
 for(const ph of ['night']){await R.tod36(p,ph);await R.go(p,'world');await R.w(p,2200);await R.clr(p);for(const i of [0,1]){await p.evaluate(i=>{const w=document.querySelector('#screen .wbody');w.scrollTop=(w.scrollHeight-w.clientHeight)*i/(innerWidth<innerHeight?14:11)},i);await R.w(p,1300);await R.shot(p,`v3_${k}_map${i}`)}}
 await R.tod36(p,'day');
 // 紙偶
 await R.go(p,'craft23');await R.w(p,2400);await R.clr(p);await p.locator('.m34k .m34c',{hasText:/五個好朋友/}).first().click().catch(e=>console.log('點不到紙偶',k));await R.w(p,600);await p.locator('.m34k .m34go').first().click();await R.w(p,900);await p.click('#cr23next');await R.w(p,700);
 const pts=await p.evaluate(()=>{const svg=document.getElementById('cr23svg');const q=document.createElementNS('http://www.w3.org/2000/svg','path');q.setAttribute('d',__ev(`__H23.art.CR['pal36'].cut[0]`));svg.appendChild(q);const L=q.getTotalLength(),m=svg.getScreenCTM(),o=[];for(let i=0;i<=80;i++){const a=q.getPointAtLength(L*i/80);const P=svg.createSVGPoint();P.x=a.x;P.y=a.y;const r=P.matrixTransform(m);o.push([r.x,r.y])}q.remove();return o});await p.mouse.move(...pts[0]);await p.mouse.down();for(const q of pts)await p.mouse.move(...q);await p.mouse.up();
 await p.waitForFunction(()=>document.querySelector('#cr23tools.cr23t2'),null,{timeout:6000}).catch(()=>console.log('no t2'));await R.w(p,500);await p.click('#cr23next');await R.w(p,500);await p.click('#cr23next');await R.w(p,800);await R.shot(p,`v3_${k}_glue`);await R.aud(p,`v3_${k}_glue`,{contrast:0});
 console.log(k,p.errs.slice(0,3));await p.context().close()}
await b.close()})();
