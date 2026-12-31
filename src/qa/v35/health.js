// 新舊版啟動後比一比：有沒有哪個模組默默關掉（畫面、對外名稱、關節、訊息）
// 用法：node health.js [舊版網址] [新版網址]
const {chromium}=require('playwright');
const OLD=process.argv[2]||'http://127.0.0.1:8992/index.html',NEW=process.argv[3]||'http://127.0.0.1:8982/index.html';
const look=async(b,url,hero)=>{const c=await b.newContext({viewport:{width:402,height:874}});const p=await c.newPage();const L=[];
 p.on('console',m=>{const t=m.text();if(!/AudioContext|notts/.test(t))L.push(t.slice(0,200))});p.on('pageerror',e=>L.push('ERR '+String(e).slice(0,300)));
 await p.addInitScript(h=>{try{localStorage.setItem('starlight_hero',h)}catch(e){}},hero);
 await p.goto(url);await p.waitForTimeout(4500);
 const r=await p.evaluate(h=>window.__ev(`(()=>{try{window.HERO='${h}'}catch(e){}const o={scr:Object.keys(SCREENS).sort(),win:Object.keys(window).filter(k=>!/^\\d+$/.test(k)).sort(),fl:{}};
  for(const k of Object.keys(window))try{const v=window[k];if(v&&typeof v==='object'&&('ok' in v))o.fl[k+'.ok']=v.ok}catch(e){}
  try{for(const k of Object.keys(RIG))o.fl['RIG.'+k]=typeof RIG[k]}catch(e){}return o})()`),hero);
 await c.close();return {r,L}};
(async()=>{const b=await chromium.launch();for(const h of ['princess','prince']){const A=await look(b,OLD,h),B=await look(b,NEW,h);
 const d=(x,y)=>x.filter(k=>!y.includes(k));
 console.log(h,'畫面少了：',d(A.r.scr,B.r.scr).join(' ')||'沒有','｜多了：',d(B.r.scr,A.r.scr).join(' ')||'沒有');
 console.log('  名稱少了：',d(A.r.win,B.r.win).join(' ')||'沒有','｜多了：',d(B.r.win,A.r.win).join(' ')||'沒有');
 console.log('  開關不同：',[...new Set([...Object.keys(A.r.fl),...Object.keys(B.r.fl)])].filter(k=>A.r.fl[k]!==B.r.fl[k]).map(k=>k+' '+A.r.fl[k]+'→'+B.r.fl[k]).join('；')||'沒有');
 console.log('  訊息多了：',d(B.L,A.L).join(' | ')||'沒有')}
 await b.close()})()
