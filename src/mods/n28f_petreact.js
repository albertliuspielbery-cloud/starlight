/* ================= 2.8 寵物小屋／首頁反應改用部位動作（n28f_petreact.js）—— 2026-12-05 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 首頁、寵物小屋點寵物的反應（.pk6w 加上 pk6hop、pk6bunny、pk6frog、pk6stretch、pk6hug、pk6roar、pk6fluff、pk6pounce、pk6five）：
 * 外層只剩平移、輕轉（m9zc 已拿掉 scale）；身體裡面改用 n28a 的部位做：
 *   跳＝先蹲（身體往下、腳縮短）→ 騰空（前腳往前伸、後腳往後蹬）→ 落地再蹲一下；伸懶腰＝前腳往前、身體壓低、頭低、尾巴翹；
 *   抱抱＝頭歪、前腳收到胸前；吼＝頭往前、嘴巴張開（有 def.mouth 的才畫嘴）；蓬毛＝尾巴、耳朵抖；撲＝先蹲、前腳往前伸、後腳蹬；擊掌＝一隻前腳舉高。
 * 整隻不放大縮小；只有 n28a 有部位定義的寵物（svg.p8r）才做，其他照舊。reduced-motion／body.lite 停掉。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const P=window.PET28;if(!P)return;
const U=n=>`calc(var(--p8u,1)*${n}px)`,R=n=>`calc(var(--p8fs,1)*${n}deg)`;
const DUR={hop:.7,bunny:1.1,frog:1,pounce:1,five:1.4,stretch:1.3,hug:1.1,roar:1,fluff:1.1};
const CLS={pk6hop:'hop',pk6bunny:'bunny',pk6frog:'frog',pk6pounce:'pounce',pk6five:'five',pk6stretch:'stretch',pk6hug:'hug',pk6roar:'roar',pk6fluff:'fluff'};
let css='';
// kf(名稱, {百分比: transform}) → @keyframes
const kf=(nm,o)=>{const ks=Object.keys(o).map(Number).sort((a,b)=>a-b);return `@keyframes ${nm}{0%,100%{transform:none}${ks.map(k=>`${k}%{transform:${o[k]}}`).join('')}}\n`};
// 套到部位：sel 是 svg 之後的選擇器
const rule=(r,sel,nm,extra)=>{const S=`svg.p8r.p8x-${r}`;css+=sel.split(',').map(x=>{x=x.trim();return S+(x.startsWith('.p8v-')?'':' ')+x}).join(',')+`{animation:${nm} ${DUR[r]}s ease-in-out both${extra||''}}\n`};
const SIDEF='.p8v-side .p8lf',SIDEB='.p8v-side .p8lb',FL='.p8v-front .p8lb',FR='.p8v-front .p8lf',BODY=' .p8bob',HEAD=' .p8-hn',TAIL=' .p8-tail';
// 跳：c＝蹲的時間點，a＝騰空的時間點
function jump(r,c,a,o){o=o||{};const B={},F={},K={},Q={},H={},T={},E={};
 c.forEach(t=>{B[t]=`translateY(${U(2.6)})`;F[t]=K[t]=`translateY(${U(-2.6)}) rotate(${R(0)})`;F[t]=`translateY(${U(-2.6)}) rotate(${R(12)})`;K[t]=`translateY(${U(-2.6)}) rotate(${R(-12)})`;Q[t]=`translateY(${U(-2.6)})`;H[t]=`rotate(${R(4)})`});
 a.forEach(t=>{B[t]=`translateY(${U(-1)})`;F[t]=`translateY(${U(1.2)}) rotate(${R(o.fa!=null?o.fa:-18)})`;K[t]=`translateY(${U(1)}) rotate(${R(o.ka!=null?o.ka:22)})`;Q[t]=`translateY(${U(o.qa!=null?o.qa:2)})`;H[t]=`rotate(${R(-6)})`;T[t]='rotate(-18deg)';E[t]='rotate(-12deg)'});
 css+=kf(`p8x${r}b`,B)+kf(`p8x${r}f`,F)+kf(`p8x${r}k`,K)+kf(`p8x${r}q`,Q)+kf(`p8x${r}h`,H)+kf(`p8x${r}t`,T)+kf(`p8x${r}e`,E);
 rule(r,BODY,`p8x${r}b`);rule(r,' '+SIDEF,`p8x${r}f`);rule(r,' '+SIDEB,`p8x${r}k`);rule(r,` ${FL}, ${FR}`,`p8x${r}q`);rule(r,HEAD,`p8x${r}h`);rule(r,TAIL,`p8x${r}t`);rule(r,' .p8-earL, .p8-earR',`p8x${r}e`)}
jump('hop',[18,72],[45]);
jump('bunny',[10,44,80],[28,62]);
jump('frog',[20,78],[50],{fa:-28,ka:30,qa:-4});
jump('pounce',[30,82],[55],{fa:-42,ka:30,qa:-6});
// 擊掌：蹲一下，一隻前腳舉高
css+=kf('p8x5b',{18:`translateY(${U(2.4)})`,42:`translateY(${U(-1)})`,56:`translateY(${U(-1)})`});
css+=kf('p8x5f',{18:`translateY(${U(-2.4)})`,42:`rotate(${R(-75)})`,56:`rotate(${R(-70)})`,78:'none'});
css+=kf('p8x5q',{18:`translateY(${U(-2.4)})`,42:`translate(${U(2)},${U(-16)})`,56:`translate(${U(2)},${U(-15)})`,78:'none'});
css+=kf('p8x5h',{42:'rotate(-8deg)',56:'rotate(-6deg)'});
rule('five',BODY,'p8x5b');rule('five',' '+SIDEF,'p8x5f');rule('five',' '+FR,'p8x5q');rule('five',HEAD,'p8x5h');
// 伸懶腰：前腳往前、身體低、頭低、尾巴翹
css+=kf('p8xsb',{25:`translateY(${U(3)}) rotate(${R(5)})`,60:`translateY(${U(3)}) rotate(${R(5)})`,75:`rotate(${R(-2)})`});
css+=kf('p8xsf',{25:`translateY(${U(-1)}) rotate(${R(-38)})`,60:`translateY(${U(-1)}) rotate(${R(-38)})`});
css+=kf('p8xsl',{25:`translate(${U(-4)},${U(-1.5)})`,60:`translate(${U(-4)},${U(-1.5)})`});
css+=kf('p8xsr',{25:`translate(${U(4)},${U(-1.5)})`,60:`translate(${U(4)},${U(-1.5)})`});
css+=kf('p8xsh',{25:`translateY(${U(2)}) rotate(${R(7)})`,60:`translateY(${U(2)}) rotate(${R(7)})`,75:`rotate(${R(-3)})`});
css+=kf('p8xst',{25:'rotate(-28deg)',45:'rotate(-22deg)',60:'rotate(-28deg)'});
rule('stretch',BODY,'p8xsb');rule('stretch',' '+SIDEF,'p8xsf');rule('stretch',' '+FL,'p8xsl');rule('stretch',' '+FR,'p8xsr');rule('stretch',HEAD,'p8xsh');rule('stretch',TAIL,'p8xst');
// 抱抱：頭歪、前腳收到胸前
css+=kf('p8xgh',{20:'rotate(9deg)',75:'rotate(9deg)'});
css+=kf('p8xgf',{20:`translateY(${U(-3)}) rotate(${R(-55)})`,75:`translateY(${U(-3)}) rotate(${R(-55)})`});
css+=kf('p8xgl',{20:`translate(${U(5)},${U(-8)})`,75:`translate(${U(5)},${U(-8)})`});
css+=kf('p8xgr',{20:`translate(${U(-5)},${U(-8)})`,75:`translate(${U(-5)},${U(-8)})`});
rule('hug',HEAD,'p8xgh');rule('hug',' '+SIDEF,'p8xgf');rule('hug',' '+FL,'p8xgl');rule('hug',' '+FR,'p8xgr');
// 吼：頭往前、嘴張開
css+=kf('p8xrh',{25:`translateX(calc(var(--p8fs,1)*var(--p8u,1)*-2px)) rotate(${R(4)})`,45:`translateX(calc(var(--p8fs,1)*var(--p8u,1)*3px)) rotate(${R(-10)})`,70:`translateX(calc(var(--p8fs,1)*var(--p8u,1)*3px)) rotate(${R(-10)})`});
css+=kf('p8xrq',{25:`translateY(${U(1)})`,45:`translateY(${U(-3)})`,70:`translateY(${U(-3)})`});
css+=kf('p8xrb',{25:`translateY(${U(1.5)})`,45:`translateY(${U(-1)})`});
css+='@keyframes p8xrm{0%,38%,80%,100%{opacity:0}45%,72%{opacity:1}}\n';
css+=`svg.p8r .p8mouth{opacity:0}svg.p8r.p8x-roar .p8mouth{animation:p8xrm 1s ease both}\n`;
rule('roar',' .p8v-side'.slice(0,0)+HEAD,'p8xrh');css=css.replace(`svg.p8r.p8x-roar .p8-hn{`,`svg.p8r.p8x-roar.p8v-side .p8-hn{`);
css+=`svg.p8r.p8x-roar.p8v-front .p8-hn{animation:p8xrq 1s ease-in-out both}\n`;rule('roar',BODY,'p8xrb');
// 蓬毛：尾巴、耳朵抖
const sh={};for(let k=1;k<10;k++)sh[k*10]=`rotate(${k%2?16:-14}deg)`;css+=kf('p8xft',sh);
const se={};for(let k=1;k<10;k++)se[k*10]=`rotate(${k%2?-10:9}deg)`;css+=kf('p8xfe',se);
css+=kf('p8xfh',{20:'rotate(-3deg)',40:'rotate(3deg)',60:'rotate(-2deg)'});css+=kf('p8xfb',{40:`translateY(${U(-1)})`});
rule('fluff',TAIL,'p8xft');rule('fluff',' .p8-earL, .p8-earR','p8xfe');rule('fluff',HEAD,'p8xfh');rule('fluff',BODY,'p8xfb');
// 7.3.1 效能：原本寫 [class*="p8x-"] *，任何元素換 class 都會讓底下整棵重算樣式（每次約 50ms）；改成列出反應的 class
const ANYX='svg.p8r:is('+Object.values(CLS).map(x=>'.p8x-'+x).join(',')+')';
css+=`body.lite ${ANYX} *{animation:none!important}
@media (prefers-reduced-motion:reduce){${ANYX} *{animation:none!important}}`;
{const st=document.createElement('style');st.id='p28react';st.textContent=css;document.head.appendChild(st)}
// 觸發：.pk6w 加上反應 class 時，給裡面的 svg 加 p8x-名稱
function prep(sv){const D=P.DEF[sv.dataset.p8k];if(!D)return false;const vb=(sv.getAttribute('viewBox')||'0 0 100 100').split(/[\s,]+/).map(Number);
 sv.style.setProperty('--p8u',(vb[2]/100).toFixed(3));sv.style.setProperty('--p8fs',D.face==='L'?-1:1);
 if(D.mouth&&!sv.querySelector('.p8mouth')){const hn=sv.querySelector('.p8-hn');if(hn){const [x,y,rx,ry]=D.mouth;hn.insertAdjacentHTML('beforeend',`<ellipse class="p8mouth" cx="${x}" cy="${y}" rx="${rx}" ry="${ry||rx}" fill="#7A2A4A"/>`)}}
 return true}
function go(w,r){const sv=w.querySelector('svg.p8r');if(!sv||!prep(sv))return;Object.values(CLS).forEach(x=>sv.classList.remove('p8x-'+x));void sv.getBoundingClientRect();
 sv.classList.add('p8x-'+r);clearTimeout(sv.__p8xt);sv.__p8xt=setTimeout(()=>sv.classList.remove('p8x-'+r),DUR[r]*1000+80)}
new MutationObserver(ms=>{for(const m of ms){const t=m.target;if(!t.classList||!t.classList.contains('pk6w'))continue;const old=(m.oldValue||'').split(/\s+/);
 for(const c in CLS){if(t.classList.contains(c)&&!old.includes(c)){go(t,CLS[c]);break}}}}).observe(document.documentElement,{attributes:true,attributeFilter:['class'],attributeOldValue:true,subtree:true});
window.PET28.react=(el,r)=>{const w=el&&(el.closest?el.closest('.pk6w'):null)||el;if(w&&DUR[r])go(w,r)};
}catch(e){console.log('n28f_petreact',e)}}).toString()+')()')})();
