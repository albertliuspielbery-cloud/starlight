/* ---------- 1. 轉轉地球 spin9 ---------- */
Object.assign(T,/*T9*/{
 SP_DAY:'轉一轉地球，讓台灣轉到太陽照得到的那一邊，變成白天！',SP_NIGHT:'轉一轉地球，讓台灣轉到太陽照不到的那一邊，變成晚上！',SP_OTHER:'先把台灣轉到白天！',
 SP_HOW:'用手指左右滑一滑地球，地球就會轉。',SP_OKD:'台灣變白天了！對著太陽的那一面，就是白天。',SP_OKN:'台灣變晚上了！背對太陽的那一面，就是晚上。',
 SP_WHY:'太陽沒有下山去睡覺，是地球轉過去了。',SP_WD:'這一邊是晚上喔，要轉到太陽照得到的那一邊。',SP_WN:'這一邊太陽照得到，是白天喔，要轉到暗暗的那一邊。',
 SP_BACK:'台灣跑到地球後面去了，轉回來看看。',SP_O2:'台灣是白天的時候，地球的另一邊呢？按一下，走到地球後面看看。',SP_GO:'走到地球後面看看',
 SP_O3:'這是地球的另一邊，有南美洲。南美洲現在是白天，還是晚上？',SP_OOK:'是晚上！台灣是白天的時候，地球另一邊的小朋友正在睡覺。',SP_OW:'看看南美洲，太陽照得到嗎？',
 SP_SUN:'太陽好亮，不可以直接用眼睛看太陽喔！',W_DAY:'白天',W_NIGHT:'晚上'
}/*/T9*/);
const TWLL=[121,23.7],SALL=[-60,-14];
function bSpin(play,sp){begin();let a=ARG('spin9');if(a==='tw')a='tw_day';if(!['tw_day','tw_night','other'].includes(a))a=pick(S.diff==='hard'?['tw_day','tw_night','other']:['tw_day','tw_night']);
 if(a==='other'&&S.diff!=='hard')a='tw_day';const want=a==='tw_night'?'night':'day';S.last=a;
 const thr=byD(.02,.15,.15);const l00=want==='day'?TWLL[0]-42:TWLL[0]+42;
 P(want==='day'?(a==='other'?'先把<b class="kw">台灣</b>轉到<b class="kw">白天</b>':'把<b class="kw">台灣</b>轉到<b class="kw">白天</b>'):'把<b class="kw">台灣</b>轉到<b class="kw">晚上</b>',[a==='other'?T.SP_OTHER:want==='day'?T.SP_DAY:T.SP_NIGHT,_(),S.__sp9?'':T.SP_HOW],sp);S.__sp9=1;
 play.innerHTML=`<div class="s9spin${land()?' land':''}"><div class="s9sun" aria-label="太陽">${A9.sun()}</div><div class="s9gw"></div><div class="s9side"><div class="s9arr"><button class="s9rb" data-d="-1" aria-label="往左轉">◀</button><button class="s9rb" data-d="1" aria-label="往右轉">▶</button></div><div class="s9pick"></div></div></div>`;
 const gw=$('.s9gw',play),sun=$('.s9sun',play),side=$('.s9side',play);let step=1,done=false,lj=l00;
 const G=mkGlobe(gw,{lon:l00,onEnd:mv=>{if(mv)judge()},canDrag:()=>step===1&&!done});
 const arrow=S.diff==='easy'?G.mark('tw',TWLL[0],TWLL[1],`<g class="s9pt"><circle r="15" fill="none" stroke="#FFE27A" stroke-width="3.4" stroke-dasharray="5 4"/></g>`):G.mark('tw',TWLL[0],TWLL[1],`<circle r="14" fill="none" stroke="#FFE27A" stroke-width="2.4" opacity=".8"/>`);
 const zone=()=>{const [x,,z]=G.xyz(...TWLL);if(z<.08)return 'back';return x<-thr?'day':x>thr?'night':'mid'};
 const judge=()=>{if(done||S.lock||step!==1)return;const zn=zone();
  if(zn===want){done=true;const ok=want==='day'?T.SP_OKD:T.SP_OKN;okMark(gw);if(a==='other'){tone(880,0,.14,'triangle',.08);SAY([ok]);step=2;G.spinTo(TWLL[0]+45,400);later(stepTwo,1600);return}OK(gw,[ok,_(),T.SP_WHY]);return}
  const dl=Math.abs(((G.lon()-lj)%360+540)%360-180);lj=G.lon();
  if(zn==='mid')return;
  if(zn==='back'){PS(T.SP_BACK);return}
  if(dl<25)return;   // 只是輕輕摸一下，不算錯
  W(gw);G.spinTo(l00,500).then(()=>{lj=l00})};
 $$('.s9rb',play).forEach(b=>b.onclick=()=>{if(done||S.lock||step!==1)return;G.spinTo(G.lon()+(+b.dataset.d)*-32,420).then(judge)});
 sun.onclick=()=>PS(T.SP_SUN);
 function stepTwo(){if(!play.isConnected)return;P('台灣是白天的時候，<b class="kw">另一邊</b>呢？',[T.SP_O2],true);
  $('.s9pick',play).innerHTML=`<button class="s9okb s9go">${T.SP_GO} ↻</button>`;$('.s9go',play).onclick=goBack}
 let back=null;
 function goBack(){if(step!==2)return;step=3;$('.s9pick',play).innerHTML='';gw.innerHTML='';sun.classList.add('r');play.querySelector('.s9spin').classList.add('back');
  back=mkGlobe(gw,{lon:TWLL[0]+45+180,tilt:14,drag:false,cls:'flip'});back.mark('sa',SALL[0],SALL[1],`<circle r="18" fill="none" stroke="#FFE27A" stroke-width="3" stroke-dasharray="5 4"/>`);
  P('南美洲現在是<b class="kw">白天</b>還是<b class="kw">晚上</b>？',[T.SP_O3],true);
  $('.s9pick',play).innerHTML=`<div class="s9dn"><button class="s9dc" data-v="day">${A9.sun()}<b>${T.W_DAY}</b></button><button class="s9dc" data-v="night">${A9.moon()}<b>${T.W_NIGHT}</b></button></div>`;
  $$('.s9dc',play).forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.v!=='night'){W(b);return}okMark(b);OK(b,[T.SP_OOK])})}
 S.hint=m=>{if(step===3){if(m===1)PS(T.SP_OW);else{PS(OLD.glow);glow($('.s9dc[data-v="night"]',play))}return}
  if(m===1)PS(want==='day'?T.SP_WD:T.SP_WN);else{PS(OLD.glow);glow(want==='day'?sun:gw);glow($(`.s9rb[data-d="${want==='day'?-1:1}"]`,play))}};
 S.__auto=async()=>{if(step===1){await G.spinTo(want==='day'?TWLL[0]+45:TWLL[0]-45,60);judge()}
  for(let i=0;i<40&&step===2;i++)await new Promise(r=>setTimeout(r,80));if(step===2)goBack();if(step===3){const b=$('.s9dc[data-v="night"]',play);if(b)b.click()}};
 window.__s9g=G}

