// 新台詞抽 10 句：有錄音、語音包 200、say() 真的播錄音不走裝置語音（2026-12-05 星光工作室）
const L=require('./lib29');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const vres=[];
 const {page:p}=await L.open(b,{save:L.save55('princess',{sound:true,vo:true,music:false})});
 p.on('response',r=>{if(/\/voice\//.test(r.url()))vres.push([r.url().split('/voice/')[1],r.status()])});
 await p.evaluate(()=>{window.__tts=0;try{speechSynthesis.speak=function(){window.__tts++}}catch(e){}});
 await p.waitForFunction(()=>__ev('!!(VO.idx&&VO.files&&VO.got>=VO.files.length)'),null,{timeout:200000}).catch(()=>console.log('packs not all loaded'));
 const all=[];for(const f of ['W29','GA29','GB29','GC29','H29'])fs.readFileSync(__dirname+'/../../../lines/'+f+'.tsv','utf8').split('\n').filter(x=>x.includes('\t')).forEach(x=>{const [i,t]=x.split('\t');if(!/^e0\|/.test(t))all.push([i,t])});
 const pick=[];const by={};all.forEach(x=>{const k=x[0].split('_')[0];(by[k]=by[k]||[]).push(x)});
 for(const k of Object.keys(by)){const a=by[k];pick.push(a[0]);if(a.length>2)pick.push(a[Math.floor(a.length/2)])}
 while(pick.length<10)pick.push(all[Math.floor(Math.random()*all.length)]);
 await L.ev(p,`(()=>{window.__vp=[];const _v=voPlay;voPlay=function(b){window.__vp.push(b&&b.__k);return _v.apply(this,arguments)}})()`);
 const out=[];
 for(const [id,t] of pick.slice(0,10)){
  const r=await p.evaluate(t=>__ev(`(()=>{const t=${JSON.stringify(t)};const rs=voResolve(voiceT(heroT(t)));const ks=rs.filter(g=>typeof g==='string');const pk=ks.map(k=>VO.idx[k]?VO.files[VO.idx[k][0]]:null);return {ks,tts:rs.filter(g=>typeof g!=='string').length,pk}})()`),t);
  await L.ev(p,`(()=>{window.__vp=[];try{hush()}catch(e){}say([${JSON.stringify(t)}])})()`);await p.waitForTimeout(2500);
  const played=await p.evaluate(()=>window.__vp.slice());
  const st=r.pk.map(f=>{const m=vres.filter(v=>v[0]===f);return m.length?m[m.length-1][1]:'no-req'});
  out.push({id,t:t.slice(0,18),keys:r.ks.length,ttsParts:r.tts,pack:r.pk.join(','),status:st.join(','),played:played.length});
  console.log(JSON.stringify(out[out.length-1]))}
 console.log('speechSynthesis',await p.evaluate(()=>window.__tts),'voice responses',vres.length,'non200',JSON.stringify(vres.filter(v=>v[1]!==200)),'errs',JSON.stringify(L.fe(p.errs).slice(0,5)));
 await b.close()})();
