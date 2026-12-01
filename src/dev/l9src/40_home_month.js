/* ---------- 3. 送動物回家 home9 ---------- */
Object.assign(T,/*T9*/{
 HM_I:'這些動物迷路了！把每一隻動物送回牠的家。',HZ_desert:'沙漠',HZ_grass:'草原',HZ_rain:'雨林',HZ_ice:'冰原',HZ_north:'北邊的北極',HZ_south:'南邊的南極',
 HA_camel:'駱駝回到沙漠了！駱駝很會存水，不怕熱。',HA_lizard:'蜥蜴回到沙漠了！',HA_giraffe:'長頸鹿回到草原了！',HA_lion:'獅子回到草原了！',HA_elephant:'大象回到草原了！',
 HA_sloth:'樹懶回到雨林了！雨林天天下雨，又濕又熱。',HA_monkey:'猴子回到雨林了！',HA_frog:'青蛙回到雨林了！',HA_polarbear:'北極熊回到冰原了！',HA_penguin:'企鵝回到冰原了！',HA_seal:'海豹回到冰原了！',
 HA_polarbearN:'北極熊住在北邊的北極！',HA_penguinS:'企鵝住在南邊的南極！',
 HM_DONE:'大家都回家了！',HM_DONEC:'北極熊住北邊，企鵝住南邊，牠們不會碰面喔！',HM_W:'這裡不是牠的家喔。',
 HH_desert:'牠的家很熱、很少下雨。',HH_grass:'牠的家有好多草，又寬又大。',HH_rain:'牠的家天天下雨，樹好多好多。',HH_ice:'牠的家很冷，到處都是冰。',HH_north:'北極熊住在地球的北邊。',HH_south:'企鵝住在地球的南邊。'
}/*/T9*/);
const HOME={a:[['camel','desert'],['giraffe','grass'],['sloth','rain'],['polarbear','ice']],b:[['lizard','desert'],['lion','grass'],['monkey','rain'],['penguin','ice']],
 c:[['camel','desert'],['giraffe','grass'],['sloth','rain'],['polarbear','north'],['penguin','south']]};
