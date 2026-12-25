// 友誼手環（配件 wrist33）戴在手上：B33 的 S73.wrist 有就用，沒有畫一圈粉紅色的
try{if(typeof IDOL!=='undefined'&&typeof IDOL.PR==='function'){const _pr=IDOL.PR;IDOL.PR=function(){const o=_pr.apply(this,arguments);try{if(o&&!o.wrist33){const b=window.HERO==='prince',w=window.S73&&S73.wrist;o.wrist33=w?(b?w.boy():w.girl()):`<rect x="${b?80.6:79.6}" y="${b?115:107.4}" width="9.2" height="4" rx="2" fill="#FF8FB0"/>`}}catch(e){}return o}}}catch(e){console.log('wrist33',e)}

/* ---------- 17. 遊樂園禮物（第 71～75 章第 3、6、9 關第一次過關送）：塔頂小旗子 15 面（第二階段插在「一起蓋積木塔」的塔頂） ---------- */
const GIFTS=DATA.GIFT;   // [id, 章, 關, 名稱, 圖]
const FGI={
 star:'<path d="M0 -11 L3.2 -4 L10.8 -3.3 L5 1.7 L6.8 9.2 L0 5.2 L-6.8 9.2 L-5 1.7 L-10.8 -3.3 L-3.2 -4Z" fill="#FFE27A"/>',
 heart:'<path d="M0 10 C-15 -1 -12 -13 -4.5 -11.5 Q-1 -10.5 0 -6 Q1 -10.5 4.5 -11.5 C12 -13 15 -1 0 10Z" fill="#fff"/>',
 sun:'<circle r="6.4" fill="#FFE27A"/>'+[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 -8.6 V-12" stroke="#FFE27A" stroke-width="2.8" stroke-linecap="round" transform="rotate(${a})"/>`).join(''),
 cloud:'<path d="M-10 6 q-5 -7 2 -9 q2 -8 9 -5 q8 -2 8 6 q5 5 -1 8Z" fill="#fff"/>',
 moon:'<path d="M3 -11 Q-9 -8 -9 0 Q-9 9 3 11 Q-3 6 -3 0 Q-3 -6 3 -11Z" fill="#FFF3B0"/><circle cx="6" cy="-3" r="1.8" fill="#FFF3B0"/>',
 bow:['#FF6F6F','#FFD24D','#5FC87A','#5FA8F0'].map((c,i)=>`<path d="M${-12+i*3} 7 A${12-i*3} ${12-i*3} 0 0 1 ${12-i*3} 7" stroke="${c}" stroke-width="3" fill="none"/>`).join(''),
 leaf:'<path d="M-9 9 Q-11 -9 10 -11 Q11 8 -9 9Z" fill="#B8F0A8"/><path d="M-9 9 Q-1 1 6 -6" stroke="#4FA858" stroke-width="1.8" fill="none"/>',
 ball:'<circle r="10" fill="#fff"/><path d="M-9.6 -3 Q0 3 9.6 -3 M0 -10 Q-4 0 0 10" stroke="#FF8A6A" stroke-width="3" fill="none"/>',
 crown:'<path d="M-11 8 L-12 -7 L-5 0 L0 -10 L5 0 L12 -7 L11 8Z" fill="#FFE27A"/><circle cx="0" cy="3" r="2" fill="#FF6F8E"/>',
 flower:[0,72,144,216,288].map(a=>`<circle cx="0" cy="-6.4" r="4.6" fill="#fff" transform="rotate(${a})"/>`).join('')+'<circle r="4" fill="#FFD24D"/>',
 fish:'<path d="M-12 -6 L-5 0 L-12 6Z" fill="#fff"/><ellipse cx="2" cy="0" rx="9.6" ry="6.6" fill="#fff"/><circle cx="6" cy="-1.6" r="1.5" fill="#3A4A8A"/>',
 bird:'<path d="M-11 2 Q-6 -9 3 -7 Q10 -6 9 1 Q6 9 -3 8 Q-8 7 -11 2Z" fill="#fff"/><path d="M9 -2 L14 0 L9 2Z" fill="#FFB02E"/><circle cx="5" cy="-2.4" r="1.4" fill="#3A4A8A"/><path d="M-5 0 Q0 5 4 1" stroke="#8FC0F0" stroke-width="2" fill="none" stroke-linecap="round"/>',
 book:'<path d="M0 -6 Q-6 -10 -12 -7 V7 Q-6 4 0 8 Q6 4 12 7 V-7 Q6 -10 0 -6Z" fill="#fff"/><path d="M0 -6 V8" stroke="#E0A0B0" stroke-width="1.6"/>',
 cake:'<rect x="-10" y="-1" width="20" height="10" rx="2.6" fill="#fff"/><path d="M-10 0 q3.3 5 6.6 0 q3.3 5 6.7 0 q3.3 5 6.7 0 V-3 H-10Z" fill="#FF9AB8"/><rect x="-1.2" y="-10" width="2.4" height="7" fill="#7FB8F5"/><circle cx="0" cy="-11.6" r="2" fill="#FFD24D"/>',
 balloon:'<ellipse cx="0" cy="-3" rx="7.6" ry="9" fill="#fff"/><path d="M0 6 Q3 9 0 13" stroke="#fff" stroke-width="1.8" fill="none"/><ellipse cx="-2.6" cy="-6" rx="2" ry="3" fill="#FFD6E2"/>'};
const FCOL=[['#FF8FA8','#E0607E'],['#6FB4F5','#4A8FD6'],['#7FD07A','#55AE58'],['#B08CF5','#8A64D8'],['#FFA95C','#E08434']];
const flagSVG=id=>{const g=GIFTS.find(x=>x[0]===id);if(!g)return '';const s=call('item',id);if(s)return s;const [c,d]=FCOL[(g[1]-SZ.c0)%5];
 return `<svg viewBox="0 0 64 64" class="s13flg" aria-hidden="true"><ellipse cx="17" cy="60" rx="9" ry="2.4" fill="#3A2A5A" opacity=".16"/><rect x="13" y="6" width="5" height="54" rx="2.5" fill="#B98450"/><circle cx="15.5" cy="6" r="4.4" fill="#FFD24D"/><path d="M18 11 Q30 5 41 10 T60 10 V40 Q50 45 40 40 T18 41Z" fill="${c}"/><path d="M18 36 Q30 31 40 36 T60 35 V40 Q50 45 40 40 T18 41Z" fill="${d}" opacity=".55"/><g transform="translate(39 24)">${FGI[g[4]]||FGI.star}</g></svg>`};
window.__S13GIFT={GIFTS,svg:flagSVG};
function gReg(){try{const G=window.G22;if(!G||!Array.isArray(G.ITEMS)||!G.ART)return false;
 GIFTS.forEach(([id,ch,lv,name])=>{if(!G.ITEMS.some(y=>y.id===id||(y.ch===ch&&y.lv===lv)))G.ITEMS.push({id,ch,lv,game:'tower33',name})});
 G.GAMENAME=Object.assign(G.GAMENAME||{},{tower33:'一起蓋積木塔'});
 GIFTS.forEach(([id])=>{try{if(!Object.getOwnPropertyDescriptor(G.ART,id))Object.defineProperty(G.ART,id,{enumerable:true,configurable:true,get:()=>flagSVG(id)});
  if(G.SIL&&!Object.getOwnPropertyDescriptor(G.SIL,id))Object.defineProperty(G.SIL,id,{enumerable:true,configurable:true,get:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="13" y="6" width="5" height="54" rx="2.5" fill="#8C7CE6"/><path d="M18 11 Q30 5 41 10 T60 10 V40 Q50 45 40 40 T18 41Z" fill="#8C7CE6"/></svg>`})}catch(e){}});
 // 積木塔（第二階段 n34a3_tower.js 的畫面 tower33）：完成第七十二章才打開；遊戲還沒有時不給「去遊樂園試試看」
 try{if(G.SCR&&!Object.getOwnPropertyDescriptor(G.SCR,'tower33'))Object.defineProperty(G.SCR,'tower33',{enumerable:true,configurable:true,get:()=>((S.chDone|0)>=SZ.c0+1&&s13Open(SZ.c0)&&typeof SCREENS.tower33==='function')?'tower33':undefined})}catch(e){}
 return true}catch(e){console.log('s13 g22',e);return false}}
if(!gReg())setTimeout(()=>{if(!gReg())setTimeout(gReg,500)},0);
