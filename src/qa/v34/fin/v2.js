// 送願望星、收藏櫃抽屜、房間掛新的星、評分卡
const R=require('./r2');(async()=>{const b=await R.launch();
for(const k of (process.argv[2]||'ac').split('')){const hero=k==='b'||k==='d'?'prince':'princess';const L=['r','w','n','y','g','p','b','o','v','gold','r','n'];const wl=L.map((c,i)=>[c,'12/'+(17+i)]);
 const p=await R.open(b,k,{hero,save:{name:'小星星',wallet:3456},v2:{festAutoOff:1,wish36:{l:wl,n:14,c:{y:3,g:2,p:1,b:1,o:2,v:1,r:2,w:1,n:1,gold:1},q:[],d:'',k:0}}});
 await R.go(p,'title');await R.w(p,900);await R.ev(p,`(()=>{document.querySelectorAll('.overlay').forEach(x=>x.remove());WISH36.openParent()})()`);await R.w(p,700);await R.shot(p,`v2_${k}_wish0`);await R.aud(p,`v2_${k}_wish0`,{contrast:0});
 for(const s of ['r','w','n']){await p.evaluate(s=>{const e=document.querySelector(`.w36b[data-c="${s}"]`);e&&e.click()},s);await R.w(p,700)}await R.shot(p,`v2_${k}_wish3`);
 await R.clr(p);await R.ev(p,`(()=>{const r=homeHub();const h=[...document.querySelectorAll('.hrow[data-k="rate36"]')].pop();if(h)h.click();else console.log('no rate')})()`);await R.w(p,700);await R.shot(p,`v2_${k}_rate`);await R.aud(p,`v2_${k}_rate`,{contrast:0});
 await R.ev(p,`V2.wish36.q=[];1`);await R.go(p,'home29');await R.w(p,1200);await R.clr(p);await p.evaluate(()=>{const e=document.querySelector('.h29hit[data-k="cab"]');e.dispatchEvent(new MouseEvent('click',{bubbles:true}))});await R.w(p,3600);await p.evaluate(()=>{const t=document.querySelector('.h29tab[data-g="wish36"]');if(t)t.click()});await R.w(p,500);await R.shot(p,`v2_${k}_cab`);await R.aud(p,`v2_${k}_cab`,{contrast:0});
 for(const ph of ['day','night']){await R.tod36(p,ph);await R.go(p,'room');await R.w(p,2600);await R.clr(p);await R.w(p,300);await R.shot(p,`v2_${k}_room_${ph}`)}
 console.log(k,p.errs.slice(0,3));await p.context().close()}
await b.close()})();
