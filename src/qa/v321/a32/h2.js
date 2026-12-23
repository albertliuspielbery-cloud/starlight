// R4 第二輪（7.2.1）共用：在 h.js 上面，把 *33 的新台詞當成「已經錄好」，這樣等待時間才會跟錄音後一樣
const fs=require('fs'),path=require('path');
module.exports=async function(opt={}){const D='/home/claude/w/s7_a31/lines/';const KEYS=[];
 fs.readdirSync(D).filter(f=>/33.*\.tsv$/.test(f)&&!/keys/.test(f)).forEach(f=>fs.readFileSync(D+f,'utf8').split('\n').forEach(l=>{const t=(l.split('\t')[1]||'').trim();if(t)KEYS.push(/^[a-z0-9]+\|/.test(t)?t:'z|'+t)}));
 const H=await require('./h.js')(opt);
 await H.page.evaluate(keys=>__ev(`(()=>{const ex=new Set(${JSON.stringify(keys)});const o=VO.idx;VO.idx=new Proxy(o,{get(t,k){const v=t[k];return v||(typeof k==='string'&&(ex.has(k)||ex.has(k.replace(/\\u2060/g,'')))?[0,0,1]:undefined)}})})()`),KEYS);
 H.pt=async(sel,i=0)=>H.page.evaluate(([s,i])=>{const e=document.querySelectorAll(s)[i];if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width,r.height]},[sel,i]);
 // 點下去到畫面有變化要幾毫秒
 H.react=async(x,y,expr)=>{const t=Date.now();await H.page.mouse.click(x,y);while(Date.now()-t<3000){if(await H.ev(expr))return Date.now()-t;await H.W(15)}return -1};

 // 假時鐘：機器很慢時遊戲會變慢動作，改成一格一格推時間，量到的就是在正常平板上的秒數（畫布不真的畫，省時間）
 if(opt.clock){const page=H.page;if(!opt.draw)await page.evaluate(()=>{CanvasRenderingContext2D.prototype.drawImage=function(){}});await page.clock.install();await page.clock.pauseAt(new Date(Date.now()+1500));
  let el=0;const run=async d=>{await page.clock.runFor(d);el+=d};H.W=async ms=>{let r=ms;while(r>0){const d=Math.min(100,r);await run(d);r-=d}};
  H.now=()=>el/1000;H.mark=async()=>{el=0;return H.ev(`window.__r4.log.length=0;window.__r4.t0=performance.now()`)};
  H.until=async(expr,max=20000)=>{let s=0;while(s<max){if(await H.ev(expr))return s/1000;await run(100);s+=100}return -1}}
 return H};
