/* ================= 3.0 第十季新題型（n30a2_types.js）—— 2026-12-08 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 題型：flag30 國旗配對　hello30 聽你好　pass30 護照蓋章　pin30 結合韻／三拼拼拼看　ear30 ㄣㄥ（ㄢㄤ）聽音分辨
 *       shape30 國旗裡的形狀和條紋　same30 左右一樣／翹翹板比輕重　chart30 圖示圖表　quest30 第 10 關大冒險
 * 另外：HW30（各國你好的錄音 key 和播放；沒錄音只出字幕，不會走到裝置語音）、PASS30（星光護照，存 V2.pass30）、pin9 加 ㄢㄣㄤㄥ 的字。
 * 規則：做錯彈回去＋說明，第二次錯發光；沒有輸、不扣分、不倒數。角色只移動、輕晃，不放大縮小。S.__auto 給測試自動作答。
 * 台詞：window.__s10data.T10（dev/s10_data.py → lines/S10_types.tsv、PS30_pass.tsv）；國旗、地方、食物圖：window.__s10pic（n30a1，B30 的 ART30 有就用）。
 * 參數說明：dev/a30.txt。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof BUILD==='undefined')return;
const X=window.__s10data||{};const T10=X.T10||{};const CO=X.COUNTRY||{};
const T=k=>T10[k]||'';
const PIC=()=>window.__s10pic||{flag:c=>'',land:c=>'',food:c=>'',stamp:c=>''};
const ST=window.__s9t||{};
const byD=(e,m,h)=>S.diff==='easy'?e:S.diff==='hard'?h:m;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const LOG=p=>{try{if(window.__s7log)p.forEach(x=>{if(typeof x==='string'&&x.trim())__s7log.push(x)})}catch(e){}return p};
const clean=p=>p.filter(x=>x!=null&&x!=='');
const SAY=p=>{try{return say(LOG(clean(p)))}catch(e){return Promise.resolve()}};
const P=(html,parts,sp)=>setPrompt(html,LOG(clean(parts)),sp);
const PS=(text,parts)=>{try{return petSay(text,LOG(clean(parts||[text])))}catch(e){}};
const OK=(el,parts,ex)=>right(el,LOG(clean([praise(),{pause:250},...parts])),ex||0);
const _=()=>({pause:300});
const W=el=>{try{wrong(el)}catch(e){}};
const ding=el=>{try{sfx('ding22')}catch(e){}if(el)el.classList.add('s10ok')};
const bump=el=>{if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const later=(f,ms)=>{const sc=S.screen,q=S.q;setTimeout(()=>{if(S.screen===sc&&S.q===q)f()},RM()?Math.min(ms,200):ms)};
const pickNot=(list,last)=>{let s,g=0;do{s=pick(list)}while(s===last&&list.length>1&&g++<12);return s};
const CHN=()=>+window.__s10chT||((S.ch|0)+1);
const FULL=type=>{try{const c=String(S.qs&&S.qs[S.q]||'');if(c.startsWith(type+':'))return c;
 if(c.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+c.slice(4));if(e&&String(e.t).startsWith(type+':'))return String(e.t)}}catch(e){}return type+':auto'};
const ARG=type=>FULL(type).slice(type.length+1);
const begin=()=>{S.__auto=null;S.ans=null;S.revKey=null;S.hint=null;S.miss=0};
const vh=k=>{try{return typeof voHas==='function'&&voHas(k)}catch(e){return false}};
const ZW=w=>vh('z1|'+w)?{zh:w,slow:1}:vh('z|'+w)?w:vh('z2|'+w)?{zh:w,slow:2}:w;
const ZR=t=>({zh:(typeof ZREAD!=='undefined'&&ZREAD[t])||t,slow:1});
const ZR10=t=>{const r=(X.ZR10||{})[t];return r?ZW(r):ZR(t)};
const nm=c=>(CO[c]||{}).n||c;
const drag=(el,o)=>{if(typeof ST.drag9==='function')return ST.drag9(el,o);el.addEventListener('click',()=>o.onTap&&o.onTap())};
const uid=()=>{try{return 's10'+nid()}catch(e){return 's10'+Math.random().toString(36).slice(2,8)}};
const icn=e=>{try{if(ICONART[e])return ICONART[e]}catch(_){}return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="#FFE27A"/></svg>`};
const heroSVG=()=>{try{return princess(S.look)}catch(e){return ''}};
// 動物一律用圓潤全身（G25BODY，n25h 的畫法）；沒有才用 animal()
const body=k=>{try{const B=window.G25BODY;if(B&&typeof B[k]==='function'){const s=B[k]('stand');if(s)return s}}catch(e){}try{return animal(k)}catch(e){return ''}};
// 學過的國家（照章節；遊樂園、自由練習用全部學過的）
const STAMPC=X.STAMP||{};
const learned=()=>{const ch=CHN();const o=['tw','jp'];[56,57,58,59,60].forEach(c=>{if(c<=ch||S.chDone>=c)(X.PARK_CONT[String(c)]||[]).forEach(k=>{if(!o.includes(k))o.push(k)})});return o};
const listArg=(a,ok)=>a&&a!=='auto'?a.split('|').map(x=>x.trim()).filter(ok):[];

/* ---------- 0. 你好的錄音：HW30（say 遇到 {hw:key}：有錄音播錄音，沒有就安靜停一下，不走裝置語音） ---------- */
const HW30=window.HW30={
 key:(c,n)=>{const v=CO[c]||{};return n===2&&v.hw2?v.hw2:v.hw||''},
 part:(c,n)=>({hw:HW30.key(c,n),c}),
 cap:c=>{const v=CO[c]||{};return `${v.n||c}：${v.say||''}（${v.orig||''}）`},
 say:(c,n)=>say([HW30.part(c,n)])};
try{const _vs=voSpeak;voSpeak=async function(p,opt,gen){if(p&&typeof p==='object'&&p.hw){const k=String(p.hw);
  try{if(k.startsWith('z|'))return _vs.call(this,k.slice(2),opt,gen);
   if(S.vo&&VO.idx&&vh(k)){const b=await voBuf(k);if(b&&gen===sayGen){const ok=await voPlay(b);if(ok!==false)return}}}catch(e){console.log('hw30',e)}
  console.log('hw30: 沒有錄音',k);await new Promise(r=>setTimeout(r,1400));return}
 return _vs.apply(this,arguments)}}catch(e){console.log('hw30 hook',e)}
const hwBubble=(c,show)=>{const v=CO[c]||{};return `<span class="s10hb"><b>${esc(show?v.say:'？')}</b>${show?`<small>${esc(v.orig||'')}</small>`:''}</span>`};