/* ---------- 2. 地圖找一找 find9 ---------- */
Object.assign(T,/*T9*/{
 FD_I:'把熱氣球拖到題目說的地方，也可以直接點地圖。',
 FQ_tw:'台灣在哪裡？',FQ_pa:'最大的海，太平洋在哪裡？',FQ_an:'最冷的洲，南極洲在哪裡？',FQ_as:'最大的洲，亞洲在哪裡？',FQ_eu:'歐洲在哪裡？',FQ_af:'非洲在哪裡？',FQ_na:'北美洲在哪裡？',FQ_sa:'南美洲在哪裡？',FQ_oc:'大洋洲在哪裡？',
 FQ_at:'大西洋在哪裡？',FQ_io:'印度洋在哪裡？',FQ_ar:'北極海在哪裡？',FQ_so:'南冰洋在哪裡？',
 FH_tw:'我們的家在哪裡？它是亞洲旁邊的一座島。',FH_pa:'台灣旁邊，最大的海在哪裡？',FH_an:'最冷的洲在哪裡？',FH_as:'最大的洲在哪裡？',
 NM_tw:'這是台灣。',NM_as:'這是亞洲。',NM_eu:'這是歐洲。',NM_af:'這是非洲。',NM_na:'這是北美洲。',NM_sa:'這是南美洲。',NM_oc:'這是大洋洲。',NM_an:'這是南極洲。',
 NM_pa:'這是太平洋。',NM_at:'這是大西洋。',NM_io:'這是印度洋。',NM_ar:'這是北極海。',NM_so:'這是南冰洋。',FD_AG:'再找找看！',
 FO_tw:'找到台灣了！台灣在亞洲，是一座島，旁邊就是最大的太平洋。',FO_pa:'這是太平洋，地球上最大的海！',FO_an:'南極洲最冷，到處都是冰，也沒有國家。',FO_as:'亞洲是最大的洲，台灣就在亞洲旁邊。',
 FI_tw:'台灣是一座小小的島，旁邊有一顆小星星。',FI_pa:'太平洋是最大的一片藍色的海，在地圖的中間。',FI_an:'南極洲在地圖的最下面，白白的。',FI_as:'亞洲是最大的一塊陸地。',FI_x:'慢慢看，找一找題目說的地方。'
}/*/T9*/);
const FD_ALL=['tw','pa','an','as','eu','af','na','sa','oc','at','io','ar','so'];
const nameOf=k=>k==='tw'?'台灣':CONT9[k]?CONT9[k].n:OCN9[k]?OCN9[k].n:k;
function findPool(){const c=CH();if(c<=51)return ['tw','pa'];if(c===52)return S.diff==='easy'?['tw','pa','an','as']:FD_ALL;return S.diff==='easy'?['tw','pa','as','an']:['tw','pa','an','as','af','sa','oc','eu','na']}
function bFind(play,sp){begin();let list=ARGS('find9',k=>FD_ALL.includes(k));if(!list.length)list=findPool();const t=pickNot(list,S.last);S.last=t;
 const hard=S.diff==='hard',desc=hard&&T['FH_'+t];const q=desc?T['FH_'+t]:T['FQ_'+t];
 const FHD={tw:'我們的<b class="kw">家</b>在哪裡？',pa:'台灣旁邊<b class="kw">最大的海</b>？',an:'<b class="kw">最冷的洲</b>在哪裡？',as:'<b class="kw">最大的洲</b>在哪裡？'};
 P(desc?FHD[t]:`<b class="kw">${nameOf(t)}</b>在哪裡？`,[q,_(),S.__fd9?'':T.FD_I],sp);S.__fd9=1;
 play.innerHTML=`<div class="s9find${land()?' land':''}"><div class="s9mapw">${mapSVG({oceans:S.diff==='easy'&&!OCN9[t]?false:false})}</div><div class="s9tray"><div class="s9bal" aria-label="熱氣球">${A9.balloon(true)}</div></div></div>`;
 const mw=$('.s9mapw',play),svg=$('svg',mw),bal=$('.s9bal',play);let done=false;
 const pickAt=(x,y)=>mapPick(svg,x,y,Math.max(22,svg.getBoundingClientRect().width*.04));
 const hiOver=k=>{$$('.s9ct',svg).forEach(p=>p.classList.toggle('s9hv',p.dataset.k===k))};
 const choose=(k,x,y)=>{if(done||S.lock||!k)return;hiOver(null);
  if(k!==t){W(mw);SAY([T['NM_'+k],_(),T.FD_AG]);flash(k);return}
  done=true;flash(k,true);okMark(mw);OK(mw,[T['FO_'+t]||T['NM_'+t]])};
 const flash=(k,keep)=>{try{if(CONT9[k]){const p=$(`.s9ct[data-k="${k}"]`,svg);if(p){p.classList.remove('s9fl');void p.getBBox();p.classList.add(keep?'s9got':'s9fl')}return}
  const xy=k==='tw'?{x:MX(TWC[0]),y:MY(TWC[1])}:OCN9[k]?{x:OCN9[k].mx,y:MY(OCN9[k].lat)}:null;if(!xy)return;
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','s9lab'+(keep?' keep':''));g.innerHTML=`<rect x="${xy.x-24}" y="${xy.y-17}" width="48" height="13" rx="6" fill="#fff" opacity=".92"/><text x="${xy.x}" y="${xy.y-7.5}" text-anchor="middle">${nameOf(k)}</text>`;svg.appendChild(g);if(!keep)setTimeout(()=>g.remove(),1800)}catch(e){}};
 drag9(bal,{hit:(x,y)=>{const r=svg.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom?svg:null},onDrop:(t0,x,y)=>choose(pickAt(x,y),x,y),
  onMove:(x,y)=>{const r=svg.getBoundingClientRect();hiOver(x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom?pickAt(x,y):null)},onTap:()=>PS(T.FD_I)});
 svg.addEventListener('click',e=>choose(pickAt(e.clientX,e.clientY),e.clientX,e.clientY));
 S.hint=m=>{if(m===1)PS(T['FI_'+t]||T.FI_x);else{PS(OLD.glow);flashHint()}};
 const flashHint=()=>{try{const xy=mapXY(svg,t);const r=mw.getBoundingClientRect();const d=document.createElement('i');d.className='s9ring';d.style.left=(xy.x-r.left)+'px';d.style.top=(xy.y-r.top)+'px';mw.appendChild(d);setTimeout(()=>d.remove(),3600)}catch(e){}};
 S.__auto=()=>{const xy=mapXY(svg,t);if(xy)choose(pickAt(xy.x,xy.y)===t?t:t)};
 window.__s9find={svg,t,pickAt,mapXY:k=>mapXY(svg,k)}}
