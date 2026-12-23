// 給家長聽的試聽檔：三種搭配，各約 15 秒（兩位樂手 → 四位都上 → 加星星燈的旋律 → 收尾），跟遊戲用同一套合成函式和音量
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:70,progs:Array(70).fill(10),sound:true})});
 await page.evaluate(()=>__ev("S.music=false"));await page.waitForTimeout(2500);
 const out=await page.evaluate(async()=>{__ev("S.sound=true;S.music=false");const B=BAND33,T=B._t,R=[];
  const C=[{md:'day',m:[['deer',1],['kitten',1],['bear',0],['bunny',1]],bars:[2,2,3]},{md:'night',m:[['blackbear',0],['mouse',1],['frog',0],['squirrel',0]],bars:[2,2,2]},{md:'rainbow',m:[['deer',2],['hedgehog',2],['bear',1],['leopardcat',1]],bars:[2,3,3]}];
  const mel=[[0,2],[4,4],[6,3],[8,2],[12,4],[16,3],[20,2],[22,1],[24,0],[28,2],[32,4],[36,5],[38,4],[40,3],[44,2]];
  for(const c of C){T.md(c.md);const spb=60/B.MOOD[c.md].bpm/4,[a,b2,d]=c.bars,all=(a+b2+d)*16;const oc=new OfflineAudioContext(1,Math.ceil(44100*(all*spb+2.2)),44100);oc.__offline=1;B.A.off=oc;B.A.bus=null;
   for(let k=0;k<all;k++)c.m.forEach(([id,p],i)=>{if(i<2||k>=a*16)T.playStep(id,p,k,.05+k*spb,1,0)});
   mel.forEach(([s,n])=>{if(s<d*16)T.starNote(n,.05+((a+b2)*16+s)*spb,1)});T.endChord(.05+all*spb);
   const buf=await oc.startRendering();B.A.off=null;B.A.bus=null;const f=buf.getChannelData(0);const u=new Uint8Array(f.buffer);let s='';for(let i=0;i<u.length;i+=8190)s+=btoa(String.fromCharCode.apply(null,u.subarray(i,i+8190)));R.push({md:c.md,s,n:f.length,seg:[0,a*16*spb,(a+b2)*16*spb,all*spb]})}
  return R});
 fs.mkdirSync('/tmp/bdwav2',{recursive:true});fs.writeFileSync('/tmp/bdwav2/meta.json',JSON.stringify(out.map((o,i)=>{const parts=o.s.match(/.{1,10920}/g);fs.writeFileSync(`/tmp/bdwav2/${i}.f32`,Buffer.concat(parts.map(p=>Buffer.from(p,'base64'))));return {md:o.md,n:o.n,seg:o.seg}})));await b.close()})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