/* ---------- 0b. 星光護照：PASS30（V2.pass30={s:{代碼:日期},n:次數}） ---------- */
const PASS30=window.PASS30={
 _d(){try{if(!V2.pass30||typeof V2.pass30!=='object')V2.pass30={s:{},n:0};if(!V2.pass30.s)V2.pass30.s={};return V2.pass30}catch(e){return {s:{},n:0}}},
 has(c){return !!this._d().s[c]},list(){return Object.keys(this._d().s)},count(){return this.list().length},
 add(c){if(!c)return false;const d=this._d();d.n=(d.n||0)+1;const nw=!d.s[c];if(nw){const t=new Date();d.s[c]=`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}
  try{save2()}catch(e){}
  if(nw){try{if(window.KEEP29&&KEEP29.add)KEEP29.add('stamp30',c,{name:T('PS30_nm_'+c)||nm(c)+'的護照章',svg:PIC().stamp(c)})}catch(e){console.log('keep stamp30',e)}}
  try{window.dispatchEvent(new CustomEvent('pass30',{detail:{code:c,isNew:nw}}))}catch(e){}return nw}};

/* ---------- 1. 國旗配對 flag30 ---------- */
const DIFF={'au-nz':['S10T_fl_d_aunz',[['⭐','S10T_fl_o_star',1],['🟦','S10T_fl_o_blue',0],['i:fl30_gb','S10T_fl_o_uk',0]]],
 'it-mx':['S10T_fl_d_itmx',[['🦅','S10T_fl_o_eagle',1],['i:fl30_it','S10T_fl_o_col',0],['⭐','S10T_fl_o_star',0]]],
 'vn-ma':['S10T_fl_d_vnma',[['⭐','S10T_fl_o_star',1],['🟥','S10T_fl_o_red',0],['🟦','S10T_fl_o_blue',0]]]};
function distract(c,pool,n,sameRule){const bad=new Set([c,...(sameRule?(CO[c]||{}).same||[]:[])]);const out=[];
 for(const k of shuffle(pool.slice())){if(out.length>=n)break;if(bad.has(k))continue;if(sameRule&&out.some(o=>(CO[o].same||[]).includes(k)))continue;out.push(k)}
 if(out.length<n)for(const k of shuffle(Object.keys(CO))){if(out.length>=n)break;if(bad.has(k)||out.includes(k))continue;if(sameRule&&out.some(o=>(CO[o].same||[]).includes(k)))continue;out.push(k)}return out}
function bFlag(play,sp){begin();const a=ARG('flag30');
 if(a.startsWith('diff')){const key=(a.split(':')[1]||'au-nz').trim();const D=DIFF[key]||DIFF['au-nz'];const [x,y]=key.split('-');
  const opts=shuffle(D[1].map(o=>[o[0],T(o[1]),o[2]]));const ans=opts.find(o=>o[2]);
  renderChoice(play,{cat:'',q:T('S10T_fl_dq'),opts:opts.map(o=>[o[0],o[1]]),ans:null,why:[T(D[0])],sp,voice:[T('S10T_fl_dq')],
   visual:`<div class="s10pair"><figure>${PIC().flag(x)}<figcaption>${esc(nm(x))}</figcaption></figure><figure>${PIC().flag(y)}<figcaption>${esc(nm(y))}</figcaption></figure></div>`});
  // renderChoice 用 opts.indexOf(ans) 找答案：改成照順序
  S.ans=String(opts.indexOf(ans));const btns=$$('.qcard',play);btns.forEach(b=>b.onclick=()=>{if(b.dataset.v===S.ans)OK(b,[T(D[0])]);else W(b)});
  S.hint=m=>{if(m===1)PS(T('S10T_fl_dq'),[T('S10T_fl_dq')]);else{PS(T('S10T_glow'));glow(btns[+S.ans])}};
  S.__auto=()=>btns[+S.ans].click();return}
 const nmode=a.startsWith('n:')||a==='n'||(S.diff==='easy'&&!a.startsWith('l:'));const rest=a.replace(/^(n|l):?/,'');
 let list=listArg(rest,k=>!!CO[k]);if(!list.length)list=learned();const c=pickNot(list,S.last);S.last=c;
 const others=distract(c,learned().concat(list),byD(1,2,3),false);const all=shuffle([c,...others]);
 if(nmode){const opts=all.map(k=>['i:fl30_'+k,nm(k)]);const ans=opts[all.indexOf(c)];
  renderChoice(play,{q:T('S10T_fl_n_'+c),opts,ans,why:[T('S10T_fl_a_'+c)],sp,noLabel:true,voice:[T('S10T_fl_n_'+c)],visual:`<div class="s10who"><span class="s10cn">${esc(nm(c))}</span></div>`})}
 else{const opts=all.map(k=>['i:ld30_'+k,nm(k)]);const ans=opts[all.indexOf(c)];
  renderChoice(play,{q:T('S10T_fl_q'),opts,ans,why:[T('S10T_fl_a_'+c)],sp,voice:[T('S10T_fl_q'),_(),orList(all.map(nm))],visual:`<div class="s10big">${PIC().flag(c)}</div>`})}
 const btns=$$('.qcard',play);btns.forEach(b=>b.classList.add('s10fq'));S.__auto=()=>btns[+S.ans].click()}

/* ---------- 2. 聽你好 hello30 ---------- */
function bHello(play,sp){begin();const a=ARG('hello30');let list=listArg(a,k=>!!CO[k]&&k!=='tw');if(!list.length)list=learned().filter(k=>k!=='tw');
 const c=pickNot(list,S.last);S.last=c;const n2=c==='ca'&&Math.random()<.5?2:1;
 const others=distract(c,list.length>=3?list:learned(),byD(1,2,2),true);const all=shuffle([c,...others]);
 const opts=all.map(k=>['i:fl30_'+k,nm(k)]);const ans=opts[all.indexOf(c)];
 renderChoice(play,{q:T('S10T_hl_q'),opts,ans,why:[T('S10T_hl_a_'+c)],sp,voice:[T('S10T_hl_q'),_(),HW30.part(c,n2)],
  visual:`<div class="s10hl"><button class="s10spk" aria-label="再聽一次">${icn('🔊')}</button>${hwBubble(c,S.diff!=='hard')}</div>`});
 const btns=$$('.qcard',play);const spk=$('.s10spk',play);if(spk)spk.onclick=()=>{sfx('pop');SAY([HW30.part(c,n2)])};
 btns.forEach(b=>{const k=all[+b.dataset.v];const f=b.onclick;b.onclick=()=>{if(b.dataset.v===S.ans){const hb=$('.s10hb',play);if(hb)hb.outerHTML=hwBubble(c,true)}f&&f()}});
 S.hint=m=>{if(m===1)PS(T('S10T_hl_ag'),[T('S10T_hl_ag'),HW30.part(c,n2)]);else{PS(T('S10T_glow'));glow(btns[+S.ans])}};
 S.__auto=()=>btns[+S.ans].click()}

/* ---------- 3. 國旗裡的形狀 shape30 ---------- */
const SHP={vn:['star','S10T_sh_a_vn'],jp:['circle','S10T_sh_a_jp'],in:['wheel','S10T_sh_a_in'],th:[5,'S10T_sh_a_th'],de:[3,'S10T_sh_a_de'],es:[3,'S10T_sh_a_es']};
const SHI={star:['⭐','S10T_sh_star'],circle:['🔴','S10T_sh_circle'],rect:['🟥','S10T_sh_rect'],wheel:['i:wheel30','S10T_sh_wheel']};
try{if(!ICONART['i:wheel30'])Object.defineProperty(ICONART,'i:wheel30',{configurable:true,get(){let t='';for(let j=0;j<12;j++)t+=`<path d="M50 50 L50 18" stroke="#1A3A9A" stroke-width="3" transform="rotate(${j*30} 50 50)"/>`;return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="#FFFFFF" stroke="#1A3A9A" stroke-width="6"/>${t}<circle cx="50" cy="50" r="7" fill="#1A3A9A"/></svg>`}})}catch(e){}
function bShape(play,sp){begin();const a=ARG('shape30');let list=listArg(a,k=>!!SHP[k]);if(!list.length)list=Object.keys(SHP);const c=pickNot(list,S.last);S.last=c;const [ans,why]=SHP[c];
 const vis=`<div class="s10big">${PIC().flag(c)}</div>`;
 if(typeof ans==='number'){const ns=shuffle([...new Set([ans,ans===3?2:ans-1,ans+1,ans===5?4:5])]).slice(0,byD(2,3,3));if(!ns.includes(ans))ns[0]=ans;const opts=shuffle(ns).map(n=>['#'+n,String(n)]);const A=opts.find(o=>o[1]===String(ans));
  renderChoice(play,{q:T('S10T_sh_q_n'),opts,ans:A,why:[T(why)],sp,noLabel:true,voice:[T('S10T_sh_q_n')],visual:vis})}
 else{const pool=['star','circle','wheel'].filter(x=>x!==ans);const ks=shuffle([ans,...shuffle(pool).slice(0,byD(1,2,2))]).map(k=>k==='wheel'?'wheel':k);
  const opts=ks.map(k=>[SHI[k][0],T(SHI[k][1])]);const A=opts[ks.indexOf(ans)];
  renderChoice(play,{q:T('S10T_sh_q_star'),opts,ans:A,why:[T(why)],sp,voice:[T('S10T_sh_q_star')],visual:vis})}
 const btns=$$('.qcard',play);S.__auto=()=>btns[+S.ans].click()}

