// T30 寫字：新字的筆畫資料疊在遊戲字形上（每一筆編號、起點圓點），看路線和字形一不一樣；ㄢ ㄣ ㄤ ㄥ ㄦ、結合韻、t～z
const T=require('./t30lib.js');
const CHS=(process.env.CHS||'ㄢ,ㄣ,ㄤ,ㄥ,ㄦ,ㄧㄠ,ㄨㄛ,ㄩㄝ,t,u,v,w,x,y,z').split(',');
(async()=>{const b=await T.L.chromium.launch();
const {page,ev,W,shot,kill,errs}=await T.open(b,{save:T.L.save40('princess',{chDone:60,ch:59,progs:Array(60).fill(10)})});
const log=(...a)=>console.log(...a);
if(process.env.PROBE){await ev(`hush();setCh(55);S.lock=false;startLevel(0)`);await W(1400);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(500);
 await ev(`(()=>{S.qs=['write:ㄢ:1'];S.q=0;renderQ()})()`);await W(2500);
 log(await ev(`(()=>{const p=document.querySelector('.stage .play');return [...p.querySelectorAll('svg,canvas')].map(s=>{const r=s.getBoundingClientRect();return s.tagName+' '+(s.getAttribute('viewBox')||'')+' cls='+s.getAttribute('class')+' ['+[r.x,r.y,r.width,r.height].map(Math.round)+'] parent='+s.parentElement.className}).join('\\n')})()`));
 log(await ev(`(()=>{const p=document.querySelector('.stage .play');return p.innerHTML.slice(0,1500)})()`));await b.close();return}
await ev(`hush();setCh(55);S.lock=false;startLevel(0)`);await W(1400);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(500);
for(const c of CHS){
 await ev(`(()=>{hush();S.lock=false;S.qs=['write:${c}:1'];S.q=0;renderQ()})()`);await W(2600);
 const r=await ev(`(()=>{const C=window.__WR&&__WR.CH['${c}'];if(!C)return 'NO DATA';
   const pads=[...document.querySelectorAll('.stage .play svg')].filter(s=>(s.getAttribute('viewBox')||'').startsWith('0 0 100'));
   const info=pads.map(s=>s.getAttribute('class')+':'+(s.getAttribute('viewBox'))).join(' ');
   return JSON.stringify({kind:C.kind,grid:C.grid,forms:C.forms.length,strokes:C.forms[0].length,pads:info})})()`);
 log(c,r);
 // 疊畫：每一個寫字格（.wr 格子裡 viewBox 0 0 100 100 的那一張）畫上全部筆畫
 await ev(`(()=>{const C=window.__WR.CH['${c}'];const col=['#FF3B6B','#1E9BFF','#18B26B','#FF9A1E','#9B4BFF'];
   const cells=[...document.querySelectorAll('.stage .play svg')].filter(s=>(s.getAttribute('viewBox')||'').startsWith('0 0 100'));
   cells.slice(0,1).forEach(s=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('id','t30ov');
    g.innerHTML=C.forms[0].map((E,i)=>{const pts=E.points||E;const p0=pts[0];return '<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+col[i%5]+'" stroke-width="2.4" stroke-linecap="round" opacity=".9"/><circle cx="'+p0[0]+'" cy="'+p0[1]+'" r="3.4" fill="'+col[i%5]+'"/><text x="'+(p0[0]+4)+'" y="'+(p0[1]-3)+'" font-size="9" fill="'+col[i%5]+'" font-weight="800">'+(i+1)+'</text>'}).join('');s.appendChild(g)})})()`);
 await W(300);const box=await ev(`(()=>{const p=document.querySelector('.stage .play');const r=p.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}})()`);
 await shot('pw_'+encodeURIComponent(c).replace(/%/g,''),{clip:box});
}
log('ERRS',JSON.stringify(T.clean(errs).slice(0,8)));await b.close()})();
