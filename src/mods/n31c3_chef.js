/* ================= 3.1 小小廚師 4 樣新點心（n31c3_chef.js）—— 2026-12-15 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 用大寶石換（各 3 顆，BIG31.SHOP ck31_…）：鬆餅疊疊樂、水果優格杯、彩虹果凍杯（舊內容）、調色盤水果拼盤（第十一季藝術節）。
 * 規則照小小廚師：不用刀、不用火（鬆餅、果凍請大人先做好；水果請大人先切好），三位客人輪流點餐，照點菜卡一樣一樣放；放錯彈回去，同一格第二次錯，對的發亮；
 *   做好了數一數（鬆餅幾片、優格杯幾層、果凍幾種顏色、水果幾種），客人吃掉；沒有輸、沒有倒數。
 *   簡單：看卡片、3 樣；中等：更多樣、托盤多幾種；高難度：聽客人點（優格杯、鬆餅）或照彩虹順序自己排（果凍），調色盤 6 格。
 * 接法照 n26g（不改 base、n26g、n31z_chef）：在「做什麼」加按鈕；還沒換到的按鈕上寫大寶石顆數，點了走 BIG31.buy。
 *   「開始做！」用外層 .ch5 的捕捉階段先接住（n26g 的監聽在按鈕上，不會搶到）。同一個畫面玩：#ch5card、#ch5sv（240×230）、#ch5tray、#ch5nums。
 * 圖：程式畫的 SVG（漸層 id 唯一、沒有黑描邊）；草莓、奇異果、藍莓、奶油花用 n26g 的圖（__CH26.icon），香蕉、葡萄、橘子用遊戲現有的水果圖。
 * 台詞：MG31_（lines/MG31_games.tsv）；能用的舊台詞照用（c_hello、c_look、c_ok1…、i_straw…）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||typeof SCREENS.chef5!=='function')return;
const X=window.__s11data||{};const MG=X.MG31||{};
const P5T=()=>(window.__P5&&__P5.T)||{};
const TX=k=>MG['MG31_'+k]||MG[k]||P5T()[k]||'';
const RM=()=>{try{return !!reduced||!!S.lite||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const snd=k=>{try{sfx(k)}catch(e){}};
const sv2=()=>{try{save2()}catch(e){}};
const shuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const pickN=(a,n)=>shuf(a).slice(0,n);const rr=a=>a[Math.floor(Math.random()*a.length)];
let UID=0;const uid=p=>(p||'c31')+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const f1=v=>Math.round(v*10)/10;
const sayK=(...ks)=>{try{const a=[];ks.filter(Boolean).forEach(k=>{const t=TX(k)||(/^[^a-z]/.test(k)?k:'');if(!t)return;if(a.length)a.push({pause:300});a.push(t)});if(!a.length)return Promise.resolve();try{hush()}catch(e){}return Promise.resolve(say(a)).catch(()=>{})}catch(e){return Promise.resolve()}};
const B=()=>window.BIG31;
/* ---------- 食材圖（64×64） ---------- */
const lg=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b)=>`<radialGradient id="${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const SH=`<ellipse cx="32" cy="58" rx="20" ry="3" fill="#3A2A5A" opacity=".13"/>`;
const W=s=>`<svg viewBox="0 0 64 64" aria-hidden="true">${SH}${s}</svg>`;
const JC={jr:['#FF8A9A','#E8405A'],jo:['#FFB870','#F08A2A'],jy:['#FFE88A','#F2C230'],jg:['#A8E89A','#4CB86A'],jb:['#9FD0FF','#4A8AE8'],jp:['#D0B0FF','#8A5ACF']};
const RAIN=['jr','jo','jy','jg','jb','jp'];
const FRUITC={straw:'jr',orange:'jo',banana:'jy',kiwi:'jg',blue:'jb',grape:'jp'};   // 調色盤：顏色 → 水果
const iaFruit=(k,em)=>{try{const s=ICONART[em];if(s&&typeof s==='string'&&/^\s*<svg/.test(s))return s}catch(e){}return ''};
function icon(k){const u=uid('ci');
 try{if(['straw','kiwi','blue','cream'].includes(k)&&window.__CH26&&__CH26.icon){const s=__CH26.icon(k);if(s)return s}}catch(e){}
 if(JC[k]){const [a,b]=JC[k];return W(`<defs>${lg(u,a,b)}</defs><path d="M12 30 Q12 22 20 22 H44 Q52 22 52 30 V48 Q52 54 44 54 H20 Q12 54 12 48Z" fill="url(#${u})"/><path d="M16 28 Q18 25 24 25 H32" stroke="#fff" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="24" rx="18" ry="3" fill="#fff" opacity=".35"/>`)}
 switch(k){
 case 'pancake':return W(`<defs>${lg(u,'#F8D08A','#D89A4A')}</defs><ellipse cx="32" cy="44" rx="24" ry="9" fill="#C8843A"/><ellipse cx="32" cy="38" rx="24" ry="9" fill="url(#${u})"/><ellipse cx="32" cy="36" rx="20" ry="6.4" fill="#FFE2A8"/><path d="M18 34 Q24 31 30 32" stroke="#fff" stroke-width="2.4" opacity=".6" fill="none" stroke-linecap="round"/>`);
 case 'honey':return W(`<defs>${lg(u,'#FFE27A','#F2A820')}</defs><path d="M20 22 H44 V48 Q44 56 32 56 Q20 56 20 48Z" fill="url(#${u})"/><rect x="18" y="16" width="28" height="8" rx="3" fill="#FFB0C8"/><path d="M26 30 Q28 40 26 48" stroke="#fff" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"/><path d="M32 34 l3 2 v4 l-3 2 l-3 -2 v-4Z" fill="#FFF3B0" opacity=".8"/>`);
 case 'yogurt':return W(`<defs>${lg(u,'#FFFFFF','#EDE6F6')}</defs><path d="M16 24 H48 L44 54 H20Z" fill="url(#${u})"/><path d="M14 22 H50 V27 H14Z" fill="#9FD0FF"/><path d="M22 30 Q32 36 42 30" stroke="#E8E0F4" stroke-width="3" fill="none"/><circle cx="27" cy="40" r="2" fill="#FFB3C8"/><circle cx="37" cy="44" r="2" fill="#FFB3C8"/>`);
 case 'granola':return W(`<ellipse cx="32" cy="44" rx="22" ry="10" fill="#F4EEE6"/>${[[20,40,'#D8A050'],[28,36,'#C88A3A'],[36,38,'#E8B868'],[44,41,'#C88A3A'],[24,46,'#E8B868'],[32,44,'#B8782A'],[40,47,'#D8A050'],[30,40,'#F0C878']].map(([x,y,c],i)=>`<rect x="${x-3.6}" y="${y-2.6}" width="7.2" height="5.2" rx="2.2" fill="${c}" transform="rotate(${i*23} ${x} ${y})"/>`).join('')}`);
 case 'banana':{const s=iaFruit(k,'🍌');if(s)return s;return W(`<defs>${lg(u,'#FFF08A','#F2C230')}</defs><path d="M12 22 Q20 50 52 44 Q30 40 20 18Z" fill="url(#${u})"/><path d="M20 18 L17 14" stroke="#8A6A3A" stroke-width="3" stroke-linecap="round"/>`)}
 case 'grape':{const s=iaFruit(k,'🍇');if(s)return s;return W(`<defs>${rg(u,'#C8A0F0','#7A4ACF')}</defs>${[[26,24],[38,24],[32,35],[22,36],[42,36],[32,47]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="url(#${u})"/>`).join('')}<path d="M32 18 Q34 10 40 9" stroke="#5FA84A" stroke-width="3" fill="none" stroke-linecap="round"/>`)}
 case 'orange':{const s=iaFruit(k,'🍊');if(s)return s;return W(`<defs>${rg(u,'#FFC870','#F08A2A')}</defs><circle cx="32" cy="36" r="19" fill="url(#${u})"/><path d="M32 17 Q38 10 44 14 Q38 18 32 17Z" fill="#5FB86A"/>`)}
 case 'wrap':return W(`<defs>${rg(u,'#FFF2D0','#EED09A')}</defs><circle cx="32" cy="36" r="22" fill="url(#${u})"/>${[[22,30],[38,26],[42,42],[26,44],[33,36]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#D8A868" opacity=".55"/>`).join('')}<path d="M16 30 Q22 18 34 16" stroke="#fff" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/>`);
 case 'rpep':return W(`<defs>${lg(u,'#FF8A80','#E0403A')}</defs>${[0,1,2].map(i=>`<path d="M${16+i*11} 52 Q${12+i*11} 34 ${20+i*11} 18 Q${26+i*11} 18 ${25+i*11} 24 Q${20+i*11} 38 ${24+i*11} 52Z" fill="url(#${u})"/>`).join('')}<path d="M22 18 Q24 12 28 12" stroke="#4CB35A" stroke-width="3" fill="none" stroke-linecap="round"/>`);
 case 'carrot':return W(`<defs>${lg(u,'#FFC070','#F07A2A')}</defs>${[0,1,2].map(i=>`<rect x="${14+i*13}" y="${16+i*3}" width="9" height="${38-i*3}" rx="4.5" fill="url(#${u})"/><path d="M${16+i*13} ${28+i*3} h5 M${16+i*13} ${38+i*3} h5" stroke="#D8642A" stroke-width="1.6" opacity=".7"/>`).join('')}`);
 case 'corn':return W(`<defs>${rg(u,'#FFF2A0','#F2C230')}</defs>${[[22,30],[32,26],[42,30],[18,40],[28,38],[38,38],[46,42],[24,48],[34,48],[42,52]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="4.4" fill="url(#${u})"/>`).join('')}`);
 case 'cuke':return W(`<defs>${lg(u,'#A8E890','#4CA85A')}</defs>${[0,1,2].map(i=>`<rect x="${14+i*13}" y="${18+i*2}" width="10" height="${36-i*2}" rx="5" fill="url(#${u})"/><rect x="${17+i*13}" y="${22+i*2}" width="4" height="${28-i*2}" rx="2" fill="#E8FFD8" opacity=".8"/>`).join('')}`);
 case 'cabbage':return W(`<defs>${lg(u,'#C8A0F0','#8A4ACF')}</defs>${[0,1,2,3].map(i=>`<path d="M${12+i*10} 50 Q${16+i*10} 30 ${26+i*10} 18" stroke="url(#${u})" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}<path d="M18 46 Q24 32 32 24" stroke="#F2E8FF" stroke-width="1.6" fill="none" opacity=".8"/>`);
 case 'i_roll':return menuIcon('roll');
 case 'i_pancake':return menuIcon('pancake');case 'i_yogurt':return menuIcon('yogurt');case 'i_jelly':return menuIcon('jelly');case 'i_palette':return menuIcon('palette');
 }return W(`<circle cx="32" cy="34" r="18" fill="#FFE27A"/>`)}