/* ---------- 4. 左右一樣 same30（只觀察，不說「對稱」）、翹翹板比輕重 same30:heavy ---------- */
const SYM=['jp','ca','de','th','vn','in'],ASYM=['fr','it','us','mx','es','au'];
const HV=[['elephant','sheep'],['hippo43','bunny'],['giraffe','duck'],['bear','squirrel'],['elephant','zebra']];
const ZEBRA=`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="95" rx="28" ry="4" fill="#000" opacity=".12"/><rect x="26" y="66" width="9" height="28" rx="4.5" fill="#F4F4F8"/><rect x="58" y="66" width="9" height="28" rx="4.5" fill="#F4F4F8"/><rect x="26" y="86" width="9" height="8" rx="3" fill="#5A5A6A"/><rect x="58" y="86" width="9" height="8" rx="3" fill="#5A5A6A"/><path d="M18 58 Q10 60 12 70" stroke="#5A5A6A" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="46" cy="60" rx="29" ry="17" fill="#FAFAFF"/><path d="M30 46 Q33 60 29 74 M41 44 Q44 60 40 77 M52 44 Q55 60 51 77 M63 47 Q66 58 62 72" stroke="#4A4A5A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M66 56 Q76 50 78 38" stroke="#FAFAFF" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M70 48 l4 -2 M72 43 l4 -2" stroke="#4A4A5A" stroke-width="3" stroke-linecap="round"/><path d="M68 40 Q70 30 76 27" stroke="#4A4A5A" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="82" cy="34" rx="11" ry="9" fill="#FAFAFF"/><ellipse cx="90" cy="38" rx="5" ry="4" fill="#C8C8D8"/><ellipse cx="78" cy="25" rx="2.6" ry="4.5" fill="#FAFAFF"/><circle cx="83" cy="31" r="2.6" fill="#2A1A14"/><circle cx="83.8" cy="30.2" r=".9" fill="#fff"/><ellipse cx="79" cy="38" rx="3" ry="1.8" fill="#FF9AAE" opacity=".6"/><ellipse cx="40" cy="52" rx="10" ry="4" fill="#fff" opacity=".5"/></svg>`;
const anOK=k=>{if(k==='zebra')return true;try{return !!(window.G25BODY&&G25BODY[k])||!!AN[k]}catch(e){return false}};const anS=k=>k==='zebra'?ZEBRA:body(k);
function bSame(play,sp){begin();const a=ARG('same30');
 if(a==='heavy'){let pr=(Math.random()<.5&&anOK('elephant'))?['elephant','zebra']:(pick(HV.filter(p=>p.every(anOK)))||['bear','squirrel']);const [hv,lt]=pr;const hard=S.diff==='hard';const left=Math.random()<.5;
  const side=k=>`<span class="s10seat">${anS(k)}</span>`;
  const q=hard?T('S10T_hv_qh'):T('S10T_hv_q');
  P(q,[q],sp);
  play.innerHTML=`<div class="s10see"><div class="s10plank ${left?'tl':'tr'}"><div class="s10end l">${side(left?hv:lt)}</div><div class="s10end r">${side(left?lt:hv)}</div></div><div class="s10piv"></div>
   <div class="s10seeb"><button class="q8opt s10sb" data-k="l">${hard?(left?'左邊的':'左邊的'):'左邊'}</button><button class="q8opt s10sb" data-k="r">${'右邊'}</button></div></div>`;
  const bs=$$('.s10sb',play);const want=left?'l':'r';
  bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.k===want)OK(b,[T('S10T_hv_a')]);else W(b)});
  S.hint=m=>{if(m===1)PS(T('S10T_hv_h'));else{PS(T('S10T_glow'));glow(bs.find(b=>b.dataset.k===want))}};S.__auto=()=>bs.find(b=>b.dataset.k===want).click();return}
 const c=pickNot(SYM,S.last);S.last=c;const others=shuffle(ASYM).slice(0,byD(1,2,2));const all=shuffle([c,...others]);
 const opts=all.map(k=>['i:fl30_'+k,nm(k)]);const A=opts[all.indexOf(c)];
 renderChoice(play,{q:T('S10T_sm_q'),opts,ans:A,why:[T('S10T_sm_a')],sp,noLabel:true,voice:[T('S10T_sm_q')]});
 const btns=$$('.qcard',play);btns.forEach(b=>b.classList.add('s10fq','s10mid'));
 S.hint=m=>{if(m===1)PS(T('S10T_sm_h'));else{PS(T('S10T_glow'));glow(btns[+S.ans])}};S.__auto=()=>btns[+S.ans].click()}

/* ---------- 5. 圖示圖表 chart30 ---------- */
function bChart(play,sp){begin();const a=ARG('chart30')||'post';const cont=a==='cont';
 const rows=cont?[['elephant56','亞洲'],['owl57','歐洲'],['beaver58','美洲'],['meerkat59','非洲']]:[['ca','加拿大'],['mx','墨西哥'],['br','巴西']];
 const nR=cont?byD(3,4,4):3;const R=rows.slice(0,nR);let ns;do{ns=R.map(()=>rand(2,byD(5,7,8)))}while(new Set(ns).size<ns.length||Math.max(...ns)===Math.min(...ns));
 const mx=Math.max(...ns),mn=Math.min(...ns);const two=S.diff!=='easy';
 const ic=cont?(k=>animal(k)):(()=>{const g=uid();return `<svg viewBox="0 0 60 44"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FFF0D8"/></linearGradient></defs><rect x="2" y="3" width="56" height="38" rx="5" fill="url(#${g})" stroke="#F0B860" stroke-width="2"/><rect x="40" y="8" width="13" height="15" rx="2" fill="#FF8FB8"/><path d="M43 15 l3 3 l4 -6" stroke="#fff" stroke-width="1.8" fill="none"/><path d="M8 12 H32 M8 20 H30 M8 28 H26" stroke="#B8A8E8" stroke-width="2.4" stroke-linecap="round"/><path d="M30 41 V3" stroke="#F0D8B0" stroke-width="1.4"/></svg>`});
 const head=(r)=>cont?`<span class="s10rh">${animal(r[0])}</span>`:`<span class="s10rh">${PIC().flag(r[0])}</span>`;
 const q=cont?T('S10T_ch_q_cont'):T('S10T_ch_q_post');P(q,[q],sp);
 play.innerHTML=`<div class="s10chart">${R.map((r,i)=>`<button class="s10row" data-i="${i}" aria-label="${esc(r[1])}">${head(r)}<span class="s10cells">${Array.from({length:ns[i]},(_,j)=>`<span class="s10c1" style="--dl:${(j*.05).toFixed(2)}s">${cont?ic(r[0]):ic()}</span>`).join('')}</span></button>`).join('')}</div><div class="s10nums" hidden></div>`;
 const rb=$$('.s10row',play),numBox=$('.s10nums',play);const want=ns.indexOf(mx);let step=1;
 const ask2=()=>{step=2;S.miss=0;const d=mx-mn;const opts=shuffle([...new Set([d,d+1,Math.max(1,d-1),d+2])]).slice(0,3);if(!opts.includes(d))opts[0]=d;
  numBox.hidden=false;numBox.innerHTML=shuffle(opts).map(v=>`<button class="s10num" data-v="${v}">${v}</button>`).join('');P(T('S10T_ch_q_more'),[T('S10T_ch_q_more')],true);
  $$('.s10num',numBox).forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.v===d)OK(b,[T('S10T_ch_a2')]);else W(b)})};
 rb.forEach(b=>b.onclick=()=>{if(S.lock||step!==1)return;if(+b.dataset.i===want){if(two){ding(b);SAY([T('S10T_ch_a')]);later(ask2,1200)}else OK(b,[T('S10T_ch_a')])}else W(b)});
 S.hint=m=>{if(m===1)PS(step===1?T('S10T_ch_h'):T('S10T_ch_h2'));else{PS(T('S10T_glow'));if(step===1)glow(rb[want]);else glow($$('.s10num',numBox).find(b=>+b.dataset.v===mx-mn))}};
 S.__auto=()=>{if(step===1)rb[want].click();if(two)setTimeout(()=>{const b=$$('.s10num',numBox).find(b=>+b.dataset.v===mx-mn);if(b)b.click()},RM()?260:1400)}}

/* ---------- 5b. 比長短 len30:river（河流從最長排到最短；簡單只找最長的） ---------- */
function bLen(play,sp){begin();const easy=S.diff==='easy',hard=S.diff==='hard';const n=easy?3:hard?4:3;let Ls;
 do{Ls=Array.from({length:n},()=>hard?rand(40,92):rand(28,96))}while(new Set(Ls.map(x=>Math.round(x/(hard?6:12)))).size<n);
 const order=Ls.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);const q=easy?T('S10T_ln_qe'):T('S10T_ln_q');P(q,[q],sp);
 const riv=(len,i)=>{if(window.BOARD5&&BOARD5.on())return BOARD5.longRiver(len);const g=uid();const w=len*6;let d=`M10 22`;for(let x=10;x<w;x+=24)d+=` q6 -8 12 0 t12 0`;return `<svg viewBox="0 0 600 44" preserveAspectRatio="xMinYMid meet"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9FE0FF"/><stop offset="1" stop-color="#4FA8F0"/></linearGradient></defs><rect x="6" y="12" width="${w}" height="20" rx="10" fill="url(#${g})"/><path d="${d}" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".6" transform="translate(0 0)"/><circle cx="${w+2}" cy="22" r="8" fill="#6FC0F5"/></svg>`};
 play.innerHTML=`<div class="s10len">${Ls.map((v,i)=>`<button class="s10lr" data-i="${i}" aria-label="河"><i class="s10ln"></i>${riv(v,i)}</button>`).join('')}</div>`;
 const bs=$$('.s10lr',play);let k=0;
 bs.forEach(b=>b.onclick=()=>{if(S.lock||b.classList.contains('on'))return;const i=+b.dataset.i;if(i!==order[k]){W(b);return}
  if(easy){OK(b,[T('S10T_ln_ae')]);return}b.classList.add('on','s10ok');b.querySelector('.s10ln').textContent=k+1;k++;try{tone(560+k*90,0,.12,'triangle',.08)}catch(e){}S.miss=0;
  if(k>=n)OK($('.s10len',play),[T('S10T_ln_a')])});
 S.hint=m=>{if(m===1)PS(T('S10T_ln_h'));else{PS(T('S10T_glow'));glow(bs[order[k]])}};
 S.__auto=()=>{for(let j=k;j<(easy?1:n);j++)bs[order[j]].click()}}

