// 第二層介面巡檢：每個畫面把不同種類的按鈕各點一次，拍下變化。node aud3.js K=... VP=ph|ip  星光工作室 Starlight Studio
const L=require('../../s7/lib.js');const fs=require('fs');const VPN=process.env.VP||'ph';const OUT=__dirname+'/aud2/'+VPN+'_';const crypto=require('crypto');
const VP={ph:{width:402,height:874},ip:{width:1180,height:820}}[VPN];
(async()=>{const b=await L.chromium.launch();const errs=[];const log=[];const seen=new Set();
 const {ctx,page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:VP,save:L.save40('princess',{chDone:75,ch:74,progs:Array(75).fill(10),wallet:300,liteUser:true,lite:false}),v2:{gateTour:1,big31:30,festAutoOff:true}});
 if(VPN==='ph'){const s=await ctx.newCDPSession(page);await s.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:62,topMax:62,bottom:34,bottomMax:34}})}
 const ev=x=>page.evaluate(x=>{try{return __ev(x)}catch(e){return 'ERR '+e.message}},x),w=t=>page.waitForTimeout(t);
 const clr=()=>page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());[...document.querySelectorAll('button')].filter(x=>x.textContent.trim()==='跳過'&&!x.closest('#screen')).forEach(x=>x.click())});
 const shot=async n=>{const buf=await page.screenshot({type:'jpeg',quality:55});const h=crypto.createHash('md5').update(buf).digest('hex');if(seen.has(h))return false;seen.add(h);fs.writeFileSync(OUT+n+'.jpg',buf);return true};
 await w(700);await clr();
 const list=(process.env.K||'').split(',').filter(Boolean);
 for(const k of list){try{
  const open=async()=>{await clr();await ev(`(()=>{going=false;S.pmode=null;S.from='park';show('${k}')})()`);await w(1100);await clr();await w(150)};
  await open();
  const sigs=await page.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>18&&r.height>18&&r.top<innerHeight-6&&r.bottom>6&&r.left<innerWidth-6&&r.right>6};
   const m=new Map();[...document.querySelectorAll('#screen button,#screen [onclick],#screen [role=button],#bar button,#bar [onclick],.ub button,#hud button')].filter(vis).forEach(e=>{const t=(e.innerText||e.getAttribute('aria-label')||'').replace(/\s+/g,'').slice(0,10);const c=String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className).split(' ').filter(x=>!/^(sel|on|new|act)$/.test(x)).slice(0,2).join('.');const key=c||('#'+e.id);if(/^ibtn|^ub22/.test(key)||/^(回|返回|回遊樂園|換裝間)/.test(t)&&/btn2/.test(key)&&t!=='佈置房間')return;if(!m.has(key))m.set(key,[]);if(m.get(key).length<2)m.get(key).push(t)});
   return [...m].slice(0,14)});
  log.push('## '+k+' '+JSON.stringify(sigs));let n=0;
  for(const [key,ts] of sigs){for(let j=0;j<(sigs.length<=4?ts.length:1);j++){await open();
    const ok=await page.evaluate(([key,j])=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>18&&r.height>18&&r.top<innerHeight-6&&r.bottom>6};const sg=e=>{const c=String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className).split(' ').filter(x=>!/^(sel|on|new|act)$/.test(x)).slice(0,2).join('.');return c||('#'+e.id)};
      const L=[...document.querySelectorAll('#screen button,#screen [onclick],#screen [role=button],#bar button,#bar [onclick],.ub button,#hud button')].filter(vis).filter(e=>sg(e)===key);const e=L[j]||L[0];if(!e)return false;e.click?e.click():e.dispatchEvent(new MouseEvent('click',{bubbles:true}));return true},[key,j]);
    if(!ok)continue;await w(1700);const sc=await ev('S.screen');const nm=k+'_'+(n++);if(await shot(nm))log.push('  '+nm+' <- '+key+' '+ts[j]+' -> '+sc)}}
  fs.writeFileSync(OUT+'log_'+(process.env.T||'a')+'.txt',log.join('\n'))}catch(e){log.push(k+' ERR '+e.message.slice(0,140))}}
 log.push('ERRS '+JSON.stringify(errs.filter(e=>!/promo|ERR_|Failed to load/.test(e)).slice(0,8)));fs.writeFileSync(OUT+'log_'+(process.env.T||'a')+'.txt',log.join('\n'));await b.close()})().catch(e=>{fs.writeFileSync(OUT+'FAIL.txt',String(e.stack));process.exit(1)});
