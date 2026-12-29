// R1 審查共用（2026-12-29 星光工作室）：同一個來源可以換 7.1.0／7.3.2／7.4.0（真的更新）、假日期、假購買、假 iCloud
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const R2=require('../../v31/a31/r2lib.js');const CL=require('../a34/ic/cloud.js');
const MOCK=fs.readFileSync(path.join(__dirname,'../../iapmock.js'),'utf8');
const PORT=8982,URL=`http://127.0.0.1:${PORT}/index.html`;
const VER={'732':path.join(__dirname,'old/i732.html'),'710':path.join(__dirname,'old/i710.html')};
const VP={ipad:{width:1180,height:820},tport:{width:820,height:1180},ph:{width:402,height:874},se:{width:375,height:667},land:{width:874,height:402}};
// 假日期：localStorage __doff（毫秒）
const DATEHOOK=`(()=>{if(window.__dhook)return;window.__dhook=1;const G=Storage.prototype.getItem,P=Storage.prototype.setItem;const RD=Date;let off=0;try{off=+(G.call(localStorage,'__doff')||0)}catch(e){}
 class FD extends RD{constructor(...a){if(a.length===0)super(RD.now()+off);else super(...a)}static now(){return RD.now()+off}}
 FD.parse=RD.parse;FD.UTC=RD.UTC;window.Date=FD;window.__setOff=ms=>{off=ms;P.call(localStorage,'__doff',String(ms))};window.__off=()=>off})()`;
async function ctx(b,{size='ipad',ls=null,ver='740',dev=null,mobile,init=''}={}){const c=await b.newContext({viewport:VP[size]||size,deviceScaleFactor:1,hasTouch:true,isMobile:mobile!=null?mobile:/ph|se|land/.test(size),timezoneId:'Asia/Taipei',serviceWorkers:'block'});
 c.__ver=ver;c.dev=dev;await c.route(u=>u.pathname==='/index.html',async r=>{const f=VER[c.__ver];if(f)return r.fulfill({path:f,contentType:'text/html; charset=utf-8'});return r.continue()});
 await c.route(/promo\.json/,r=>r.fulfill({status:404,body:''}));
 if(dev!==null){await c.exposeFunction('__cloudCall',m=>c.dev.handle(m));await c.addInitScript(()=>{window.webkit=window.webkit||{};window.webkit.messageHandlers=Object.assign(window.webkit.messageHandlers||{},{slCloud:{postMessage:m=>window.__cloudCall(JSON.parse(JSON.stringify(m)))}})})}
 if(ls)await c.addInitScript(ls=>{try{const G=Storage.prototype.getItem,S=Storage.prototype.setItem;if(G.call(localStorage,'__r1init'))return;S.call(localStorage,'__r1init','1');for(const k in ls)S.call(localStorage,k,ls[k])}catch(e){console.log('init fail',e)}},ls);
 await c.addInitScript(DATEHOOK);if(init)await c.addInitScript(init);await c.addInitScript(MOCK);return c}
async function boot(c,ver,{wait=3500,clean=true}={}){if(ver)c.__ver=ver;const page=await c.newPage();const errs=[],logs=[];
 page.on('pageerror',e=>errs.push('pageerror: '+String(e.stack||e.message).split('\n').slice(0,4).join(' < ').slice(0,400)));
 page.on('console',m=>{const t=m.text();if(m.type()==='error'&&!/Failed to load resource|promo/.test(t))errs.push('console: '+t.slice(0,300));else if(/^(w36|m36|c36|n36|mz36|a34|ic36|b36|tod36|r36|n36d7)|is not a function|Cannot read|is not defined|undefined is not/.test(t))logs.push(t.slice(0,240))});
 await page.goto(URL);await page.waitForFunction(()=>typeof window.__ev==='function'&&document.querySelector('#screen')&&document.querySelector('#screen').children.length,null,{timeout:90000}).catch(()=>errs.push('BOOT TIMEOUT'));
 await page.waitForTimeout(wait);const g={page,errs,logs,ctx:c};g.ev=s=>page.evaluate(s=>__ev(s),s);g.W=ms=>page.waitForTimeout(ms);g.J=async s=>{const x=await g.ev(`(async()=>JSON.stringify(await (async()=>(${s}))()))()`);return x===undefined?undefined:JSON.parse(x)};
 g.shot=async n=>{const p=path.join(__dirname,'out',n+'.png');await page.screenshot({path:p});return p};
 g.clean=()=>g.ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay,.coach,#toast,.toast,.g8guide').forEach(o=>o.remove());going=false;try{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0}catch(e){}return 1})()`);
 g.go=async(n,ms=1500)=>{await g.ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay,.coach').forEach(o=>o.remove());going=false;S.from='park';go('${n}');return 1})()`);await g.W(ms)};
 g.txt=(n=160)=>g.ev(`((document.querySelector('.overlay .card')||document.querySelector('#screen')||{}).innerText||'').replace(/\\s+/g,' ').slice(0,${n})`);
 g.raw=()=>page.evaluate(()=>{const o={};const R=window.__rawLS;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=R?R.get(k):localStorage.getItem(k)}return o});
 g.close=()=>page.close();if(clean)await g.clean();return g}
