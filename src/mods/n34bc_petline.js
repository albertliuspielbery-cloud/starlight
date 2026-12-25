/* ================= 3.3 塗色本「我的寵物」線稿修正（n34bc_petline.js，B33）—— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 問題：2.8 起寵物圖裡多了平常看不到的兩組——「正面」（p8front，轉身用）和「走路的身體」（p8wbm）。線稿把它們也畫出來：
 *   獨角獸等 9 隻變成兩個頭；小貓、小狗、小豬、小鹿、泰迪熊、青蛙王子、小柴犬、小石虎多了一條尾巴和手腳。
 * 修法：兩組都不畫。編號（存檔用編號記住每一塊的顏色）完全不變：正面本來就排在最後；走路身體排在最前面，拿掉後留看不見的空位。
 *   已經塗在正面臉上的顏色：搬到側面同一種顏色的部位（身體→身體、鬃毛→鬃毛），只填還沒塗的，不刪原本的；每張圖只搬一次（V2.pl32）。
 * 沒有新台詞，寶石、付費規則都沒動。window.__pl32 給測試用。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof petLineArt!=='function'||typeof PETKINDS==='undefined'||typeof PETPIC0==='undefined')return;
const SH=/^(path|circle|ellipse|rect|polygon|polyline|line)$/,BLANK=()=>['path','d="M-90 -90" fill="none" class="crfix"'];
const hex=c=>{let m=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(c||'').trim());if(!m)return null;let h=m[1];if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255]};
const INF={};
const _pl=petLineArt;
petLineArt=function(kind){let T=null;
 // 每一塊先做記號：屬於哪一組、原本什麼顏色（一定要在原本那一步裡面取圖，才是沒有成長裝飾的那張，編號才會一樣）
 const mark=s=>{T=null;if(s.indexOf('p8front')<0&&s.indexOf('p8wbm')<0)return s;const doc=new DOMParser().parseFromString(s,'image/svg+xml'),root=doc.documentElement;if(!root||root.nodeName!=='svg')return s;
  const avg=v=>{const q=/url\(["']?#([^"')]+)/.exec(v||'');if(!q)return hex(v);const g=root.querySelector('[id="'+q[1]+'"]');if(!g)return null;const L=[...g.querySelectorAll('stop')].map(x=>hex(x.getAttribute('stop-color')||(/stop-color:\s*([^;]+)/.exec(x.getAttribute('style')||'')||[])[1])).filter(Boolean);return L.length?[0,1,2].map(i=>Math.round(L.reduce((a,c)=>a+c[i],0)/L.length)):null};
  const M=[];root.querySelectorAll('*').forEach(e=>{if(!SH.test(e.nodeName)||e.closest('defs,clipPath,mask'))return;let f=null;for(let p=e;p&&p.getAttribute;p=p.parentNode){f=p.getAttribute('fill');if(f)break}e.setAttribute('data-t32',M.length);M.push({g:e.closest('.p8front')?'f':e.closest('.p8wbm')?'w':'s',c:avg(f)})});
  const r=new XMLSerializer().serializeToString(root);T=M;return r};
 const o=petSVG;let A=null;petSVG=function(){const s=o.apply(this,arguments);try{return mark(String(s||''))}catch(e){T=null;return s}};try{A=_pl.apply(this,arguments)}finally{petSVG=o}
 if(!T)return A;
 if(!A)return A;
 const tag=A.map(x=>{const m=/\sdata-t32="(\d+)"/.exec(' '+x[1]);return m?T[+m[1]]:null}),cl=A.map(x=>[x[0],(' '+x[1]).replace(/\sdata-t32="\d+"/,'').trim()]);
 let n=A.length;while(n&&tag[n-1]&&tag[n-1].g==='f')n--;
 // 保險：正面不是全部排在最後面就不動
 if(tag.slice(0,n).some(t=>!t||t.g==='f'))return _pl.apply(this,arguments);
 const R=cl.slice(0,n).map((x,k)=>tag[k].g==='w'?BLANK():x);
 // 側面每一塊 → 正面顏色最像的那幾塊（搬顏色用）
 const cr=k=>!/crfix/.test(cl[k][1])&&!/fill="none"/.test(cl[k][1]),mv={};
 for(let k=0;k<n;k++){if(tag[k].g!=='s'||!cr(k)||!tag[k].c)continue;const L=[];for(let j=n;j<A.length;j++)if(cr(j)&&tag[j].c){const d=Math.hypot(...[0,1,2].map(i=>tag[k].c[i]-tag[j].c[i]));if(d<70)L.push([d,j])}L.sort((a,b)=>a[0]-b[0]);if(L.length)mv[k]=L.filter(x=>x[0]<=L[0][0]+8).map(x=>x[1])}
 INF[kind]={n,all:A.length,blank:tag.filter(t=>t.g==='w').length,mv};
 return R};
// 已經塗在正面的顏色搬到側面（一張圖只搬一次；只填還沒塗的，原本的不刪）
function carry(kind,i){try{const I=INF[kind],C=S.colors&&S.colors[i];if(!I||!C||I.n>=I.all)return;const D=V2.pl32&&typeof V2.pl32==='object'?V2.pl32:(V2.pl32={});if(D[kind])return;
 const on=k=>typeof C[k]==='string'&&!/^#fff(fff)?$/i.test(C[k]);let has=0;for(let k=I.n;k<I.all;k++)if(on(k)){has=1;break}if(!has)return;let m=0;
 Object.keys(I.mv).forEach(k=>{if(C[k]!=null)return;const cnt={};let best='',bn=0;I.mv[k].forEach(j=>{if(!on(j))return;const c=C[j];cnt[c]=(cnt[c]||0)+1;if(cnt[c]>bn){bn=cnt[c];best=c}});if(best){C[k]=best;m++}});
 D[kind]=1;if(m)saveP();try{save2()}catch(e){}}catch(e){console.log('pl32 carry',e)}}
PETKINDS.forEach((k,j)=>{const P=PICS[PETPIC0+j];if(!P||P.petKind!==k)return;P._r=null;let r=null;Object.defineProperty(P,'r',{configurable:true,enumerable:true,get(){if(!r){r=petLineArt(k)||[['rect','x="0" y="0" width="200" height="200"']];carry(k,PETPIC0+j)}return r},set(v){r=v}})});
// 太小的塊要併到哪一塊：先算好（跟 C43_FIX 同格式；sig 對不上就照原本現場算）
try{if(window.__C43FIX)Object.assign(window.__C43FIX,{"36":{"sig":"40-18lddu8","m":{"2":0,"9":8,"21":8,"22":17,"24":23,"28":27,"31":23,"32":23},"fl":[29,27,20,19,15,14,12,11,7,6,5,4,1,0],"h":[39,38,37,36,30,25,16,13],"n0":33,"n1":17},"37":{"sig":"30-146ly7e","m":{"1":0,"4":3,"6":5,"11":10,"13":12,"16":14,"17":15,"18":16,"20":19},"fl":[15,14,12,10,5,3],"h":[28],"n0":20,"n1":10},"38":{"sig":"33-lw0t6p","m":{"9":3,"10":3,"16":15,"18":17,"21":19},"fl":[17,15,8,7,2],"h":[32,31,30,28,20],"n0":18,"n1":8},"39":{"sig":"36-1w1jnx","m":{"24":22,"25":23,"32":26,"33":26},"fl":[23,22,20,18,15,14,13],"h":[35,27,21,19],"n0":18,"n1":10},"40":{"sig":"35-vb41vx","m":{"24":23,"25":23,"31":23,"32":23,"34":23},"fl":[22,21,19,17,14,13,12],"h":[20,18],"n0":17,"n1":10},"41":{"sig":"20-n1nqm7","m":{"11":9,"12":9,"19":10},"fl":[8,7,4,3],"h":[6,5],"n0":13,"n1":8},"42":{"sig":"34-1bf7cc1","m":{"25":24,"26":24,"31":23,"32":23},"fl":[22,21,19,17,14,13],"h":[20,18],"n0":16,"n1":10},"43":{"sig":"41-aid0kf","m":{"30":29,"31":29,"32":29,"34":33,"39":29,"40":29},"fl":[28,27,24,22,19,18,17],"h":[25,23],"n0":19,"n1":11},"44":{"sig":"15-1qlnlc5","m":{"2":1,"8":1},"fl":[7,6],"h":[9],"n0":9,"n1":6},"45":{"sig":"19-b7zf6b","m":{"10":9,"16":15},"fl":[15,9,0],"h":[18,17,14],"n0":11,"n1":6},"46":{"sig":"14-yclsbt","m":{"12":9},"fl":[7,6,3,2,1,0],"h":[],"n0":11,"n1":10},"47":{"sig":"16-bvzsqw","m":{"13":9,"14":9},"fl":[10,7,6,1,0],"h":[15],"n0":14,"n1":11},"48":{"sig":"13-h74g5c","m":{"6":3,"10":3},"fl":[12,11],"h":[4],"n0":8,"n1":5},"49":{"sig":"17-35n49e","m":{},"fl":[12,11,10],"h":[13,5,3,2,1,0],"n0":13,"n1":7},"50":{"sig":"35-1mp097b","m":{"22":21,"24":23,"26":25,"27":26,"32":25,"33":25},"fl":[23,21,19,17,14,13,12],"h":[20,18],"n0":18,"n1":10},"51":{"sig":"33-12rxrxo","m":{"30":22,"31":22},"fl":[21,20,19,18,17,16],"h":[],"n0":14,"n1":12},"52":{"sig":"17-1dc83sa","m":{"5":1,"14":2,"16":14},"fl":[7,0],"h":[13,12],"n0":10,"n1":5},"53":{"sig":"34-1mcxxti","m":{"23":22,"25":24},"fl":[24,22,20,18,15,14,12],"h":[21,19],"n0":15,"n1":11},"54":{"sig":"48-1khvndy","m":{"34":31,"35":31,"36":31,"37":31,"38":31,"39":31,"45":40},"fl":[29,27,25,23,20,19,17],"h":[47,26,24,18],"n0":22,"n1":11},"55":{"sig":"24-1nke5uh","m":{"8":7,"9":7,"10":7},"fl":[23,15,13,12,11,2],"h":[],"n0":14,"n1":11},"56":{"sig":"20-1uzne94","m":{"6":4,"7":4,"8":4,"9":4,"14":13},"fl":[12,11,10,3,2],"h":[18,17],"n0":17,"n1":10}})}catch(e){}
window.__pl32={INF,carry};
}catch(e){console.log("n34bc",e);window.__n34bcerr=String(e&&e.stack||e)}}).toString()+')()')})();
