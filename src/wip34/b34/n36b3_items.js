/* ================= 3.4 三位朋友送的配件（n36b3_items.js，B34）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * gog36 米亞的護目鏡、gls36 里歐的圓眼鏡、band36 露比的髮帶：都在「頭飾」那一格，公主、王子都能戴；畫在頭那一層，走路、跳舞、換髮型都跟著頭。
 * 不賣、不出現在商店；認識新朋友的時候送（n36a3_meet.js 放進 S.owned），有了才出現在換裝間。
 * window.CASTART36={item(id),NAME}；ITEM[id] 一直都有（給 n36a3 查名字），ITEMS 有了才放。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const C6=window.CAST36,W=C6&&C6.wear;if(!W)return;const {S:SL,P,C,E,R,T}=W;
const NAME={gog36:'米亞的護目鏡',gls36:'里歐的圓眼鏡',band36:'露比的髮帶'},IDS=Object.keys(NAME);
// 帶子繞到頭後面：尾端收在頭髮外圈
const CL={g:'M33.600 56C30.800 27 41 15.800 60 15.800C79 15.800 89.200 27 86.400 56Z',b:'M36 56C32.500 26 41 13.500 60 13.500C79 13.500 87.500 26 84 56Z'};
const wear=(id,boy)=>{const I=C6.Ink();let s='';
 if(id==='gog36')s=`<g transform="translate(0 ${boy?-.6:.6})">${W.gog(I,CL[boy?'b':'g'])}</g>`;
 else if(id==='gls36')s=W.gls(I,boy?-5.700:-3.700,9.200);
 else if(id==='band36')s=`<g clip-path="${I.clip(CL[boy?'b':'g'])}"><g transform="translate(60 ${boy?-4.600:-4}) scale(1.040 1) translate(-60 0)">${W.band(I)}</g></g><g transform="translate(${boy?-1:1} ${boy?-5:-4.500})">${W.bow(I)}</g>`;
 return `<g class="c36wr" data-w="${id}">${I.def()}${s}</g>`};
const ins=(s,add)=>{s=String(s);let i=s.lastIndexOf('</g>');const secs=s.match(/data-rs="([a-z]+)"/g);if(secs&&secs[secs.length-1]==='data-rs="head"')i=s.lastIndexOf('</g>',i-1);return i>0?s.slice(0,i)+add+s.slice(i):s};
const has=L=>L&&NAME[L.head]?L.head:'';
const bare=a=>{const b=[...a];b[0]=Object.assign({},a[0],{head:''});return b};
const HB=()=>window.HERO==='prince';
/* 王子版的 princess() 會再去叫 boySVG()：帽子在 boySVG 那一層加，不要加兩次 */
const wrapP=fn=>function(L){const k=has(L);if(!k||HB()&&!L.__wantPR)return fn.apply(this,arguments);return ins(fn.apply(this,bare(arguments)),wear(k,false))};
const wrapB=fn=>function(L){const k=has(L);if(!k)return fn.apply(this,arguments);return ins(fn.apply(this,bare(arguments)),wear(k,true))};
Object.assign(window.CASTART36=window.CASTART36||{},{NAME,wrapP,wrapB,wear});
princess=wrapP(princess);boySVG=wrapB(boySVG);
if(window.RIG&&RIG.girl){RIG.girl=wrapP(RIG.girl);if(RIG.boy)RIG.boy=wrapB(RIG.boy)}
/* 展示圖（100×100） */
const ic=(id)=>{const I=C6.Ink();let s=E(50,88,30,4,'#3A2A5A',' opacity=".16"');
 if(id==='gog36')s+=T(50,50,0,SL('M-34 4Q-38 -26 0 -28Q38 -26 34 4','#6E4020',8)+SL('M-34 4Q-38 -26 0 -28Q38 -26 34 4','#8E5A34',5.500)+SL('M-35 2Q-37 -23 0 -25.500Q37 -23 35 2','#E8C294',.9,.8,' stroke-dasharray="2.600 2"'))+`<g transform="translate(50 60) scale(2.060) rotate(7) translate(-60 -28.800)">${W.gog(I)}</g>`.replace(/<path d="M30 [^>]*>/g,'').replace(/<rect x="3[56][^>]*>/g,'');
 else if(id==='gls36')s+=SL('M12 46Q8 30 20 26M88 46Q92 30 80 26','#A95A17',4.500)+`<g transform="translate(50 54) scale(2.050) translate(-60 -57)">${W.gls(I,0,9.700)}</g>`.replace(/<path d="M41[^>]*>/,'');
 else if(id==='band36')s+=E(50,46,36,20,'none',' stroke="#B93E36" stroke-width="9"')+`<g transform="translate(50 60) scale(1.500 1.420) translate(-60 -34) translate(0 68) scale(1 -1)">${W.band(I).replace(/<path d="M40.5[^>]*>/,'')}</g>`+`<g transform="translate(58 46) scale(1.700) translate(-68 -26)">${W.bow(I)}</g>`;
 return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="c36it" aria-hidden="true">${I.def()}${s}</svg>`};
CASTART36.item=id=>NAME[id]?ic(id):'';
/* 換裝間：有了才放進清單 */
IDS.forEach(id=>{if(!ITEM[id])ITEM[id]={id,slot:'head',name:NAME[id],price:0,cast36:1}});
const sync=()=>{try{IDS.forEach(id=>{const on=(S.owned||[]).includes(id),i=ITEMS.findIndex(x=>x.id===id);if(on&&i<0)ITEMS.push(ITEM[id]);else if(!on&&i>=0)ITEMS.splice(i,1);if(!on&&S.look&&S.look.head===id)S.look.head=''})}catch(e){}};sync();CASTART36.sync=sync;
{const _w=SCREENS.wardrobe;if(typeof _w==='function'){const f=function(){sync();return _w.apply(this,arguments)};Object.assign(f,_w);SCREENS.wardrobe=f}}
}catch(e){console.log('n36b3',e);window.__c36b3err=String(e&&e.stack||e)}}).toString()+')()')})();
