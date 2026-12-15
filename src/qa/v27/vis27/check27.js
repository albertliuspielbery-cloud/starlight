// 2.7 VIS27 檢查：15 位客人×2 姿勢、15 張明信片、15 樣禮物圖、3 個浴缸版都畫得出來；漸層 id 不重複、url(#) 都找得到；資料、禮物表、手作、塗色頁有接上（2026-12-04 星光工作室）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54}),v2:{gateTour:1,parkSeen:{}}});
await page.waitForTimeout(1500);
const r=await page.evaluate(()=>__ev(`(()=>{const out={bad:[],n:0};const all=[];
 const keys=window.__g27bodyKeys||[];out.keys=keys.length;
 const chk=(nm,s)=>{out.n++;if(!s||!/<svg/.test(s)){out.bad.push(nm+':empty');return}const ids=[...s.matchAll(/\\sid="([^"]+)"/g)].map(m=>m[1]);const set=new Set(ids);if(set.size!==ids.length)out.bad.push(nm+':dupid');
  [...s.matchAll(/url\\(#([^)]+)\\)/g)].forEach(m=>{if(!set.has(m[1]))out.bad.push(nm+':nourl '+m[1])});ids.forEach(i=>all.push(i));if(/#000(000)?"/.test(s.replace(/fill="#000" opacity|fill-opacity/g,'')))out.black=(out.black||[]).concat(nm)};
 keys.forEach(k=>['stand','wave'].forEach(p=>chk(k+'/'+p,G25BODY[k](p))));
 for(let c=41;c<=55;c++){chk('pc'+c,G25PC[c]&&G25PC[c]());const s=G25PC[c]&&G25PC[c]()||'';if(/\\d\\s*元|特價/.test(s))out.bad.push('price'+c)}
 const ids=G25.ITEMS.filter(x=>/^(rm|bt|cr|col)27_/.test(x.id)).map(x=>x.id);out.items=ids.length;
 ids.forEach(id=>chk(id,G25.art?G25.art(id,64):G25ART[id]()));['bt27_firetruck','bt27_otter','bt27_drop'].forEach(id=>chk('tub/'+id,'<svg>'+G25TUB[id](0,0,1)+'</svg>'));
 out.dupAll=all.length-new Set(all).size;
 out.data=[41,48,55].map(c=>{const d=__v25.D?__v25.D(c):__v25data.ch[c];return c+':'+d.who+'/'+d.name+'/'+d.gift+'/'+G25.forCh(c)}).join(' ');
 out.v25last=window.V25LAST;
 const H=window.__H23&&__H23.art;out.cr=H&&H.CR?['bookmark27','balloon27'].map(k=>!!H.CR[k]).join(','):'noCR';out.ord=(window.__H23ORD||[]).slice(-3).join(',');
 out.col=(COL25.PICS||[]).filter(p=>/col27/.test(p.id)).map(p=>p.id+':'+p.r.length).join(',');
 out.h27=!!window.H27&&H27.craftOK();
 return JSON.stringify(out)})()`));
console.log(r);console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