/* ---------- 6. ㄣㄥ（ㄢㄤ）聽音分辨 ear30 ---------- */
function bEar(play,sp){begin();const a=ARG('ear30');const key=(X.EAR30||{})[a]?a:'ㄣㄥ';const L=X.EAR30[key];const [x,y]=[...key];
 const it=pickNot(L,S.last);S.last=it;const [w,zy]=it;const fin=zy.replace(/[ˊˇˋ]$/,'').slice(-1);
 const pic=it[2]==='hero'?heroSVG():icn(it[2]);const q=key==='ㄣㄥ'?T('S10T_er_q'):T('S10T_er_q2');
 P(`<b class="kw">${w}</b>：${x} 還是 ${y}？`,[q,_(),ZW(w)],sp);
 play.innerHTML=`<div class="s10ear"><button class="s10ew" aria-label="再聽一次"><span class="s10ep">${pic}</span><b>${esc(w)}</b></button><div class="s10eo">${[x,y].map(k=>`<button class="s10zk" data-k="${k}" aria-label="${k}">${k}</button>`).join('')}</div></div>`;
 const bs=$$('.s10zk',play);$('.s10ew',play).onclick=()=>{sfx('pop');SAY([ZW(w)])};
 bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.k===fin)OK(b,[T('S10T_er_a_'+w)]);else{W(b);SAY([ZR(b.dataset.k)])}});
 S.hint=m=>{if(m===1)PS(key==='ㄣㄥ'?T('S10T_er_h1'):T('S10T_er_h2'));else{PS(T('S10T_glow'));glow(bs.find(b=>b.dataset.k===fin))}};
 S.__auto=()=>bs.find(b=>b.dataset.k===fin).click()}

/* ---------- 7. 結合韻、三拼 拼拼看 pin30（讀：卡片合起來再選圖；拼：聽了挑對的符號） ---------- */
const TMK=['ˊ','ˇ','ˋ'];
const pinPic=p=>{const M={duck:()=>body('duck'),frog:()=>body('frog'),me:()=>heroSVG(),leaf:()=>icn('🍃'),moon:()=>icn('🌙'),flower:()=>icn('🌼'),elephant:()=>body('elephant')};
 if(p==='small')return `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF3D8"/><svg x="8" y="20" width="56" height="70" viewBox="0 0 100 100">${inner(body('bear'))}</svg><svg x="62" y="56" width="30" height="34" viewBox="0 0 100 100">${inner(body('squirrel'))}</svg><path d="M70 50 L77 40 L84 50" stroke="#FF6F91" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
 try{return (M[p]||(()=>icn('⭐')))()}catch(e){return icn('⭐')}};
const inner=s=>String(s||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const zv=(s,mk)=>`<span class="s10zv">${[...s].map((c,i,a)=>`<span>${c}${i===a.length-1&&mk?`<i>${mk}</i>`:''}</span>`).join('')}</span>`;
function bPin30(play,sp){begin();const a=ARG('pin30');const PIN=X.PIN30||{};
 if(a.startsWith('sp:')||a==='sp')return bSpell(play,sp,a.slice(3));
 let list=listArg(a,k=>!!PIN[k]);if(!list.length){const ch=CHN();list=Object.keys(PIN).filter(k=>PIN[k].ch===ch);if(!list.length)list=Object.keys(PIN)}
 const s=pickNot(list,S.last);S.last=s;const it=PIN[s];const t=TMK.includes(s.slice(-1))?s.slice(-1):'';const b=t?s.slice(0,-1):s;const parts=[...b];
 const easy=S.diff==='easy';let toned=!t||easy;
 // 合的順序：最後一個是底卡；倒著一張一張滑上去（三拼：先 ㄧ＋ㄠ，再 ㄒ＋ㄧㄠ）
 const base=parts[parts.length-1];const moves=parts.slice(0,-1).reverse();let cur=base,k=0;
 const opts=shuffle([s,...shuffle(Object.keys(PIN).filter(x=>x!==s&&PIN[x].p!==it.p)).slice(0,byD(1,2,2))]);
 P(parts.length>2?`把 <b class="kw">${moves[0]}</b> 滑到 <b class="kw">${base}</b> 上`:`把 <b class="kw">${moves[0]}</b> 滑到 <b class="kw">${base}</b> 上`,[parts.length>2?T('S10T_pn_i3'):T('S10T_pn_i')],sp);
 play.innerHTML=`<div class="s10pin"><div class="s10pinrow"><div class="s10cards">${parts.slice(0,-1).map(x=>`<button class="s10zc2" data-c="${x}" aria-label="${x}">${x}</button>`).join('')}</div>
  <svg class="s10arw" viewBox="0 0 60 30" aria-hidden="true"><path d="M4 15 H46 M36 5 L50 15 L36 25" stroke="#FFC93C" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div class="s10base" data-v="${base}">${zv(base)}</div><div class="s10tones">${t&&!easy?TMK.filter(x=>S.diff==='hard'||x===t).map(x=>`<button class="s10tk" data-t="${x}" disabled>${x}</button>`).join(''):''}</div></div><div class="s10pics"></div></div>`;
 const bEl=$('.s10base',play),cs=$$('.s10zc2',play),tks=$$('.s10tk',play),pics=$('.s10pics',play);
 const glowNext=()=>{cs.forEach(c=>c.classList.toggle('s10nx',c.dataset.c===moves[k]&&!c.disabled))};glowNext();
 const sound=()=>[...parts.map(x=>ZR(x)),{pause:200},ZW(it.w)];
 const showPics=()=>{pics.innerHTML=opts.map((x,i)=>`<button class="s10pic" data-k="${x}" style="--dl:${(i*.1).toFixed(2)}s" aria-label="圖">${pinPic(PIN[x].p)}</button>`).join('');S.miss=0;
  P(`<b class="kw">${s}</b> 是哪一個？`,[...sound(),{pause:250},T('S10T_pn_q')],true);$$('.s10pic',pics).forEach(b=>b.onclick=()=>choose(b))};
 const merge=el=>{if(S.lock||el.disabled)return;if(el.dataset.c!==moves[k]){bump(el);W(el);return}
  el.disabled=true;el.classList.add('gone');cur=el.dataset.c+cur;k++;bEl.innerHTML=zv(cur,easy?t:'');try{tone(660,0,.14,'triangle',.1)}catch(e){}
  if(cur.length===2)SAY([ZR10(cur)]);glowNext();S.miss=0;
  if(k<moves.length){P(`把 <b class="kw">${moves[k]}</b> 滑到 <b class="kw">${cur}</b> 上`,[T('S10T_pn_i')],true);return}
  if(!toned){tks.forEach(b=>b.disabled=false);P(`<b class="kw">${cur}</b>：放上聲調`,[T('S10T_pn_t')],true);return}later(showPics,500)};
 const putT=el=>{if(S.lock||toned||k<moves.length)return;if(el.dataset.t!==t){bump(el);W(el);return}toned=true;el.classList.add('gone');tks.forEach(b=>b.disabled=true);bEl.innerHTML=zv(cur,t);later(showPics,300)};
 function choose(b){if(S.lock)return;if(b.dataset.k!==s){W(b);return}OK(b,[ZW(it.w),{pause:150},T('S10T_pw_'+it.w)])}
 cs.forEach(el=>drag(el,{targets:()=>[bEl],onDrop:()=>merge(el),onTap:()=>merge(el),canStart:()=>!el.disabled}));
 tks.forEach(el=>drag(el,{targets:()=>[bEl],onDrop:()=>putT(el),onTap:()=>putT(el),canStart:()=>!toned}));
 bEl.onclick=()=>SAY([ZR10(cur.length>=2?cur.slice(-2):cur)]);
 S.hint=m=>{if(m===1)PS(T('S10T_pn_h'));else{PS(T('S10T_glow'));if(k<moves.length)glow(cs.find(c=>c.dataset.c===moves[k]));else if(!toned)glow(tks.find(x=>x.dataset.t===t));else glow($(`.s10pic[data-k="${s}"]`,pics))}};
 S.__auto=()=>{while(k<moves.length&&!S.lock){merge(cs.find(c=>c.dataset.c===moves[k]))}if(!toned)putT(tks.find(x=>x.dataset.t===t));setTimeout(()=>{const b=$(`.s10pic[data-k="${s}"]`,pics);if(b)choose(b)},RM()?400:900)}}
function bSpell(play,sp,a){const SPD=X.SP30||{};let list=listArg(a,k=>!!SPD[k]);if(!list.length)list=Object.keys(SPD);const s=pickNot(list,S.last);S.last=s;const [x,y]=[...s];
 const pool=shuffle([...new Set([x,y,...shuffle(['ㄧ','ㄨ','ㄩ','ㄚ','ㄛ','ㄜ','ㄝ','ㄠ','ㄡ']).slice(0,byD(1,2,3))])]);
 P(`聽一聽：<b class="kw">？</b>`,[T('S10T_sp_q'),_(),ZR10(s)],sp);
 play.innerHTML=`<div class="s10sp"><button class="s10spk" aria-label="再聽一次">${icn('🔊')}</button><div class="s10slots"><span class="s10sl" data-i="0"></span><span class="s10sl" data-i="1"></span></div><div class="s10cards">${pool.map(c=>`<button class="s10zc2" data-c="${c}" aria-label="${c}">${c}</button>`).join('')}</div></div>`;
 const sl=$$('.s10sl',play),cs=$$('.s10zc2',play);let n=0;$('.s10spk',play).onclick=()=>{sfx('pop');SAY([ZR10(s)])};
 const put=el=>{if(S.lock||el.disabled)return;const want=n===0?x:y;if(el.dataset.c!==want){W(el);SAY([ZR(el.dataset.c)]);return}
  el.disabled=true;el.classList.add('gone');sl[n].textContent=want;sl[n].classList.add('on');n++;S.miss=0;try{tone(660+n*120,0,.12,'triangle',.08)}catch(e){}
  if(n>=2)OK($('.s10slots',play),[ZR10(s),{pause:150},T('S10T_sp_a_'+s)]);else SAY([ZR(want)])};
 cs.forEach(el=>el.onclick=()=>put(el));
 S.hint=m=>{if(m===1)PS(T('S10T_sp_h'),[T('S10T_sp_h'),ZR10(s)]);else{PS(T('S10T_glow'));glow(cs.find(c=>c.dataset.c===(n===0?x:y)))}};
 S.__auto=()=>{put(cs.find(c=>c.dataset.c===x));setTimeout(()=>put(cs.find(c=>c.dataset.c===y)),60)}}

/* ---------- 8. 護照蓋章 pass30（說你好 → 國旗 → 地方或食物 → 蓋章） ---------- */
const FR_OF={as:'elephant56',eu:'owl57',na:'beaver58',sa:'beaver58',af:'meerkat59',oc:'platypus60'};
const stampItem=c=>`<span class="ps30stp">${PIC().stamp(c)}</span>`;
function bPass(play,sp){begin();const a=ARG('pass30');let list=listArg(a,k=>!!CO[k]&&k!=='tw');if(!list.length)list=learned().filter(k=>CO[k].land);const c=pickNot(list,S.last);S.last=c;const v=CO[c];
 const steps=['hello','flag',...(v.land&&v.food?[pick(['land','food'])]:v.land?['land']:v.food?['food']:[]),'stamp'];
 const fr=FR_OF[v.c]||'elephant56';let si=0;
 P(`<span class="qtag" style="--tagc:#FFC8E0">護照</span>${esc(v.n)}`,[T('PS30_page')],false);
 play.innerHTML=`<div class="ps30"><div class="ps30book"><div class="ps30L"><div class="ps30nm">${esc(v.n)}</div><div class="ps30fr">${animal(fr)}</div><div class="ps30slot" aria-label="蓋章的地方"></div></div>
  <div class="ps30R">${[['flag','國旗'],['hello','你好'],['land','地方'],['food','食物']].map(([k,l])=>`<div class="ps30cell" data-k="${k}"><span class="ps30ci"></span><small>${l}</small></div>`).join('')}</div></div><div class="ps30task"></div></div>`;
 const task=$('.ps30task',play),slot=$('.ps30slot',play);
 const fill=(k,html)=>{const ce=$(`.ps30cell[data-k="${k}"]`,play);if(ce){ce.classList.add('on');$('.ps30ci',ce).innerHTML=html}};
 const next=()=>{si++;S.miss=0;later(run,RM()?150:650)};
 const choices=(items,want,voice,onOK)=>{task.innerHTML=`<div class="ps30opts">${items.map((h,i)=>`<button class="ps30o" data-i="${i}">${h}</button>`).join('')}</div>`;const bs=$$('.ps30o',task);
  bs.forEach(b=>b.onclick=()=>{if(S.lock||task.dataset.busy)return;if(+b.dataset.i===want){task.dataset.busy=1;ding(b);onOK(b);setTimeout(()=>{delete task.dataset.busy},700)}else W(b)});
  S.hint=m=>{if(m===1)PS(voice,[voice]);else{PS(T('S10T_glow'));glow(bs[want])}};S.__step=()=>bs[want].click()};
 function run(){const k=steps[si];if(!k)return;
  if(k==='hello'){task.innerHTML=`<div class="ps30hi"><span class="ps30hf">${animal(fr)}</span>${hwBubble(c,true)}<button class="ps30spk" aria-label="再聽一次">${icn('🔊')}</button><button class="ps30heart">${icn('💗')}<b>${T('PS30_btn')}</b></button></div>`;
   SAY([...(sp?[T('PS30_page'),{pause:300}]:[]),T('PS30_hi_'+c),{pause:200},HW30.part(c),{pause:400},T('PS30_rep')]);$('.ps30spk',task).onclick=()=>{sfx('pop');SAY([HW30.part(c)])};
   const go=()=>{if(S.lock||task.dataset.busy)return;task.dataset.busy=1;const h=$('.ps30heart',task);ding(h);SAY([T('PS30_good')]);fill('hello',hwBubble(c,true));setTimeout(()=>{delete task.dataset.busy;next()},RM()?100:900)};
   $('.ps30heart',task).onclick=go;S.hint=m=>PS(T('PS30_rep'));S.__step=go;return}
  if(k==='flag'){const ks=shuffle([c,...distract(c,learned(),byD(1,2,2),false)]);const q=T('S10T_fl_n_'+c);SAY([q]);
   choices(ks.map(x=>PIC().flag(x)),ks.indexOf(c),q,()=>{SAY([T('S10T_fl_a_'+c)]);fill('flag',PIC().flag(c));next()});return}
  if(k==='land'||k==='food'){const pool=Object.keys(CO).filter(x=>x!==c&&CO[x][k]);const ks=shuffle([c,...shuffle(pool).slice(0,byD(1,2,2))]);const q=T((k==='land'?'PS30_ld_':'PS30_fd_')+c);SAY([q]);
   choices(ks.map(x=>k==='land'?PIC().land(x):PIC().food(x)),ks.indexOf(c),q,()=>{SAY([T((k==='land'?'PS30_lda_':'PS30_fda_')+c)]);fill(k,k==='land'?PIC().land(c):PIC().food(c));next()});return}
  if(k==='stamp'){task.innerHTML=`<div class="ps30sttask">${stampItem(c)}<span class="ps30hint">${esc(T('PS30_st'))}</span></div>`;SAY([T('PS30_st')]);slot.classList.add('want');
   const stp=$('.ps30stp',task);const done=()=>{if(S.lock)return;slot.classList.remove('want');slot.innerHTML=stampItem(c);slot.classList.add('stamped');stp.remove();try{sfx('gem')}catch(e){}PASS30.add(c);OK(slot,[T('PS30_sta_'+c)],300)};
   drag(stp,{targets:()=>[slot],onDrop:done,onTap:done});slot.onclick=()=>done();
   S.hint=m=>{PS(T('PS30_st'));if(m>=2)glow(slot)};S.__step=done}}
 S.__auto=async()=>{for(let g=0;g<12&&!S.lock&&play.isConnected;g++){if(S.__step&&!task.dataset.busy)S.__step();await new Promise(r=>setTimeout(r,RM()?250:1000))}};
 run()}

/* ---------- 9. 第 10 關大冒險 quest30 ---------- */
const QD=X.QUEST30||{};
const okSfx=()=>{try{sfx('ding22')}catch(e){}};
const bgArt=k=>{try{const B=window.BG56;if(B&&typeof B[k]==='function'){const s=B[k](800,500);if(s&&s.length>40)return `<div class="q9bgimg" style="--vl:.34"><svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">${s}</svg></div>`}}catch(e){}
 try{if(typeof CHBG!=='undefined'&&CHBG[k]){const s=CHBG[k](800,500);if(s)return `<div class="q9bgimg" style="--vl:.34"><svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">${s}</svg></div>`}}catch(e){}return ''};
