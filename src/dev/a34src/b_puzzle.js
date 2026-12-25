/* ---------- 11. 章末禮物（第 71～75 章）＋愛心拼圖；第 75 章之後接季完結 ---------- */
const NBK='pz33';
const nbGet=()=>{try{const o=V2[NBK];return o&&typeof o==='object'?o:{}}catch(e){return {}}};
const nbSet=c=>{try{const o=nbGet();if(o[c])return false;o[c]=1;V2[NBK]=o;save2();return true}catch(e){return false}};
const nbOn=c=>!!(nbGet()[c]||S.chDone>=c);
const nbCount=()=>CH13.filter(nbOn).length;
const gotN=no=>DATA.NB.filter(([c])=>nbOn(c)&&c!==no).map(n=>n[1]);
function nbHTML(cur){return `<div class="s13nb"><div class="s13nbh"><b>${esc(DATA.NBT.title||'愛心拼圖')}</b></div><div class="s13nbb"><span class="s13hrt">${heartSVG(gotN(cur))}</span>
 <div class="s13nbrow">${DATA.NB.map(([c,k,nm])=>{const on=nbOn(c)&&c!==cur;return `<button class="s13st${on?' on':''}${c===cur?' now':''}" data-c="${c}" aria-label="${esc(nm)}"><span class="s13sti">${pieceSVG(k,on)}</span><small>${esc(nm)}</small></button>`}).join('')}</div></div></div>`}
