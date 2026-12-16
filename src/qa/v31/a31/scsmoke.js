// 場景升級：所有場景都畫得出來、沒有錯誤；同一張畫兩次 id 不重複（A31）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`(()=>{let n=0,bad=[];for(const k of Object.keys(CHBG))for(const [w,h] of [[800,400],[1088,744],[358,771]]){try{const s=CHBG[k](w,h);if(typeof s!=='string'||s.length<50)bad.push(k);n++}catch(e){bad.push(k+':'+e.message)}}
 const a=sbg('market56'),c=sbg('market56');const ids=s=>[...s.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);const A=ids(a),C=ids(c);const dupIn=A.length-new Set(A).size;const shared=A.filter(x=>C.includes(x)).length;
 const r=sbg('river53');const R=ids(r);const refs=[...r.matchAll(/url\\(#([^)]+)\\)|href="#([^"]+)"/g)].map(m=>m[1]||m[2]);const miss=refs.filter(x=>!R.includes(x));
 return JSON.stringify({scenes:Object.keys(CHBG).length,calls:n,bad,dupIn,shared,missRefs:[...new Set(miss)].slice(0,5),installed:Object.keys(SCN31.CFG),err:window.__scn31err||null})})()`));
// 闖關畫面：第 56、53 章每一關的場景都能進
for(const [ch,lvs] of [[56,[0,1,2,3]],[53,[0,1,2]]])for(const lv of lvs){await ev(`hush();setCh(${ch-1});S.level=${lv};S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`);await page.waitForTimeout(1300);
 const r=await ev(`JSON.stringify({scr:S.screen,bg:!!document.querySelector('.rd40sbg')})`);console.log('stage',ch,lv,r);await ev(`hush();go('title')`);await page.waitForTimeout(700)}
console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo\.json/.test(e)).slice(0,5)));await b.close()})();
