/* ---------- 9. 拼拼看 pin9（ㄞ ㄟ ㄠ ㄡ，有聲調） ---------- */
Object.assign(T,/*T9*/{
 PN_I:'把左邊的注音，滑到右邊的注音上，合在一起！',PN_T:'再把聲調放上去！',PN_Q:'合起來是什麼音？點對的圖。',PN_H1:'按住左邊的卡片，滑到右邊的卡片上。',PN_AG:'再聽一次：',
 PN_HI:'聽聽看，要拼出這個音：',PN_HQ:'哪一個注音要滑上去呢？',PN_HT:'是第幾聲呢？把對的聲調放上去。',PN_HH:'嘴巴慢慢念，第一個音是什麼呢？',PN_TH:'聲音往上爬是二聲，先下去再上來是三聲，往下滑是四聲。',
 TN2:'二聲',TN3:'三聲',TN4:'四聲',
 PW_bai:'白，白色的白！',PW_mai:'買，買東西的買！',PW_hai:'海，大海的海！',PW_bei:'北，北極的北！',PW_fei:'飛，小鳥飛的飛！',PW_hei:'黑，黑色的黑！',
 PW_gao:'高，高高的高！',PW_dao:'島，小島的島！',PW_mao:'貓，小貓的貓！',PW_hou:'猴，猴子的猴！',PW_gou:'狗，小狗的狗！',PW_zhou:'洲，七大洲的洲！',
 Z_bai:'白',Z_mai:'買',Z_hai:'海',Z_bei:'北',Z_fei:'飛',Z_hei:'黑',Z_gao:'高',Z_dao:'島',Z_mao:'貓',Z_hou:'猴',Z_gou:'狗',Z_zhou:'洲'
}/*/T9*/);
const PIN9={'ㄅㄞˊ':{w:'白',ch:51,p:'cloud',l:'PW_bai'},'ㄇㄞˇ':{w:'買',ch:51,p:'basket',l:'PW_mai'},'ㄏㄞˇ':{w:'海',ch:51,p:'sea',l:'PW_hai'},
 'ㄅㄟˇ':{w:'北',ch:52,p:'north',l:'PW_bei'},'ㄈㄟ':{w:'飛',ch:52,p:'bird',l:'PW_fei'},'ㄏㄟ':{w:'黑',ch:52,p:'black',l:'PW_hei'},
 'ㄍㄠ':{w:'高',ch:53,p:'tall',l:'PW_gao'},'ㄉㄠˇ':{w:'島',ch:53,p:'island',l:'PW_dao'},'ㄇㄠ':{w:'貓',ch:53,p:'kitten',l:'PW_mao'},
 'ㄏㄡˊ':{w:'猴',ch:54,p:'monkey',l:'PW_hou'},'ㄍㄡˇ':{w:'狗',ch:54,p:'dog',l:'PW_gou'},'ㄓㄡ':{w:'洲',ch:54,p:'cont',l:'PW_zhou'}};
