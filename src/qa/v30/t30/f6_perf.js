// T30 效能：iPhone 390×844，第十季場景（題目畫面、故事、大結局、護照遊戲）每秒幾格、動畫數；lite 模式動畫要停
const T=require('./t30lib.js');
(async()=>{const b=await T.L.chromium.launch();
const {page,ev,W,shot,kill,audit,errs}=await T.open(b,{vp:process.env.VP||'ph',save:T.L.save40('princess',{chDone:60,ch:59,progs:Array(60).fill(10)})});
const log=(...a)=>console.log(...a);
const fps=()=>page.evaluate(()=>new Promise(r=>{let n=0,t0=performance.now(),mx=0,last=t0;const f=t=>{n++;mx=Math.max(mx,t-last);last=t;if(t-t0<3000)requestAnimationFrame(f);else r({fps:Math.round(n*1000/(t-t0)),worst:Math.round(mx),anims:document.getAnimations().filter(a=>a.playState==='running').length,nodes:document.querySelectorAll('#screen *').length})};requestAnimationFrame(f)}));
const scene=async(n,js,w=2500)=>{await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());${js}`);await W(w);await kill();const a=await fps();
 await ev(`document.body.classList.add('lite')`);await W(600);const l=await fps();await ev(`document.body.classList.remove('lite')`);log(n,'normal',JSON.stringify(a),'lite',JSON.stringify(l))};
const lv=(c,code)=>`setCh(${c-1});S.lock=false;startLevel(0);setTimeout(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click();setTimeout(()=>{S.qs=[${JSON.stringify(code)}];S.q=0;renderQ()},400)},1200)`;
await scene('ch51 baseline',lv(51,'quiz:圓圓地球'),3200);
for(const [c,code] of [[56,'quiz:亞洲鄰居'],[57,'quiz:歐洲城堡'],[58,'quiz:美洲瀑布'],[59,'quiz:非洲草原'],[60,'quiz:世界朋友']])await scene('ch'+c,lv(c,code),3200);
await scene('quest60',lv(60,'quest30:60'),3600);
await scene('story56',`setCh(55);S.prog=0;go('story')`,2500);
await scene('pass30park',`S.from='park';go('pass30')`,2500);
await scene('room',`go('room')`,2500);
await shot('pf_ch58');
log('ERRS',JSON.stringify(T.clean(errs).slice(0,8)));await b.close()})();
