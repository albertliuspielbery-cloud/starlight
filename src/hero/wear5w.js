/* ================= 把新衣服接到遊戲（hero/wear5w.js）：最後一個檔（mods/n37a_cast5.js）呼叫 W5.wire() —— 2026-12-31 星光工作室 Starlight Studio ================= */
/* 轉圈（關節版）：胸前的扣子、口袋、胸針、領結跟著身體往側邊滑、轉到背面就看不到；上衣底、腰帶這些寬的留著（以前是整件貼在背後） */
try{if(window.W5){let tn=0;W5.turn=(svg,mk,bb,boy)=>{const X0=boy?40.4:43.6,X1=120-X0,Y1=boy?126:116;const NS='http://www.w3.org/2000/svg';svg.querySelectorAll('.w5bk').forEach(k=>{k.setAttribute('class','rj-j rj-bc');k.removeAttribute('opacity')});svg.querySelectorAll('.w5j').forEach(j=>{const id='w5t'+(++tn)+Math.random().toString(36).slice(2,6);let run=null,used=0;
 [...j.children].forEach(k=>{const t=k.tagName.toLowerCase();if(/^(defs|clippath|lineargradient|radialgradient)$/.test(t))return;let b=/\bw5gb\b/.test(k.getAttribute('class')||'')?[0,0,99,99]:bb(k);if(b==='skip')return;
  if(b&&(b[2]-b[0]>=26||b[0]>84||b[2]<36)){run=null;return}
  const inb=!!(b&&b[0]>=X0&&b[2]<=X1&&b[1]>=60&&b[3]<=Y1);
  if(!run||run.inb!==inb){const g=mk('rj-j rj-tfd',[60,90]);let h=g;if(inb){h=mk('');h.setAttribute('clip-path','url(#'+id+')');h.appendChild(g);used=1}j.insertBefore(h,k);run={g,inb}}
  run.g.appendChild(k)});
 if(j.querySelector('.w5gb')){const g=mk('rj-j rj-bc');g.innerHTML='<path d="M60 80V103" stroke="#1A1040" stroke-width=".8" opacity=".2"/><path d="M60 101Q49 92 47 101Q49 110 60 101ZM60 101Q71 92 73 101Q71 110 60 101Z" fill="#FF8FC8" stroke="#fff" stroke-width=".8"/><path d="M51 98Q54 100 51 104M69 98Q66 100 69 104" stroke="#fff" stroke-width=".7" opacity=".6" fill="none"/><ellipse cx="60" cy="101" rx="2.6" ry="3" fill="#FF5FA6"/>';j.appendChild(g)}
 if(used){const c=document.createElementNS(NS,'clipPath');c.setAttribute('id',id);c.innerHTML=`<path d="M${X0} 60H${X1}V${Y1}H${X0}Z"/>`;j.insertBefore(c,j.firstChild)}})}}}catch(e){console.log('w5 turn',e)}