const vehicle=ch=>{const k=ch===57?'train':ch===59?'boat':'ship';try{const o=window.ART30&&ART30.obj&&ART30.obj(k);if(o)return o}catch(e){}try{return ICONART['i:s10arc']}catch(e){return icn('✈️')}};
BUILD.quest30=function(play,sp,arg){const a=String(arg||ARG('quest30')||'56');const ch=QD[a]?+a:(QD[String(CHN())]?CHN():56);const QQ=QD[String(ch)];S.ans=null;S.revKey=null;S.__auto=null;
 let i=0,alive=true,busy=false,fast=false;
 play.innerHTML=`<div class="q9wrap s10q"><div class="q9dots">${QQ.steps.map(()=>'<i></i>').join('')}</div><div class="q9main"></div></div>`;
 const main=$('.q9main',play),dots=$$('.q9dots i',play);
 const L=id=>T(id)||id;const sid=(n,x)=>`S10Q_${ch}_${n}${x||''}`;
 const prompt=(txt,cap)=>{setPrompt(`<span class="qtag" style="--tagc:#FFE27A">大冒險</span>${esc(cap||txt)}`,[txt],!fast)};
 const succ=async(el,after)=>{if(busy)return;busy=true;okSfx();if(el)el.classList.add('s9ok','s10ok');try{if(!RM()&&el)burstEl(el,6)}catch(e){}dots[i]&&dots[i].classList.add('on');
  if(after){const wt=ms=>new Promise(r=>setTimeout(r,ms));await Promise.race([Promise.all([Promise.resolve(say([after])).catch(()=>{}),wt(fast?40:1600)]),wt(fast?40:4200)])}if(!main.isConnected){alive=false;return}
  await new Promise(r=>setTimeout(r,fast?20:300));if(!alive||!main.isConnected)return;i++;busy=false;if(i<QQ.steps.length)run();else fin()};
 const miss=el=>{try{wrong(el)}catch(e){}};
 function run(){const s=QQ.steps[i];S.miss=0;dots.forEach((d,j)=>{d.classList.toggle('on',j<i);d.classList.toggle('now',j===i)});main.innerHTML='';S.__step=null;
  prompt(L(sid(i+1)),s.cap);({map:stMap,hello:stHello,flagq:stFlag,opt:stOpt,gear:stGear,stamp:stStamp})[s.k](s);fit()}
 function fit(){try{const sc=main.querySelector('.q9sc');if(!sc)return;const r=main.getBoundingClientRect();const aw=r.width-4;const ah=r.height>=160?r.height-4:Math.max(160,innerHeight-r.top-12);const port=innerWidth<innerHeight;const k=port?1.05:1.6;let w=Math.min(aw,ah*k,port?9999:880);sc.style.width=Math.floor(w)+'px';sc.style.height=Math.floor(Math.min(ah,w/k))+'px';sc.style.aspectRatio='auto'}catch(e){}}
 const onRz=()=>{if(!play.isConnected){removeEventListener('resize',onRz);return}fit()};addEventListener('resize',onRz);
 const bg=()=>{let k=QQ.bg;try{if(typeof window.__s10scene==='function')k=window.__s10scene(ch,i)}catch(e){}return bgArt(k)};
 function stMap(s){if(!ST.mapSVG){main.innerHTML=`<div class="q9sc q9opt">${bg()}<button class="q8opt q9o s10go">${icn('🗺️')}<span>${esc(s.cap)}</span></button></div>`;const b=$('.s10go',main);b.onclick=()=>succ(b,L(sid(i+1,'a')));S.__step=()=>b.click();return}
  main.innerHTML=`<div class="q9sc q9map">${bg()}<div class="q9mw">${ST.mapSVG({})}</div><div class="q9bl sm s10veh">${vehicle(ch)}</div></div>`;const mw=$('.q9mw',main),svg=$('svg',mw),bl=$('.s10veh',main);
  const ok=k=>k===s.to||(s.to==='as'&&k==='tw');
  const tryAt=(x,y)=>{if(busy)return;const k=ST.mapPick(svg,x,y,Math.max(22,svg.getBoundingClientRect().width*.04));if(ok(k))succ(mw,L(sid(i+1,'a')));else miss(mw)};
  drag(bl,{hit:(x,y)=>{const r=svg.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom?svg:null},onDrop:(t,x,y)=>tryAt(x,y),onTap:()=>PS(s.cap)});
  svg.addEventListener('click',e=>tryAt(e.clientX,e.clientY));
  S.hint=m=>{if(m===1)PS(T('S10Q_mapw'));else{PS(T('S10T_glow'));try{const xy=ST.mapXY(svg,s.to);const r=mw.getBoundingClientRect();const d=document.createElement('i');d.className='s9ring';d.style.left=(xy.x-r.left)+'px';d.style.top=(xy.y-r.top)+'px';mw.appendChild(d);setTimeout(()=>d.remove(),3600)}catch(e){}}};
  S.__step=()=>{const xy=ST.mapXY(svg,s.to);tryAt(xy.x,xy.y)}}
 function optBox(items,want,onOK,wl){main.innerHTML=`<div class="q9sc q9opt">${bg()}<div class="q9hero">${heroSVG()}</div><div class="q9opts">${items.map((h,k)=>`<button class="q8opt q9o" data-k="${k}">${h}</button>`).join('')}</div></div>`;
  const bs=$$('.q9o',main);bs.forEach(b=>b.onclick=()=>{if(busy||S.lock)return;if(+b.dataset.k!==want){miss(b);if(wl)try{say([wl])}catch(e){}return}onOK(b)});
  S.hint=m=>{if(m===1)PS(T('S10T_hl_ag'));else{PS(T('S10T_glow'));glow(bs[want])}};S.__step=()=>bs[want].click();return bs}
 function stHello(s){const c=pick(s.c);const ks=shuffle([c,...distract(c,s.c.filter(x=>x!==c),2,true)]);
  optBox(ks.map(k=>`<span class="q9oi">${PIC().flag(k)}</span><span>${esc(nm(k))}</span>`),ks.indexOf(c),b=>succ(b,T('S10T_hl_a_'+c)));
  const sp2=document.createElement('button');sp2.className='s10spk s10qspk';sp2.innerHTML=icn('🔊');sp2.setAttribute('aria-label','再聽一次');sp2.onclick=()=>{sfx('pop');SAY([HW30.part(c)])};$('.q9sc',main).appendChild(sp2);
  setPrompt(`<span class="qtag" style="--tagc:#FFE27A">大冒險</span>${esc(s.cap)}`,[L(sid(i+1)),{pause:300},HW30.part(c)],!fast)}
 function stFlag(s){const c=s.c[0];const ks=shuffle(s.c.slice());optBox(ks.map(k=>`<span class="q9oi s10fl">${PIC().flag(k)}</span>`),ks.indexOf(c),b=>succ(b,T('S10T_fl_a_'+c)))}
 function stOpt(s){const want=s.o.findIndex(o=>o[2]);optBox(s.o.map((o,k)=>`<span class="q9oi">${icn(o[0])}</span><span>${esc(L(sid(i+1,'o'+k)))}</span>`),want,b=>succ(b,L(sid(i+1,'a'))),s.w?L(sid(i+1,'w')):'')}
 function stGear(s){const n=s.n||3;main.innerHTML=`<div class="q9sc q9opt s10gear">${bg()}<div class="s10gs">${Array.from({length:n},(_,k)=>`<button class="s10g" data-k="${k}" aria-label="齒輪">${gearSVG(k)}</button>`).join('')}</div></div>`;
  const gs=$$('.s10g',main);let left=n;gs.forEach(g=>g.onclick=()=>{if(busy||g.classList.contains('on'))return;g.classList.add('on');left--;try{tone(500+left*90,0,.12,'triangle',.08)}catch(e){}if(!left)succ($('.s10gs',main),L(sid(i+1,'a')))});
  S.hint=m=>{PS(T('S10Q_gear'));if(m>=2)glow(gs.find(g=>!g.classList.contains('on')))};S.__step=()=>gs.forEach(g=>g.click())}
 function stStamp(s){main.innerHTML=`<div class="q9sc q9opt s10qst">${bg()}<div class="ps30book s10qbook"><div class="s10qslots">${s.c.map(c=>`<span class="ps30slot" data-c="${c}"><small>${esc(nm(c))}</small></span>`).join('')}</div></div><div class="s10qstps">${shuffle(s.c.slice()).map(c=>`<span class="ps30stp" data-c="${c}">${PIC().stamp(c)}</span>`).join('')}</div></div>`;
  const sl=$$('.ps30slot',main),stp=$$('.ps30stp',main);let left=s.c.length;
  const put=(el,slot)=>{if(busy)return;const c=el.dataset.c;const tgt=slot&&slot.dataset.c===c?slot:sl.find(x=>x.dataset.c===c);if(slot&&slot.dataset.c!==c){miss(slot);return}
   tgt.innerHTML=PIC().stamp(c)+`<small>${esc(nm(c))}</small>`;tgt.classList.add('stamped');el.remove();PASS30.add(c);try{sfx('gem')}catch(e){}left--;if(!left)succ($('.s10qbook',main),T('S10Q_stok'))};
  stp.forEach(el=>drag(el,{targets:()=>sl.filter(x=>!x.classList.contains('stamped')),onDrop:t=>put(el,t),onTap:()=>put(el,null)}));
  S.hint=m=>{PS(T('PS30_st'));if(m>=2)glow(stp[0])};S.__step=()=>{$$('.ps30stp',main).forEach(el=>put(el,null))}}
 function fin(){dots.forEach(d=>d.classList.add('on'));const fr=['elephant56','owl57','beaver58','meerkat59','platypus60'].slice(0,ch===60?5:ch-55);
  main.innerHTML=`<div class="q8fin q9fin s10fin"><div class="q9fh">${heroSVG()}</div><div class="q8fint"><b>${esc(T('S10Q_fin'))}</b><span>${esc(L(`S10Q_${ch}_fin`))}</span></div><div class="s10frs">${fr.map(k=>`<span>${animal(k)}</span>`).join('')}</div></div>`;
  setPrompt(`<span class="qtag" style="--tagc:#FFE27A">大冒險</span>${esc(T('S10Q_fin'))}`,[],false);try{if(!RM())confetti()}catch(e){}
  right($('.s10fin',main),[L(`S10Q_${ch}_fin`)],1200)}
 S.__auto=async()=>{fast=true;for(let g=0;g<30&&alive&&!S.lock&&play.isConnected&&i<QQ.steps.length;g++){while(busy)await new Promise(r=>setTimeout(r,30));if(i>=QQ.steps.length||S.lock)break;if(S.__step)await S.__step();await new Promise(r=>setTimeout(r,80))}};
 run()};
