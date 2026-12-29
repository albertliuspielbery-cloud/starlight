// 改過的畫面：大門提示、認識新朋友、評分卡、合照、農場四時段、送願望星、收藏櫃願望星抽屜、房間
const R=require('./r2');(async()=>{const b=await R.launch();
for(const k of (process.argv[2]||'ac').split('')){const hero=k==='b'||k==='d'?'prince':'princess';const wish={l:[],n:0,c:{y:3,g:2,p:1,b:1,o:2,v:1,r:2,w:1,n:1,gold:1},q:['r','n'],d:'',k:14};
 const p=await R.open(b,k,{hero,save:{name:'小星星',wallet:3456},v2:{wish36:{l:[],c:{},q:['r','n'],d:'',k:0}}});
 await R.go(p,'park');await R.w(p,2300);await R.clr(p);await R.w(p,250);await R.shot(p,`v1_${k}_park`);
 await R.ev(p,`(()=>{hush();MEET36.open('mia',{again:1})})()`);await R.w(p,900);await R.shot(p,`v1_${k}_meet`);await R.clr(p);
 for(const ph of ['dawn','dusk','night']){await R.tod36(p,ph);await R.go(p,'farm');await R.w(p,1500);await R.clr(p);await R.w(p,250);await R.shot(p,`v1_${k}_farm_${ph}`)}
 console.log(k,p.errs.slice(0,3));await p.context().close()}
await b.close()})();
