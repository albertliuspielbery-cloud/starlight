/* ---------- 接進塗色本 ---------- */
/*FIXMAP*/const FX5={},MK5={};/*FIXEND*/
const NO5='__old5_none',on=()=>!window.L5off;
const cut=q=>{make(q);const m=MK5[q.id];if(!m)return q.deco;return q.cut.map((z,j)=>{if(m!==1&&!m.includes(j))return z[1];const lt=q.r.slice(z[0]);if(!lt.length)return z[1];const id='c5m_'+q.id+'_'+j;return `<mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="240"><rect x="-20" y="-20" width="240" height="240" fill="#fff"/>${lt.map(([t,a])=>`<${t} ${a} fill="#000" stroke="#000" stroke-width="4"/>`).join('')}</mask><g mask="url(#${id})">${z[1]}</g>`}).join('')};
const IDX={},OLD={};let done=0;
const painted=i=>{try{const C=(S.colors||{})[i];if(C&&Object.keys(C).length)return true;const P=paintGet()||{};return !!P[i]}catch(e){return true}};
/* 要等所有舊頁都進來了才接（最後進來的是「五個好朋友」），不然編號會亂 */
const ready=()=>{try{return PICS.some(p=>p&&p.col25==='col36_five')}catch(e){return false}};
const add=()=>{if(done)return true;if(!ready())return false;done=1;PG.forEach(q=>{try{const o=typeof q.old==='number'?q.old:PICS.findIndex(p=>p&&p.n===q.old&&(p.alb31p||p.alb32p||p.dino31));const P0=PICS[o];if(!P0)return;const cat=P0.cat47||(q.o.pet?'animal':window.__c47cat?__c47cat(o):'animal'),ds=Object.getOwnPropertyDescriptor(P0,'petKind'),pk0=()=>ds?(ds.get?ds.get.call(P0):ds.value):undefined;
  const P={n:P0.n,occ:1,lw43:4.4,cat47:cat,new5:q.id,o5:o-.5};['ch','v34','alb31','dino31'].forEach(k=>{if(P0[k]!=null)P[k]=P0[k]});
  Object.defineProperty(P,'r',{enumerable:true,configurable:true,get(){return make(q).r}});Object.defineProperty(P,'deco43',{enumerable:true,configurable:true,get(){if(q.dk==null)q.dk=cut(q);return q.dk}});
  Object.defineProperty(P,'lv47',{enumerable:true,configurable:true,get(){const m=make(q).r.length;return m<16?1:m<24?2:3}});
  Object.defineProperty(P,'petKind',{enumerable:true,configurable:true,get:pk0});
  if('new47' in P0)Object.defineProperty(P,'new47',{enumerable:true,configurable:true,get(){return P0.new47}});
  PICS.push(P);const i=PICS.length-1;IDX[q.id]=i;OLD[o]=i;const m=FX5[q.id]||{};
  if(window.__C43FIX&&window.C43&&C43.sigOf)window.__C43FIX[i]={get sig(){return C43.sigOf(P.r)},m,fl:[],h:[],n0:0,n1:0};
  Object.defineProperty(P0,'petKind',{enumerable:true,configurable:true,get(){return on()&&!painted(o)?NO5:pk0()}})}catch(e){console.log('color5',q.id,e)}});return true};
const wire=()=>{if(!on())return;let t=0;const go=()=>{if(add()||++t>120)return;setTimeout(go,50)};setTimeout(go,160);
 try{const _p=paintItems;paintItems=function(){const r=_p.apply(this,arguments);try{return r.filter(x=>{const p=PICS[+String(x.k||'').replace('pc_','')];return !p||p.petKind!==NO5&&!(p.new5&&p.petKind&&!owns(p.petKind))})}catch(e){return r}}}catch(e){}};
