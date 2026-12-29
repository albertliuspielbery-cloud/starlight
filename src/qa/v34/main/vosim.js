// 錄音前先確認：新台詞錄好以後，遊戲真的找得到（把新句子的錄音鍵暫時指到一段舊錄音，看有沒有退回裝置語音）。REAL=1 不塞假的（錄完以後用）
const L=require('/home/claude/w/s7/qa/s7/lib.js'),fs=require('fs');const F=['W36_wish','C36_cast','M36_maze','I36_icloud'];const T=[];for(const f of F)for(const l of fs.readFileSync('/home/claude/w/s7/lines/'+f+'.tsv','utf8').split('\n')){if(!l.trim())continue;const [id,t]=l.split('\t');T.push([id,t])}
(async()=>{const b=await L.chromium.launch();for(const hero of ['princess','prince']){const errs=[];const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,voice:true,save:L.save40(hero,{chDone:75,ch:74,progs:Array(75).fill(10),name:''})});await page.waitForTimeout(2500);const ev=s=>page.evaluate(s=>__ev(s),s);
 const keys=T.map(([id,t])=>/^(e0|e1|pz|dz|p)\|/.test(t)?t:'z|'+t);
 console.log('==',hero,'索引',await ev('!!VO.idx'),'原本就有',await ev(`${JSON.stringify(keys)}.filter(k=>VO.idx[k]).length`),'/',keys.length);
 if(!process.env.REAL)await ev(`(()=>{const e=VO.idx['z|喀啦先生'];${JSON.stringify(keys)}.forEach(k=>{VO.idx[k]=e})})()`);
 await ev(`(()=>{window.__pl=[];voPlay=async b=>{window.__pl.push(b&&b.__k);return true};window.__S0=S.vo;S.vo=true;S.sound=true})()`);
 const bad=[];for(const [id,t] of T){let a;if(t.startsWith('e0|'))a=`[{en:${JSON.stringify(t.slice(3))}}]`;else if(t.startsWith('pz|'))continue;else a=JSON.stringify([hero==='prince'?t.replace(/公主/g,'公\u2060主'):t]);
  const r=await ev(`(async()=>{const n0=(window.__V&&__V.tts||[]).length;window.__pl.length=0;await Promise.race([say(${a}),new Promise(r=>setTimeout(r,4000))]);return JSON.stringify([(window.__V&&__V.tts||[]).length-n0,window.__pl.length])})()`);const [n,pl]=JSON.parse(r);if(n||!pl)bad.push(id+' tts='+n+' 播='+pl)}
 const ex=[['王子來找你（公主版）',`['王子說：我來找你玩了！你在做什麼？']`],['塗色圖名',`PICS.map(p=>p&&p.n).filter(n=>/米亞的小車車|里歐看月亮|露比跑第一|五個好朋友|主畫畫$|子數星星/.test(n||''))`]];
 for(const [n,a] of ex){const r=await ev(`(async()=>{const o=[];for(const t of ${a}){const n0=(window.__V&&__V.tts||[]).length;window.__pl.length=0;await Promise.race([say([t]),new Promise(r=>setTimeout(r,4000))]);o.push(t+' tts='+((window.__V&&__V.tts||[]).length-n0)+' 播='+window.__pl.length)}return o.join('、')})()`);console.log(' ',n,r)}
 console.log('  找不到錄音的',bad.length,bad.slice(0,12).join('；'),'錯誤',errs.filter(e=>!/promo/.test(e)).slice(0,3).join('|')||'沒有');await page.close()}await b.close()})().catch(e=>console.log('ERR',e.stack))
