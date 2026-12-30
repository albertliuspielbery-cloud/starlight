// 我的家：每扇門走過去、開門、進去、回來門會關；收藏櫃打開；新寶貝的記號；轉方向；換時段；後院
const R=require('../fin/r2.js');let bad=0,all=0;const T=(n,ok,x)=>{all++;if(!ok)bad++;console.log(ok?'✓':'✗',n,x==null?'':JSON.stringify(x))};
(async()=>{const b=await R.launch();for(const [k,hero] of [['c','princess'],['a','prince'],['b','princess'],['e','princess']]){const p=await R.open(b,k,{tod:'day',scale:1,hero,save:{wallet:500}});const nm=k+' '+hero;
 await R.go(p,'home29');await R.w(p,2200);await R.clr(p);
 T(nm+' 屋裡的圖畫好了',await p.evaluate(()=>{const c=document.querySelector('.h36room canvas');return !!c&&c.width>100&&document.querySelectorAll('.h36c.on').length===5}));
 for(const d of ['room','piggy5','bath24','craft23','living31','pethouse','farm']){await R.go(p,'home29');await R.w(p,900);await R.clr(p);await p.evaluate(d=>document.querySelector('.h29hit[data-k="'+d+'"]').click(),d);
  let open=0,vis=0;for(let i=0;i<150;i++){await R.w(p,60);const s=await p.evaluate(d=>{const g=document.querySelector('.h29pl .h29dr[data-k="'+d+'"]');return [0,!!(g&&g.classList.contains('open')),g&&g.firstElementChild?getComputedStyle(g.children[1]||g.firstElementChild).display:'空',__ev('S.screen')]},d).catch(()=>[0,0,'','']);if(s[1]){open=1;if(s[2]!=='none')vis=1}if(s[3]===d)break}
  const sc=await p.evaluate(()=>__ev('S.screen'));await R.w(p,700);T(nm+' 走進 '+d,sc===d&&open&&(vis||/piggy|pet|farm/.test(d)),[sc,open,vis]);
  await R.ev(p,"document.querySelectorAll('.overlay').forEach(x=>x.remove());going=false;go('park')");await R.w(p,1500);const back=await p.evaluate(()=>[__ev('S.screen'),document.querySelectorAll('.h29pl .h29dr.open').length]);T(nm+' 從 '+d+' 回來，門關上',back[0]==='home29'&&back[1]===0,back)}
 await R.go(p,'home29');await R.w(p,900);await p.evaluate(()=>document.querySelector('.h29hit[data-k="cab"]').click());await R.w(p,4200);T(nm+' 收藏櫃打開',await p.evaluate(()=>!!document.querySelector('.h29cab')));
 await p.evaluate(()=>KEEP29.add('photo','t'+Date.now(),{name:'測試',svg:''}));await R.go(p,'home29');await R.w(p,1200);T(nm+' 有新的寶貝會有記號',await p.evaluate(()=>{const g=document.querySelector('.h29cabnew');return g&&getComputedStyle(g).display!=='none'&&g.getBoundingClientRect().width>5}));
 const v=p.viewportSize();await p.setViewportSize({width:v.height,height:v.width});await R.w(p,1600);T(nm+' 轉方向以後重畫',await p.evaluate(()=>{const c=document.querySelector('.h36room'),r=c.getBoundingClientRect(),q=document.querySelector('.h29hit[data-k="room"]').getBoundingClientRect();return c.classList.contains('on')&&r.height>200&&q.bottom<=r.bottom+60&&document.querySelectorAll('.h36room').length===1}));
 await p.setViewportSize(v);await R.w(p,1400);await R.tod36(p,'night');await R.w(p,2600);T(nm+' 換成晚上',await p.evaluate(()=>{const w=document.querySelector('.h29w');return /\|night\|/.test(w.__h36k)&&!!document.querySelector('.h36room.on canvas')}));
 T(nm+' 程式錯誤 0',!p.errs.length,p.errs.slice(0,3));await p.context().close()}
 console.log(bad?`有 ${bad}／${all} 個不對`:`${all} 個都過`);await b.close()})();
