/* ---------- 4. 海豚、鮭魚、海龜、小魚、鯨魚：在水裡一律用游的（不坐推車） ---------- */
// 會自動換全身的地方都經過 window.roundBody；海豚、鮭魚原本拿到的是「坐水箱推車」，改成游泳的樣子。到家裡作客（n25g／n26 用 G25BODY）在陸地上，推車照舊。
const isSea=()=>{try{const s=__ev('S.screen');if(s==='puzzle9')return true;const sc=document.querySelector('#screen .scene,#screen .rscene');if(!sc)return false;const L=__ev('typeof curLevel==="function"?curLevel():(CHAPTERS[S.ch]&&CHAPTERS[S.ch].levels[S.lv])');return !!(L&&/^(sea|map52sea|bay56|river53lake|river53sea|pool48)/.test(L.decor||L.bg||''))}catch(e){return false}};
const SWIM={dolphin:1,salmon:1,fish:1,octopus:1,crab:1,butterfly:1};
if(RB0){const rb=function(k,pose,o){if(SWIM[k])return sea33(k)||RB0(k,pose,o);if(k==='turtle'&&isSea())return sea33('turtle');return RB0(k,pose,o)};
 Object.assign(rb,RB0);rb.has=function(k,pose){if(SWIM[k])return !pose||pose==='stand'||pose==='wave';return RB0.has(k,pose)};window.roundBody=rb}
// 直接拿 G25BODY 的地方（第 51～55 章故事、題目）：不是在家裡作客，也用游的
const LAND33=/^(visit25|home29|living31|study31|room|pm32visit|bath24|pcbox25|title|park|album)$/;
try{const B=window.G25BODY;if(B)['dolphin','salmon'].forEach(k=>{const f=B[k];if(typeof f!=='function'||f.__sw33)return;const g=function(pose){let sc='';try{sc=__ev('S.screen')}catch(e){}return LAND33.test(sc)?f.apply(this,arguments):(sea33(k)||f.apply(this,arguments))};g.__sw33=1;g.cart=f;B[k]=g})}catch(e){console.log('swim g25',e)}
window.SEA33={draw:sea33,list:Object.keys(SEA),body:body33,extra:EX,isSea};

// 世界大拼圖：海裡的動物只在大海的地方游（印度洋、太平洋），不會站在南極洲的邊邊、也不會游到陸地上；蓋在地圖上跟著地圖的大小走
{const _z=SCREENS.puzzle9;if(typeof _z==='function')SCREENS.puzzle9=function(){const r=_z.apply(this,arguments);try{const st=document.getElementById('pz9st');if(st){
 const fit=()=>{const sea=st.querySelector('.gc9sea'),mp=st.querySelector('#pz9map svg');if(!sea)return;const m=st.querySelector('#pz9map');sea.style.visibility=(!mp||(m&&m.classList.contains('roll')))?'hidden':'';if(!mp)return;const a=st.getBoundingClientRect(),b=mp.getBoundingClientRect();if(b.width<50)return;const L=getComputedStyle(st);
  sea.classList.add('sea33');sea.style.left=f1(b.left-a.left-(parseFloat(L.borderLeftWidth)||0))+'px';sea.style.top=f1(b.top-a.top-(parseFloat(L.borderTopWidth)||0))+'px';sea.style.width=f1(b.width)+'px';sea.style.height=f1(b.height)+'px'};
 const iv=setInterval(()=>{if(!document.contains(st)){clearInterval(iv);return}fit()},400)}}catch(e){console.log('sea33',e)}return r}}
