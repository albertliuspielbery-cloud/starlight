/* ======================================================================
 * 3. 地球儀小卡加國旗（38 國含台灣）：圖在 FLAGS（qa/v26/game26/src/flags26.js 產生，比例照各國官方規定）
 * ====================================================================== */
const FLAGS=/*FLAGS*/;
const GLN={'台灣':'tw','日本':'jp','韓國':'kr','泰國':'th','越南':'vn','新加坡':'sg','馬來西亞':'my','印尼':'id','菲律賓':'ph','印度':'in','英國':'gb','法國':'fr','德國':'de','義大利':'it','西班牙':'es','荷蘭':'nl','瑞士':'ch','希臘':'gr','冰島':'is','美國':'us','加拿大':'ca','墨西哥':'mx','巴西':'br','阿根廷':'ar2','秘魯':'pe','埃及':'eg','肯亞':'ke','南非':'za','摩洛哥':'ma','澳洲':'au','紐西蘭':'nz','中國':'cn','俄羅斯':'ru','芬蘭':'fi','土耳其':'tr','阿聯酋':'ae','坦尚尼亞':'tz','蒙古':'mn'};
let FUQ=0;
function flagSVG(code){const s=FLAGS[code];if(!s)return '';const n='_g'+(++FUQ).toString(36);const ids=new Set();s.replace(/\sid="([^"]+)"/g,(m,i)=>{ids.add(i);return m});
 return ids.size?s.replace(/(\sid="|url\(#|href="#)([^")\s]+)/g,(m,a,i)=>ids.has(i)?a+i+n:m):s}
window.__g26flag=flagSVG;
function flagTag(code){const s=flagSVG(code);if(!s)return '';const vb=(s.match(/viewBox="([^"]+)"/)||[])[1];let r=1.5;if(vb){const a=vb.split(/[\s,]+/).map(Number);if(a[3])r=a[2]/a[3]}
 const h=30;return `<span class="g26flag" style="width:${Math.round(h*r)}px;height:${h}px" aria-hidden="true">${s}</span>`}
function decoCard(card){try{if(!card||card.hidden)return;const b=card.querySelector('.gl8txt b');if(!b||b.querySelector('.g26flag'))return;const name=(b.textContent||'').trim();const code=GLN[name];if(!code)return;
 b.classList.add('g26fb');b.insertAdjacentHTML('beforeend',flagTag(code))}catch(e){console.log('g26 flag',e)}}
if(SCREENS.globe8&&!SCREENS.globe8.__g26){const _g=SCREENS.globe8;SCREENS.globe8=function(){const r=_g.apply(this,arguments);try{const card=document.getElementById('gl8card');if(card&&!card.__g26){card.__g26=1;new MutationObserver(()=>decoCard(card)).observe(card,{childList:true,attributes:true,attributeFilter:['hidden']})}}catch(e){console.log('g26 globe hook',e)}return r};SCREENS.globe8.__g26=1}
