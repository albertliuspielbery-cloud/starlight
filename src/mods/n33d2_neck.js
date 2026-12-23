/* ================= 7.2.1 共用動物圖：頭和身體接好（n33d2_neck.js，D32）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 家長很在意「頭身分離」。有些圓潤全身的動物，頭和肩膀中間有一條縫，或只連一點點。這裡在原圖輸出之後改：
 *   頭往下放一點（頭上的帽子、眼鏡、花圈跟著一起）、補一段同色的脖子（畫在身體和衣服後面，不蓋住圍巾、領子）。顏色、畫風、大小都不變。
 * 不改別人的檔。包在：G25BODY、ROUND31.body、ROUND26、ROUND27.mine、ST26CRIT、ST26FB、ART30／31／32.friend 和 friendIn、AN（第 41～69 章的朋友）、CH41／46／56／61。
 *   圖鑑、關卡、我的家訪客、拼圖、相簿、故事都是從這幾個地方拿圖。
 * T[名字]={d:頭往下幾格, n:[顏色, 半寬, 上, 下, 中心x], …}（100×100 的圖）。改過的圖裡有 class="nk33"，不會改兩次；樂團、小船看到它就不再自己補。
 * NECK33.raw(fn)：fn 裡面拿到的是還沒改的原圖（動作轉盤要自己拆關節用）。window.NECK33.off=1 看原本的樣子。
 * 檢查：qa/v321/d32/neck/scan.js（每一隻、每個姿勢量縫和脖子寬度）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const T={
 squirrel:{d:2.5,n:['#E0A575',12]},mouse:{d:5,n:['#D1C9E7',12]},deer:{d:2.5,n:['#D9A06B',12]},dog:{d:3,n:['#F0D2A8',12]},elephant:{d:0,n:['#A6B7E6',9.5,38,60]},giraffe:{d:3.5},
 cow:{d:4,n:['#F4F0FA',12]},bee:{d:3,n:['#FFDF6E',10,46,64]},robot:{d:1,n:['#A9BBD8',9,44,58]},flyingsquirrel:{d:5,n:['#BC8D64',12]},pangolin:{d:2,n:['#EDC696',11]},polarbear:{d:4,n:['#F2F6FD',12]},
 sloth:{d:5,n:['#C2AD94',12],keep:/<path d="M26 76\.6[^>]*>/},monkey:{d:5,n:['#A97B50',11.5,44,55],at:'head'},
 firedog46:{n:['#F4F1F8',11,44,60]},otter48:{n:['#9A6C49',12,44,62]},cat49:{n:['#F6A450',12]},chameleon45:{n:['#A2DFAB',12]},bearcop47:{n:['#393342',12]},peacock45:{n:['#4F88DF',12]},croc43:{n:['#66BE58',12,42,60]},
 beaver58:{d:3,n:['#A8703F',12,44,62]},meerkat59:{d:2.5,n:['#D8B684',11.5,44,60]},platypus60:{d:5,n:['#6C4830',12.5,42,64,49]},gull30:{d:2.5,n:['#EEF2F8',11,44,60]},bunny30:{d:3,n:['#E8CEAA',11.5,44,62]},granny30:{d:3,n:['#EFEDF5',11.5,44,62]},
 raccoon62:{d:4,n:['#9DA1B0',12,44,62]},zebra63:{d:4,n:['#EFECF2',12,44,62]},elephant66:{d:3.5,n:['#B3BFE2',12.5,42,62]},hippo68:{d:3.5,n:['#E9CBF0',12.5,44,62]},beaver69:{d:4,n:['#C08C5A',12,44,62]}};
const ALT={owl65:'',spotdog46:'firedog46'};
const f=x=>Math.round(x*100)/100;let RAW=0;const N=window.NECK33={T,off:0,raw(fn){RAW++;try{return fn()}finally{RAW--}}};
const neck=n=>{const [c,w,y0=42,y1=60,x=50]=n,m=(y0+y1)/2;return `<path class="nk33" d="M${f(x-w)} ${y0} Q${f(x-w*.9)} ${m} ${f(x-w*1.14)} ${y1} H${f(x+w*1.14)} Q${f(x+w*.9)} ${m} ${f(x+w)} ${y0}Z" fill="${c}"/>`};
// 從 i（一個 <g 的開頭）找到它的 </g>
const endG=(s,i)=>{const re=/<g\b[^>]*?(\/?)>|<\/g>/g;re.lastIndex=i;let d=0,m;while((m=re.exec(s))){if(m[0]==='</g>'){if(--d===0)return m.index}else if(!m[1])d++}return -1};
const HD=/<g class="(?:g25head|a30xhd|a31xhd)"[^>]*>/;
const R26=/<g(?: transform="rotate\(-4 50 40\)")?><g transform="translate\([^)]*\) scale\([\d.]+\)">/g;
function fix(k,s){if(RAW||N.off||typeof s!=='string'||s.length<200)return s;const t=T[k];if(!t||s.indexOf('nk33')>=0)return s;
 try{let i=-1,o='';const m=HD.exec(s);if(m){i=m.index;o=m[0]}else if(/class="r26 /.test(s)||s.indexOf(' r26')>=0){let q;R26.lastIndex=0;while((q=R26.exec(s))){i=q.index;o=/^<g[^>]*>/.exec(q[0])[0]}}
  const flat=!t.d&&t.d!==0;if(i<0&&!flat)return s;                       // 只有頭的圖（題目、頭像）不動
  if(flat&&i<0&&s.indexOf('<ellipse')<0)return s;
  let r=s,at=i;
  if(i>=0&&t.d){const e=endG(s,i);if(e<0)return s;let inn=s.slice(i+o.length,e),kp='';if(t.keep)inn=inn.replace(t.keep,x=>{kp+=x;return ''});r=s.slice(0,i)+o+`<g class="nk33h" transform="translate(0 ${t.d})">`+inn+'</g>'+kp+s.slice(e)}
  if(!t.n)return r.replace('class="nk33h"','class="nk33h nk33"');
  if(t.at!=='head'){const b=/<path d="M38 52 /.exec(r);if(b&&(i<0||b.index<i))at=b.index;else{const v=/^\s*<svg[^>]*>/.exec(r);at=v?v[0].length:0}}
  return r.slice(0,at)+neck(t.n)+r.slice(at)}catch(e){console.log('neck33',k,e);return s}}
N.fix=fix;
const wrap=(o,n,key)=>{try{const _f=o&&o[n];if(typeof _f!=='function'||_f.__nk33)return;const g=function(){const s=_f.apply(this,arguments);return fix(key||arguments[0],s)};Object.keys(_f).forEach(p=>{try{g[p]=_f[p]}catch(e){}});g.__nk33=1;o[n]=g}catch(e){console.log('neck33 wrap',n,e)}};
const G=window;
const B=G.G25BODY;if(B)Object.keys(T).forEach(k=>wrap(B,k,k));
wrap(G.ROUND31,'body');['ROUND26','ST26CRIT','ST26FB'].forEach(n=>wrap(G,n));if(G.ROUND27)wrap(G.ROUND27,'mine');
[G.ART30,G.ART31,G.ART32].forEach(A=>{wrap(A,'friend');wrap(A,'friendIn')});
// 第 41 章以後的朋友：AN 裡就是全身
try{Object.keys(T).forEach(k=>{if(!/\d\d$/.test(k))return;const d=Object.getOwnPropertyDescriptor(AN,k);if(!d||d.configurable===false||(d.get&&d.get.__nk33))return;const g=function(){return fix(k,d.get?d.get.call(AN):d.value)};g.__nk33=1;Object.defineProperty(AN,k,{configurable:true,enumerable:d.enumerable!==false,get:g,set(v){if(d.set)d.set.call(AN,v);else d.value=v}})})}catch(e){console.log('neck33 an',e)}
['CH41','CH46','CH56','CH61','CH66'].forEach(c=>{const C=G[c];if(!C)return;Object.keys(T).forEach(k=>{const o=C[k];if(o&&typeof o==='object'){wrap(o,'f',k);wrap(o,'svg',k)}})});
// 明信片（第 1～40 章）：小客人是最後畫的那一組
try{const PC=G.G25PC||{};[PC.__cfg,PC.__cfg26].forEach(P=>{if(!P)return;Object.keys(P).forEach(ch=>{const c=P[ch],_f=PC[ch];if(!c||!T[c.who]||typeof _f!=='function'||_f.__nk33)return;const g=function(){const s=_f.apply(this,arguments);try{const re=new RegExp('<g transform="translate\\('+c.gx+'(?:\\.0+)? '+c.gy+'(?:\\.0+)?\\) scale\\(','g');let i=-1,q;while((q=re.exec(s)))i=q.index;if(i<0)return s;const j=s.indexOf('>',i)+1,e=endG(s,i);if(e<0)return s;return s.slice(0,j)+fix(c.who,s.slice(j,e))+s.slice(e)}catch(x){return s}};g.__nk33=1;PC[ch]=g})})}catch(e){console.log('neck33 pc',e)}
// 第 58～60 章的場景裡直接畫了筆友（河狸、狐獴、鴨嘴獸）：認出是誰，一樣接好
try{const KS=['beaver58','meerkat59','platypus60','gull30','bunny30','granny30'];let SIG=null;
 const sig=()=>{if(SIG)return SIG;SIG={};const F={};KS.forEach(k=>{F[k]=['wave','happy','stand'].map(p=>N.raw(()=>String(G.ART30.friend(k,p)||'')))});
  KS.forEach(k=>{const hd=x=>{const m=HD.exec(x);return m?x.slice(m.index,endG(x,m.index)):''};const L=hd(F[k][0]).match(/ d="[^"]{12,}"/g)||[];SIG[k]=L.find(t=>F[k].every(x=>x.indexOf(t)>=0)&&KS.every(q=>q===k||F[q].every(x=>x.indexOf(t)<0)))||''});return SIG};
 const scene=s=>{if(RAW||N.off||typeof s!=='string'||s.indexOf('a30xhd')<0)return s;try{const Q=sig(),re=/<g\b[^>]*?(\/?)>|<\/g>/g,st=[],H=[];let m;while((m=re.exec(s))){if(m[0]==='</g>')st.pop();else if(!m[1]){if(m[0].indexOf('class="a30xhd"')>0&&st.length)H.push([m.index,st[st.length-1]]);st.push(m.index+m[0].length)}}
   for(let j=H.length-1;j>=0;j--){const [i,a]=H[j],e=endG(s,i);if(e<0)continue;const hd=s.slice(i,e);const k=KS.find(q=>Q[q]&&hd.indexOf(Q[q])>=0);if(!k)continue;const z=e+4;s=s.slice(0,a)+fix(k,s.slice(a,z))+s.slice(z)}}catch(e){console.log('neck33 scene',e)}return s};
 const wr=(o,n)=>{const _f=o&&o[n];if(typeof _f!=='function'||_f.__nk33)return;const g=function(){return scene(_f.apply(this,arguments))};g.__nk33=1;o[n]=g};
 if(G.BG56)Object.keys(G.BG56).forEach(k=>wr(G.BG56,k));wr(G.ART30,'scene')}catch(e){console.log('neck33 bg',e)}
}catch(e){console.log('n33d2_neck',e)}}).toString()+')()')})();