try{if(window.W5&&W5.G)W5.wire=()=>{if(W5.wired)return;W5.wired=1;if(W5.petWire)W5.petWire();const Z=window.PET5,on=()=>W5.on(),run=(f,...a)=>{const I=Z.mk(),s=f(I,...a);return I.def()+s};
 const AC=W5.AC,G=W5.G,B=W5.B,gid=()=>{const k=(window.__h5l||{}).dress;return DRESS[k]?k:'star'},bid=()=>{const k=(window.__h6l||{}).dress;return BFIT[k]?k:'b_royal'},GO=D=>{const id=gid(),d=G[id];return d&&on()&&DRESS[id]===D?d:null},BO=F=>{const id=bid(),d=B[id];return d&&on()&&BFIT[id]===F?d:null};
 Object.keys(BFIT).forEach(k=>{if(!B[k]&&B['b_'+k])B[k]=B['b_'+k]});   // 沒有 b_ 的同一套（故事、小遊戲用）
 if(W5.examBadge&&typeof examBadgeSVG==='function'){const eb=examBadgeSVG;examBadgeSVG=function(){return on()?W5.examBadge():eb.apply(this,arguments)}}
 // 王子蓋在脖子前面的領子（毛領、雨衣領）
 W5.neckB=F=>{if(!on())return '';if(F.s51&&F.s51.t==='coat')return W5.collarB();const d=BO(F);return d&&d.nk?run(d.nk):''};
 Object.keys(G).forEach(k=>{if(DRESS[k]&&!DRESS[k].idol)DRESS[k].idol={w5:1}});
 const jk=IDOL.jacket;IDOL.jacket=function(g,D){const d=GO(D);if(d&&d.top)return run(d.top,g,D);if(D&&D.idol&&D.idol.w5)return '';return jk.apply(this,arguments)};
 const jd=IDOL.jacketDefs;IDOL.jacketDefs=function(g,D){if(GO(D)||D&&D.idol&&D.idol.w5)return '';return jd.apply(this,arguments)};
 const bt=IDOL.boots;IDOL.boots=function(D,look){if(look&&look.__s5&&AC&&AC.shoe[look.__s5])return run(AC.shoe[look.__s5]);const d=GO(D);if(d)return look&&look.shoe||!d.boot?'':run(d.boot);if(D&&D.idol&&D.idol.w5)return '';return bt.apply(this,arguments)};
 const ps=RD40.pSleeves;RD40.pSleeves=function(g,D){const d=GO(D);return d&&d.ns?'':ps.apply(this,arguments)};
 const pt=patt;patt=function(t,x,y,c,i){const id=gid(),d=G[id];if(d&&d.sk&&on()){const D=DRESS[id],q=D&&PP[D.shape]&&PP[D.shape][i];if(D&&D.pat===t&&D.pc===c&&q&&q[0]===x&&q[1]===y)return i===0?run(d.sk):''}return pt.apply(this,arguments)};
 const bj=IDOL.boyJacket;IDOL.boyJacket=function(g,F){const d=BO(F);return d&&d.top?`<g class="w5j">${run(d.top,g,F)}</g>`:bj.apply(this,arguments)};
 const bs=IDOL.boySleeve;IDOL.boySleeve=function(F){const d=BO(F);return d?(d.slv?run(d.slv,F):''):bs.apply(this,arguments)};
 /* ---------- 飾品：在閃光效果（FX8）包起來之前，換成新的圖 ---------- */
 if(AC){const run2=f=>{const I=Z.mk(),s=f(I);return s+I.def()};   // 漸層放後面：關節版看第一個圖形決定跟左手還是右手
  if(window.FX8){const fg=FX8.g;FX8.g=function(look,vb,m){try{if(on()&&look)for(const s of ['head','neck','ear','clip','prop','back','wrist']){const id=look[s],f=id&&AC[s][id];if(f&&m[s]&&(m[s][id]||s==='prop'))m[s][id]=run2(f)}}catch(e){console.log('w5 ac',e)}return fg.apply(this,arguments)};
   const fb=FX8.b;FX8.b=function(look,vb,o){try{if(on()&&look){o=Object.assign({},o);const p=look.prop,k=look.back,q=look.neck;if(p&&AC.propB[p])o.prop=run2(AC.propB[p]);else if(p&&AC.prop[p])o.prop=`<g><path d="M88 112h0"/><g transform="translate(1 5)">${run2(AC.prop[p])}</g></g>`;if(k&&AC.backB[k]&&k!=='bag41')o.back=run2(AC.backB[k]);if(q&&AC.badge[q]&&o.neck)o.neck=run2(AC.badge[q])}}catch(e){console.log('w5 acb',e)}return fb.call(this,look,vb,o)}}
  const sf=BF42.shoeFix;BF42.shoeFix=function(legs){const s=sf.apply(this,arguments);try{const id=(window.__h6l||{}).shoe;if(id&&on()&&AC.shoeB[id])return s+run2(AC.shoeB[id])}catch(e){console.log('w5 shoeB',e)}return s};
  // 帽子：王子的放進 W5.hat；各季的換掉畫法表
  Object.keys(AC.hatB).forEach(k=>{W5.hat[k]=()=>run(AC.hatB[k])});
  const T=n=>{try{return window[n]}catch(e){return null}},H=AC.hats,set=(o,k,f)=>{if(!o||typeof o[k]!=='function')return;const old=o[k];o[k]=function(){return on()?f.apply(this,arguments):old.apply(this,arguments)}};
  const s41=T('S41'),s46=T('S46'),s51=T('S51'),s66=T('S66'),s73=T('S73'),s36=T('S36'),s31=T('S31');
  if(s41)set(s41.HAT,'beret',(c,dy)=>run(H.beret(c,dy)));if(s46){set(s46.HAT,'firehat',(c,dy)=>run(H.fire(c,dy)));set(s46.HAT,'bike',(c,dy)=>run(H.bike(c,dy)))}
  if(s51){set(s51.HAT,'explorer',(c,dy)=>run(H.explorer(c,dy)));set(s51.HAT,'earmuff',(c,dy)=>run(H.earmuff(c,dy?dy+1.3:0)))}
  if(s66){set(s66.HAT,'mask32',dy=>run(H.mask(dy)));set(s66.HAT,'clip32',(dy,boy)=>run(boy?AC.badge.b_badge32:AC.clip.clip32))}
  if(s73){set(s73.HAT,'knit33',dy=>run(H.knit(dy)));set(s73.HAT,'bow33',(dy,boy)=>run(boy?AC.badge.b_heart33:AC.clip.bow33))}
  if(s36){set(s36.HAT,'safari',()=>run(I=>W5.HATS.explorer(I,'#DDBE86','#7FA64E')+W5.kit.leaf(I,76,27,5,38,'#8FD06A')+W5.kit.leaf(I,71,28.6,3.4,-10,'#6FB455')));set(s36.HAT,'rain',()=>run(I=>W5.HATS.rain(I)))}
  if(s31)set(s31.HAT,'p',()=>run(I=>W5.HATS.chef(I)));
  // 小圖：只畫那一件（換裝間、收集冊、選禮物都走 __b33cl）
  const bc=window.__b33cl;if(typeof bc==='function'&&W5.icon)window.__b33cl=function(it){try{if(it&&on()&&!window.__b33clOff){const s=W5.icon(it.slot,it.id,window.HERO==='prince');if(s)return s}}catch(e){console.log('w5 icon',e)}const r=bc.apply(this,arguments);return typeof r==='string'&&it&&it.slot==='dress'&&on()?r.replace(/<path[^>]*stroke="#7A2E2A"[^>]*?(?:\/>|><\/path>)/g,''):r};
  if(window.FX8&&FX8.BB)Object.assign(FX8.BB,{'g:clip:clip32':[31,22,23,19],'g:clip:bow33':[31,26,20,14]});
  // 最外層：鞋子、小導遊背包（後面那一塊）
  // 背帶、地圖袋：原本的關節版放在衣服底下，跳舞時會不見 → 放到最後一段身體（脖子那一段）的最前面
  const pack=(s,look,boy)=>{if(!look||look.back!=='bag41'||!on())return s;s=String(s).replace(/<g class="s41pack">[\s\S]*?<\/g>/,()=>'<g class="s41pack">'+run(boy?AC.backB.bag41:AC.back.bag41)+'</g>');const re=boy?/<path d="M47 78 Q[\s\S]*?stroke="#9AC8E8" stroke-width="\.6"\/><\/g>/:/<path d="M48\.4 79 Q[\s\S]*?stroke="#9AC8E8" stroke-width="\.6"\/><\/g>/,f='<g class="w5pk">'+run(AC.packF,boy)+'</g>';
   if(!/data-rs="/.test(s))return s.replace(re,()=>f);s=s.replace(re,'');const i=s.lastIndexOf('<g data-rs="head">');return i<0?s:s.slice(0,i)+'<g data-rs="body">'+f+'</g>'+s.slice(i)};
  const wp=p=>{const f=function(look,a,vb){let L=look;const id=look&&look.shoe,D=look&&(DRESS[look.dress]||DRESS.star);if(on()&&id&&AC.shoe[id]&&D&&D.shape!=='mermaid')L=Object.assign({},look,{shoe:'',__s5:id});return pack(p.call(this,L,a,vb),look,0)};f.__h5w=p.__h5w;return f},wb=p=>{const f=function(look,a,vb){return pack(p.apply(this,arguments),look,1)};f.__h5w=p.__h5w;return f};
  princess=wp(princess);boySVG=wb(boySVG);if(window.RIG){if(RIG.girl)RIG.girl=wp(RIG.girl);if(RIG.boy)RIG.boy=wb(RIG.boy)}}
}}catch(e){console.log('wear5w',e)}