const TMK=['ˊ','ˇ','ˋ'],TNM={'ˊ':'TN2','ˇ':'TN3','ˋ':'TN4'};
const pinArt=k=>A9.pin[k]?A9.pin[k]():anSafe(k)||ic('⭐');
const pz=s=>{const t=TMK.includes(s.slice(-1))?s.slice(-1):'';const b=t?s.slice(0,-1):s;return {c:b[0],v:b.slice(1),t}};
const zv9=(s,mk)=>`<span class="s9zv">${[...s].map((c,i,a)=>`<span>${c}${i===a.length-1&&mk?`<i class="s9tm">${mk}</i>`:''}</span>`).join('')}</span>`;
function pin9Pool(){const ch=CH();const all=Object.keys(PIN9);if(ch<51||ch>=55)return all;const now=all.filter(k=>PIN9[k].ch===ch);return now.length?now:all}
function bPin9(play,sp){begin();const a=ARG('pin9');let list=[];
 if(a&&a!=='auto')a.split('|').forEach(x=>{x=x.trim();if(PIN9[x])list.push(x);else{const k=Object.keys(PIN9).find(k=>PIN9[k].w===x);if(k)list.push(k);else if(/^[ㄞㄟㄠㄡ]$/.test(x))list.push(...Object.keys(PIN9).filter(k=>k.includes(x)))}});
 if(!list.length)list=pin9Pool();const s=pickNot(list,S.last);S.last=s;const it=PIN9[s],{c,v,t}=pz(s);
 const hard=S.diff==='hard',easy=S.diff==='easy';let merged=false,toned=!t||easy;
 const opts=shuffle([s,...shuffle(Object.keys(PIN9).filter(k=>k!==s&&PIN9[k].p!==it.p)).slice(0,byD(1,2,2))]);
 const cons=hard?shuffle([c,...shuffle([...new Set(Object.keys(PIN9).map(k=>k[0]).filter(x=>x!==c))]).slice(0,2)]):[c];
 const tones=t&&!easy?(hard?shuffle(TMK.slice()):[t]):[];
 const sound=()=>[ZR(c),{pause:160},ZR(v),{pause:260},ZW(it.w)];
 if(hard)P(`拼出這個音：<span class="s9pinq">${pinArt(it.p)}</span>`,[T.PN_HI,_(),ZW(it.w),_(),T.PN_HQ],sp);
 else P(`把 <b class="kw">${c}</b> 滑到 <b class="kw">${v}</b> 上`,[T.PN_I],sp);
 play.innerHTML=`<div class="s9pin${hard?' hard':''}"><div class="s9pinrow"><div class="s9cons">${cons.map(x=>`<button class="s9zy s9c" data-c="${x}" aria-label="${x}">${x}</button>`).join('')}</div>
  <svg class="s9arw" viewBox="0 0 60 30" aria-hidden="true"><path d="M4 15 H46 M36 5 L50 15 L36 25" stroke="#FFC93C" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div class="s9zy s9v" data-v="${v}">${zv9(v)}</div><div class="s9tones">${tones.map(x=>`<button class="s9tk" data-t="${x}" aria-label="${T[TNM[x]]}" disabled>${x}</button>`).join('')}</div></div><div class="s9pics"></div></div>`;
 const vEl=$('.s9v',play),cEls=$$('.s9c',play),pics=$('.s9pics',play),tks=$$('.s9tk',play);let sel=null;
 const showPics=()=>{if(hard){S.miss=0;OK(vEl,[...sound(),{pause:200},T[it.l]]);return}pics.innerHTML=opts.map((k,i)=>`<button class="s9pic" data-k="${k}" style="--dl:${(i*.1).toFixed(2)}s" aria-label="圖">${pinArt(PIN9[k].p)}</button>`).join('');
  $$('.s9pic',pics).forEach(b=>b.onclick=()=>choose(b));S.miss=0;P(`<b class="kw">${s}</b> 是哪一個？`,[...sound(),{pause:250},T.PN_Q],true)};
 const merge=el=>{if(S.lock||merged)return;const x=el.dataset.c;if(x!==c){bump(el);W(el);return}
  merged=true;flyTo(el,vEl,x);el.classList.add('gone');cEls.forEach(b=>b.disabled=true);vEl.classList.add('merged');vEl.innerHTML=zv9(c+v,easy?t:'');tone(660,0,.16,'triangle',.1);tone(990,.12,.2,'triangle',.08);
  if(!toned){tks.forEach(b=>b.disabled=false);S.miss=0;P(`<b class="kw">${c+v}</b>：放上聲調`,[hard?T.PN_HT:T.PN_T],true);return}showPics()};
 const putT=el=>{if(S.lock||toned||!merged)return;if(el.dataset.t!==t){bump(el);W(el);SAY([T[TNM[el.dataset.t]]]);return}toned=true;flyTo(el,vEl,t);el.classList.add('gone');tks.forEach(b=>b.disabled=true);vEl.innerHTML=zv9(c+v,t);tone(880,0,.14,'triangle',.08);
  if(hard){S.miss=0;OK(vEl,[...sound(),{pause:200},T[it.l]]);return}showPics()};
 function choose(b){if(S.lock||!merged||!toned)return;if(b.dataset.k!==s){W(b);return}okMark(b);OK(b,[ZW(it.w),{pause:150},T[it.l]])}
 cEls.forEach(el=>drag9(el,{targets:()=>[vEl],onDrop:()=>merge(el),onTap:()=>{if(!hard)return merge(el);cEls.forEach(x=>x.classList.remove('s9sel'));sel=el;el.classList.add('s9sel');SAY([ZR(el.dataset.c)])},canStart:()=>!merged}));
 tks.forEach(el=>drag9(el,{targets:()=>[vEl],onDrop:()=>putT(el),onTap:()=>{if(!hard)return putT(el);tks.forEach(x=>x.classList.remove('s9sel'));sel=el;el.classList.add('s9sel');SAY([T[TNM[el.dataset.t]]])},canStart:()=>merged&&!toned}));
 vEl.onclick=()=>{if(sel&&!merged&&sel.dataset.c)return merge(sel);if(sel&&merged&&!toned&&sel.dataset.t)return putT(sel);if(merged)SAY(sound())};
 S.hint=m=>{if(!merged){if(m===1)PS(hard?T.PN_HH:T.PN_H1,hard?[T.PN_HH,_(),ZW(it.w)]:[T.PN_H1]);else{PS(OLD.glow);glow(cEls.find(x=>x.dataset.c===c))}}
  else if(!toned){if(m===1)PS(T.PN_TH,[T.PN_TH,_(),ZW(it.w)]);else{PS(OLD.glow);glow(tks.find(x=>x.dataset.t===t))}}
  else{if(m===1)PS(T.PN_AG,[T.PN_AG,...sound()]);else{PS(OLD.glow);glow($(`.s9pic[data-k="${s}"]`,pics))}}};
 S.__auto=()=>{if(!merged)merge(cEls.find(x=>x.dataset.c===c));if(!toned)putT(tks.find(x=>x.dataset.t===t));if(!hard&&!S.lock){const b=$(`.s9pic[data-k="${s}"]`,pics);if(b)choose(b)}}}

