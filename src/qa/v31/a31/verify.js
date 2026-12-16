// 3.1 審查修正：有改的畫面一次拍完、量位置（A31 2026-12-15）
// VP=pad|ph|phL  PARTS=hud,types,end64,fin,hop,chef,bag,frame,seat
const L=require('../../s7/lib.js');const fs=require('fs');
const VPS={pad:{width:1180,height:820},ph:{width:390,height:844},phL:{width:844,height:390}};
const vpk=process.env.VP||'pad';const VP=VPS[vpk];
const P=new Set((process.env.PARTS||'hud,types,seat,end64,fin,hop,chef,bag,frame').split(','));
const OUT=__dirname+'/shots/v/';fs.mkdirSync(OUT,{recursive:true});
const res={};const resf=OUT+'verify_'+vpk+'.json';
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:VP,ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:60,progs:Array(65).fill(10),diff:'mid',sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
const shot=async n=>{await page.screenshot({path:OUT+n+'_'+vpk+'.jpg',type:'jpeg',quality:72})};
const clean=`hush();try{clearEnd()}catch(e){};document.querySelectorAll('.overlay').forEach(o=>o.remove());`;
const sv=()=>fs.writeFileSync(resf,JSON.stringify(res,null,1));
// 畫面裡小孩要點的東西：有沒有超出畫面、太小、被 ▶ 蓋住
const chk=()=>page.evaluate(()=>{const Wd=innerWidth,Hd=innerHeight;const out=[];const nx=document.querySelector('.nexthint');const nr=nx&&getComputedStyle(nx).display!=='none'&&nx.offsetParent!==null?nx.getBoundingClientRect():null;
 const els=[...document.querySelectorAll('.play button,.play [role=button],.play .s11dk,.play .s11pic,.play .s11numb')].filter(e=>e.offsetParent!==null);
 for(const e of els){const r=e.getBoundingClientRect();if(r.width<2)continue;const nm=(e.className&&e.className.baseVal===undefined?e.className:e.tagName)+'「'+(e.textContent||'').trim().slice(0,8)+'」';
  if(r.left<-1||r.top<-1||r.right>Wd+1||r.bottom>Hd+1)out.push('outside '+nm+' '+[r.left,r.top,r.width,r.height].map(Math.round));
  if(r.width<43.5||r.height<43.5)out.push('small '+nm+' '+[Math.round(r.width),Math.round(r.height)]);
  if(nr&&!(nr.right<r.left||nr.left>r.right||nr.bottom<r.top||nr.top>r.bottom))out.push('under▶ '+nm)}
 return out});
await ev(`V2.parkSeen=Object.assign(V2.parkSeen||{},{hop31:5,chef5:5,piggy5:5});save2()`);

