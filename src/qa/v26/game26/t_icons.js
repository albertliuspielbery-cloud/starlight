// 答案卡圖示：題庫覆蓋率＋抽 5 章（2026-12-03 星光工作室）
const L=require('../../s7/lib.js');const fs=require('fs');const A='/home/claude/w/s7/qa/v25/art/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs});
 const q=JSON.parse(fs.readFileSync(A+'emo_quiz.json'));const sum=JSON.parse(fs.readFileSync(A+'emo_summary.json'));
 const r=await page.evaluate(([q,rows])=>__ev(`(()=>{const q=${JSON.stringify(q)},rows=${JSON.stringify(rows)};const has=e=>{try{const s=ICONART[e];return typeof s==='string'&&s.indexOf('<svg')>=0}catch(x){return false}};
  const und=q.filter(x=>x.span);const nowDrawn=und.filter(x=>has(x.e));
  const ch=[3,13,16,27,45].map(c=>{const R=rows.find(r=>r.c===c);const t=R.top;return {c,top:t.map(([e,n])=>e+(has(e)?'✓':'✗')).join(' ')}});
  const W=window.__g26icons;const art1=art('👩‍🦰').slice(0,40);const fe=has('☝')&&has('✍');
  return {und:und.length,nowDrawn:nowDrawn.length,pct:(100*(und.length-nowDrawn.length)/q.filter(x=>/[^\\x00-\\u2000]/.test(x.e)).length).toFixed(1),ch,added:W.added.length,kept:W.kept.join(''),art1,fe}})()`),[q,sum.rows]);
 console.log(JSON.stringify(r,null,1));
 // 口訣卡：ZMN／LMN 圖都換成畫的
 const mn=await page.evaluate(()=>__ev(`(()=>{const out=[];Object.values(ZMN).concat(Object.values(LMN)).forEach(([w,e])=>{const s=ICONART[e];if(!(typeof s==='string'&&s.indexOf('<svg')>=0))out.push(w+e)});return out.join(' ')})()`));
 console.log('口訣卡還沒畫：',mn||'無');
 console.log('errs',errs.filter(e=>!/promo\.json|Failed to load resource/.test(e)).join('\n')||'none');await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