/* ---------- 10. 時鐘和一天 clock9 ---------- */
Object.assign(T,/*T9*/{
 CK_I:'把時鐘撥到',CK_DO:'轉一轉時鐘的針，撥好了，按「撥好了」！',CK_EASY:'轉一轉短短的針，撥好了，按「撥好了」！',
 CK_H1:'短短的針指著幾點；長長的針指著十二是整點，指著六是半點。',CK_HM:'長長的針走一格是五分鐘：指著一是五分，指著二是十分。',CK_NOT:'還不對喔，再看看兩根針。',CK_OKB:'撥好了',
 CP_am:'早上，起床囉！',CP_noon:'中午，吃午餐囉！',CP_pm:'下午，出去玩囉！',CP_night:'晚上，要睡覺囉！',
 DY_I:'一天裡面，什麼先、什麼後？把圖卡從早到晚排好。',DY_am:'早上',DY_noon:'中午',DY_pm:'下午',DY_night:'晚上',
 DY_OK:'排好了！早上、中午、下午、晚上。',DY_OKE:'排好了！早上、中午、晚上。',DY_H1:'太陽剛出來是早上，月亮出來是晚上。',DY_FIRST:'第一',DY_LAST:'最後'
}/*/T9*/);
const PER=h=>h>=5&&h<=10?'am':h>=11&&h<=13?'noon':h>=14&&h<=17?'pm':'night';
function bClock9(play,sp){begin();const a=ARG('clock9');if(a==='day'||(!/^\d/.test(a||'')&&Math.random()<.3))return bDay(play,sp);
 const m=/^(\d{1,2})(?::(\d{1,2}))?/.exec(a||'');let h24,mm;const hard=S.diff==='hard',easy=S.diff==='easy';
 if(m&&+m[1]>=0&&+m[1]<=23){h24=+m[1];mm=Math.round((+(m[2]||0))/5)*5%60}else{h24=pick([7,8,12,15,16,19,20]);mm=hard?pick([0,15,25,30,40,50]):pick([0,30])}
 if(!hard&&mm!==0&&mm!==30)mm=mm<15?0:mm<45?30:0;if(easy)mm=mm;const h=((h24+11)%12)+1;S.last=h;
 const per=PER(h24<=12&&h24>=1&&!m?h24:h24);const step=hard?5:30;
 let ch=((h+rand(2,8)-1)%12)+1,cm=easy?mm:hard?pick([0,10,20,35,45,55].filter(x=>x!==mm)):(mm?0:30);if(ch===h)ch=h%12+1;
 const say0=`${h}點${mm===30&&!hard?'半':mm?mm+'分':''}`;
 P(`撥到 <b class="kw">${{am:'早上',noon:'中午',pm:'下午',night:'晚上'}[per]} ${h}:${String(mm).padStart(2,'0')}</b>`,[T.CK_I,_(),say0,{pause:200},easy?T.CK_EASY:T.CK_DO],sp);
 play.innerHTML=`<div class="s9clk${land()?' land':''}"><div class="s9face"><svg viewBox="0 0 200 200" aria-hidden="true"></svg></div><div class="s9cside"><span class="s9per">${A9.day(per)}<small>${T['DY_'+per]}</small></span><button class="s9okb s9ckok" aria-label="撥好了">${T.CK_OKB}</button></div></div>`;
 const face=$('.s9face',play),svg=$('svg',face),okb=$('.s9ckok',play);let dragK=null,done=false;
 const draw=()=>{const g=uid(),k=uid();const H=((ch%12)+cm/60)*30,M=cm*6;let t='';for(let i=0;i<60;i++){const q=i*6*D2R,r1=i%5?86:81;t+=`<line x1="${(100+Math.sin(q)*r1).toFixed(1)}" y1="${(100-Math.cos(q)*r1).toFixed(1)}" x2="${(100+Math.sin(q)*90).toFixed(1)}" y2="${(100-Math.cos(q)*90).toFixed(1)}" stroke="#B8A8E8" stroke-width="${i%5?1.2:2.6}"/>`}
  let nm='';for(let i=1;i<=12;i++){const q=i*30*D2R;nm+=`<text x="${(100+Math.sin(q)*68).toFixed(1)}" y="${(108-Math.cos(q)*68).toFixed(1)}" text-anchor="middle" font-family="Baloo 2,Arial Rounded MT Bold,sans-serif" font-weight="800" font-size="22" fill="#3A2A6A">${i}</text>`}
  svg.innerHTML=`<defs>${rg(g,'#FFFFFF','#F2ECFF')}${lg(k,'#FF8FB8','#FF5F98')}</defs><circle cx="100" cy="100" r="96" fill="#C9B8F8"/><circle cx="100" cy="100" r="90" fill="url(#${g})"/>${t}${nm}
   <g transform="rotate(${M} 100 100)" class="s9mh"><rect x="96" y="22" width="8" height="84" rx="4" fill="#6FA8FF"/><circle cx="100" cy="24" r="9" fill="#6FA8FF" opacity="${easy?0:.35}"/></g>
   <g transform="rotate(${H} 100 100)" class="s9hh"><rect x="94" y="48" width="12" height="58" rx="6" fill="url(#${k})"/><circle cx="100" cy="50" r="11" fill="#FF8FB8" opacity=".35"/></g><circle cx="100" cy="100" r="8" fill="#FFD24D"/>${hl(60,50,6,14,-40)}`};
 draw();
 const ang=e=>{const r=svg.getBoundingClientRect();const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;return [(Math.atan2(x,-y)/D2R+360)%360,Math.hypot(x,y)/(r.width/2)]};
 svg.style.touchAction='none';
 svg.addEventListener('pointerdown',e=>{if(S.lock||done)return;const [an,rr]=ang(e);const dh=Math.abs(((an-((ch%12)+cm/60)*30)+540)%360-180),dm=Math.abs(((an-cm*6)+540)%360-180);
  dragK=easy?'h':(rr>.62&&dm<40)?'m':(dh<40?'h':(rr>.6?'m':'h'));try{svg.setPointerCapture(e.pointerId)}catch(_){}move(e)});
 const move=e=>{if(!dragK)return;const [an]=ang(e);if(dragK==='h'){ch=Math.round(an/30)%12||12}else{cm=Math.round(an/6/step)*step%60}draw()};
 svg.addEventListener('pointermove',move);svg.addEventListener('pointerup',()=>{if(dragK)tone(700,0,.06,'triangle',.05);dragK=null});svg.addEventListener('pointercancel',()=>dragK=null);
 okb.onclick=()=>{if(S.lock||done)return;if(ch===h&&cm===mm){done=true;okMark(face);OK(face,[T['CP_'+per]]);return}W(face)};
 S.hint=m=>{if(m===1)PS(hard?T.CK_HM:T.CK_H1);else{PS(OLD.glow);glow(face);ch=h;if(!hard)cm=mm;draw()}};
 S.__auto=()=>{ch=h;cm=mm;draw();okb.click()}}