// 選單、兌換用的成品圖（64×64）
function menuIcon(m){const u=uid('cm');
 if(m==='roll'){try{const A=window.ART32;if(A&&A.item){const s=A.item('cook32_roll');if(s&&s.length>40)return s}}catch(e){}return W(`<defs>${lg(u,'#FFF2D0','#E8C88A')}</defs><rect x="8" y="24" width="40" height="24" rx="12" fill="url(#${u})"/><circle cx="48" cy="36" r="12" fill="#F6E2B4"/>${[['#E0403A',-6,-4],['#F07A2A',0,-6],['#F2C230',6,-3],['#4CA85A',4,4],['#8A4ACF',-4,4]].map(([c,dx,dy])=>`<circle cx="${48+dx}" cy="${36+dy}" r="3.2" fill="${c}"/>`).join('')}`)}
 if(m==='pancake')return W(`<defs>${lg(u,'#F8D08A','#D89A4A')}</defs>${[50,42,34].map(y=>`<ellipse cx="32" cy="${y+3}" rx="22" ry="7" fill="#C8843A"/><ellipse cx="32" cy="${y}" rx="22" ry="7" fill="url(#${u})"/>`).join('')}<path d="M18 31 Q32 26 46 31 Q44 38 40 36 Q36 42 32 36 Q26 40 22 36Z" fill="#F2A820" opacity=".9"/><path d="M27 22 Q32 16 37 22 Q34 26 32 24 Q30 26 27 22Z" fill="#E8405A"/><path d="M30 17 L32 14 L34 17" stroke="#4CB35A" stroke-width="2" fill="none"/>`);
 if(m==='yogurt')return W(`<defs>${lg(u,'#FFFFFF','#EEE6F8')}</defs><path d="M18 12 H46 L42 56 H22Z" fill="#DDF2FF" opacity=".6"/>${[[48,'#FFFFFF'],[40,'#FF8A9A'],[32,'#F2D2A0'],[24,'#FFFFFF']].map(([y,c],i)=>`<path d="M${19.5+(56-y)*.06} ${y-8} H${44.5-(56-y)*.06} L${44-(56-y)*.05} ${y} H${20+(56-y)*.05}Z" fill="${c}"/>`).join('')}<circle cx="28" cy="15" r="4" fill="#4A6AD8"/><circle cx="36" cy="14" r="4" fill="#E8405A"/><path d="M20 14 V54" stroke="#fff" stroke-width="2.4" opacity=".55"/>`);
 if(m==='jelly')return W(`<path d="M18 12 H46 L42 56 H22Z" fill="#DDF2FF" opacity=".55"/>${RAIN.map((c,i)=>`<path d="M${21+i*.4} ${52-i*6.4} H${43-i*.4} L${42.6-i*.4} ${52-i*6.4+6.4} H${21.4+i*.4}Z" fill="${JC[c][1]}"/>`).reverse().join('')}<path d="M20 14 V54" stroke="#fff" stroke-width="2.4" opacity=".55"/><circle cx="32" cy="11" r="4" fill="#E8405A"/>`);
 return W(`<defs>${lg(u,'#FFF4DE','#F2DCB0')}</defs><path d="M32 10 Q56 10 56 32 Q56 46 44 44 Q36 42 36 50 Q36 56 30 56 Q8 54 8 32 Q8 10 32 10Z" fill="url(#${u})"/>${[['#E8405A',22,22],['#F08A2A',34,18],['#F2C230',46,26],['#4CB86A',46,38],['#4A8AE8',18,36],['#8A5ACF',24,46]].map(([c,x,y])=>`<circle cx="${x}" cy="${y}" r="5.4" fill="${c}"/><circle cx="${x-1.6}" cy="${y-1.6}" r="1.6" fill="#fff" opacity=".6"/>`).join('')}`)}