// 每一格比對；回傳 [路徑, 前, 後]
const diff=(a,b,at='',out=[])=>{if(a&&b&&typeof a==='object'&&typeof b==='object'&&Array.isArray(a)===Array.isArray(b)){for(const k of new Set([...Object.keys(a),...Object.keys(b)]))diff(a[k],b[k],at+'.'+k,out)}else if(a!==b&&JSON.stringify(a)!==JSON.stringify(b))out.push([at,a,b]);return out};
const count=o=>o&&typeof o==='object'?Object.values(o).reduce((n,x)=>n+count(x),0):1;
const parse=t=>{try{return JSON.parse(t)}catch(e){return t}};
// 兩份 localStorage 比
function cmp(A,B,{skip=/^__|^pp4time|^pp4icloud|^pp4promo/}={}){const out=[];for(const k of new Set([...Object.keys(A),...Object.keys(B)])){if(skip.test(k))continue;diff(parse(A[k]),parse(B[k]),k,out)}return out}
const short=(d,n=12)=>d.slice(0,n).map(([p,a,b])=>p+'：'+(JSON.stringify(a)===undefined?'（沒有）':JSON.stringify(a)).slice(0,90)+' → '+(JSON.stringify(b)===undefined?'（沒有）':JSON.stringify(b)).slice(0,90));
let bad=0,all=0;const T=(n,ok,x)=>{all++;if(!ok)bad++;console.log(ok?'✓':'✗',n,x==null?'':typeof x==='string'?x:JSON.stringify(x))};
const sum=()=>console.log(bad?`有 ${bad}／${all} 個不對`:`${all} 個都過`);
const save=(n,hero='princess',o={})=>JSON.stringify(Object.assign({look:{dress:hero==='prince'?'b_royal':'basic',pet:'unicorn'},owned:[],wallet:320,progs:Array(n).fill(10),ch:Math.max(0,n-1),chDone:n,diff:'mid',sound:false,music:false,voice:false,name:'小星',vo:false,rest:0,liteUser:true},o));
const v2=(o={})=>JSON.stringify(Object.assign({listenFirst:false,s3pw:1,seenWorld:1,tutDone:1,parkTour:1,onb:1,rvDaily:false,rvMid:false},o));
const base=(n,hero='princess',o={})=>Object.assign({pp4prof:JSON.stringify({cur:'c1',next:2,kids:[{id:'c1',hero,chosen:1}]}),[hero==='prince'?'pp4:prince':'pp4']:save(n,hero),pp4v2:v2(),__iapmock_owned:'["full"]',pp4iap:'["full"]'},o);
module.exports={chromium,ctx,boot,diff,cmp,short,count,parse,T,sum,save,v2,base,R2,CL,VP,URL,P:n=>path.join(__dirname,'out',n),fs};
// 家長的兩次確認：按「下一步」→ 按住紅色按鈕 2 秒多；回傳兩張卡上寫了什麼
module.exports.twice=async(g,{cancel=false}={})=>{const p=g.page;const a=await p.evaluate(()=>{const w=document.querySelector('.s8dlg');return w?w.innerText.replace(/\s+/g,' '):''});if(!a)return ['沒有確認視窗'];if(cancel){await p.click('.s8dlg .s8no');await g.W(300);return [a]}
 await p.click('.s8dlg .s8yes');await g.W(450);const h=await p.$('.s8dlg .s8hold');if(!h){const more=await p.evaluate(()=>{const w=document.querySelector('.s8dlg');return w?w.innerText.replace(/\s+/g,' '):''});return [a,'(沒有按住那一步)',more]}
 const t=await p.evaluate(()=>document.querySelector('.s8dlg').innerText.replace(/\s+/g,' '));const r=await h.boundingBox();await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();await g.W(2500);await p.mouse.up();await g.W(500);return [a,t]};
// 家長設定的某一類
module.exports.panel=async(g,re)=>{await g.clean();await g.ev('parentPanel()');await g.W(700);if(re){await g.page.evaluate(r=>{const o=[...document.querySelectorAll('.s8row')].find(b=>new RegExp(r).test(b.textContent));o&&o.click()},re);await g.W(600)}};
module.exports.other=async(ls)=>ls;
