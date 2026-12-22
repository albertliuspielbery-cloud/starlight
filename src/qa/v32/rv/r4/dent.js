// 小牙醫：連玩三局（刷刷牙、找細菌、數牙齒），真的用滑鼠刷；小孩反應 1.2 秒
(async()=>{const H=await require('./h.js')({vp:process.env.VP});const {page,ev,W,shot,mark,says,until,tap,rect,now}=H;
const modes=(process.env.MODES||'brush,germ,count').split(',');
if(process.env.SEA)await ev(`BIG31.own('dent32_sea');V2.dt32v='sea';save2()`);
await ev(`go('park')`);await W(1500);
for(let R=0;R<modes.length;R++){const m=modes[R];
 if(R===0){await ev(`S.from='park';go('dent32')`)}else{await tap('.dt32again')}
 await mark();let t=await until(`!!document.querySelector('.gc9opt[data-v="${m}"]')`);await W(700);await shot(m+'_menu');console.log(`== 第${R+1}局 ${m}：選單出來 ${t.toFixed(1)}s`,'卡片可點？',JSON.stringify(await rect(`.gc9opt[data-v="${m}"]`)));
 await W(500);await tap(`.gc9opt[data-v="${m}"]`);await W(1200);if(await ev(`!!document.querySelector('#gc9go')`))await tap('#gc9go');let last=Date.now();let first=0,maxw=0,maxat='';const waits=[];
 const rec=(n)=>{const w=(Date.now()-last)/1000;waits.push(n+':'+w.toFixed(1));if(w>maxw){maxw=w;maxat=n}};const act=()=>{last=Date.now();if(!first){first=now()}};
 let strokes=0,shots={};const ps=[];
 for(let k=0;k<900;k++){
  const s=JSON.parse(await ev(`JSON.stringify({end:!!document.querySelector('.dt32end'),wp:document.querySelectorAll('.dt32bench.on .dt32wp').length,gm:document.querySelectorAll('.dt32gm:not(.pop)').length,hand:!!document.querySelector('.dt32hand'),pz:!!document.querySelector('.dt32pz:not(.ok)')&&!document.querySelector('.dt32pz.ok'),chk:!!document.querySelector('.dt32chk')&&!document.querySelector('.dt32chk.ok'),nb:!!document.querySelector('.dt32nb')&&!document.querySelector('.dt32nb.ok'),tg:(document.querySelector('.dt32tg b')||{}).textContent||'',cur:__dt32state().cur})`));
  if(s.end){rec('結束');break}
  if(!s.cur){await W(80);continue}
  if(s.wp){rec('選病人');await W(300);if(!shots.wp){shots.wp=1;await shot(m+'_bench')}await W(900);await tap('.dt32bench.on .dt32wp');act();continue}
  if(s.hand){rec('握手');await W(300);await shot(m+'_ev_hand');await W(900);await tap('.dt32hand');act();await W(300);await shot(m+'_ev_hand2');continue}
  if(s.pz){rec('牙膏');await W(300);await shot(m+'_ev_paste');await W(900);await tap('.dt32pz[data-k="big"]');await W(1500);await tap('.dt32pz[data-k="pea"]');act();await W(300);continue}
  if(s.chk){rec('請大人');await W(300);await shot(m+'_ev_check');await W(900);await tap('.dt32chk');act();await W(500);continue}
  if(s.nb){rec('數牙齒');await W(300);if(!shots.nb){shots.nb=1;await shot(m+'_count')}
    const n=await ev(`document.querySelectorAll('.dt32tt:not(.dim)').length`);for(let i=0;i<n;i++){const r=await page.evaluate(i=>{const e=[...document.querySelectorAll('.dt32tt:not(.dim)')][i];const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width,r.height]},i);if(i===0)console.log('   牙齒大小',r.slice(2).map(Math.round).join('x'));await page.mouse.click(r[0],r[1]);await W(500);if(i===1&&!shots.nb2){shots.nb2=1;await shot(m+'_count2')}}
    await W(400);await tap(`.dt32nb[data-n="${n}"]`);act();await W(300);continue}
  if(s.gm){rec('刷');const st=Date.now();await W(400);const c=ps.length;await shot(m+'_close'+c);await W(800);let guard=0;
   while(await ev(`document.querySelectorAll('.dt32gm:not(.pop)').length>0&&!!document.querySelector('.dt32cu')&&__dt32state().cur`)&&guard++<40){
    const p=await page.evaluate(tg=>{const A=[...document.querySelectorAll('.dt32gm:not(.pop)')];const a=tg?A.find(e=>e.getAttribute('aria-label')==='細菌 '+window.__tg)||A[0]:A[0];if(!a)return null;const r=a.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width]},s.tg);if(!p)break;
    if(s.tg){// 不會讀字母的小孩：先隨便刷一隻
    }
    await page.mouse.move(p[0]-40,p[1]);await page.mouse.down();for(let j=0;j<2;j++){for(let q=0;q<5;q++){await page.mouse.move(p[0]-40+q*20,p[1]+(q%2)*4);await W(22)}for(let q=0;q<5;q++){await page.mouse.move(p[0]+40-q*20,p[1]);await W(22)}}if(guard===2)await shot(m+'_brush'+c);await page.mouse.up();strokes++;await W(180);
    if(s.tg&&guard>14){await ev('__dt32auto()');}}
   ps.push(((Date.now()-st)/1000).toFixed(1));act();await W(600);await shot(m+'_clean'+c);let sm=await until(`!__dt32state().cur&&[...document.querySelectorAll('.dt32mbox')].length>0`,1500);await W(600);if(!shots.sm){await shot(m+'_after'+c)}continue}
  await W(80)}
 const total=now();await W(900);await shot(m+'_end');await W(500);
 console.log(`   一局 ${total.toFixed(0)}s 第一個動作 ${first.toFixed(1)}s 最長等 ${maxw.toFixed(1)}s(${maxat}) 刷每位 ${ps.join('/')}s 刷了${strokes}下`);console.log('   等待',waits.join(' '));
 console.log('   結束卡:',await ev(`(document.querySelector('.dt32ec')||{}).innerText||''`).then(x=>x.replace(/\n+/g,' | ')));await says()}
await H.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
