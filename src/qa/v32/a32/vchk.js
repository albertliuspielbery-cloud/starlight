// 語音檢查共用（A32 2026-12-22）：VOICE=1 時用。沒錄音的句子要在 lines/*_keys.tsv；_keys 沒有的家族（B32 的 H32_home…）看 lines/*.tsv 原文
const fs=require('fs');const L=require('../../s7/lib.js');const DIR='../../../lines/';
const KEYS=[],TXT=new Set();for(const f of fs.readdirSync(DIR).filter(f=>/\.tsv$/.test(f)))fs.readFileSync(DIR+f,'utf8').split('\n').forEach(l=>{const c=l.split('\t');if(!c[1])return;if(/_keys\.tsv$/.test(f))KEYS.push(c[1]);else TXT.add(c[1].trim())});
module.exports=async(page,tag)=>{if(process.env.VOICE!=='1'){console.log('語音：沒開 VOICE=1，這次沒有檢查');return}
 const D=await L.voiceDump(page);const res=await page.evaluate(([keys,said])=>__ev(`(()=>{const ex=new Set(${JSON.stringify(keys)});const o=VO.idx;VO.idx=new Proxy(o,{get(t,k){return t[k]||(typeof k==='string'&&ex.has(k)?[0]:undefined)}});const out=[];
 try{${JSON.stringify(said)}.forEach(s=>{if(s.ok)return;let t=s.t.replace(/\\(slow\\d\\)$/,'');let ok;
  if(/^EN:/.test(t))ok=false;else if(s.who==='prince'||s.who==='dragon')ok=voSents(t).every(x=>ex.has('pz|'+x.trim())||ex.has('dz|'+x.trim()));else{const u=voiceT(heroT(t));ok=ex.has('z|'+u)||ex.has('z|'+voCk(u))||voSents(u).every(x=>voResolve(x).every(g=>typeof g==='string'))}
  out.push([ok,s.t])})}finally{VO.idx=o}return out})()`),[KEYS,D.said]);
 const miss=[...new Set(res.filter(x=>!x[0]&&!TXT.has(x[1].trim())).map(x=>x[1]))],todo=new Set(res.filter(x=>x[0]||TXT.has(x[1].trim())).map(x=>x[1]));
 console.log('語音',tag||'','記到',D.said.length,'句，已有錄音',D.said.filter(s=>s.ok).length,'，待錄',todo.size,'，沒有台詞',miss.length,miss.slice(0,12).join('｜'))};