/* ---------- 四樣點心 ---------- */
const MODES={
 pancake:{id:'ck31_pancake',items:['pancake','straw','banana','blue','cream','honey'],top:['straw','banana','blue','cream']},
 yogurt:{id:'ck31_yogurt',items:['yogurt','granola','straw','banana','blue','kiwi'],fr:['straw','banana','blue','kiwi']},
 jelly:{id:'ck31_jelly',items:RAIN},
 palette:{id:'ck31_palette',items:Object.keys(FRUITC)},
 roll:{id:'ck32_roll',items:['wrap','rpep','carrot','corn','cuke','cabbage'],veg:['rpep','carrot','corn','cuke','cabbage'],s12:1}};   // 3.2 第十二季：彩虹蔬菜捲（餅皮捲已經切好的蔬菜，不用刀火）
const VEGC={rpep:['#FF8A80','#E0403A'],carrot:['#FFC070','#F07A2A'],corn:['#FFF08A','#F2C230'],cuke:['#A8E890','#4CA85A'],cabbage:['#C8A0F0','#8A4ACF']};
const openM=m=>{if(!MODES[m].s12)return true;try{return !!(window.SHOP12&&SHOP12.open(MODES[m].id))}catch(e){return false}};
try{window.SHOP12OK=window.SHOP12OK||{};window.SHOP12OK.ck32_roll=()=>true}catch(e){}
const NAME=k=>TX('i_'+k)||TX('MG31_i_'+k);
const HINT=k=>MG['MG31_h_'+k]?'MG31_h_'+k:'h_'+k;
const ownM=m=>{try{return !!(B()&&B().has(MODES[m].id))}catch(e){return false}};
let LASTV='';   // 上一位客人的順序（困難級的蔬菜捲每一位都不一樣）
function mkOrder(m,diff,gi=0){
 if(m==='pancake'){const T0=MODES.pancake.top;
  if(diff==='easy'){const x=rr(T0);return {seq:['pancake',x,'pancake'],tray:shuf(['pancake',x]),show:'all'}}
  if(diff==='mid'){const [a,b]=pickN(T0,2);return {seq:['pancake',a,'pancake',b,'pancake'],tray:shuf(['pancake',...T0]),show:'all'}}
  const [a,b]=pickN(T0,2);const seq=['pancake',a,'pancake',b,'pancake','honey'];return {seq,tray:shuf(MODES.pancake.items),show:'none',say:['c_listen',...seq.map(k=>'MG31_i_'+k in MG?'MG31_i_'+k:'i_'+k)]}}
 if(m==='yogurt'){const F=MODES.yogurt.fr;
  if(diff==='easy'){const x=rr(F);return {seq:['yogurt',x,'yogurt'],tray:shuf(['yogurt',x]),show:'all'}}
  if(diff==='mid'){const [a,b]=pickN(F,2);return {seq:['yogurt',a,'granola','yogurt',b],tray:shuf(['yogurt','granola',a,b,...pickN(F.filter(x=>x!==a&&x!==b),1)]),show:'all'}}
  const [a,b]=pickN(F,2);const seq=['yogurt',a,'granola','yogurt',b];return {seq,tray:shuf(MODES.yogurt.items),show:'none',say:['c_listen',...seq.map(k=>'MG31_i_'+k in MG?'MG31_i_'+k:'i_'+k)]}}
 if(m==='jelly'){
  if(diff==='easy'){const s=Math.floor(Math.random()*4);const seq=RAIN.slice(s,s+3);return {seq,tray:shuf(seq),show:'all'}}
  if(diff==='mid'){const s=Math.floor(Math.random()*2);const seq=RAIN.slice(s,s+5);return {seq,tray:shuf(RAIN),show:'all'}}
  return {seq:RAIN.slice(),tray:shuf(RAIN),show:'none',say:['MG31_c_jel_say']}}
 if(m==='roll'){const V=MODES.roll.veg;
  if(diff==='easy'){const v=pickN(V,2);return {seq:['wrap',...v],tray:shuf(['wrap',...v]),show:'all'}}
  if(diff==='mid'){const v=pickN(V,3);return {seq:['wrap',...v],tray:shuf(MODES.roll.items),show:'all'}}
  if(!gi)return {seq:['wrap',...V],tray:shuf(MODES.roll.items),show:'none',say:['MG31_c_roll_say']};
  let v;do{v=shuf(V)}while(v.join()===V.join()||v.join()===LASTV);LASTV=v.join();const seq=['wrap',...v];return {seq,tray:shuf(MODES.roll.items),show:'none',say:['c_listen',...seq.map(k=>'MG31_i_'+k)]}}
 const n=diff==='easy'?3:diff==='mid'?4:6;const cols=n===6?shuf(RAIN):pickN(RAIN,n);const fr=c=>Object.keys(FRUITC).find(f=>FRUITC[f]===c);
 const seq=cols.map(fr);return {seq,cols,tray:diff==='easy'?shuf(seq):shuf(Object.keys(FRUITC)),show:'color'}}