function bDay(play,sp){const ks=S.diff==='easy'?['am','noon','night']:['am','noon','pm','night'];
 P('從<b class="kw">早</b>排到<b class="kw">晚</b>',[T.DY_I],sp);
 play.innerHTML=`<div class="s9day${land()?' land':''}"><div class="s9slots">${ks.map((k,i)=>`<button class="s9sl" data-k="${i}" aria-label="第${i+1}"><i>${i===0?T.DY_FIRST:i===ks.length-1?T.DY_LAST:i+1}</i><span class="s9zin"></span></button>`).join('')}</div>
  <div class="s9ttray">${shuffle(ks.map((k,i)=>[k,i])).map(([k,i])=>`<button class="s9tc s9dyc" data-i="${i}" data-p="${k}" aria-label="${T['DY_'+k]}">${A9.day(k)}<b>${T['DY_'+k]}</b></button>`).join('')}</div></div>`;
 const slots=$$('.s9sl',play),cards=$$('.s9tc',play);let sel=null,left=ks.length;
 const put=(c,s)=>{if(S.lock||c.disabled)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));if(c.dataset.i!==s.dataset.k){W(c);return}c.disabled=true;putIn(c,$('.s9zin',s));s.classList.add('on');left--;tone(600+left*40,0,.12,'triangle',.08);
  if(!left){okMark($('.s9slots',play));OK($('.s9slots',play),[ks.length===4?T.DY_OK:T.DY_OKE]);return}SAY([T['DY_'+c.dataset.p]])};
 cards.forEach(c=>drag9(c,{targets:()=>slots.filter(s=>!s.classList.contains('on')),onDrop:s=>put(c,s),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel');SAY([T['DY_'+c.dataset.p]])},canStart:()=>!c.disabled}));
 slots.forEach(s=>s.onclick=()=>{if(sel)put(sel,s)});
 S.hint=m=>{const nx=slots.find(s=>!s.classList.contains('on'));if(m===1)PS(T.DY_H1);else if(nx){PS(OLD.glow);glow(cards.find(c=>c.dataset.i===nx.dataset.k));glow(nx)}};
 S.__auto=()=>slots.forEach(s=>{const c=cards.find(x=>x.dataset.i===s.dataset.k);if(c&&!c.disabled&&!S.lock)put(c,s)})}