if(P.has('hud')){for(const [nm,code] of [['stage',`setCh(60);S.level=0;S.prog=1;S.q=0;S.qs=['quiz:樂器教室'];go('stage')`],['world',`go('world')`]]){
  for(const big of [0,12]){await ev(clean+`try{BIG31.add(${big?12:0},'test')}catch(e){};S.wallet=${big?1234:200};${code}`);await W(1500);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click();document.querySelectorAll('.toast').forEach(t=>t.remove())})()`);await W(900);
   res['hud_'+nm+'_'+big]=await page.evaluate(()=>{const w=document.getElementById('wallet'),ic=document.querySelector('#bar .icons'),sb=document.getElementById('btnSound');const wr=w.getBoundingClientRect(),ir=ic.getBoundingClientRect();
    const bigE=w.querySelector('.w31b');const br=bigE?bigE.getBoundingClientRect():null;const t=br?document.elementFromPoint(br.left+br.width*.8,br.top+br.height/2):null;
    return {wallet:[wr.left,wr.right].map(Math.round),icons:[ir.left,ir.right].map(Math.round),gap:Math.round(ir.left-wr.right),bigHit:t?(w.contains(t)?'ok':(t.id||String(t.className))):'none',btn:Math.round(sb.getBoundingClientRect().width),txt:w.textContent}});
   await page.screenshot({path:OUT+'hud_'+nm+(big?'_big':'')+'_'+vpk+'.jpg',type:'jpeg',quality:80,clip:{x:0,y:0,width:VP.width,height:96}})}}
 await ev(`S.wallet=200`);sv()}

const TY=[['train31:ㄇㄠ|ㄕㄨ',61],['ten31:9+2',62],['pv31:ten',64],['pv31:build:23',64],['seat31:form',65],['seat31:who',61],['tally31:paint',63],['tally31:beat',62],['clk31:10',63],['order31:paint',63],['ph31:p',61]];
if(P.has('types')){for(const [code,ch] of TY){
  await ev(clean+`setCh(${ch-1});S.level=1;S.prog=1;S.q=0;S.qs=[${JSON.stringify(code)},'quiz:樂器教室'];go('stage')`);await W(1300);
  await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1600);
  const n=code.replace(/[:|+]/g,'_');const r={before:await chk()};await shot('t_'+n);
  if(code==='seat31:who'||code==='clk31:10'){await ev(`S.__auto&&S.__auto()`);await W(2600)}else{await ev(`S.__auto&&S.__auto()`);await W(900)}
  r.after=await chk();await shot('t_'+n+'_after');
  let ok=false;for(let k=0;k<30;k++){await W(400);const s=await ev(`S.q+'|'+S.screen`);if(!s.startsWith('0|stage')){ok=true;break}}r.pass=ok;res['t_'+n]=r}sv()}

if(P.has('seat')){for(const lv of [1,4]){await ev(clean+`setCh(60);S.level=${lv};S.prog=${lv};S.q=0;S.qs=['seat31:2-3','quiz:樂器教室'];go('stage')`);await W(1300);
  await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1600);
  res['seat_lv'+lv]={scene:await ev(`(document.querySelector('.stage .scene')||{}).className||''`),chk:await chk(),
   cut:await page.evaluate(()=>{const g=document.querySelector('.s11seat');if(!g)return null;const r=g.getBoundingClientRect();return [r.left,r.right,innerWidth].map(Math.round)})};await shot('seat_lv'+lv)}sv()}

if(P.has('end64')){await ev(clean+`go('title')`);await W(600);await ev(clean+`setCh(63);S.level=9;S.prog=9;S.q=0;S.qs=['quiz:'];go('stage')`);await W(1200);
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);await ev(`levelDone()`);await W(2600);
 for(let k=0;k<4;k++){const sc=await ev(`S.screen+'|'+(document.querySelector('.overlay')?1:0)`);if(!sc.startsWith('stage'))break;
  const pet=await ev(`(()=>{const p=document.querySelector('.s11petc');if(!p)return '';const r=p.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)+' svg='+(p.innerHTML.length)})()`);
  if(pet){res.end64dom=await page.evaluate(()=>{const o=[];let e=document.querySelector('.s11petc');for(let i=0;i<5&&e;i++){const r=e.getBoundingClientRect();o.push(String(e.className).slice(0,30)+' '+getComputedStyle(e).display+' '+Math.round(r.width)+'x'+Math.round(r.height));e=e.parentElement}return o});res.end64pet=pet;await W(800);await shot('end64_pet');break}
  await ev(`(()=>{const b=document.querySelector('#next,#cont,.overlay .btn');if(b)b.click()})()`);await W(1800)}sv()}

if(P.has('fin')){await ev(clean+`go('title')`);await W(600);await ev(clean+`S.chDone=Math.max(S.chDone,64);setCh(64);S.prog=10;go('chend')`);await W(1800);
 const st=[];for(let k=0;k<8;k++){const sc=await ev(`S.screen`);if(sc!=='story19')break;
  st.push(await page.evaluate(()=>{const e=document.querySelector('.st19');if(!e)return null;const R=x=>{const r=x.getBoundingClientRect();return String(x.className).slice(0,16)+':'+Math.round(r.top)+'-'+Math.round(r.bottom)};const m=e.querySelector('.st19main');return [e.className,e.scrollHeight,e.clientHeight,[...e.children].map(R).join(' '),m?[...m.querySelectorAll('*')].filter(x=>x.getBoundingClientRect().bottom>e.getBoundingClientRect().bottom-2).slice(0,6).map(R).join(' '):'']}));if(k===0)await shot('fin_story0');
  await ev(`hush();(()=>{const b=[...document.querySelectorAll('.st19 button')].pop();if(b)b.click()})()`);await W(1300)}
 res.st31end=st;await W(1200);await shot('fin65_a');await W(2500);await shot('fin65_b');await W(4000);await shot('fin65_c');
 res.fin=await page.evaluate(()=>{const f=document.querySelector('.fin11');if(!f)return 'no fin11';const o={};['.endh','.endp','.fromdoor'].forEach(s=>{const e=f.querySelector(s);if(e){const cs=getComputedStyle(e);o[s]=[cs.opacity,cs.animationName,cs.backgroundColor].join(' ')}});return o});sv()}

try{if(P.has('hop')){await ev(clean+`S.from='park';go('hop31')`);await W(1300);
 await ev(`(()=>{const b=document.querySelector('.gc9opt[data-v="num"]')||document.querySelector('.hs31mc[data-v="num"]');b&&b.click();const g=document.querySelector('#gc9go');g&&g.click()})()`);await W(2600);
 res.hop=await page.evaluate(()=>{const sv=document.querySelector('.hs31play>.hs31bg');const vb=(sv.getAttribute('viewBox')||'').split(' ').map(Number);const r=sv.getBoundingClientRect();const hz=r.top+(250-vb[1])*r.height/vb[3];
  const c10=document.querySelector('.hs31c[data-n="10"]').getBoundingClientRect(),c1=document.querySelector('.hs31c[data-n="1"]').getBoundingClientRect(),c7=document.querySelector('.hs31c[data-n="7"]').getBoundingClientRect();
  return {horizon:Math.round(hz),cell10top:Math.round(c10.top),cell7:[Math.round(c7.width),Math.round(c7.height)],cell1bottom:Math.round(c1.bottom),H:innerHeight}});
 await shot('hop_num');sv()}}catch(e){res.hopErr=String(e).slice(0,200);await shot('hop_err')}

if(P.has('chef')){await ev(clean+`S.from='park';go('chef5')`);await W(1500);
 res.chef=await page.evaluate(()=>{const g=document.querySelector('#ch5go');const r=g.getBoundingClientRect();const d=document.querySelector('#ch5diffs').getBoundingClientRect();return {go:[r.top,r.bottom].map(Math.round),diffs:Math.round(d.top),H:innerHeight,cards:document.querySelectorAll('#ch5modes .ch5opt').length}});
 await shot('chef_menu');sv()}

if(P.has('bag')){await ev(clean+`BIG31.add(6,'test');go('title')`);await W(1200);await ev(`BIG31.openBag()`);await W(1200);
 res.bag=await page.evaluate(()=>{const c=document.querySelector('.g31bag').getBoundingClientRect();return [c.left,c.right,innerWidth].map(Math.round)});await shot('bag_open');await ev(clean);sv()}

try{if(P.has('frame')){for(const c of [53,55,51]){for(let t=0;t<3;t++){await ev(clean+`setCh(${c-1});S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`);await W(1500);if(await ev(`S.screen`)==='stage')break}
  await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(2200);
  res['frame'+c]=await page.evaluate(()=>{const st=document.querySelector('.stage');if(!st)return 'no stage';const t=document.querySelector('.stage .talk')||document.querySelector('.stage .bubble');const r=st.getBoundingClientRect();const tr=t?t.getBoundingClientRect():null;return {band:window.SCN31&&SCN31.lastBand,talkBottom:tr?Math.round(tr.bottom-r.top):null,stageH:Math.round(r.height)}});
  await shot('frame_ch'+c)}sv()}}catch(e){res.frameErr=String(e).slice(0,200);await shot('frame_err')}

res.errs=errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,10);sv();console.log(JSON.stringify(res).slice(0,6000));await b.close()})();