// 拼上一片（她自己拼）：發亮的那一片在下面等，點一下或拖上去（不動的話三秒自己飛）→ 轉一圈飛進愛心 → 其他片一片一片跳起來跟它打招呼；五片都到齊，愛心整顆亮、飄出小愛心
function nbStamp(host,c,after){const n=DATA.NB.find(x=>x[0]===c);if(!n){after&&after();return}
 nbSet(c);const k=n[1],calm=RM();host.innerHTML=nbHTML(c)+`<p class="s13nbp">${esc(n[3])}</p><button class="btn" id="s13nbok">${esc(DATA.NBT.ok||'好棒！')}</button>`;
 const btn=host.querySelector(`.s13st[data-c="${c}"]`),slot=btn&&btn.querySelector('.s13sti'),ht=host.querySelector('.s13hrt'),ok=host.querySelector('#s13nbok'),tx=host.querySelector('.s13nbp');const alive=()=>slot&&slot.isConnected;
 const T5=(f,at,l,g)=>{try{tone(f,at||0,l||.14,'triangle',g||.07)}catch(e){}};
 const say2=()=>say([n[3]].concat(c===SZ.c0+4?[{pause:250},DATA.NBT.full]:[]));
 let st=0;const land=()=>{if(!alive())return;ht.innerHTML=heartSVG(gotN(0));ht.classList.add('lit');slot.innerHTML=pieceSVG(k,true);slot.style.opacity='';btn.classList.add('on');btn.classList.remove('wait');tx.classList.remove('hid');ok.classList.remove('hid');try{sfx('gem')}catch(e){}say2();if(calm)return;
   try{burstEl(ht,16)}catch(e){}const gs=gotN(0);const pcs=gs.map(q=>ht.querySelector('.a34pc'+q)).filter(Boolean);const hop=(e,d,y)=>{try{e.animate([{transform:'translate(0,0)'},{transform:`translate(0,${y}px)`,offset:.4},{transform:'translate(0,0)'}],{duration:420,delay:d,easing:'ease-out'})}catch(_){}};
   const me=ht.querySelector('.a34pc'+k);if(me)hop(me,0,-7);pcs.filter(p=>p!==me).forEach((p,i)=>{hop(p,300+i*170,-5);T5([523,587,659,784][i],.3+i*.17)});
   if(gs.length>=5){const R=ht.getBoundingClientRect();pcs.forEach((p,i)=>hop(p,1250+i*110,-6));[523,659,784,1047,1319].forEach((f,i)=>T5(f,1.25+i*.11,.24,.08));for(let i=0;i<10;i++){const d=document.createElement('i');d.className='s13fh';d.innerHTML='<svg viewBox="0 0 40 40"><path d="M20 35 C4 23 5 8 14 8 Q18 8 20 13 Q22 8 26 8 C35 8 36 23 20 35Z" fill="'+['#FFC23D','#6FB4F5','#7CCB73','#B892F2','#FF7F98'][i%5]+'"/></svg>';d.style.cssText=`left:${R.left+R.width*(.1+.8*Math.random())}px;top:${R.top+R.height*.6}px;animation-delay:${(1.2+i*.12).toFixed(2)}s;--dx:${Math.round((Math.random()-.5)*90)}px`;document.body.appendChild(d);setTimeout(()=>d.remove(),4600)}try{confetti()}catch(e){}}};
 const fly=(x0,y0)=>{if(st)return;st=1;clearTimeout(tm);if(!alive())return;const a=slot.getBoundingClientRect(),h=ht.getBoundingClientRect(),z=Math.max(a.width,h.width*.42);btn.classList.remove('wait');{const hd=btn.querySelector('.s13hd');if(hd)hd.remove()}const cl=document.createElement('div');cl.className='s13fly';cl.innerHTML=pieceSVG(k,true);const sx=x0==null?a.left+a.width/2:x0,sy=y0==null?a.top+a.height/2:y0,ex=h.left+h.width/2,ey=h.top+h.height/2;cl.style.cssText=`left:${ex-z/2}px;top:${ey-z/2}px;width:${z}px;height:${z}px`;slot.style.opacity='.15';document.body.appendChild(cl);[392,494,587].forEach((f,i)=>T5(f,i*.1,.1,.06));
  let an=null;try{an=cl.animate([{transform:`translate(${sx-ex}px,${sy-ey}px) rotate(0deg)`},{transform:`translate(${(sx-ex)*.45+40}px,${(sy-ey)*.4-h.height*.42}px) rotate(200deg)`,offset:.55},{transform:'translate(0,0) rotate(360deg)'}],{duration:900,easing:'cubic-bezier(.4,.1,.4,1)',fill:'both'})}catch(e){}
  setTimeout(()=>{cl.remove();land()},an?900:60)};
 let tm=0;if(calm||!slot){setTimeout(()=>{if(alive()){st=1;land()}},0)}else{slot.innerHTML=pieceSVG(k,true);btn.classList.add('wait');tx.classList.add('hid');ok.classList.add('hid');try{btn.insertAdjacentHTML('beforeend','<span class="uxhand s13hd">'+(typeof CHAND!=='undefined'?CHAND:'')+'</span>')}catch(e){}
  let g=null;const pt=e=>[e.clientX,e.clientY];btn.style.touchAction='none';btn.addEventListener('pointerdown',e=>{if(st)return;clearTimeout(tm);const hd=btn.querySelector('.s13hd');if(hd)hd.remove();g={id:e.pointerId,p:pt(e),mv:0};try{btn.setPointerCapture(e.pointerId)}catch(_){}});
  btn.addEventListener('pointermove',e=>{if(!g||st||e.pointerId!==g.id)return;const p=pt(e);g.mv=Math.max(g.mv,Math.hypot(p[0]-g.p[0],p[1]-g.p[1]));slot.style.transform=`translate(${p[0]-g.p[0]}px,${p[1]-g.p[1]}px)`;slot.style.position='relative';slot.style.zIndex=5});
  const up=e=>{if(!g||st)return;const p=pt(e),q=g;g=null;slot.style.transform='';if(e.type==='pointercancel'){tm=setTimeout(()=>fly(),2500);return}fly(q.mv>8?p[0]:null,q.mv>8?p[1]:null)};btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up);tm=setTimeout(()=>fly(),3200)}
 const t0=Date.now();let on=0;if(ok)ok.onclick=()=>{if(on||Date.now()-t0<450||ok.classList.contains('hid'))return;on=1;hush();after&&after()}}
window.PZ33={open(after){const ov=overlay(screen,`<div class="card s13nbcard">${nbHTML(0)}<p class="s13nbp">${esc(nbCount()>=5?DATA.NBT.full:DATA.NBT.tap)}</p><button class="btn" id="s13nbx">${esc(DATA.NBT.ok||'好棒！')}</button></div>`);
  say([nbCount()>=5?DATA.NBT.full:DATA.NBT.open]);
  $$('.s13st',ov).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;const k=c-SZ.c0;if(b.classList.contains('on')){sfx('gem');say([(FIN13.badge||[])[k]||''])}else{say([FIN13.badge_no||'這一片還沒拼上喔！']);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}});
  $('#s13nbx',ov).onclick=()=>{hush();ov.remove();after&&after()};return ov},get:nbGet,count:nbCount,stamp:nbStamp};
