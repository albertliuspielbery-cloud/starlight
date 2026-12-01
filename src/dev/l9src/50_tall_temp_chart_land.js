/* ---------- 5. 比高矮長短 tall9 ---------- */
Object.assign(T,/*T9*/{
 TL_IM:'把山從最高排到最矮！',TL_IR:'把河從最長排到最短！',TL_OKM:'排好了！最高的是玉山，玉山是台灣最高的山。',TL_OKR:'排好了！最長的是濁水溪，濁水溪是台灣最長的河。',
 TL_Q2:'第二高的是哪一座山？點它！',TL_Q2R:'第二長的是哪一條河？點它！',TL_WM:'比一比，這座山比較高還是比較矮？',TL_WR:'比一比，這條河比較長還是比較短？',
 TL_H1M:'從最高的開始找，山頂在最上面的那一座。',TL_H1R:'看哪一條河伸得最遠，就是最長的。',
 TL_IB:'用積木量量看！把積木一個一個疊在山的旁邊，疊到一樣高。',TL_SAME:'一樣高了！',TL_QB:'一共疊了幾個積木？',TL_FULL:'已經一樣高了，不用再疊囉。',TL_HB:'疊積木的時候，一個一個數。',
 TL_B3:'三個積木那麼高！',TL_B4:'四個積木那麼高！',TL_B5:'五個積木那麼高！',TL_B6:'六個積木那麼高！',TL_B7:'七個積木那麼高！',TL_B8:'八個積木那麼高！',
 TL_TOP:'最高',TL_LOW:'最矮',TL_LONG:'最長',TL_SHORT:'最短'
}/*/T9*/);
function bTall(play,sp){begin();let a=ARG('tall9');if(!['mtn','river','blk'].includes(a))a=pickNot(['mtn','river','blk'],S.last);S.last=a;
 if(a==='blk')return bBlock(play,sp);
 const N=byD(3,4,5),gap=byD(22,15,11);const mtn=a==='mtn';const vals=Array.from({length:N},(_,i)=>(mtn?92:.98)-i*(mtn?gap:gap/100));   // 第 0 個最高／最長
 const ids=shuffle(vals.map((v,i)=>i));const cols=['#8FC98A','#9ED27A','#7FC49A','#A8D88A','#86C2A0'];
 const art=i=>mtn?A9.mtn(vals[i],i===0,cols[i]):A9.river(vals[i]);
 const lab=i=>i===0?(mtn?'玉山':'濁水溪'):'';
 P(mtn?'從<b class="kw">最高</b>排到<b class="kw">最矮</b>':'從<b class="kw">最長</b>排到<b class="kw">最短</b>',[mtn?T.TL_IM:T.TL_IR],sp);
 play.innerHTML=`<div class="s9tall ${mtn?'mtn':'riv'}${land()?' land':''}"><div class="s9slots">${vals.map((v,k)=>`<button class="s9sl" data-k="${k}" aria-label="第${k+1}"><i>${k===0?(mtn?T.TL_TOP:T.TL_LONG):k===N-1?(mtn?T.TL_LOW:T.TL_SHORT):k+1}</i><span class="s9zin"></span></button>`).join('')}</div>
  <div class="s9ttray">${ids.map(i=>`<button class="s9tc" data-i="${i}" aria-label="${lab(i)||'卡片'}">${art(i)}${lab(i)?`<b>${lab(i)}</b>`:''}</button>`).join('')}</div></div>`;
 const slots=$$('.s9sl',play),cards=$$('.s9tc',play);let sel=null,left=N,step=1;
 const put=(c,s)=>{if(S.lock||c.disabled||step!==1)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));if(c.dataset.i!==s.dataset.k){W(c);return}
  c.disabled=true;putIn(c,$('.s9zin',s));s.classList.add('on');tone(640+left*40,0,.12,'triangle',.08);left--;
  if(!left){if(S.diff==='hard'){step=2;tone(880,0,.14,'triangle',.08);SAY([mtn?T.TL_OKM:T.TL_OKR]);later(ask2,1800);return}okMark($('.s9slots',play));OK($('.s9slots',play),[mtn?T.TL_OKM:T.TL_OKR])}};
 const ask2=()=>{P(mtn?'<b class="kw">第二高</b>的是哪一座？':'<b class="kw">第二長</b>的是哪一條？',[mtn?T.TL_Q2:T.TL_Q2R],true);step=3;cards.forEach(c=>{c.disabled=false;c.classList.add('s9tap')})};
 cards.forEach(c=>{drag9(c,{targets:()=>slots.filter(s=>!s.classList.contains('on')),onDrop:s=>put(c,s),onTap:()=>{if(step===3){if(S.lock)return;if(c.dataset.i!=='1'){W(c);return}okMark(c);OK(c,[praise()]);return}if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel')},canStart:()=>!c.disabled&&step===1})});
 slots.forEach(s=>s.onclick=()=>{if(sel)put(sel,s)});
 S.hint=m=>{if(step===3){if(m>=2){PS(OLD.glow);glow(cards.find(c=>c.dataset.i==='1'))}else PS(mtn?T.TL_Q2:T.TL_Q2R);return}const c=cards.find(x=>!x.disabled&&!slots.some(s=>s.classList.contains('on')&&s.dataset.k===x.dataset.i));const nx=slots.find(s=>!s.classList.contains('on'));
  if(m===1)PS(mtn?T.TL_H1M:T.TL_H1R);else if(nx){PS(OLD.glow);glow(cards.find(x=>x.dataset.i===nx.dataset.k));glow(nx)}};
 S.__auto=()=>{if(step===1)slots.forEach(s=>{const c=cards.find(x=>x.dataset.i===s.dataset.k);if(c&&!c.disabled&&!S.lock)put(c,s)});if(step===2)later(()=>{if(step===3)cards.find(c=>c.dataset.i==='1').click()},2200);if(step===3)cards.find(c=>c.dataset.i==='1').click()}}
function bBlock(play,sp){const H=byD(3,5,pick([6,7])),lim=8;let n=0,step=1;
 P('用<b class="kw">積木</b>量量看',[T.TL_IB],sp);
 play.innerHTML=`<div class="s9blk${land()?' land':''}"><div class="s9bm"><div class="s9bmt" style="--h:${H}">${A9.mtn(96,true,'#8FC98A')}</div><div class="s9col" style="--h:${H}"></div></div><div class="s9bside"><button class="s9pile" aria-label="積木">${A9.block()}${A9.block()}${A9.block()}</button><div class="s9bq"></div></div></div>`;
 const col=$('.s9col',play),pile=$('.s9pile',play),bq=$('.s9bq',play);
 const add=()=>{if(S.lock||step!==1)return;if(n>=H){bump(pile);PS(T.TL_FULL);return}n++;const b=document.createElement('i');b.innerHTML=A9.block();b.dataset.n=n;col.appendChild(b);tone(520+n*50,0,.12,'triangle',.08);SAY([String(n)]);
  if(n===H){step=2;later(()=>{SAY([T.TL_SAME,_(),T.TL_QB]);P('一共疊了<b class="kw">幾個</b>積木？',[],false);const opts=shuffle([...new Set([H,H-1,H+1].filter(x=>x>=2&&x<=lim))]);bq.innerHTML=numBtns(opts);
   $$('.s9num',bq).forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.v!==H){W(b);return}okMark(b);OK(b,[T['TL_B'+H]])})},500)}};
 drag9(pile,{targets:()=>[col],onDrop:add,onTap:add,canStart:()=>step===1});col.onclick=add;
 S.hint=m=>{if(m===1)PS(T.TL_HB);else{PS(OLD.glow);const b=$(`.s9num[data-v="${H}"]`,bq);if(b)glow(b)}};
 S.__auto=()=>{while(step===1&&n<H)add();later(()=>{const b=$(`.s9num[data-v="${H}"]`,bq);if(b)b.click()},700)}}

/* ---------- 6. 比冷熱 temp9（只看紅線高低，不讀數字） ---------- */
Object.assign(T,/*T9*/{
 TP_IM:'山頂和山腳，哪裡比較冷？把雪花拖到比較冷的那一邊。',TP_OKM:'對！山頂比較冷。山越高越冷，很高的山頂有雪。',TP_IO2:'溫泉和小溪的水，哪一個比較燙？把小太陽拖到比較燙的那一邊。',TP_OKO2:'對！溫泉好燙！溫泉和熱水，要大人試過才可以碰。',
 PL_top:'山頂',PL_foot:'山腳',PL_onsen:'溫泉',PL_creek:'冷冷的溪水',TP_H1P:'看溫度計，紅線高的比較熱，紅線低的比較冷。',
 TP_IA:'紅線越高越熱。哪一個比較熱？把小太陽拖到比較熱的溫度計。',TP_IAC:'紅線越低越冷。哪一個比較冷？把雪花拖到比較冷的溫度計。',
 TP_IB:'紅線越高越熱。把每個地方放到它的溫度計下面。',TP_IC:'沙漠的白天和晚上，哪一個熱、哪一個冷？放到它的溫度計下面。',TP_IO:'把溫度計從最冷排到最熱！',
 TP_OKA:'對！紅線比較高，比較熱。',TP_OKAC:'對！紅線比較低，比較冷。',TP_OKB:'都放好了！紅線越高越熱，越低越冷。',TP_OKC:'沙漠白天很熱，晚上很冷！',TP_OKO:'排好了！從最冷到最熱。',
 TP_SAFE:'天氣很熱的時候，要多喝水、戴帽子、躲到陰涼的地方。',TP_H1:'看溫度計的紅線，紅線高高的就是熱。',TP_H1C:'紅線低低的就是冷。',
 PL_dday:'沙漠的白天',PL_dnight:'沙漠的晚上',PL_grass:'草原',PL_ice:'冰原',TP_COLD:'最冷',TP_HOT:'最熱'
}/*/T9*/);
const PLV={dday:.92,grass:.62,dnight:.3,ice:.06};
const plArt=k=>`<span class="s9pl ${k}">${A9.hab(k==='dday'||k==='dnight'?'desert':k)}${k==='dnight'?`<i class="s9dk"></i><i class="s9mo">${A9.moon()}</i>`:k==='dday'?`<i class="s9su">${A9.sun()}</i>`:''}</span>`;
function bTemp(play,sp){begin();let a=ARG('temp9');if(a==='a'&&CH()===53)a='mtn';if(a==='a'&&CH()===55)a='onsen';if(!['a','b','c','mtn','onsen'].includes(a))a=pickNot(['a','b','c'],S.last);S.last=a;
 if(a==='mtn'||a==='onsen')return bTempPair(play,sp,a);
 if(a==='a'){const cold=S.diff==='hard'&&Math.random()<.5;const lv=shuffle(byD([.86,.2],[.8,.36],[.72,.5]));const ans=cold?lv.indexOf(Math.min(...lv)):lv.indexOf(Math.max(...lv));
  P(cold?'哪一個比較<b class="kw">冷</b>？':'哪一個比較<b class="kw">熱</b>？',[cold?T.TP_IAC:T.TP_IA],sp);
  play.innerHTML=`<div class="s9tmp${land()?' land':''}"><div class="s9ths">${lv.map((v,i)=>`<button class="s9th" data-i="${i}" aria-label="溫度計">${A9.thermo(v)}</button>`).join('')}</div><div class="s9ttk"><button class="s9tok" aria-label="${cold?'雪花':'小太陽'}">${cold?A9.season('winter',1):A9.sun()}</button></div></div>`;
  const ths=$$('.s9th',play),tok=$('.s9tok',play);
  const put=t=>{if(S.lock)return;if(+t.dataset.i!==ans){W(t);return}t.appendChild(tok);tok.classList.add('s9in');okMark(t);OK(t,cold?[T.TP_OKAC]:[T.TP_OKA,_(),T.TP_SAFE])};
  drag9(tok,{targets:()=>ths,onDrop:put,onTap:()=>PS(cold?T.TP_IAC:T.TP_IA)});ths.forEach(t=>t.onclick=()=>put(t));
  S.hint=m=>{if(m===1)PS(cold?T.TP_H1C:T.TP_H1);else{PS(OLD.glow);glow(ths[ans])}};S.__auto=()=>put(ths[ans]);return}
 // b／c：地方配溫度計
 let ks=a==='c'?['dday','dnight']:byD(['dday','ice'],['dday','grass','ice'],['dday','grass','dnight','ice']);
 const order=S.diff==='hard'&&a==='b'&&Math.random()<.4;   // 困難：有時候改成把溫度計從冷排到熱
 if(order){const lv=shuffle(ks.map(k=>PLV[k]));const srt=lv.slice().sort((x,y)=>x-y);
  P('從<b class="kw">最冷</b>排到<b class="kw">最熱</b>',[T.TP_IO],sp);
  play.innerHTML=`<div class="s9tmp ord${land()?' land':''}"><div class="s9slots">${srt.map((v,k)=>`<button class="s9sl" data-k="${k}" aria-label="第${k+1}"><i>${k===0?T.TP_COLD:k===srt.length-1?T.TP_HOT:k+1}</i><span class="s9zin"></span></button>`).join('')}</div><div class="s9ttray">${lv.map(v=>`<button class="s9tc s9thc" data-r="${srt.indexOf(v)}" aria-label="溫度計">${A9.thermo(v)}</button>`).join('')}</div></div>`;
  const slots=$$('.s9sl',play),cards=$$('.s9tc',play);let sel=null,left=cards.length;
  const put=(c,s)=>{if(S.lock||c.disabled)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));if(c.dataset.r!==s.dataset.k){W(c);return}c.disabled=true;putIn(c,$('.s9zin',s));s.classList.add('on');left--;tone(600+left*40,0,.12,'triangle',.08);if(!left){okMark($('.s9slots',play));OK($('.s9slots',play),[T.TP_OKO])}};
  cards.forEach(c=>drag9(c,{targets:()=>slots.filter(s=>!s.classList.contains('on')),onDrop:s=>put(c,s),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel')},canStart:()=>!c.disabled}));
  slots.forEach(s=>s.onclick=()=>{if(sel)put(sel,s)});
  S.hint=m=>{const nx=slots.find(s=>!s.classList.contains('on'));if(m===1)PS(T.TP_H1C);else if(nx){PS(OLD.glow);glow(cards.find(c=>c.dataset.r===nx.dataset.k));glow(nx)}};
  S.__auto=()=>slots.forEach(s=>{const c=cards.find(x=>x.dataset.r===s.dataset.k);if(c&&!c.disabled&&!S.lock)put(c,s)});return}
 const thK=shuffle(ks.slice());
 P(a==='c'?'沙漠的<b class="kw">白天</b>和<b class="kw">晚上</b>':'紅線<b class="kw">越高越熱</b>',[a==='c'?T.TP_IC:T.TP_IB],sp);
 play.innerHTML=`<div class="s9tmp${land()?' land':''}"><div class="s9ths">${thK.map(k=>`<div class="s9thw"><div class="s9th">${A9.thermo(PLV[k])}</div><button class="s9ts" data-k="${k}" aria-label="放這裡"><span class="s9zin"></span></button></div>`).join('')}</div>
  <div class="s9ttray">${shuffle(ks.slice()).map(k=>`<button class="s9pc" data-k="${k}" aria-label="${T['PL_'+k]}">${plArt(k)}<b>${T['PL_'+k]}</b></button>`).join('')}</div></div>`;
 const slots=$$('.s9ts',play),cards=$$('.s9pc',play);let sel=null,left=ks.length;
 const put=(c,s)=>{if(S.lock||c.disabled)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));if(c.dataset.k!==s.dataset.k){W(c);SAY([T['PL_'+c.dataset.k]]);return}
  c.disabled=true;putIn(c,$('.s9zin',s));s.classList.add('on');left--;tone(640,0,.12,'triangle',.08);if(!left){okMark($('.s9ths',play));OK($('.s9ths',play),a==='c'?[T.TP_OKC]:[T.TP_OKB,_(),T.TP_SAFE]);return}SAY([T['PL_'+c.dataset.k]])};
 cards.forEach(c=>drag9(c,{targets:()=>slots.filter(s=>!s.classList.contains('on')),onDrop:s=>put(c,s),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel');SAY([T['PL_'+c.dataset.k]])},canStart:()=>!c.disabled}));
 slots.forEach(s=>s.onclick=()=>{if(sel)put(sel,s)});
 S.hint=m=>{const c=cards.find(x=>!x.disabled);if(!c)return;if(m===1)PS(T.TP_H1);else{PS(OLD.glow);glow(c);glow(slots.find(s=>s.dataset.k===c.dataset.k))}};
 S.__auto=()=>cards.forEach(c=>{if(!c.disabled&&!S.lock)put(c,slots.find(s=>s.dataset.k===c.dataset.k))})}

// 第 53 章山頂／山腳、第 55 章溫泉／溪水：每個地方下面一支溫度計，把雪花（或小太陽）拖到對的地方
function bTempPair(play,sp,a){const mtn=a==='mtn';const ks=shuffle(mtn?[['top',.18],['foot',.6]]:[['onsen',.9],['creek',.2]]);const ans=mtn?'top':'onsen';
 const pic=k=>k==='top'?art9('snowpeak',()=>A9.spot('snow')):k==='foot'?art9('hill',()=>A9.spot('grass')):k==='onsen'?art9('onsen',()=>A9.spot('lake')):art9('stream',()=>A9.spot('lake'));
 P(mtn?'哪裡比較<b class="kw">冷</b>？':'哪一個比較<b class="kw">燙</b>？',[mtn?T.TP_IM:T.TP_IO2],sp);
 play.innerHTML=`<div class="s9tmp pair${land()?' land':''}"><div class="s9ths">${ks.map(([k,v])=>`<button class="s9th s9pr" data-k="${k}" aria-label="${T['PL_'+k]}"><span class="s9prp">${pic(k)}</span>${A9.thermo(v)}<b>${T['PL_'+k]}</b></button>`).join('')}</div><div class="s9ttk"><button class="s9tok" aria-label="${mtn?'雪花':'小太陽'}">${mtn?A9.season('winter',1):A9.sun()}</button></div></div>`;
 const ths=$$('.s9th',play),tok=$('.s9tok',play);
 const put=t=>{if(S.lock)return;if(t.dataset.k!==ans){W(t);return}t.appendChild(tok);tok.classList.add('s9in');okMark(t);OK(t,[mtn?T.TP_OKM:T.TP_OKO2])};
 drag9(tok,{targets:()=>ths,onDrop:put,onTap:()=>PS(mtn?T.TP_IM:T.TP_IO2)});ths.forEach(t=>t.onclick=()=>put(t));
 S.hint=m=>{if(m===1)PS(T.TP_H1P);else{PS(OLD.glow);glow(ths.find(t=>t.dataset.k===ans))}};S.__auto=()=>put(ths.find(t=>t.dataset.k===ans))}

/* ---------- 7. 圖示圖表 chart9 ---------- */
Object.assign(T,/*T9*/{
 CG_I:'把每一小塊地圖放到對的那一排：陸地放一排，海洋放一排。',CG_Q:'陸地和海洋，哪一個比較多？點那一排。',CG_OK:'海洋比較多！地球上的海洋比陸地多好多。',CG_QD:'海洋比陸地多幾格？',
 CG_WL:'這一塊是陸地喔。',CG_WS:'這一塊是海洋喔。',CG_L:'陸地',CG_S:'海洋',
 CZ_I:'把每一隻動物，放到牠住的地方那一排。',CZ_QM:'哪裡的動物最多？點那一排。',CZ_QL:'哪裡的動物最少？點那一排。',CZ_W:'牠住在別的地方喔。',
 CZ_M_desert:'沙漠的動物最多！',CZ_M_rain:'雨林的動物最多！',CZ_M_ice:'冰原的動物最多！',CZ_L_desert:'沙漠的動物最少！',CZ_L_rain:'雨林的動物最少！',CZ_L_ice:'冰原的動物最少！',
 CZ_D_rain_desert:'雨林的動物比沙漠多幾隻？',CZ_D_rain_ice:'雨林的動物比冰原多幾隻？',CZ_D_ice_desert:'冰原的動物比沙漠多幾隻？',CZ_D_desert_ice:'沙漠的動物比冰原多幾隻？',CZ_D_desert_rain:'沙漠的動物比雨林多幾隻？',CZ_D_ice_rain:'冰原的動物比雨林多幾隻？',
 N_1:'多一個！',N_2:'多兩個！',N_3:'多三個！',N_4:'多四個！',N_5:'多五個！',
 CH9_H1:'一格一個，看哪一排疊得最高。',CH9_H2:'一格一個，看哪一排疊得最矮。',CH9_HD:'把兩排比一比，多出來的有幾格？'
}/*/T9*/);
const tileArt=k=>{const g=uid();return k==='L'?SV('0 0 50 50',`<defs>${lg(g,'#FFE6A8','#9ED27A')}</defs><rect width="50" height="50" rx="8" fill="url(#${g})"/><circle cx="16" cy="18" r="7" fill="#6CB55A"/><path d="M28 40 L36 24 L44 40Z" fill="#8FC98A"/>`):SV('0 0 50 50',`<defs>${lg(g,'#7FD0FA','#3E93E0')}</defs><rect width="50" height="50" rx="8" fill="url(#${g})"/><path d="M8 20 q5 -4 10 0 t10 0 M18 34 q5 -4 10 0 t10 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>`)};
const ZOO={desert:['camel','lizard'],rain:['monkey','sloth','frog'],ice:['penguin','polarbear','seal']};
function bChart(play,sp){begin();let a=ARG('chart9');if(!['grid','zoo','zoo2'].includes(a))a=pickNot(CH()===52?['grid']:CH()===54?['zoo','zoo2']:['grid','zoo'],S.last);S.last=a;
 let cols,items,ask,diffQ=null;
 if(a==='grid'){const [l,s]=byD([2,4],[3,5],pick([[3,7],[4,6],[2,6]]));cols=['L','S'];items=shuffle([...Array(l).fill('L'),...Array(s).fill('S')]);ask='most';if(S.diff==='hard')diffQ=['S','L']}
 else{cols=['desert','rain','ice'];let cnt;for(let g=0;g<40;g++){cnt=cols.map(()=>rand(1,byD(4,5,6)));const mx=Math.max(...cnt),mn=Math.min(...cnt);if(cnt.filter(x=>x===mx).length===1&&cnt.filter(x=>x===mn).length===1)break}
  if(S.diff==='easy'){cols=['desert','ice'];cnt=pick([[2,4],[4,1],[3,5],[5,2]])}
  items=shuffle(cols.flatMap((c,i)=>Array.from({length:cnt[i]},()=>pick(ZOO[c]))));
  ask=S.diff==='mid'&&Math.random()<.4?'least':'most';
  if(a==='zoo2'||S.diff==='hard'){const o=cols.map((c,i)=>[c,cnt[i]]).sort((x,y)=>y[1]-x[1]);if(o[0][1]-o[o.length-1][1]<=5)diffQ=[o[0][0],o[o.length-1][0]]}}
 const isG=a==='grid';const colOf=it=>isG?it:Object.keys(ZOO).find(c=>ZOO[c].includes(it));const nm=c=>isG?(c==='L'?T.CG_L:T.CG_S):T['HZ_'+c];
 P(isG?'<b class="kw">陸地</b>和<b class="kw">海洋</b>':'動物住在<b class="kw">哪裡</b>',[isG?T.CG_I:T.CZ_I],sp);
 const maxN=Math.max(...cols.map(c=>items.filter(x=>colOf(x)===c).length));
 play.innerHTML=`<div class="s9cht${land()?' land':''}"><div class="s9park">${items.map((it,i)=>`<button class="s9it" data-i="${i}" data-c="${colOf(it)}" aria-label="${isG?nm(it):ANN[it]}">${isG?tileArt(it):anArt(it)}</button>`).join('')}</div>
  <div class="s9cols">${cols.map(c=>`<button class="s9cc" data-c="${c}" aria-label="${nm(c)}"><span class="s9cells" style="--r:${Math.max(maxN,4)}">${Array.from({length:Math.max(maxN,4)},()=>'<i></i>').join('')}</span><span class="s9clab">${isG?tileArt(c):A9.hab(c)}<b>${nm(c)}</b></span></button>`).join('')}</div><div class="s9cq"></div></div>`;
 const its=$$('.s9it',play),cc=$$('.s9cc',play),cq=$('.s9cq',play);let sel=null,left=items.length,phase=1;
 const put=(it,c)=>{if(S.lock||it.disabled||phase!==1)return;sel=null;its.forEach(x=>x.classList.remove('s9sel'));if(it.dataset.c!==c.dataset.c){W(it);SAY([isG?(it.dataset.c==='L'?T.CG_WL:T.CG_WS):T.CZ_W]);return}
  it.disabled=true;const cell=[...c.querySelectorAll('.s9cells i')].find(x=>!x.classList.contains('on'));if(cell){cell.classList.add('on');cell.innerHTML=it.innerHTML}it.classList.add('gone9');left--;tone(600+left*20,0,.1,'triangle',.07);
  if(!left){phase=2;$('.s9park',play).classList.add('done');later(askQ,500)}};
 const cnt=c=>items.filter(x=>colOf(x)===c).length;
 const askQ=()=>{phase=2;const q=isG?T.CG_Q:ask==='most'?T.CZ_QM:T.CZ_QL;P(isG?'哪一個比較<b class="kw">多</b>？':ask==='most'?'哪裡<b class="kw">最多</b>？':'哪裡<b class="kw">最少</b>？',[q],true);cc.forEach(c=>c.classList.add('ask'))};
 const target=()=>{const v=cols.map(cnt);const k=ask==='most'?Math.max(...v):Math.min(...v);return cols[v.indexOf(k)]};
 const pickCol=c=>{if(S.lock||phase!==2)return;if(c.dataset.c!==target()){W(c);return}cc.forEach(x=>x.classList.remove('ask'));okMark(c);
  const line=isG?T.CG_OK:T['CZ_'+(ask==='most'?'M_':'L_')+c.dataset.c];
  if(diffQ){phase=3;tone(880,0,.14,'triangle',.08);SAY([line]);later(askD,1500);return}OK(c,[line])};
 const askD=()=>{const d=cnt(diffQ[0])-cnt(diffQ[1]);const q=isG?T.CG_QD:T['CZ_D_'+diffQ[0]+'_'+diffQ[1]];P(isG?'海洋比陸地多<b class="kw">幾格</b>？':`${nm(diffQ[0])}比${nm(diffQ[1])}多<b class="kw">幾隻</b>？`,[q],true);
  const opts=shuffle([...new Set([d,d+1,Math.max(1,d-1),d+2])].filter(x=>x>0).slice(0,3));if(!opts.includes(d))opts[0]=d;cq.innerHTML=numBtns(shuffle(opts));
  $$('.s9num',cq).forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.v!==d){W(b);return}okMark(b);OK(b,[T['N_'+d]||String(d)])})};
 its.forEach(it=>drag9(it,{targets:()=>cc,onDrop:c=>put(it,c),onTap:()=>{if(it.disabled)return;its.forEach(x=>x.classList.remove('s9sel'));sel=it;it.classList.add('s9sel')},canStart:()=>!it.disabled&&phase===1}));
 cc.forEach(c=>c.onclick=()=>{if(phase===1&&sel)put(sel,c);else if(phase===2)pickCol(c)});
 S.hint=m=>{if(phase===1){const it=its.find(x=>!x.disabled);if(!it)return;if(m===1)PS(isG?(it.dataset.c==='L'?T.CG_WL:T.CG_WS):T['HH_'+it.dataset.c]);else{PS(OLD.glow);glow(it);glow(cc.find(c=>c.dataset.c===it.dataset.c))}return}
  if(phase===2){if(m===1)PS(ask==='most'?T.CH9_H1:T.CH9_H2);else{PS(OLD.glow);glow(cc.find(c=>c.dataset.c===target()))}return}
  if(m===1)PS(T.CH9_HD);else{PS(OLD.glow);glow($(`.s9num[data-v="${cnt(diffQ[0])-cnt(diffQ[1])}"]`,cq))}};
 S.__auto=()=>{its.forEach(it=>{if(!it.disabled)put(it,cc.find(c=>c.dataset.c===it.dataset.c))});later(()=>{pickCol(cc.find(c=>c.dataset.c===target()));later(()=>{const b=diffQ&&$(`.s9num[data-v="${cnt(diffQ[0])-cnt(diffQ[1])}"]`,cq);if(b)b.click()},1700)},700)}}

