// 3.2 B32 第一階段：App 裡 ART32 載得到、每個場景／角色／寵物都畫得出來、沒有錯誤、沒有 TTS
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1180,height:820}});
 const r=await page.evaluate(()=>{const A=window.ART32;if(!A)return 'no ART32';const L=A.list();const bad=[];
  L.scenes.forEach(k=>{[[800,450],[390,760],[1180,820]].forEach(([w,h])=>{const s=A.scene(k,w,h);if(!s||s.length<5000||/NaN|undefined/.test(s))bad.push(k+w)})});
  L.friends.forEach(k=>['stand','wave','happy','talk','bend','sit','card','stamp'].forEach(p=>{const s=A.friend(k,p);if(!s||/NaN|undefined/.test(s))bad.push(k+p)}));
  ['sleep','yawn','eat','play','bath','brush',''].forEach(a=>{const s=window.PET66.pose('koala32',a);if(!s||/NaN|undefined/.test(s))bad.push('ko'+a)});
  const ids=[...document.querySelectorAll('[id]')].length;const hk=window.S66&&S66.hook&&S66.hook();
  let ok2='';try{ok2=__ev("[princess(Object.assign({},S.look,{dress:'coat32'})).length,princess(Object.assign({},S.look,{dress:'pj32'})).length,boySVG({dress:'b_coat32'}).length,boySVG({dress:'b_pj32'}).length].join(',')")}catch(e){ok2='ERR '+e}
  return JSON.stringify({n:L.scenes.length+' scenes '+L.friends.length+' friends',bad,hook:hk,hero:ok2,css:!!document.getElementById('a32xcss')})});
 console.log(r);const vd=L.voiceDump?await L.voiceDump(page):null;console.log('voice',vd?JSON.stringify(vd).slice(0,200):'-');
 console.log('errs',errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,6));await b.close()})();