function gearSVG(k){const g=uid();const c=['#FFD24D','#9FD4F5','#FF9FC8'][k%3];let t='';for(let j=0;j<8;j++){const a=j*45;t+=`<rect x="44" y="4" width="12" height="18" rx="4" fill="${c}" transform="rotate(${a} 50 50)"/>`}
 return `<svg viewBox="0 0 100 100"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><g class="s10gr">${t}<circle cx="50" cy="50" r="32" fill="url(#${g})"/><circle cx="50" cy="50" r="10" fill="#B89A72"/><circle cx="40" cy="38" r="6" fill="#fff" opacity=".6"/></g></svg>`}
try{const _ra=revAdd;revAdd=function(){try{if(curType()==='quest30')return}catch(e){}return _ra.apply(this,arguments)}}catch(e){}

/* ---------- 10. 拼拼看 pin9 加 ㄢㄣㄤㄥ 的字（第 56、57 章） ---------- */
try{if(ST.PIN9&&ST.T){const add={'ㄕㄢ':['山','mtn10','山，高山的山！',56],'ㄈㄢˋ':['飯','rice10','飯，吃飯的飯！',56],'ㄖㄣˊ':['人','person10','人，大人的人！',56],'ㄇㄣˊ':['門','door10','門，大門的門！',56],
  'ㄊㄤ':['湯','soup10','湯，喝湯的湯！',57],'ㄊㄤˊ':['糖','candy10','糖，糖果的糖！',57],'ㄈㄥ':['風','wind10','風，吹風的風！',57],'ㄔㄥˊ':['城','castle10','城，城堡的城！',57]};
 const PE={mtn10:'⛰️',rice10:'🍚',door10:'🚪',soup10:'🍲',candy10:'🍬',wind10:'🌬️',castle10:'🏰'};
 Object.entries(add).forEach(([k,[w,p,l,ch]])=>{if(ST.PIN9[k])return;ST.PIN9[k]={w,ch,p,l:'PW10_'+p};ST.T['PW10_'+p]=l});
 const A9=ST.A9;if(A9){A9.pin=A9.pin||{};Object.entries(PE).forEach(([p,e])=>{if(!A9.pin[p])A9.pin[p]=()=>icn(e)});if(!A9.pin.person10)A9.pin.person10=()=>heroSVG()}}}catch(e){console.log('pin9 add10',e)}

