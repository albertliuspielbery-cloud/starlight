// 畫面上直接寫在文字裡的 emoji（手機會看到系統 emoji）：走過主要畫面，列出看得到的
const L=require('../../../s7/lib.js');const fs=require('fs');const O=__dirname+'/shots/';
const VP=process.env.VP==='phone'?{width:390,height:844}:{width:1180,height:820};
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
 const ev=s=>page.evaluate(s=>__ev(s),s);
 await ev(`(()=>{try{V2[CERTK()]=V2[CERTK()]||{d:'2026-12-16'};save2&&save2()}catch(e){}})()`);
 const scan=()=>page.evaluate(()=>{const seg=new Intl.Segmenter('zh',{granularity:'grapheme'});const isE=g=>/\p{Extended_Pictographic}/u.test(g)&&(/\p{Emoji_Presentation}/u.test(g)||/️|‍/.test(g));const out=new Map();
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue;if(!t||!t.trim())continue;const p=n.parentElement;if(!p||p.closest('svg,script,style'))continue;const r=p.getBoundingClientRect();if(!r.width||!r.height||r.bottom<0||r.top>innerHeight)continue;
   if(p.checkVisibility&&!p.checkVisibility({visibilityProperty:true,opacityProperty:true}))continue;for(const {segment:g} of seg.segment(t))if(isE(g)){const k=g+' @'+(p.id?'#'+p.id:'')+'.'+String(p.className).split(' ')[0]+' “'+t.trim().slice(0,14)+'”';out.set(k,1)}}return [...out.keys()]});
 const res={};const SC=['title','world','map','park','pethouse','home29','living31','study31','wardrobe','storyhouse','room','dex','cbook','chapters','practice','visit25','coloring','craft23','bath24','piggy5','farm','postgame'];
 for(const sc of SC){try{await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());hush();go('${sc}')})()`);await page.waitForTimeout(1500);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));res[sc]=await scan();if(res[sc].length)await page.screenshot({path:O+`txe_${sc}_${process.env.TAG||'x'}.jpg`,type:'jpeg',quality:70})}catch(e){res[sc]=['ERR '+String(e).slice(0,80)]}}
 // 家長區小朋友名單、一起玩標籤：直接塞進去看會不會換
 res.inject=await ev(`(()=>{const d=document.createElement('div');d.innerHTML='<span class="pfn">👦 <b>王子</b></span><span class="pfn">👧 <b>公主</b></span><div class="ph30fr"><span class="lb">💞 一起玩</span></div><button id="wcert">🏅 獎狀</button>';document.body.appendChild(d);return new Promise(r=>setTimeout(()=>{const o=d.innerHTML.replace(/<svg[\\s\\S]*?<\\/svg>/g,'[svg]');d.remove();r(o)},120))})()`);
 fs.writeFileSync(O+`txe_${process.env.TAG||'x'}.json`,JSON.stringify(res,null,1));
 Object.keys(res).forEach(k=>{if(res[k].length)console.log(k,typeof res[k]==='string'?res[k]:res[k].join(' | ').slice(0,400))});
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource|ERR_TUNNEL/.test(e)).slice(0,5)));await b.close()})();
