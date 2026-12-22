// R3 畫面審查共用（2026-12-22 星光工作室 Starlight Studio）
const L=require('../../../s7/lib.js');const path=require('path');const fs=require('fs');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844},se:{width:375,height:667},land:{width:844,height:390},sel:{width:667,height:375}};
const OUT=path.join(__dirname,'s');
async function start(vpk,{save={},v2={},hero='princess',owned=['full'],lite=false}={}){const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',hero,owned,errs,vp:VP[vpk]||VP.ipad,v2,save:L.save40(hero,Object.assign({chDone:70,ch:69,progs:Array(70).fill(10),wallet:300,sound:true,liteUser:true,lite},save))});
 page.on('pageerror',e=>console.log('PAGEERR',(e.stack||'').slice(0,400)));
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
 const o={b,page,ctx,errs,ev,W,vpk};
 o.setVP=async k=>{o.vpk=k;await page.setViewportSize(VP[k]);await W(250)};
 o.shot=async n=>{await page.screenshot({path:path.join(OUT,n+'_'+o.vpk+'.jpg'),type:'jpeg',quality:78})};
 o.clr=()=>page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 o.audit=(tag)=>page.evaluate(([tag,small])=>{const out=[];const vis=e=>{const c=getComputedStyle(e);if(c.visibility==='hidden'||c.display==='none'||+c.opacity<.05)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1};
   const nm=e=>(e.id?'#'+e.id:'')+'.'+String(e.className.baseVal??e.className).trim().split(/\s+/).slice(0,3).join('.')+'「'+(e.textContent||'').replace(/\s+/g,'').slice(0,10)+'」';
   const scr=e=>{let s=e.parentElement;while(s&&s!==document.body){const c=getComputedStyle(s);if(/auto|scroll/.test(c.overflowX+c.overflowY)&&(s.scrollWidth>s.clientWidth+2||s.scrollHeight>s.clientHeight+2))return true;s=s.parentElement}return false};
   const seen={};
   document.querySelectorAll('button,[role=button],[data-tap],a').forEach(e=>{if(!vis(e))return;const r=e.getBoundingClientRect();const R=[r.left,r.top,r.right,r.bottom].map(Math.round).join(',');
     const s=scr(e);if((r.width<43.5||r.height<43.5))out.push('小鈕 '+nm(e)+' '+Math.round(r.width)+'x'+Math.round(r.height));
     if(r.right>innerWidth+2||r.bottom>innerHeight+2||r.left<-2||r.top<-2){out.push((s?'(可捲)':'')+'超出 '+nm(e)+' '+R);return}
     const x=r.left+r.width/2,y=r.top+r.height/2;const t=document.elementFromPoint(x,y);if(t&&t!==e&&!e.contains(t)&&!t.contains(e))out.push('被蓋 '+nm(e)+' ← '+nm(t)+' '+R)});
   const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){const t=n.data.trim();if(!t)continue;const e=n.parentElement;if(!e||/^(SCRIPT|STYLE|TITLE|DESC|NOSCRIPT)$/i.test(e.tagName)||!vis(e))continue;const rg=document.createRange();rg.selectNodeContents(n);const r=rg.getBoundingClientRect();if(r.width<1||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)continue;
     let fs=parseFloat(getComputedStyle(e).fontSize);const svg=e.ownerSVGElement;if(svg){const m=e.getScreenCTM&&e.getScreenCTM();if(m)fs*=Math.abs(m.d)||1}
     let z=1,p=e;while(p&&p!==document.body){const tr=getComputedStyle(p).transform;if(tr&&tr!=='none'&&!svg){const m=tr.match(/matrix\(([^,]+),([^,]+),([^,]+),([^,]+)/);if(m)z*=Math.hypot(+m[1],+m[2])}p=p.parentElement}
     fs*=z;if(fs<small-.3){const k=t.slice(0,12)+'|'+fs.toFixed(1);if(!seen[k]){seen[k]=1;out.push('小字 '+fs.toFixed(1)+' '+t.slice(0,16)+' @'+nm(e).slice(0,40))}}
     if((r.right>innerWidth+3||r.left<-3)&&!scr(e))out.push('字超出 '+t.slice(0,14)+' '+[r.left,r.right].map(Math.round))}
   return out.slice(0,40).map(x=>tag+' '+x)},[tag,VP[o.vpk].width>=768&&VP[o.vpk].height>=600?16:14]).then(a=>{a.forEach(x=>console.log(o.vpk,x));return a});
 o.done=async()=>{console.log('ERRS',JSON.stringify(errs.filter(e=>!/promo|ERR_TUNNEL|Failed to load/.test(e)).slice(0,8)));await b.close()};
 return o}
module.exports={L,VP,OUT,start};