/* ---------- 接進遊戲 ---------- */
const B10={flag30:bFlag,hello30:bHello,shape30:bShape,same30:bSame,chart30:bChart,ear30:bEar,pin30:bPin30,pass30:bPass,len30:bLen};
Object.keys(B10).forEach(t=>{BUILD[t]=function(play,sp){try{return B10[t](play,sp)}catch(e){console.log('types10',t,e);try{S.__auto=null;return BUILD.quiz(play,sp,'')}catch(_){}}}});
try{Object.assign(TNAME,{flag30:'國旗配對',hello30:'聽你好',shape30:'國旗裡的形狀',same30:'左右一樣、比輕重',chart30:'圖示圖表',ear30:'聽聽ㄣㄥ',pin30:'拼拼看',pass30:'護照蓋章',len30:'比長短',quest30:'大冒險'})}catch(e){}
try{REVOK.push(...Object.keys(B10))}catch(e){}
const CLS={pin30:'zy',ear30:'zy',shape30:'ma',len30:'ma',same30:'ma',chart30:'ma',flag30:'life',hello30:'life',pass30:'life'};
window.__s10cls=q=>{try{let t=String(q||'');if(t.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+t.slice(4));t=e?String(e.t):''}return CLS[t.split(':')[0]]||''}catch(e){return ''}};
const hook=()=>{try{const H=window.__h22;if(!H||H.__s10t)return !!H;const o=H.cls;H.cls=q=>window.__s10cls(q)||(typeof o==='function'?o(q):'');H.__s10t=1;return true}catch(e){return false}};
if(!hook())setTimeout(hook,0);
window.__s10t={B10,HW30,PASS30,DIFF,distract,learned,T};

