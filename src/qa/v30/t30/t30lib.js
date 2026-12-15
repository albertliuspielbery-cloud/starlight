// T30 整合測試共用（2026-12-08 星光工作室 Starlight Studio）
const L=require('../../s7/lib.js');if(process.env.APPURL)L.URL.app=process.env.APPURL;const fs=require('fs');
const OUT=__dirname+'/shots/';fs.mkdirSync(OUT,{recursive:true});
const VPS={ipad:{width:1180,height:820},ph:{width:390,height:844},se:{width:375,height:667},land:{width:844,height:390},ph440:{width:440,height:956}};
// 攔裝置語音：speechSynthesis.speak 一律記下來，不真的念
const TTSHOOK=`(()=>{window.__TTS=[];try{const SP=SpeechSynthesis.prototype;const o=SP.speak;SP.speak=function(u){window.__TTS.push(String(u&&u.text));try{setTimeout(()=>{try{u.onend&&u.onend(new Event('end'))}catch(e){}},10)}catch(e){}}}catch(e){}})()`;
async function open(b,{hero='princess',vp='ipad',save,v2={},sound=false}={}){
 const errs=[];const sv=save||L.save40(hero,{chDone:60,ch:59,progs:Array(60).fill(10)});if(sound)Object.assign(sv,{sound:true,vo:true});
 const ctxP=b.newContext;
 const r=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:sv,v2,vp:VPS[vp]||vp});
 r.page.on('pageerror',e=>errs.push('STACK '+String(e.stack||'').split('\n').slice(0,4).join(' < ').slice(0,400)));
 await r.page.addInitScript(TTSHOOK);await r.page.evaluate(TTSHOOK);
 const page=r.page;const ev=s=>page.evaluate(s=>__ev(s),s);
 await ev(`(()=>{if(window.__soW)return;window.__soW=1;const _so=speakOne;speakOne=function(p){try{window.__TTS.push('speakOne:'+String(typeof p==='object'?(p.zh||p.en):p).slice(0,40)+' @'+S.screen)}catch(e){}return _so.apply(this,arguments)}})()`).catch(e=>errs.push('hook '+e.message));const W=ms=>page.waitForTimeout(ms);
 const tag=(hero==='prince'?'_b':'')+(vp!=='ipad'?'_'+(typeof vp==='string'?vp:vp.width):'');
 const shot=async(n,o={})=>{await page.screenshot(Object.assign({path:OUT+n+tag+'.jpg',type:'jpeg',quality:72},o));return OUT+n+tag+'.jpg'};
 const kill=()=>page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 // 版面檢查：可點的東西跑出畫面、太小；文字被切掉（overflow hidden 而且內容比框大）
 const audit=()=>page.evaluate(()=>{const W=innerWidth,H=innerHeight;const out=[];const vis=e=>{const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none'||+s.opacity===0)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
  document.querySelectorAll('button,.btn,[onclick],.qcard,.tile').forEach(e=>{if(!vis(e)||e.closest('svg'))return;const r=e.getBoundingClientRect();if(r.right>W+2||r.bottom>H+2||r.left<-2||r.top<-2){const sc=e.closest('[class]');let p=e.parentElement,scroll=false;while(p){const s=getComputedStyle(p);if(/auto|scroll/.test(s.overflowY+s.overflowX)&&p.scrollHeight>p.clientHeight+2){scroll=true;break}p=p.parentElement}if(!scroll)out.push('OUT '+(e.id||e.className||e.tagName)+' '+(e.textContent||'').trim().slice(0,12)+' ['+[r.left,r.top,r.width,r.height].map(Math.round)+']')}
   if(W<700&&(r.width<40||r.height<40)&&!e.closest('.qdots'))out.push('SMALL '+(e.id||String(e.className).slice(0,20))+' '+Math.round(r.width)+'x'+Math.round(r.height))});
  document.querySelectorAll('#screen *, .overlay *').forEach(e=>{if(e.closest('svg')||!e.childNodes.length)return;const t=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!t||!vis(e))return;const s=getComputedStyle(e);
   if((s.overflow==='hidden'||s.overflowX==='hidden'||s.textOverflow==='ellipsis')&&(e.scrollWidth>e.clientWidth+3||e.scrollHeight>e.clientHeight+3))out.push('CLIP '+(e.className||e.tagName)+' '+e.textContent.trim().slice(0,16));
   const r=e.getBoundingClientRect();if(r.right>W+4||r.left<-4)out.push('XOUT '+(String(e.className)||e.tagName)+' '+e.textContent.trim().slice(0,14));
   const fs=parseFloat(s.fontSize);if(fs<(W<700?13.5:15.5)&&!e.closest('.par,.parent,#parent,.pz,.about'))out.push('FONT '+fs+' '+(String(e.className)||e.tagName).slice(0,20)+' '+e.textContent.trim().slice(0,10))});
  return [...new Set(out)].slice(0,12)});
 const tts=()=>page.evaluate(()=>window.__TTS||[]);
 return {page,ctx:page.context(),errs,ev,W,shot,kill,audit,tts}}
const clean=errs=>errs.filter(e=>!/promo\.json|Failed to load resource|favicon/.test(e));
module.exports={L,open,OUT,VPS,clean};
