// 真的升級：同一個來源先開 3.1（7.1.0）玩出東西 → 關掉 → 開 3.2 → 比對；再重開一次
const X=require('./lib.js');const fs=require('fs');
const SNAP=`(async()=>{const o={};o.ver=APP_VERSION;o.ch=S.ch;o.done=S.chDone;o.wallet=S.wallet;o.progs=S.progs.slice(0,70);o.owned=S.owned.slice().sort();o.roomOwned=(S.roomOwned||[]).slice().sort();o.look=Object.assign({},S.look);o.room=Object.assign({},S.room);
 o.colors=Object.keys(S.colors||{});o.colorDone=Object.keys(S.colorDone||{});o.v2=JSON.parse(JSON.stringify(V2));const P=paintGet();o.paint=Object.keys(P).map(i=>[i,(PICS[i]||{}).n,((PICS[i]||{}).alb31p||(PICS[i]||{}).dino31||(PICS[i]||{}).col25||''),String(P[i]).length]);
 o.colorsN=o.colors.map(i=>[i,(PICS[i]||{}).n]);const a=await ADB.all();o.album=a.map(r=>[r.id,r.pic,r.name,r.blob&&r.blob.size]);o.photo=window.__PH8?__PH8.albumGet().length:-1;o.npics=PICS.length;return JSON.stringify(o)})()`;
(async()=>{const b=await X.L.chromium.launch();const c=await X.ctx(b,{ls:X.base({pp4:X.save({progs:Array(62).fill(10).concat([4,0,0]),ch:62,chDone:62,wallet:3123}),
  pp4v2:X.v2({g25:{visit:{ch:60,round:1,day:'',cur:null},box:[],got:{},fresh:{}},big31:{n:9,d:'',m:0}})})});
 let g=await X.boot(c,'31');await g.W(3500);
 // 在 3.1 做東西
 console.log('3.1',await g.ev(`APP_VERSION+' ch='+S.ch+' done='+S.chDone+' pics='+PICS.length`));
 const made=await g.ev(`(async()=>{['alb31_fest','alb31_home','alb31_pet'].forEach(k=>BIG31.own(k));
  try{const P=__P23.st();P.fm=P.fm||{};(__P23.DORD||[]).forEach(k=>{P.fm[k]=P.fm[k]||{n:1}})}catch(e){}
  const want=PICS.map((p,i)=>[i,p]).filter(([i,p])=>p&&(p.alb31p||p.dino31||p.col25==='col31_63'||p.col25==='col25_1'||i===3||i===40));
  const pg=paintGet();const out=[];for(const [i,p] of want){const cv=document.createElement('canvas');cv.width=cv.height=600;const x=cv.getContext('2d');x.font='60px sans-serif';x.fillStyle='#E02060';x.fillText('畫在：',40,260);x.fillText(p.n,40,340);pg[i]=cv.toDataURL('image/png');S.colors[i]={0:'#FF9FC0',1:'#7FC8FF',2:'#FFE27A'};S.colorDone[i]=1;out.push([i,p.n])}
  paintSave();save();
  for(let k=0;k<6;k++){const cv=document.createElement('canvas');cv.width=cv.height=300;const x=cv.getContext('2d');x.fillStyle=['#f88','#8f8','#88f','#ff8','#8ff','#f8f'][k];x.fillRect(0,0,300,300);await new Promise(r=>cv.toBlob(async bl=>{try{await ADB.add({id:1000+k,pic:3+k,name:'畫'+k,blob:bl})}catch(e){try{albumAdd(3+k,cv)}catch(_){}}r()}))}
  const ph=[];for(let k=0;k<40;k++)ph.push({t:Date.now()+k,k:'lion',q:'q'+k,d:'data:image/jpeg;base64,'+'A'.repeat(12000)});__rawLS.set('pp4photo8',JSON.stringify(ph));save2();return JSON.stringify(out)})()`);
 fs.writeFileSync('/tmp/r2/made.json',made);console.log('3.1 塗了',JSON.parse(made).length,'張');
 await g.ev(`V2.c47cat='alb31';save2();hush();go('coloring')`);await g.W(3000);await g.shot('upg_31_col');
 await g.ev(`V2.c47cat='animal';save2();hush();go('coloring')`);await g.W(2500);
 // 房間、衣服
 await g.ev(`['camel9','kiwi30'].forEach(k=>{});S.room=Object.assign(S.room||{},{});go('title')`);await g.W(1500);
 const s31=JSON.parse(await g.page.evaluate(s=>__ev(s),SNAP));fs.writeFileSync('/tmp/r2/s31.json',JSON.stringify(s31));console.log('3.1 err',X.clean(g.errs).slice(0,4));await g.page.close();
 const diff=(a,z,nm)=>{const o=[];for(const k of ['ch','done','wallet','photo'])if(a[k]!==z[k])o.push(k+':'+a[k]+'→'+z[k]);if(JSON.stringify(a.progs.slice(0,65))!==JSON.stringify(z.progs.slice(0,65)))o.push('progs '+z.progs);
  const ms=a.owned.filter(x=>!z.owned.includes(x)),pl=z.owned.filter(x=>!a.owned.includes(x));if(ms.length||pl.length)o.push('owned 少'+ms+' 多'+pl);const rm=a.roomOwned.filter(x=>!z.roomOwned.includes(x));if(rm.length)o.push('room 少'+rm);
  for(const k in a.look)if(a.look[k]!==z.look[k])o.push('look.'+k+':'+a.look[k]+'→'+z.look[k]);for(const k in a.room)if(a.room[k]!==z.room[k])o.push('room.'+k);
  for(const k in a.v2)if(JSON.stringify(a.v2[k])!==JSON.stringify(z.v2[k]))o.push('V2.'+k+':'+JSON.stringify(a.v2[k]).slice(0,140)+' → '+(JSON.stringify(z.v2[k])||'沒了').slice(0,140));
  if(a.album.length!==z.album.length)o.push('album '+a.album.length+'→'+z.album.length);
  const zp=Object.fromEntries(z.paint.map(x=>[x[0],x]));const mv=a.paint.filter(x=>!zp[x[0]]||zp[x[0]][1]!==x[1]);if(mv.length)o.push('畫對錯張 '+mv.length+'/'+a.paint.length+'：'+mv.slice(0,30).map(x=>`#${x[0]}「${x[1]}」→「${(zp[x[0]]||[])[1]}」`).join('、'));console.log('== '+nm+'\n  '+(o.join('\n  ')||'沒有差別'))};
 g=await X.boot(c,'32');await g.W(4000);let s32=JSON.parse(await g.page.evaluate(s=>__ev(s),SNAP));fs.writeFileSync('/tmp/r2/s32.json',JSON.stringify(s32));console.log('3.2',s32.ver,'ch',s32.ch,'pics',s32.npics);diff(s31,s32,'3.1 → 3.2 第一次開');console.log('3.2 err',X.clean(g.errs).slice(0,6));
 await g.shot('upg_32_title');await g.ev(`V2.c47cat='alb31';save2();hush();go('coloring')`);await g.W(3500);await g.shot('upg_32_col');
 // 打開其中一張
 const i1=JSON.parse(made).find(x=>/./.test(x[1])&&x[0]>s31.npics-30)[0];await g.ev(`colorPic(${i1})`);await g.W(2500);await g.shot('upg_32_pic'+i1);
 await g.ev(`hush();go('title')`);await g.W(800);await g.page.close();
 g=await X.boot(c,'32');await g.W(4000);const s3=JSON.parse(await g.page.evaluate(s=>__ev(s),SNAP));diff(s32,s3,'3.2 重開');await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