/* ---------- 盤子上（#ch5sv：240×230） ---------- */
const inner=s=>String(s).replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
function board(m,o,put,calm,roll){const u=uid('cb');const last=put.length-1;let d='';
 if(m==='pancake'){d+=`<defs>${lg(u+'p','#F8D08A','#D89A4A')}</defs><ellipse cx="120" cy="214" rx="96" ry="12" fill="#fff"/><ellipse cx="120" cy="212" rx="84" ry="8" fill="#E8F2FA"/>`;let y=200;
  put.forEach((k,i)=>{const dr=i===last&&!calm?' class="ch5fr drop"':'';if(k==='pancake'){d+=`<g${dr}><ellipse cx="120" cy="${y+5}" rx="70" ry="13" fill="#C8843A"/><ellipse cx="120" cy="${y}" rx="70" ry="13" fill="url(#${u}p)"/><ellipse cx="120" cy="${y-2}" rx="60" ry="9" fill="#FFE2A8"/><path d="M76 ${y-4} Q92 ${y-9} 108 ${y-8}" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/></g>`;y-=16}
   else if(k==='honey')d+=`<path${dr} d="M62 ${y+10} Q90 ${y+2} 120 ${y+4} Q150 ${y+2} 178 ${y+10} Q176 ${y+22} 168 ${y+18} Q164 ${y+30} 158 ${y+18} Q140 ${y+24} 120 ${y+20} Q100 ${y+26} 82 ${y+18} Q76 ${y+28} 72 ${y+18} Q64 ${y+20} 62 ${y+10}Z" fill="#F2A820" opacity=".88"/>`;
   else{d+=`<g${dr}>${[72,104,136,168].map((x,j)=>`<g transform="translate(${x-14} ${y-12}) scale(.46)">${inner(icon(k))}</g>`).join('')}</g>`;y-=10}});
  if(put.length<o.seq.length)d+=`<ellipse cx="120" cy="${y}" rx="62" ry="11" fill="none" stroke="#9A86E0" stroke-width="2.5" stroke-dasharray="6 6" opacity=".8"/>`;return d}
 if(m==='yogurt'||m==='jelly'){const n=o.seq.length;const top=40,bot=206,h=(bot-top)/n;
  d+=`<defs>${lg(u+'g','#FFFFFF','#DCEFFF')}<clipPath id="${u}c"><path d="M72 ${top} H168 L158 ${bot} H82Z"/></clipPath></defs><ellipse cx="120" cy="214" rx="66" ry="9" fill="#3A2A7A" opacity=".14"/><path d="M72 ${top} H168 L158 ${bot} H82Z" fill="url(#${u}g)" opacity=".55"/><g clip-path="url(#${u}c)">`;
  put.forEach((k,i)=>{const y=bot-(i+1)*h;const dr=i===last&&!calm?' class="ch5fr drop"':'';let fill;
   if(JC[k])fill=`<rect x="60" y="${f1(y)}" width="120" height="${f1(h+1)}" fill="${JC[k][1]}"/><rect x="60" y="${f1(y)}" width="120" height="5" fill="${JC[k][0]}" opacity=".8"/>`;
   else if(k==='yogurt')fill=`<rect x="60" y="${f1(y)}" width="120" height="${f1(h+1)}" fill="#FFFFFF"/><path d="M60 ${f1(y+3)} Q90 ${f1(y-2)} 120 ${f1(y+3)} T180 ${f1(y+3)}" stroke="#EDE6F6" stroke-width="3" fill="none"/>`;
   else if(k==='granola')fill=`<rect x="60" y="${f1(y)}" width="120" height="${f1(h+1)}" fill="#F2D2A0"/>${Array.from({length:9},(_,j)=>`<rect x="${f1(80+j*10)}" y="${f1(y+h*.3+(j%3)*h*.18)}" width="8" height="6" rx="2" fill="${['#C88A3A','#E8B868','#B8782A'][j%3]}"/>`).join('')}`;
   else fill=`<rect x="60" y="${f1(y)}" width="120" height="${f1(h+1)}" fill="#FFF6FA"/>${[0,1,2,3].map(j=>`<g transform="translate(${80+j*22} ${f1(y+h/2-11)}) scale(.36)">${inner(icon(k))}</g>`).join('')}`;
   d+=`<g${dr}>${fill}</g>`});
  d+=`</g><path d="M72 ${top} H168 L158 ${bot} H82Z" fill="none" stroke="#B8DCF2" stroke-width="3"/><path d="M80 ${top+8} L88 ${bot-10}" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>`;
  if(put.length<n){const y=bot-(put.length+1)*h;d+=`<rect x="84" y="${f1(y+2)}" width="72" height="${f1(h-4)}" rx="6" fill="none" stroke="#9A86E0" stroke-width="2.5" stroke-dasharray="6 6" opacity=".85"/>`}
  if(m==='yogurt'&&put.length===n)d+=`<g transform="translate(98 ${top-30}) scale(.66)">${inner(icon('blue'))}</g>`;
  if(m==='jelly'&&put.length===n)d+=`<path d="M114 ${top-6} Q120 ${top-24} 128 ${top-10}" stroke="#5FB86A" stroke-width="3" fill="none"/><circle cx="120" cy="${top-4}" r="9" fill="#E8405A"/><circle cx="117" cy="${top-7}" r="3" fill="#fff" opacity=".6"/>`;
  return d}
 if(m==='roll'){const done=put.length===o.seq.length;const vs=put.filter(k=>k!=='wrap');
  d+=`<defs>${rg(u+'w','#FFF4D8','#EBCB92')}${lg(u+'r','#FFF0CC','#E2BE80')}</defs><ellipse cx="120" cy="212" rx="100" ry="10" fill="#3A2A7A" opacity=".13"/><ellipse cx="120" cy="200" rx="104" ry="14" fill="#FFFFFF"/>`;
  if(done&&roll!=null&&roll<1){   // 正在捲：下面捲起來的一段跟著手指往上
   const yc=204-roll*112,r=9+roll*21;const half=yc>=128?Math.sqrt(Math.max(0,82*82-(yc-128)*(yc-128))):82;const hw=Math.max(34,half);
   d+=`<clipPath id="${u}k"><rect x="0" y="0" width="240" height="${f1(yc)}"/></clipPath><g clip-path="url(#${u}k)"><circle cx="120" cy="128" r="82" fill="url(#${u}w)"/>${[[84,96],[150,90],[160,150],[90,164],[120,120],[70,130]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#D8A868" opacity=".5"/>`).join('')}${vs.map((k,i)=>{const y=88+i*18;return [0,1,2,3].map(j=>`<rect x="${70+j*26}" y="${y-5}" width="22" height="10" rx="5" fill="${VEGC[k][1]}"/><rect x="${72+j*26}" y="${y-4}" width="10" height="3" rx="1.5" fill="${VEGC[k][0]}"/>`).join('')}).join('')}</g>`;
   const inR=vs.filter((k,i)=>88+i*18>yc-r);
   d+=`<ellipse cx="120" cy="${f1(yc+r+4)}" rx="${f1(hw*.9)}" ry="5" fill="#3A2A7A" opacity=".12"/><rect x="${f1(120-hw)}" y="${f1(yc-r)}" width="${f1(hw*2)}" height="${f1(r*2)}" rx="${f1(r)}" fill="url(#${u}r)"/><path d="M${f1(120-hw+r*.8)} ${f1(yc-r*.45)} H${f1(120+hw-r*1.4)}" stroke="#fff" stroke-width="${f1(2+r*.08)}" opacity=".55" stroke-linecap="round"/><ellipse cx="${f1(120+hw-r*.55)}" cy="${f1(yc)}" rx="${f1(r*.62)}" ry="${f1(r)}" fill="#F6E2B4"/>${inR.map((k,i)=>{const a=i/Math.max(1,inR.length)*Math.PI*2;return `<circle cx="${f1(120+hw-r*.55+Math.cos(a)*r*.28)}" cy="${f1(yc+Math.sin(a)*r*.5)}" r="${f1(Math.max(1.6,r*.2))}" fill="${VEGC[k][1]}"/>`}).join('')}`;
   return d}
  if(done){d+=`<g class="ch5fr drop"><rect x="36" y="128" width="150" height="64" rx="32" fill="url(#${u}r)"/><path d="M52 140 Q100 132 170 140" stroke="#fff" stroke-width="4" opacity=".5" fill="none" stroke-linecap="round"/><ellipse cx="186" cy="160" rx="22" ry="32" fill="#F6E2B4"/>${vs.map((k,i)=>{const a=i/vs.length*Math.PI*2;return `<circle cx="${f1(186+Math.cos(a)*9)}" cy="${f1(160+Math.sin(a)*15)}" r="7" fill="${VEGC[k][1]}"/>`}).join('')}<path d="M172 132 Q160 160 172 188" stroke="#E2BE80" stroke-width="3" fill="none"/></g>`;return d}
  if(put.includes('wrap'))d+=`<g${put.length===1&&!calm?' class="ch5fr drop"':''}><circle cx="120" cy="128" r="82" fill="url(#${u}w)"/>${[[84,96],[150,90],[160,150],[90,164],[120,120],[70,130]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#D8A868" opacity=".5"/>`).join('')}</g>`;
  else d+=`<circle cx="120" cy="128" r="82" fill="none" stroke="#9A86E0" stroke-width="2.5" stroke-dasharray="6 6" opacity=".8"/>`;
  vs.forEach((k,i)=>{const y=88+i*18;d+=`<g${i===vs.length-1&&put.length===i+2&&!calm?' class="ch5fr drop"':''}>${[0,1,2,3].map(j=>`<rect x="${70+j*26}" y="${y-5}" width="22" height="10" rx="5" fill="${VEGC[k][1]}"/><rect x="${72+j*26}" y="${y-4}" width="10" height="3" rx="1.5" fill="${VEGC[k][0]}"/>`).join('')}</g>`});
  if(put.includes('wrap')&&put.length<o.seq.length){const y=88+vs.length*18;d+=`<rect x="68" y="${y-7}" width="104" height="14" rx="7" fill="none" stroke="#9A86E0" stroke-width="2.2" stroke-dasharray="5 5"/>`}
  return d}
 // 調色盤：6 個顏色格子（拇指洞在右下），水果放進同樣顏色的格子
 const P=[[64,96],[100,70],[142,64],[180,90],[62,140],[100,150]];const cols=o.cols;
 d+=`<defs>${lg(u+'w','#FFF4DE','#EED6A8')}</defs><ellipse cx="120" cy="214" rx="100" ry="10" fill="#3A2A7A" opacity=".13"/><path d="M120 38 Q218 38 220 110 Q222 160 180 152 Q150 146 150 176 Q150 206 112 206 Q24 204 22 120 Q22 38 120 38Z" fill="url(#${u}w)"/><circle cx="176" cy="130" r="13" fill="#E9DCF6"/>`;
 cols.forEach((c,i)=>{const [x,y]=P[i];const on=i<put.length;const now=i===put.length;
  d+=`<circle cx="${x}" cy="${y}" r="21" fill="${JC[c][0]}" opacity="${on?.55:.95}"/><circle cx="${x}" cy="${y}" r="21" fill="none" stroke="${JC[c][1]}" stroke-width="${now?4:2}" ${now?'stroke-dasharray="6 5"':''}/>`;
  if(on)d+=`<g${i===last&&!calm?' class="ch5fr drop"':''} transform="translate(${x-20} ${y-22}) scale(.62)">${inner(icon(put[i]))}</g>`});
 return d}
/* ---------- 選單上的按鈕、遊戲 ---------- */
let TOK=0;
function hook(){const modes=document.getElementById('ch5modes');if(!modes||modes.querySelector('.c31c'))return;const my=++TOK;const live=()=>my===TOK&&S.screen==='chef5';const calm=RM();
 const root=document.querySelector('#screen .ch5');if(!root)return;const $c=id=>document.getElementById(id);
 const bigS=n=>{try{return `<span class="c31big"><i>${B().art()}</i>×${n}</span>`}catch(e){return ''}};
 const draw=()=>{modes.classList.add('c31has');modes.querySelectorAll('.c31c').forEach(b=>b.remove());
  try{window.SHOP12&&SHOP12.sync()}catch(e){}
  modes.insertAdjacentHTML('beforeend',Object.keys(MODES).filter(openM).map(m=>{const own=ownM(m);return `<button class="ch5opt c31c${own?'':' c31lock'}" data-v="${m}" data-c31="${m}"><span class="ch5oi">${icon('i_'+m)}</span><b>${(TX('c_'+m)||'').replace(/！$/,'')}</b>${own?'':bigS(3)}</button>`}).join(''));
  modes.querySelectorAll('.c31c').forEach(b=>b.onclick=e=>{e.stopPropagation();const m=b.dataset.c31;snd('pop');
   if(!ownM(m)){try{hush()}catch(_){}if(!B().SHOP[MODES[m].id])return;B().buy(MODES[m].id,{onDone:()=>{if(!live())return;draw();if(ownM(m)){mine=m;mark()}}});return}
   mine=m;V2.chef31last=m;try{delete V2.chef26last}catch(_){}sv2();mark();sayK('c_'+m)})};
 let mine=null;const mark=()=>{if(!mine)return;modes.querySelectorAll('.ch5opt').forEach(b=>b.classList.toggle('sel',b.dataset.c31===mine))};
 draw();
 modes.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ch5opt');if(b&&!b.classList.contains('c31c')){mine=null;if(V2.chef31last){delete V2.chef31last;sv2()}}});
 document.querySelectorAll('#ch5diffs .ch5opt').forEach(b=>b.addEventListener('click',()=>{setTimeout(mark,0);setTimeout(mark,30)}));
 try{const l=V2.chef31last;if(MODES[l]&&ownM(l)){mine=l;setTimeout(mark,0);setTimeout(mark,40)}}catch(e){}
 // 「開始做！」、喇叭：在外層捕捉，選了新點心才接手
 root.addEventListener('click',e=>{const go=e.target.closest&&e.target.closest('#ch5go');if(go&&mine&&live()&&!G){e.stopImmediatePropagation();e.stopPropagation();e.preventDefault();snd('pop');try{hush()}catch(_){}$c('ch5menu').style.display='none';start(mine);return}
  const ag=e.target.closest&&e.target.closest('#ch5ag');if(ag&&G&&live()){e.stopImmediatePropagation();e.stopPropagation();snd('pop');if(G.o&&G.o.say&&G.phase==='make')sayK(...G.o.say);else if(cur)sayK(...cur)}},true);
 let G=null,cur=null;
 const later=(f,ms)=>setTimeout(()=>{if(live()&&G)f()},calm?Math.min(ms,200):ms);
 const tell=(...ks)=>{const t=TX(ks[ks.length-1]);if(t)$c('ch5bub').textContent=t;cur=ks;return sayK(...ks)};
 const diff=()=>{const b=document.querySelector('#ch5diffs .ch5opt.sel');return (b&&b.dataset.v)||'mid'};
 const GUESTS=()=>{const a=['bunny','bear','kitten','squirrel','owl','frog'].filter(k=>{try{return !!AN[k]}catch(e){return false}});return shuf(a.length?a:['bunny'])};
 function start(m){G={m,diff:diff(),guests:GUESTS(),n:0,total:3,phase:'make'};root.classList.add('playing','c31play');root.classList.remove('fruit');next(true)}
 function dots(){$c('ch5dots').innerHTML=Array.from({length:G.total},(_,i)=>`<i class="${i<G.n?'on':''}"></i>`).join('')}
 function next(first){const gk=G.guests[G.n%G.guests.length];G.o=mkOrder(G.m,G.diff,G.n);G.put=[];G.miss={};G.phase='make';dots();
  try{$c('ch5guest').innerHTML=animal(gk)}catch(e){}$c('ch5guest').className='ch5guest'+(calm?'':' in');card();drawB();tray();$c('ch5nums').innerHTML='';
  const hello=G.m==='palette'&&first?'MG31_c_pal_hi':first?'c_hello':'c_next';
  const safe=first?({pancake:'MG31_c_pan_safe',jelly:'MG31_c_jel_safe',yogurt:'MG31_c_fruit_safe',palette:'MG31_c_fruit_safe',roll:'MG31_c_roll_safe'})[G.m]:'';
  const hint=G.o.say?'c_listen':({yogurt:'MG31_c_yog_look',jelly:'MG31_c_jel_look',palette:'MG31_c_pal_look',roll:'MG31_c_roll_look'})[G.m]||'c_look';
  if(!G.o.say){tell(hello,safe,hint);return}
  const o=G.o;Promise.race([tell(hello,safe),new Promise(r=>setTimeout(r,9000))]).then(()=>later(()=>{if(G.o!==o||G.phase!=='make'||G.put.length||G.miss[0])return;const t=TX(o.say[0]);if(t)$c('ch5bub').textContent=t;cur=o.say;sayK(...o.say)},150))}
 function card(){const o=G.o;$c('ch5card').innerHTML=o.seq.map((k,i)=>{const done=i<G.put.length;
   if(o.show==='color')return `<span class="ch5ci c31dot${done?' done':''}"><i style="background:${JC[o.cols[i]][1]}"></i></span>`;
   const shown=o.show==='all';return `<span class="ch5ci${done?' done':''}${shown||done?'':' q'}">${shown||done?icon(done?G.put[i]:k):'<b>?</b>'}</span>`}).join('<i class="ch5dash g26dash"></i>');$c('ch5card').classList.remove('up')}
 function drawB(){$c('ch5sv').innerHTML=board(G.m,G.o,G.put,calm)}
 function tray(){const t=$c('ch5tray');t.innerHTML=G.o.tray.map(k=>`<button class="ch5it" data-k="${k}" aria-label="${NAME(k)}"><span>${icon(k)}</span><b>${NAME(k)}</b></button>`).join('');
  t.querySelectorAll('.ch5it').forEach(b=>b.onclick=()=>place(b.dataset.k,b))}
 function place(k,b){if(!G||G.phase!=='make')return;try{hush()}catch(e){}const i=G.put.length,want=G.o.seq[i];const t=$c('ch5tray');
  if(k===want){G.put.push(k);snd('pop');t.querySelectorAll('.ch5it').forEach(x=>x.classList.remove('glow'));drawB();card();
   if(G.put.length===G.o.seq.length&&G.m==='roll'){startRoll();return}
   if(G.put.length===G.o.seq.length){G.phase='ask';tell('MG31_d_'+G.m);later(ask,calm?500:1600);return}
   sayK('MG31_i_'+k in MG?'MG31_i_'+k:'i_'+k);$c('ch5bub').textContent=TX(['c_ok1','c_ok2','c_ok3'][i%3]);return}
  G.miss[i]=(G.miss[i]||0)+1;snd('hint');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
  if(G.miss[i]>=2){const w=t.querySelector(`.ch5it[data-k="${want}"]`);if(w)w.classList.add('glow');tell(G.m==='palette'?'MG31_h_pal':HINT(want))}else tell(G.m==='palette'?'MG31_h_pal':'c_oops')}
 // 彩虹蔬菜捲：蔬菜放好以後，用手指往上推（往旁邊拖、點一點也可以），餅皮跟著捲起來；停太久手再示範一次
 const PUSH=()=>TX('MG31_c_roll_push')||'用手指往上推，把它捲起來！';
 function startRoll(){const g=G;G.phase='roll';const bd=$c('ch5board'),sv=$c('ch5sv');$c('ch5tray').classList.add('c31off');let p=0,down=false,ly=0,lx=0,qk=0,raf=0,idle=0;
  const h=document.createElement('span');h.className='c31push'+(calm?' calm':'');h.innerHTML=`<i><svg viewBox="0 0 40 60" aria-hidden="true"><path d="M20 54 V12 M8 24 L20 10 L32 24" stroke="#FFFFFF" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 54 V12 M8 24 L20 10 L32 24" stroke="#FF8A3D" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></i>${typeof CHAND!=='undefined'?`<em>${CHAND}</em>`:''}`;bd.appendChild(h);
  const ok=()=>live()&&G===g&&G.phase==='roll';
  const draw=()=>{raf=0;if(ok())sv.innerHTML=board('roll',G.o,G.put,calm,p)};const need=()=>{if(!raf)raf=requestAnimationFrame(draw)};
  const ask31=()=>{$c('ch5bub').textContent=PUSH();cur=[PUSH()];sayK(PUSH())};
  const off=()=>{clearInterval(iv);h.remove();bd.classList.remove('c31roll');bd.onpointerdown=bd.onpointermove=bd.onpointerup=bd.onpointercancel=null;try{$c('ch5tray').classList.remove('c31off')}catch(e){}};
  const add=d=>{if(!ok())return;idle=0;h.classList.add('hid');p=Math.min(1,p+d);const q=Math.floor(p*6);if(q>qk){qk=q;try{tone(420+q*70,0,.07,'triangle',.05)}catch(e){}}
   if(p>=1){off();G.phase='ask';drawB();snd('ding22');try{if(!calm)burstEl(sv,10)}catch(e){}tell('MG31_d_roll');later(ask,calm?500:1900)}else need()};
  let slide=0;const glide=d=>{let k=0;clearInterval(slide);if(calm){add(d);return}slide=setInterval(()=>{if(!ok()||k++>=8){clearInterval(slide);return}add(d/8)},28)};
  let moved=0;bd.classList.add('c31roll');
  bd.onpointerdown=e=>{if(!ok()||(e.target.closest&&e.target.closest('button')))return;down=true;moved=0;lx=e.clientX;ly=e.clientY;try{bd.setPointerCapture(e.pointerId)}catch(_){}};
  bd.onpointermove=e=>{if(!down||!ok())return;const dy=ly-e.clientY,dx=Math.abs(e.clientX-lx);lx=e.clientX;ly=e.clientY;const H=Math.max(90,Math.min(190,sv.getBoundingClientRect().height*.46));const d=(dy>0?dy:Math.abs(dy)*.25)+dx*.35;moved+=d;if(d>0)add(d/H)};
  bd.onpointerup=bd.onpointercancel=()=>{if(down&&moved<8)glide(.26);down=false};
  const iv=setInterval(()=>{if(!ok()){off();return}if(++idle>=8){idle=0;h.classList.remove('hid');ask31()}},1000);
  g.roll=()=>{if(ok())add(1)};draw();ask31()}
 const answer=()=>G.m==='pancake'?G.put.filter(k=>k==='pancake').length:G.m==='jelly'?new Set(G.put).size:G.m==='roll'?new Set(G.put.filter(k=>k!=='wrap')).size:G.put.length;
 function ask(){const nums=$c('ch5nums');const n=answer();let opts=G.diff==='easy'?[n,n+(Math.random()<.5?1:-1)]:[n-1,n,n+1];opts=shuf(opts.filter(x=>x>0));
  const q='MG31_q_'+G.m;tell(q);
  nums.innerHTML=`<p>${TX(q)}</p><div>${opts.map(v=>`<button class="ch5num" data-v="${v}">${v}</button>`).join('')}</div>`;
  nums.querySelectorAll('.ch5num').forEach(b=>b.onclick=()=>{if(G.phase!=='ask')return;try{hush()}catch(e){}const v=+b.dataset.v;
   if(v===n){G.phase='eat';b.classList.add('ok');snd('ding22');countAlong(n)}else{snd('hint');b.classList.add('dim');tell('c_try');countAlong(n,true)}})}
 function countAlong(n,again){let i=0;const step=()=>{if(i>=n){if(!again)later(eat,500);return}i++;try{say([String(i)])}catch(e){}later(step,calm?550:700)};later(step,again?900:500)}
 function eat(){$c('ch5nums').innerHTML='';$c('ch5guest').className='ch5guest'+(calm?'':' happy');tell('c_yum');snd('gem');G.n++;dots();
  later(()=>{if(G.n>=G.total)finish();else next(false)},calm?1600:2600)}
 function finish(){G.phase='end';let n=0;try{n=window.__P5.gems('chef5Day')}catch(e){}try{if(!calm)confetti()}catch(e){}
  const ov=overlay(screen,`<div class="card ch5end"><div class="ch5endpic">${icon('i_'+G.m)}</div><h2>三位客人都吃飽了！</h2><p>你是很棒的小廚師！${n?`<br>得到 ${n} 顆寶石！`:''}</p><div class="row"><button class="btn" id="c31again">再做一次</button><button class="btn2" id="c31back">回遊樂園</button></div></div>`);
  ov.classList.add('ch5ov');tell('c_end');
  ov.querySelector('#c31again').onclick=()=>{snd('pop');try{hush()}catch(e){}ov.remove();root.classList.remove('playing','c31play');$c('ch5menu').style.display='';G=null;mark()};
  ov.querySelector('#c31back').onclick=()=>{snd('pop');try{hush()}catch(e){}ov.remove();G=null;TOK++;go('park')}}
 window.__CH31.state=()=>G&&{m:G.m,diff:G.diff,phase:G.phase,n:G.n,seq:G.o&&G.o.seq.slice(),put:G.put.slice(),ans:G.phase==='ask'?answer():null};
 window.__CH31.place=k=>{const b=document.querySelector(`#ch5tray .ch5it[data-k="${k}"]`);if(b)place(k,b);return !!b};
 window.__CH31.rollDone=()=>{if(G&&G.roll)G.roll()};
 window.__CH31.pick=m=>{const b=modes.querySelector(`.c31c[data-c31="${m}"]`);if(b)b.click();return mine}}
window.__CH31={icon,menuIcon,board,mkOrder,MODES,JC,
 shopArt:id=>{const m=Object.keys(MODES).find(k=>MODES[k].id===id);if(!m)return '';return menuIcon(m).replace('viewBox="0 0 64 64"','viewBox="0 0 64 64" width="100%" height="100%"')}};
if(!SCREENS.chef5.__c31){const _c=SCREENS.chef5;SCREENS.chef5=function(){const r=_c.apply(this,arguments);try{hook()}catch(e){console.log('c31 chef hook',e)}return r};SCREENS.chef5.__c31=1}
const css=document.createElement('style');css.id='n31c3-css';css.textContent=`
@media (min-width:700px){#ch5modes.c31has{grid-template-columns:repeat(5,minmax(0,1fr))!important}#ch5modes.c31has .ch5opt{min-height:96px!important;padding:8px 4px!important}#ch5modes.c31has .ch5opt b{font-size:16px;line-height:1.15}}
@media (max-width:699px){#ch5modes.c31has .ch5opt{min-height:84px!important;padding:6px 3px!important}#ch5modes.c31has .ch5opt b{font-size:14px;line-height:1.15}}
/* iPhone 橫放：九樣點心排一排，字不會被擠成直的，「開始做！」不用捲 */
@media (orientation:landscape) and (max-height:500px){.ch5 #ch5modes.c31has{grid-template-columns:repeat(10,minmax(0,1fr))!important;gap:4px!important}
.ch5 #ch5modes.c31has .ch5opt{min-height:84px!important;padding:4px 2px!important;flex-direction:column!important;gap:1px!important}
.ch5 #ch5modes.c31has .ch5opt .ch5oi,.ch5 #ch5modes.c31has .ch5opt>span:first-child{width:34px!important;height:34px!important}
.ch5 #ch5modes.c31has .ch5opt b{font-size:14px!important;line-height:1.12;word-break:keep-all;overflow-wrap:anywhere}
.ch5 #ch5modes.c31has .c31big{font-size:13px;padding:0 3px}.ch5 #ch5modes.c31has .c31big i{width:14px;height:14px}
.ch5 .ch5mc .ch5mh .ch5mi{width:40px;height:40px}.ch5 .ch5mc .ch5lab{margin:4px 0 2px}.ch5 .ch5mc #ch5diffs .ch5opt{min-height:44px}.ch5 .ch5mc .ch5go{margin-top:6px;min-height:48px}}
/* iPhone 直放：九樣點心排三欄，難度和「開始做！」不用捲就看得到 */
@media (max-width:699px) and (orientation:portrait){.ch5 #ch5modes.c31has{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important}
.ch5 #ch5modes.c31has .ch5opt{min-height:88px!important;padding:5px 2px!important;flex-direction:column!important;gap:2px!important}
.ch5 #ch5modes.c31has .ch5opt .ch5oi,.ch5 #ch5modes.c31has .ch5opt>span:first-child{width:42px!important;height:42px!important}
.ch5 #ch5modes.c31has .ch5opt b{font-size:14px!important;line-height:1.15;word-break:keep-all;overflow-wrap:anywhere}
.ch5 #ch5modes.c31has .c31big{font-size:13px;padding:0 4px}.ch5 #ch5modes.c31has .c31big i{width:15px;height:15px}
.ch5 .ch5mc .ch5mh .ch5mi{width:48px;height:48px}.ch5 .ch5lab{margin:6px 0 3px}.ch5 .ch5go{margin-top:8px}}
.ch5 .ch5tray.c31off{opacity:.35;pointer-events:none;transition:opacity .3s}.ch5board.c31roll{touch-action:none;cursor:grab}
.c31push{position:absolute;left:50%;top:22%;height:60%;width:64px;margin-left:-32px;z-index:3;pointer-events:none;transition:opacity .25s}.c31push.hid{opacity:0}.c31push i{position:absolute;left:12px;top:0;width:40px;height:60px}.c31push i svg{width:100%;height:100%}
.c31push em{position:absolute;left:20px;bottom:0;width:58px;height:58px;animation:c31pu 1.5s ease-in-out infinite}.c31push em svg{width:100%;height:100%}@keyframes c31pu{0%{translate:0 0;opacity:0}20%{opacity:1}75%{translate:0 -110%;opacity:1}100%{translate:0 -120%;opacity:0}}
.c31push.calm em,body.lite .c31push em{animation:none}@media (prefers-reduced-motion:reduce){.c31push em{animation:none}}
.ch5opt.c31c{position:relative}.ch5opt.c31lock .ch5oi{filter:saturate(.45);opacity:.7}
.c31big{display:inline-flex;align-items:center;gap:2px;font:700 15px var(--latin);color:#8A3A6A;background:#FFF0F6;border-radius:10px;padding:0 6px;margin-top:2px}.c31big i{display:inline-block;width:18px;height:18px}.c31big i svg{width:100%;height:100%}
.ch5ci.c31dot{display:inline-flex;align-items:center;justify-content:center}.ch5ci.c31dot i{display:block;width:58%;height:58%;border-radius:50%;box-shadow:0 0 0 3px #fff}
`;document.head.appendChild(css);
}catch(e){console.log('n31c3',e);window.__ch31err=String(e&&e.stack||e)}}).toString()+')()')})();