/* ---------- 8. 熱氣球降落 land9 ---------- */
Object.assign(T,/*T9*/{
 LD_I:'把熱氣球拖下去，降落在對的地方！',
 LQ_desert:'熱氣球要降落在沙漠！',LQ_grass:'熱氣球要降落在草原！',LQ_rain:'熱氣球要降落在雨林！',LQ_ice:'熱氣球要降落在冰原！',LQ_lake:'熱氣球要降落在湖邊！',LQ_sea:'熱氣球要降落在大海旁邊！',LQ_tw:'熱氣球要降落在台灣島！',LQ_snow:'熱氣球要降落在有雪的山頂！',
 LH_desert:'降落在很少下雨、白天很熱的地方！',LH_grass:'降落在有好多草、動物會跟著水和草搬家的地方！',LH_rain:'降落在天天下雨、又濕又熱的地方！',LH_ice:'降落在一年到頭都結冰的地方！',
 LH_lake:'降落在陸地上的一大片水旁邊！',LH_sea:'降落在河流最後流進去的地方！',LH_tw:'降落在我們的家，一座島！',LH_snow:'降落在很高很高、很冷、有雪的地方！',
 SN_desert:'這是沙漠。',SN_grass:'這是草原。',SN_rain:'這是雨林。',SN_ice:'這是冰原。',SN_lake:'這是湖。',SN_sea:'這是大海。',SN_tw:'這是台灣島。',SN_snow:'這是有雪的高山。',
 LO_desert:'降落在沙漠了！沙漠很少下雨，白天很熱、晚上很冷。',LO_grass:'降落在草原了！草原上的動物，會跟著水和草搬家。',LO_rain:'降落在雨林了！雨林天天下雨，又濕又熱。',LO_ice:'降落在冰原了！這裡一年到頭都結冰。',
 LO_lake:'降落在湖邊了！湖是陸地上的一大片水。',LO_sea:'降落在大海旁邊了！小溪合成大河，最後流進大海。',LO_tw:'降落在台灣了！我們的家是一座島。',LO_snow:'降落在山頂了！山越高越冷，很高的山頂有雪。',
 LD_UP:'熱氣球飛回天上，再試一次！'
}/*/T9*/);
const LAND_ALL=['desert','grass','rain','ice','lake','sea','tw','snow'];
const LAND_MIX={lake:['sea','grass','snow'],sea:['lake','tw','grass'],tw:['sea','lake','desert'],snow:['lake','grass','ice'],desert:['ice','grass','rain'],grass:['desert','rain','ice'],rain:['desert','ice','grass'],ice:['desert','rain','grass']};
function bLand(play,sp){begin();let list=ARGS('land9',k=>LAND_ALL.includes(k));if(!list.length){const c=CH();list=c===53?['lake','sea','snow']:c===52?['tw','sea']:c===54?['desert','grass','rain','ice']:LAND_ALL}const t=pickNot(list,S.last);S.last=t;
 const n=byD(2,3,4);const spots=shuffle([t,...shuffle(LAND_MIX[t]).slice(0,n-1)]);const hard=S.diff==='hard';
 const LHD={desert:'很少下雨、白天很熱的地方',grass:'有好多草的地方',rain:'天天下雨的地方',ice:'一年到頭都結冰的地方',lake:'陸地上的一大片水',sea:'河流最後流進去的地方',tw:'我們的家，一座島',snow:'很高、很冷、有雪的地方'};
 P(hard?`降落在<b class="kw">${LHD[t]}</b>`:`降落在<b class="kw">${T['SN_'+t].replace(/^這是|。$/g,'')}</b>`,[hard?T['LH_'+t]:T['LQ_'+t],...(S.__ld9?[]:[_(),T.LD_I])],sp);S.__ld9=1;
 play.innerHTML=`<div class="s9land${land()?' land':''}"><div class="s9sky"><div class="s9bal big" aria-label="熱氣球">${A9.balloon(true)}</div></div><div class="s9spots n${n}">${spots.map(k=>`<button class="s9sp" data-k="${k}" aria-label="${T['SN_'+k]}">${A9.spot(k)}<b>${hard?'':T['SN_'+k].replace(/^這是|。$/g,'')}</b></button>`).join('')}</div></div>`;
 const bal=$('.s9bal',play),sps=$$('.s9sp',play);let done=false;
 const choose=s=>{if(done||S.lock)return;if(s.dataset.k!==t){W(s);SAY([T['SN_'+s.dataset.k],_(),T.LD_UP]);return}done=true;
  try{if(!RM()){const a=bal.getBoundingClientRect(),b=s.getBoundingClientRect();bal.animate([{transform:'translate(0,0)'},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top-a.top-a.height*.55}px)`}],{duration:900,easing:'ease-out',fill:'forwards'})}}catch(e){}
  okMark(s);OK(s,[T['LO_'+t]])};
 drag9(bal,{targets:()=>sps,onDrop:choose,onTap:()=>PS(hard?T['LH_'+t]:T['LQ_'+t])});sps.forEach(s=>s.onclick=()=>choose(s));
 S.hint=m=>{if(m===1)PS(T['LH_'+t]);else{PS(OLD.glow);glow(sps.find(s=>s.dataset.k===t))}};
 S.__auto=()=>choose(sps.find(s=>s.dataset.k===t))}
