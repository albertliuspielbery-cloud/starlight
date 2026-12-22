// 存檔變多大：第十二季新收集品全拿到（旅行小章 70、動物貼紙、太空石頭、舞步卡、牙醫貼紙）V2 多幾 KB；相簿 40 張舊照片，旅行拍照拍幾趟會擠掉幾張
const X=require('./lib.js');
(async()=>{const b=await X.L.chromium.launch();const ph=[];for(let k=0;k<40;k++)ph.push({t:1000+k,k:'lion',q:'q'+k,d:'data:image/jpeg;base64,'+'A'.repeat(15000)});
 const c=await X.ctx(b,{ls:X.base({pp4:X.save({progs:Array(70).fill(10),ch:69,chDone:70}),pp4photo8:JSON.stringify(ph)})});const g=await X.boot(c,'32');await g.W(3000);const {ev,W}=g;
 await ev(`S.from='park';go('photo8')`);await W(1500);await ev(`document.querySelector('.cam32card').click()`);await W(1500);
 const sz=()=>ev(`JSON.stringify({v2:Math.round(JSON.stringify(V2).length/1024),keep:Math.round(JSON.stringify(V2.keep29||{}).length/1024),all:Math.round(Object.keys(localStorage).reduce((t,k)=>t+(window.__rawLS.get(k)||'').length,0)/1024)})`);
 console.log('開始 KB',await sz());console.log('cam32 有什麼',await ev(`Object.keys(window.__cam32||{}).join()`));
 // 真的走一趟
 const S1=`(()=>{const ok=document.querySelector('.cm32deco .cmok');if(ok){if(!ok.disabled)ok.click();return}const G=__cam32.G();if(!G||!G.q||G.busy)return;if(G.q!=='all'){const d=G.dbg,t=d.targets();if(!t.length)return;const x=t.reduce((a,j)=>a+G.F[j].x,0)/t.length;d.goTo(x,G.F[t[0]].y-(G.q==='peek'?125:110));if(d.look(d.frame()).q!==true)return}document.querySelector('#cmshut').click()})()`;
 await ev(`document.querySelector('.cm32st.op').click()`);
 for(let r=0;r<5;r++){const t0=Date.now();while(Date.now()-t0<80000){if(await ev(`!!document.querySelector('.cm32end')`))break;await ev(S1).catch(()=>{});await W(450)}
  console.log('第',r+1,'趟後相簿',await ev(`(()=>{const a=__PH8.albumGet();return JSON.stringify({全部:a.length,動物園:a.filter(x=>!/^c32_/.test(x.k)).length,旅行:a.filter(x=>/^c32_/.test(x.k)).length,旅行一張KB:Math.round(((a.filter(x=>/^c32_/.test(x.k))[0]||{d:''}).d.length)/1024)})})()`),'KB',await sz(),Math.round((Date.now()-t0)/1000)+'秒');if(r<4){await ev(`document.querySelector('#cmagain').click()`).catch(()=>{});await W(2500)}}
 const one=await ev(`(()=>{const k=(V2.keep29||{}).cam32||{};const f=Object.values(k)[0];return f?JSON.stringify(f).length:0})()`);console.log('一個旅行小章',one,'字；70 個約',Math.round(one*70/1024),'KB');
 console.log('ERR',X.clean(g.errs).slice(0,6));await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
