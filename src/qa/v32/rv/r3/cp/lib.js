// 包一層：存檔固定 liteUser、每次截圖順便量按鈕和字（R3）
const L=require('../../../../s7/lib.js');const path=require('path');
const small=page=>{const v=page.viewportSize();return v.width>=768&&v.height>=600?16:14};
async function audit(page,tag){return page.evaluate(([tag,small])=>{const out=[];const vis=e=>{let p=e,o=1;while(p&&p!==document.documentElement){const c=getComputedStyle(p);if(c.visibility==='hidden'||c.display==='none')return false;o*=+c.opacity;p=p.parentElement}if(o<.05)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1};
   const nm=e=>(e.id?'#'+e.id:'')+'.'+String((e.className&&e.className.baseVal)??e.className).trim().split(/\s+/).slice(0,3).join('.')+'「'+(e.textContent||'').replace(/\s+/g,'').slice(0,10)+'」';
   const scr=e=>{let s=e.parentElement;while(s&&s!==document.body){const c=getComputedStyle(s);if(/auto|scroll/.test(c.overflowX+c.overflowY)&&(s.scrollWidth>s.clientWidth+2||s.scrollHeight>s.clientHeight+2))return true;s=s.parentElement}return false};
   const ov=[...document.querySelectorAll('.overlay')].filter(vis).pop();const seen={};
   document.querySelectorAll('button,[role=button]').forEach(e=>{if(!vis(e)||(ov&&!ov.contains(e)&&getComputedStyle(ov).position==='fixed'))return;const r=e.getBoundingClientRect();const R=[r.left,r.top,r.right,r.bottom].map(Math.round).join(',');if(/wallet/.test(e.id))return;
     const s=scr(e);if((r.width<43.5||r.height<43.5))out.push('小鈕 '+nm(e)+' '+Math.round(r.width)+'x'+Math.round(r.height));
     if(r.right>innerWidth+2||r.bottom>innerHeight+2||r.left<-2||r.top<-2){out.push((s?'(可捲)':'')+'超出 '+nm(e)+' '+R);return}
     const x=r.left+r.width/2,y=r.top+r.height/2;const t=document.elementFromPoint(x,y);if(t&&t!==e&&!e.contains(t)&&!t.contains(e))out.push('被蓋 '+nm(e)+' ← '+nm(t)+' '+R)});
   const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){const t=n.data.trim();if(!t)continue;const e=n.parentElement;if(!e||/^(SCRIPT|STYLE|TITLE|DESC|NOSCRIPT)$/i.test(e.tagName)||!vis(e))continue;const rg=document.createRange();rg.selectNodeContents(n);const r=rg.getBoundingClientRect();if(r.width<1||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)continue;
     let fs=parseFloat(getComputedStyle(e).fontSize);const svg=e.ownerSVGElement;if(svg){const m=e.getScreenCTM&&e.getScreenCTM();if(m)fs*=Math.abs(m.d)||1}
     if(fs<small-.3){const k=t.slice(0,12)+'|'+fs.toFixed(1);if(!seen[k]){seen[k]=1;out.push('小字 '+fs.toFixed(1)+' '+t.slice(0,16)+' @'+nm(e).slice(0,40))}}
     if((r.right>innerWidth+3||r.left<-3)&&!scr(e))out.push('字超出 '+t.slice(0,14)+' '+[r.left,r.right].map(Math.round))}
   return out.slice(0,25).map(x=>'  ['+tag+'] '+x)},[tag,small(page)]).catch(e=>['audit fail '+e.message.slice(0,80)])}
module.exports=Object.assign({},L,{save40:(h,e)=>L.save40(h,Object.assign({liteUser:true,lite:false},e||{})),
 open:async(b,o)=>{if(process.env.R3VP){const [w,h]=process.env.R3VP.split('x').map(Number);o.vp={width:w,height:h}}const r=await L.open(b,o);const s=r.page.screenshot.bind(r.page);r.page.screenshot=async p=>{if(process.env.R3VP&&p.path)p.path=p.path.replace(/\.jpg$/,'_'+process.env.R3VP+'.jpg');const x=await s(p);const a=await audit(r.page,path.basename(p.path||'?').replace('.jpg',''));a.forEach(z=>console.log(z));return x};return r}});