Object.assign(T,/*T9*/{AN_camel:'駱駝',AN_lizard:'蜥蜴',AN_giraffe:'長頸鹿',AN_lion:'獅子',AN_elephant:'大象',AN_sloth:'樹懶',AN_monkey:'猴子',AN_frog:'青蛙',AN_polarbear:'北極熊',AN_penguin:'企鵝',AN_seal:'海豹'}/*/T9*/);
const ANN={};['camel','lizard','giraffe','lion','elephant','sloth','monkey','frog','polarbear','penguin','seal'].forEach(k=>ANN[k]=T['AN_'+k]);
function bHome(play,sp){begin();let a=ARG('home9');if(!HOME[a])a=S.diff==='hard'?pick(['c','a','b']):pick(['a','b']);if(a==='c'&&S.diff!=='hard')a='a';S.last=a;
 let pairs=HOME[a].slice();
 if(S.diff==='easy'){const two=pick([['desert','ice'],['rain','ice'],['desert','rain'],['grass','ice']]);pairs=pairs.filter(p=>two.includes(p[1]))}
 if(S.diff==='hard'&&a!=='c'){const ex=a==='a'?[['lion','grass'],['monkey','rain']]:[['camel','desert'],['seal','ice']];pairs=pairs.concat(ex)}
 const zones=a==='c'?['desert','grass','rain','ice']:[...new Set(HOME[a].filter(p=>pairs.some(q=>q[1]===p[1])).map(p=>p[1]))];
 P('把動物送回<b class="kw">牠的家</b>',[T.HM_I],sp);
 const zHTML=z=>z==='ice'&&a==='c'?`<div class="s9zone ice split"><div class="s9zbg">${A9.hab('ice')}</div><button class="s9zt" data-z="north" aria-label="北極"><b>北極</b><span class="s9zin"></span></button><button class="s9zt" data-z="south" aria-label="南極"><b>南極</b><span class="s9zin"></span></button></div>`
  :`<button class="s9zone s9zt ${z}" data-z="${z}" aria-label="${T['HZ_'+z]}"><span class="s9zbg">${A9.hab(z)}</span><b>${T['HZ_'+z]}</b><span class="s9zin"></span></button>`;
 play.innerHTML=`<div class="s9home n${zones.length}${land()?' land':''}"><div class="s9zones">${zones.map(zHTML).join('')}</div><div class="s9lost">${shuffle(pairs).map(([k])=>`<button class="s9an" data-k="${k}" aria-label="${ANN[k]}">${anArt(k)}</button>`).join('')}</div></div>`;
 const tg=()=>$$('.s9zt',play),cards=$$('.s9an',play);let sel=null,left=pairs.length;
 const homeOf=k=>pairs.find(p=>p[0]===k)[1];
 const place=(c,zEl)=>{if(S.lock||c.disabled)return;const z=zEl.dataset.z,k=c.dataset.k;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));
  if(homeOf(k)!==z){W(c);SAY([T.HM_W]);S.__lastK=k;return}
  c.disabled=true;c.classList.remove('s9sel');putIn(c,$('.s9zin',zEl));tone(760,0,.12,'triangle',.08);left--;
  const line=a==='c'&&(k==='polarbear'||k==='penguin')?T['HA_'+k+(k==='polarbear'?'N':'S')]:T['HA_'+k];
  if(!left){okMark($('.s9zones',play));OK($('.s9zones',play),[line,_(),a==='c'?T.HM_DONEC:T.HM_DONE]);return}SAY([line])};
 cards.forEach(c=>drag9(c,{targets:tg,onDrop:z=>place(c,z),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel');SAY([ANN[c.dataset.k]])},canStart:()=>!c.disabled}));
 tg().forEach(z=>z.addEventListener('click',e=>{if(sel&&!sel.disabled){e.stopPropagation();place(sel,z)}}));
 S.hint=m=>{const c=cards.find(x=>!x.disabled&&x.dataset.k===S.__lastK)||cards.find(x=>!x.disabled);if(!c)return;const z=homeOf(c.dataset.k);if(m===1)PS(T['HH_'+z]);else{PS(OLD.glow);glow(c);glow(tg().find(x=>x.dataset.z===z))}};
 S.__auto=()=>{cards.forEach(c=>{if(!c.disabled&&!S.lock)place(c,tg().find(x=>x.dataset.z===homeOf(c.dataset.k)))})}}

/* ---------- 4. 月份排排站 month9 ---------- */
Object.assign(T,/*T9*/{
 MO_I:'月份排排站！把月份卡放進空空的格子。',MO_OK:'排好了！一年有十二個月。',MO_OKE:'排好了！',MO_H1:'看看前面和後面是幾月，中間就是它！',MO_W:'不是這一格喔。',
 M1:'一月',M2:'二月',M3:'三月',M4:'四月',M5:'五月',M6:'六月',M7:'七月',M8:'八月',M9:'九月',M10:'十月',M11:'十一月',M12:'十二月',
 SE_I:'把月份卡放進對的季節籃子！',SE_IC:'看顏色，放進一樣顏色的籃子！',SN_spring:'春天',SN_summer:'夏天',SN_autumn:'秋天',SN_winter:'冬天',
 SE_OK:'春天是三、四、五月，夏天是六、七、八月，秋天是九、十、十一月，冬天是十二、一、二月。',SE_OKE:'放好了！每一個季節都有三個月。',SE_H1:'看看卡片的顏色，跟哪一個籃子一樣呢？',
 MS_1:'一月是冬天。',MS_2:'二月是冬天。',MS_3:'三月是春天。',MS_4:'四月是春天。',MS_5:'五月是春天。',MS_6:'六月是夏天。',MS_7:'七月是夏天。',MS_8:'八月是夏天。',MS_9:'九月是秋天。',MS_10:'十月是秋天。',MS_11:'十一月是秋天。',MS_12:'十二月是冬天。'
}/*/T9*/);
const SEA=m=>m>=3&&m<=5?'spring':m>=6&&m<=8?'summer':m>=9&&m<=11?'autumn':'winter';
const SEAC={spring:['#FFD0E4','#FF9FC8'],summer:['#FFF0A8','#FFD24D'],autumn:['#FFD8B0','#FFA868'],winter:['#D8F0FF','#8CCBF5']};
const mCard=(m,col)=>{const g=uid();const c=col?SEAC[SEA(m)]:['#FFFFFF','#EDE6FF'];return `<svg viewBox="0 0 80 84" aria-hidden="true"><defs>${lg(g,c[0],c[1])}</defs><rect x="3" y="8" width="74" height="72" rx="12" fill="url(#${g})"/><rect x="3" y="8" width="74" height="18" rx="9" fill="${col?c[1]:'#B99CFF'}"/><circle cx="22" cy="10" r="4" fill="#9A8AC0"/><circle cx="58" cy="10" r="4" fill="#9A8AC0"/>
 <text x="40" y="66" text-anchor="middle" font-family="Baloo 2,Arial Rounded MT Bold,sans-serif" font-weight="800" font-size="${m>9?30:36}" fill="#4A2A7A">${m}</text><text x="${m>9?66:60}" y="66" text-anchor="middle" font-size="15" font-weight="700" fill="#6A4A9A">月</text>${hl(14,34,2.4,6)}</svg>`};
function bMonth(play,sp){begin();let a=ARG('month9');if(!['order','season','cal','bday'].includes(a))a=pickNot(['order','season'],S.last);S.last=a;
 if(a==='cal')return bCal(play,sp);if(a==='bday')return bBday(play,sp);
 if(a==='order'){const N=byD(6,12,12),k=byD(2,3,5);const blanks=shuffle(Array.from({length:N},(_,i)=>i+1)).slice(0,k);
  P('<b class="kw">月份</b>排排站',[T.MO_I],sp);
  play.innerHTML=`<div class="s9mon${land()?' land':''}"><div class="s9cal n${N}">${Array.from({length:N},(_,i)=>i+1).map(m=>blanks.includes(m)?`<button class="s9ms" data-m="${m}" aria-label="空格"></button>`:`<div class="s9ms fix">${mCard(m,S.diff!=='hard')}</div>`).join('')}</div>
   <div class="s9mtray">${shuffle(blanks).map(m=>`<button class="s9mc" data-m="${m}" aria-label="${T['M'+m]}">${mCard(m,S.diff!=='hard')}</button>`).join('')}</div></div>`;
  const slots=$$('button.s9ms',play),cards=$$('.s9mc',play);let sel=null,left=k;
  const put=(c,s)=>{if(S.lock||c.disabled)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));if(c.dataset.m!==s.dataset.m){W(c);SAY([T['M'+c.dataset.m],_(),T.MO_W]);return}
   c.disabled=true;s.innerHTML='';putIn(c,s);s.classList.add('on');tone(700+left*30,0,.12,'triangle',.08);left--;if(!left){okMark($('.s9cal',play));OK($('.s9cal',play),[N===12?T.MO_OK:T.MO_OKE]);return}SAY([T['M'+c.dataset.m]])};
  cards.forEach(c=>drag9(c,{targets:()=>slots.filter(s=>!s.classList.contains('on')),onDrop:s=>put(c,s),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel');SAY([T['M'+c.dataset.m]])},canStart:()=>!c.disabled}));
  slots.forEach(s=>s.onclick=()=>{if(sel)put(sel,s)});
  S.hint=m=>{const c=cards.find(x=>!x.disabled);if(!c)return;if(m===1)PS(T.MO_H1);else{PS(OLD.glow);glow(c);glow(slots.find(s=>s.dataset.m===c.dataset.m))}};
  S.__auto=()=>cards.forEach(c=>{if(!c.disabled&&!S.lock)put(c,slots.find(s=>s.dataset.m===c.dataset.m))});return}
 // season
 const col=S.diff!=='hard';const n=byD(4,8,8);let ms=[];const per={spring:[3,4,5],summer:[6,7,8],autumn:[9,10,11],winter:[12,1,2]};
 Object.values(per).forEach(l=>ms.push(...shuffle(l).slice(0,n/4)));ms=shuffle(ms);
 P('把月份放進<b class="kw">季節</b>籃子',[T.SE_I,...(col?[_(),T.SE_IC]:[])],sp);
 play.innerHTML=`<div class="s9sea${land()?' land':''}"><div class="s9bsk">${['spring','summer','autumn','winter'].map(s=>`<button class="s9bk ${col?s:''}" data-s="${s}" aria-label="${T['SN_'+s]}"><span class="s9bi">${A9.season(s)}</span><b>${T['SN_'+s]}</b><span class="s9zin"></span></button>`).join('')}</div>
  <div class="s9mtray">${ms.map(m=>`<button class="s9mc" data-m="${m}" aria-label="${T['M'+m]}">${mCard(m,col)}</button>`).join('')}</div></div>`;
 const bk=$$('.s9bk',play),cards=$$('.s9mc',play);let sel=null,left=ms.length;
 const put=(c,b)=>{if(S.lock||c.disabled)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));const m=+c.dataset.m;if(SEA(m)!==b.dataset.s){W(c);SAY([T['MS_'+m]]);S.__lastM=m;return}
  c.disabled=true;putIn(c,$('.s9zin',b));tone(700,0,.12,'triangle',.08);left--;if(!left){okMark($('.s9bsk',play));OK($('.s9bsk',play),[S.diff==='easy'?T.SE_OKE:T.SE_OK]);return}SAY([T['M'+m],{pause:120},T['SN_'+SEA(m)]])};
 cards.forEach(c=>drag9(c,{targets:()=>bk,onDrop:b=>put(c,b),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel');SAY([T['M'+c.dataset.m]])},canStart:()=>!c.disabled}));
 bk.forEach(b=>b.onclick=()=>{if(sel)put(sel,b)});
 S.hint=m=>{const c=cards.find(x=>!x.disabled&&+x.dataset.m===S.__lastM)||cards.find(x=>!x.disabled);if(!c)return;if(m===1)PS(col?T.SE_H1:T['MS_'+c.dataset.m]);else{PS(OLD.glow);glow(c);glow(bk.find(b=>b.dataset.s===SEA(+c.dataset.m)))}};
 S.__auto=()=>cards.forEach(c=>{if(!c.disabled&&!S.lock)put(c,bk.find(b=>b.dataset.s===SEA(+c.dataset.m)))})}

/* month9:cal 看月曆「今天幾月幾日」、month9:bday 生日在幾月 */
Object.assign(T,/*T9*/{
 CA_I:'看月曆，圈起來的是今天。今天是幾月幾日？把數字卡放進空格。',CA_IE:'看月曆，圈起來的是今天。今天是幾日？把數字卡放進空格。',CA_OK:'對了！你會看月曆了！',CA_H1:'月份寫在月曆最上面，圈起來的那一格是今天。',CA_W:'不是這個數字喔。',
 BD_I:'把生日蛋糕，放到生日的那一個月！',BD_OK:'生日快樂！每個人的生日，在不同的月份。',BD_H1:'看月份卡上的數字，找一樣的那一張。',BD_HH:'先找到那個月，再往後走一個月。',
 BD_1:'小熊的生日在一月！',BD_2:'小熊的生日在二月！',BD_3:'小熊的生日在三月！',BD_4:'小熊的生日在四月！',BD_5:'小熊的生日在五月！',BD_6:'小熊的生日在六月！',
 BD_7:'小熊的生日在七月！',BD_8:'小熊的生日在八月！',BD_9:'小熊的生日在九月！',BD_10:'小熊的生日在十月！',BD_11:'小熊的生日在十一月！',BD_12:'小熊的生日在十二月！',
 BN_1:'小熊的生日，在一月的下一個月！',BN_2:'小熊的生日，在二月的下一個月！',BN_3:'小熊的生日，在三月的下一個月！',BN_4:'小熊的生日，在四月的下一個月！',BN_5:'小熊的生日，在五月的下一個月！',BN_6:'小熊的生日，在六月的下一個月！',
 BN_7:'小熊的生日，在七月的下一個月！',BN_8:'小熊的生日，在八月的下一個月！',BN_9:'小熊的生日，在九月的下一個月！',BN_10:'小熊的生日，在十月的下一個月！',BN_11:'小熊的生日，在十一月的下一個月！'
}/*/T9*/);
const cake=()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#FFE6F0','#FFB0CF')}</defs><rect x="18" y="44" width="64" height="40" rx="10" fill="url(#${g})"/><path d="M18 56 q8 8 16 0 t16 0 t16 0 t16 0" fill="#fff"/><rect x="47" y="24" width="6" height="20" rx="3" fill="#B99CFF"/><path d="M50 12 q6 7 0 12 q-6 -5 0 -12Z" fill="#FFB33A"/>${hl(30,62,3,7)}`)};
function bCal(play,sp){const M=rand(1,12),days=[31,28,31,30,31,30,31,31,30,31,30,31][M-1],D=rand(1,days);const easy=S.diff==='easy';
 const lead=(new Date(2026,M-1,1)).getDay();
 const nm=k=>shuffle([...new Set([k,...shuffle([k+1,k-1,k+2,k+10,k-10].filter(x=>x>=1&&x<=(k===M?12:days)))].slice(0,byD(2,3,4)))]);
 const mOpts=easy?[]:nm(M),dOpts=nm(D);
 P('今天是<b class="kw">幾月幾日</b>？',[easy?T.CA_IE:T.CA_I],sp);
 play.innerHTML=`<div class="s9calq${land()?' land':''}"><div class="s9cpage"><div class="s9ch"><b>${M}</b>月</div><div class="s9cg">${['日','一','二','三','四','五','六'].map(x=>`<i class="h">${x}</i>`).join('')}${Array.from({length:lead},()=>'<i></i>').join('')}${Array.from({length:days},(_,i)=>`<i class="${i+1===D?'td':''}">${i+1}</i>`).join('')}</div></div>
  <div class="s9cside2"><div class="s9sent">今天是 <button class="s9blank${easy?' on':''}" data-w="m">${easy?M:''}</button> 月 <button class="s9blank" data-w="d"></button> 日</div>
  <div class="s9ncards">${mOpts.map(v=>`<button class="s9nc m" data-w="m" data-v="${v}">${v}</button>`).join('')}${dOpts.map(v=>`<button class="s9nc d" data-w="d" data-v="${v}">${v}</button>`).join('')}</div></div></div>`;
 const bl=$$('.s9blank',play),cs=$$('.s9nc',play);let sel=null;const need=easy?1:2;let got=0;
 const put=(c,b)=>{if(S.lock||c.disabled)return;sel=null;cs.forEach(x=>x.classList.remove('s9sel'));const ok=c.dataset.w===b.dataset.w&&+c.dataset.v===(b.dataset.w==='m'?M:D);if(!ok||b.classList.contains('on')){W(c);return}
  c.disabled=true;c.classList.add('gone9');b.textContent=c.dataset.v;b.classList.add('on');got++;tone(700,0,.12,'triangle',.08);if(got>=need){okMark($('.s9sent',play));OK($('.s9sent',play),[T.CA_OK])}};
 cs.forEach(c=>drag9(c,{targets:()=>bl.filter(b=>!b.classList.contains('on')),onDrop:b=>put(c,b),onTap:()=>{if(c.disabled)return;cs.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel')},canStart:()=>!c.disabled}));
 bl.forEach(b=>b.onclick=()=>{if(sel)put(sel,b)});
 S.hint=m=>{if(m===1)PS(T.CA_H1);else{PS(OLD.glow);const b=bl.find(x=>!x.classList.contains('on'));if(b){glow(b);glow(cs.find(c=>c.dataset.w===b.dataset.w&&+c.dataset.v===(b.dataset.w==='m'?M:D)))}}};
 S.__auto=()=>bl.forEach(b=>{if(b.classList.contains('on'))return;const c=cs.find(c=>c.dataset.w===b.dataset.w&&+c.dataset.v===(b.dataset.w==='m'?M:D));if(c)put(c,b)})}
function bBday(play,sp){const hard=S.diff==='hard';let base=rand(1,hard?11:12);const ans=hard?base+1:base;const N=byD(6,12,12);
 const shown=N===12?Array.from({length:12},(_,i)=>i+1):(()=>{const st=Math.max(1,Math.min(7,ans-rand(0,5)));return Array.from({length:6},(_,i)=>st+i)})();
 const line=hard?T['BN_'+base]:T['BD_'+base];
 P(hard?`小熊的生日：<b class="kw">${base}月</b>的下一個月`:`小熊的生日在 <b class="kw">${base}月</b>`,[line,_(),T.BD_I],sp);
 play.innerHTML=`<div class="s9bd${land()?' land':''}"><div class="s9bdl"><span class="s9bear">${anSafe('bear')}</span><button class="s9cake" aria-label="生日蛋糕">${cake()}</button></div><div class="s9cal n${shown.length}">${shown.map(m=>`<button class="s9ms bd" data-m="${m}" aria-label="${T['M'+m]}">${mCard(m,false)}</button>`).join('')}</div></div>`;
 const ck=$('.s9cake',play),ms=$$('.s9ms',play);
 const put=b=>{if(S.lock)return;if(+b.dataset.m!==ans){W(b);SAY([T['M'+b.dataset.m]]);return}b.appendChild(ck);ck.classList.add('s9in','on');okMark(b);OK(b,[T.BD_OK])};
 drag9(ck,{targets:()=>ms,onDrop:put,onTap:()=>PS(line)});ms.forEach(b=>b.onclick=()=>put(b));
 S.hint=m=>{if(m===1)PS(hard?T.BD_HH:T.BD_H1);else{PS(OLD.glow);glow(ms.find(b=>+b.dataset.m===ans))}};S.__auto=()=>put(ms.find(b=>+b.dataset.m===ans))}