/* ---------- 樣式（只有淡入、移動、亮光；角色不放大縮小） ---------- */
const st=document.createElement('style');st.id='n30a2-css';st.textContent=`
.s10ok{box-shadow:0 0 0 4px #6FE3A8,0 0 16px rgba(111,227,168,.8)!important}
.s10big{display:flex;justify-content:center;margin:2px auto 8px;width:min(46vw,300px)}.s10big svg{width:100%;height:auto;max-height:26vh;filter:drop-shadow(0 4px 8px rgba(40,20,90,.25))}
.qcard.s10fq svg{width:100%;height:auto}
.s10pair{display:flex;justify-content:center;gap:clamp(10px,3vw,30px);margin:0 auto 8px}.s10pair figure{margin:0;display:flex;flex-direction:column;align-items:center;width:min(36vw,240px)}.s10pair svg{width:100%;height:auto;max-height:22vh}
.s10pair figcaption{font-size:clamp(16px,2.2vw,22px);color:#fff;text-shadow:0 2px 4px rgba(30,10,60,.5)}
.s10who{display:flex;justify-content:center;margin-bottom:6px}.s10cn{font-size:clamp(28px,4.4vw,44px);color:#fff;background:rgba(122,92,224,.85);border-radius:999px;padding:4px 26px;box-shadow:0 4px 0 #4A2EA8}
.s10hl{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 auto 8px}
.s10hb{display:inline-flex;flex-direction:column;align-items:center;background:#fff;border-radius:22px;padding:8px 18px;box-shadow:0 4px 0 #E8D8FF;position:relative;min-width:110px}
.s10hb:after{content:'';position:absolute;left:22px;bottom:-12px;border:8px solid transparent;border-top:12px solid #fff}
.s10hb b{font-size:clamp(22px,3.6vw,34px);color:#7A3AB0;font-weight:400}.s10hb small{font-size:16px;color:#8A7AB8}
.s10spk{width:64px;height:64px;min-width:56px;border-radius:50%;border:none;background:linear-gradient(180deg,#FFE27A,#FFC23D);box-shadow:0 4px 0 #D89A20;padding:10px;cursor:pointer}.s10spk svg{width:100%;height:100%}
.s10see{display:flex;flex-direction:column;align-items:center;gap:10px;width:min(92vw,620px);margin:0 auto}
.s10plank{position:relative;width:100%;height:16px;border-radius:8px;background:linear-gradient(180deg,#E8B878,#C8925A);margin-top:clamp(70px,14vh,130px);transition:transform .8s}
.s10plank.tl{transform:rotate(-9deg)}.s10plank.tr{transform:rotate(9deg)}
.s10end{position:absolute;bottom:14px;width:clamp(80px,18vw,140px);height:clamp(80px,18vw,140px)}.s10end.l{left:0}.s10end.r{right:0}.s10seat svg{width:100%;height:100%}
.s10piv{width:0;height:0;border-left:28px solid transparent;border-right:28px solid transparent;border-bottom:44px solid #9A78EC;margin-top:-6px}
.s10seeb{display:flex;gap:16px}.s10sb{min-width:120px;min-height:56px;font-size:20px}
.s10chart{display:flex;flex-direction:column;gap:8px;width:min(94vw,760px);margin:0 auto}
.s10row{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.92);border:none;border-radius:16px;padding:6px 10px;min-height:56px;cursor:pointer;box-shadow:0 3px 0 #E0D0F8}
.s10rh{width:clamp(56px,9vw,80px);flex:0 0 auto;display:flex}.s10rh svg{width:100%;height:auto;max-height:52px}
.s10cells{display:flex;gap:4px;flex-wrap:wrap;flex:1 1 auto;min-width:0}.s10row{max-width:100%;box-sizing:border-box}@media (max-width:600px){.s10cells .s10c1{width:28px!important;height:28px!important}.s10rh{width:46px}}.s10cells .s10c1{width:clamp(34px,5.4vw,52px)!important;height:clamp(34px,5.4vw,52px)!important;display:block;flex:0 0 auto;animation:s10in .4s both;animation-delay:var(--dl)}.s10cells .s10c1 svg{width:100%!important;height:100%!important;display:block}
@keyframes s10in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.s10nums{display:flex;justify-content:center;gap:12px;margin-top:10px}.s10num{min-width:72px;min-height:64px;border-radius:18px;border:none;background:#fff;font:700 32px var(--latin);color:#5A3AB0;box-shadow:0 4px 0 #D8C8F8;cursor:pointer}
.s10len{display:flex;flex-direction:column;gap:10px;width:min(92vw,720px);margin:0 auto}.s10lr{display:flex;align-items:center;gap:8px;border:none;background:rgba(255,255,255,.9);border-radius:16px;padding:6px 10px;min-height:56px;cursor:pointer;box-shadow:0 3px 0 #D8E8F8}.s10lr svg{flex:1;height:44px}.s10ln{width:34px;height:34px;flex:0 0 34px;border-radius:50%;background:#EEF6FF;font:700 20px var(--latin);color:#3A6AB0;display:flex;align-items:center;justify-content:center;font-style:normal}.s10lr.on .s10ln{background:#FFD24D;color:#5A3A00}
.s10ear{display:flex;align-items:center;justify-content:center;gap:clamp(14px,4vw,40px);flex-wrap:wrap}
.s10ew{display:flex;flex-direction:column;align-items:center;background:#fff;border:none;border-radius:24px;padding:10px 16px;box-shadow:0 4px 0 #E0D0F8;cursor:pointer}.s10ep{width:clamp(100px,18vw,160px);height:clamp(100px,18vw,160px);display:block}.s10ep svg{width:100%;height:100%}
.s10ew b{font-size:clamp(26px,4vw,40px);color:#3A2A6A;font-weight:400}
.s10eo{display:flex;gap:16px}.s10zk{width:clamp(88px,14vw,120px);height:clamp(88px,14vw,120px);border-radius:24px;border:none;background:linear-gradient(180deg,#FFFFFF,#F0E8FF);font-size:clamp(48px,8vw,70px);color:#7A3AB0;box-shadow:0 5px 0 #C8B8F0;cursor:pointer;font-family:inherit}
.s10pin{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}.s10pinrow{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}
.s10cards{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.s10zc2{width:clamp(64px,11vw,92px);height:clamp(72px,12vw,100px);border-radius:18px;border:none;background:#fff;font-size:clamp(36px,6vw,54px);color:#5A3AB0;box-shadow:0 4px 0 #D8C8F8;cursor:pointer;font-family:inherit}
.s10zc2.gone{visibility:hidden}.s10zc2.s10nx{box-shadow:0 0 0 3px #FFE27A,0 4px 0 #D8C8F8}
.s10arw{width:56px;height:28px}
.s10base{min-width:clamp(80px,12vw,110px);min-height:clamp(96px,14vw,130px);border-radius:20px;background:linear-gradient(180deg,#FFF8D8,#FFE8A8);display:flex;align-items:center;justify-content:center;padding:6px 10px;box-shadow:0 4px 0 #E8C060}
.s10zv{display:flex;flex-direction:column;align-items:center;line-height:1.05;font-size:clamp(34px,5.6vw,50px);color:#7A3AB0}.s10zv span{position:relative}.s10zv i{position:absolute;right:-.6em;top:50%;transform:translateY(-50%);font-style:normal;font-size:.7em}
.s10tones{display:flex;gap:8px}.s10tk{width:56px;height:56px;border-radius:16px;border:none;background:#fff;font-size:34px;color:#FF6F91;box-shadow:0 3px 0 #F0C8D8;cursor:pointer}.s10tk.gone{visibility:hidden}
.s10pics{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.s10pic{width:clamp(96px,16vw,140px);height:clamp(96px,16vw,140px);border-radius:22px;border:none;background:#fff;padding:8px;box-shadow:0 4px 0 #E0D0F8;cursor:pointer;animation:s10in .35s both;animation-delay:var(--dl)}.s10pic svg{width:100%;height:100%}
.s10sp{display:flex;flex-direction:column;align-items:center;gap:12px}.s10slots{display:flex;flex-direction:column;gap:6px;background:#FFF8D8;border-radius:20px;padding:10px 18px;box-shadow:0 4px 0 #E8C060}
.s10sl{width:clamp(64px,10vw,84px);height:clamp(60px,9vw,78px);border-radius:14px;border:3px dashed #E0B850;display:flex;align-items:center;justify-content:center;font-size:clamp(36px,6vw,52px);color:#7A3AB0}.s10sl.on{border-style:solid;background:#fff}
.ps30{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}
.ps30book{display:flex;width:min(94vw,760px);background:linear-gradient(90deg,#6A4AD0,#8A6FE8);border-radius:22px;padding:8px;gap:6px;box-shadow:0 6px 0 #4A2EA8}
.ps30L,.ps30R{flex:1;background:#FFFDF4;border-radius:16px;padding:8px;min-width:0}
.ps30L{display:flex;flex-direction:column;align-items:center;gap:4px}.ps30nm{font-size:clamp(20px,3vw,28px);color:#5A3AB0}.ps30fr{width:clamp(64px,10vw,96px);height:clamp(64px,10vw,96px)}.ps30fr svg{width:100%;height:100%}
.ps30slot{width:clamp(72px,11vw,104px);height:clamp(72px,11vw,104px);border-radius:50%;border:3px dashed #C8B8F0;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}
.ps30slot.want{border-color:#FFD24D;box-shadow:0 0 16px #FFE27A}.ps30slot.stamped{border-color:transparent}.ps30slot svg{width:100%;height:100%}.ps30slot small{position:absolute;bottom:-20px;font-size:14px;color:#5A3AB0;white-space:nowrap}
.ps30R{display:grid;grid-template-columns:1fr 1fr;gap:6px}.ps30cell{border-radius:12px;background:#F4EEFF;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px;min-height:clamp(64px,9vh,96px)}
.ps30cell.on{background:#E8FFF2;box-shadow:0 0 0 3px #6FE3A8}.ps30ci{width:80%;max-height:70px;display:flex;justify-content:center}.ps30ci svg{width:100%;height:auto;max-height:64px}.ps30ci .s10hb{min-width:0;padding:2px 8px}.ps30ci .s10hb b{font-size:16px}.ps30ci .s10hb small{display:none}.ps30ci .s10hb:after{display:none}
.ps30cell small{font-size:14px;color:#7A6AB0}
.ps30task{width:min(94vw,760px);display:flex;justify-content:center}
.ps30opts{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.ps30o{width:clamp(96px,17vw,150px);min-height:clamp(80px,12vw,110px);border-radius:18px;border:none;background:#fff;padding:8px;box-shadow:0 4px 0 #E0D0F8;cursor:pointer}.ps30o svg{width:100%;height:auto;max-height:100px}
.ps30hi{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center}.ps30hf{width:76px;height:76px}.ps30hf svg{width:100%;height:100%}
.ps30spk{width:56px;height:56px;border-radius:50%;border:none;background:#FFE27A;padding:9px;box-shadow:0 3px 0 #D89A20}.ps30spk svg{width:100%;height:100%}
.ps30heart{display:flex;align-items:center;gap:6px;min-height:56px;padding:6px 16px;border:none;border-radius:999px;background:linear-gradient(180deg,#FF9FC8,#FF6F9F);color:#fff;font-size:20px;box-shadow:0 4px 0 #D84A7A;cursor:pointer;font-family:inherit}.ps30heart svg{width:34px;height:34px}
.ps30sttask{display:flex;align-items:center;gap:14px}.ps30stp{width:clamp(76px,12vw,104px);height:clamp(76px,12vw,104px);display:block;cursor:grab;filter:drop-shadow(0 4px 6px rgba(40,20,90,.3))}.ps30stp svg{width:100%;height:100%}
.ps30hint{font-size:clamp(16px,2.2vw,20px);color:#fff;text-shadow:0 2px 4px rgba(30,10,60,.5)}
.s10qbook{position:absolute;left:50%;top:10%;transform:translateX(-50%);width:auto;max-width:92%}
.s10qslots{display:flex;gap:14px;background:#FFFDF4;border-radius:16px;padding:12px 16px 26px}
.s10qstps{position:absolute;left:50%;bottom:6%;transform:translateX(-50%);display:flex;gap:16px}
.s10gs{position:absolute;inset:10% 6% 10% 6%;display:flex;align-items:center;justify-content:center;gap:4%}
.s10g{width:clamp(80px,18vw,150px);height:clamp(80px,18vw,150px);border:none;background:none;padding:0;cursor:pointer}.s10g svg{width:100%;height:100%}
.s10g.on .s10gr{animation:s10spin 2.4s linear infinite;transform-origin:50% 50%;transform-box:fill-box}
@keyframes s10spin{to{transform:rotate(360deg)}}
.s10qspk{position:absolute;left:4%;top:6%;z-index:3}
.q9o .s10fl svg,.q9oi.s10fl svg{width:100%;height:auto}
.s10frs{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}.s10frs span{width:clamp(48px,8vw,72px);height:clamp(48px,8vw,72px)}.s10frs svg{width:100%;height:100%}
@media (max-width:600px){.ps30book{flex-direction:column}.ps30R{grid-template-columns:repeat(4,1fr)}.ps30cell{min-height:64px}}
@media (max-height:500px){.ps30fr{display:none}.s10big svg{max-height:20vh}.s10plank{margin-top:56px}.s10end{width:72px;height:72px}}
@media (prefers-reduced-motion:reduce){.s10g.on .s10gr,.s10cells .s10c1,.s10pic{animation:none}.s10plank{transition:none}}
body.lite .s10g.on .s10gr,body.lite .s10cells .s10c1,body.lite .s10pic{animation:none}`;document.head.appendChild(st);
}catch(e){console.log('n30a2',e);window.__s10terr=String(e&&e.stack||e)}
}).toString()+')()')})();
