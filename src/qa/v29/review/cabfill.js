// 各遊戲實際玩到結束存下的收集品（keep_*.json）放進同一個存檔，打開收藏櫃看圖
const L=require('./lib29');const fs=require('fs');
(async()=>{const items=[];for(const f of fs.readdirSync(__dirname).filter(f=>/^keep_.*\.json$/.test(f))){try{const a=JSON.parse(fs.readFileSync(__dirname+'/'+f,'utf8'))||[];a.forEach(x=>items.push(x))}catch(e){}}
 const cats={};items.forEach(x=>cats[x.cat]=(cats[x.cat]||0)+1);console.log('實玩收集品',JSON.stringify(cats));
 const b=await L.chromium.launch();const VPp=process.env.VP==='phone'?{width:390,height:844}:{width:1180,height:820};const {page:p}=await L.open(b,{vp:VPp});const TG=process.env.VP||'pad';await L.nolite(p);
 const r=await p.evaluate(items=>__ev(`(()=>{const it=${JSON.stringify(items)};let n=0;it.forEach(x=>{if(KEEP29.add(x.cat,x.id,{name:x.name,svg:x.svg})!=='bad')n++});return n+' added; V2.keep29 size='+JSON.stringify(V2.keep29).length})()`),items);console.log(r);
 await L.ev(p,`(going=false,go('home29'),1)`);await p.waitForTimeout(1500);
 await p.evaluate(()=>{const b=document.querySelector('.h29hit[data-k="cab"]');b&&b.click()});await p.waitForTimeout(5000);
 const tabs=await p.evaluate(()=>[...document.querySelectorAll('.h29cab .h29tab')].map(e=>e.textContent.trim()));console.log('tab 位置',await p.evaluate(()=>[...document.querySelectorAll('.h29cab .h29tab')].map(e=>{const r=e.getBoundingClientRect();return Math.round(r.left)+','+Math.round(r.top)+'-'+Math.round(r.right)}).join(' ')+' 寬'+innerWidth));console.log('tabs',tabs.join(','));
 let k=0;for(const t of tabs){await p.evaluate(t=>{const b=[...document.querySelectorAll('.h29cab button')].find(e=>e.offsetParent&&e.textContent.trim()===t);b&&b.click()},t);await p.waitForTimeout(700);
  const s=await p.evaluate(()=>{const c=document.querySelector('.h29cab');const imgs=[...c.querySelectorAll('svg')].filter(e=>e.getBoundingClientRect().width>30);return imgs.length+' 張圖 '+c.textContent.replace(/\s+/g,'').slice(0,80)});console.log(t,s);
  if(/照片|字卡|食譜|郵票|紀念品|探險/.test(t)&&k<3){await L.shot(p,'cab_'+TG+'_'+(k++))}}
 // 點一張看大圖
 await p.evaluate(()=>{const c=document.querySelector('.h29cab');const it=[...c.querySelectorAll('button')].filter(e=>e.offsetParent&&e.querySelector('svg')&&e.getBoundingClientRect().width>50).pop();it&&it.click()});await p.waitForTimeout(1200);await L.shot(p,'cab_'+TG+'_big');
 console.log('errs',JSON.stringify(L.fe(p.errs).slice(0,5)));await b.close()})();
