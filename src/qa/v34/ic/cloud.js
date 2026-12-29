// 假的 iCloud（多台裝置共用一份）＋假的原生接口：規則照 ios34/SceneDelegate.swift 一條一條寫，數字、順序都一樣
const zlib=require('zlib');
class Cloud{constructor(){this.m=new Map();this.log=[];this.dead=0}   // 鍵 → 文字或 Buffer
 size(v){return Buffer.isBuffer(v)?v.length:Buffer.byteLength(String(v),'utf8')}
 total(){let n=0;for(const [k,v] of this.m)n+=Buffer.byteLength(k)+this.size(v);return n}}
const PRE='sl1.',owner=k=>k.slice(PRE.length).split('.')[0],clean=s=>typeof s==='string'&&/^[A-Za-z0-9]{1,24}$/.test(s);
// 一台裝置：opt={dev,signed,sync,visibleAt(時間),fail}
let NT=0;
class Dev{constructor(c,opt={}){this.c=c;Object.assign(this,{tag:'T'+(++NT),dev:'iPad',signed:true,sync:true,visibleAt:0,fail:'',calls:[]},opt)}
 seen(){return Date.now()>=this.visibleAt}
 handle(m){this.calls.push(m.op);if(this.fail==='hang')return new Promise(()=>{});if(this.fail==='throw')throw new Error('native');const c=this.c;
  if(m.op==='hello')return {ok:true,sync:this.sync,signed:this.signed,dev:this.dev,tag:this.tag,v:1};
  if(m.op==='list'){const items=[];if(this.seen())for(const [k,v] of c.m)if(k.startsWith(PRE))items.push({k,n:c.size(v),s:Buffer.isBuffer(v)?'':v});return {ok:true,sync:this.sync,signed:this.signed,items}}
  if(m.op==='load'){if(!clean(m.id)||!clean(m.kid))return {ok:false,err:'args'};const d=c.m.get(PRE+m.id+'.'+m.kid);if(!Buffer.isBuffer(d))return {ok:false,err:'none'};try{return {ok:true,text:zlib.inflateRawSync(d).toString('utf8')}}catch(e){return {ok:false,err:'bad'}}}
  if(m.op==='remove'){if(!clean(m.id))return {ok:false,err:'args'};for(const k of [...c.m.keys()])if(k.startsWith(PRE)&&owner(k)===m.id)c.m.delete(k);return {ok:true,sync:this.sync}}
  if(m.op==='save'){if(!clean(m.id)||typeof m.info!=='string'||!m.kids||!Object.keys(m.kids).length)return {ok:false,err:'args'};const limit=m.limit||921600,keep=m.keep||8,head=PRE+m.id;
   const fresh=new Map();let mine=Buffer.byteLength(head)+Buffer.byteLength(m.info);for(const kid in m.kids){if(!clean(kid))return {ok:false,err:'pack'};const z=zlib.deflateRawSync(Buffer.from(m.kids[kid],'utf8'),{level:5});const k=head+'.'+kid;fresh.set(k,z);mine+=Buffer.byteLength(k)+z.length}
   if(mine>limit)return {ok:false,err:'big',bytes:mine};
   const used={};for(const [k,v] of c.m)if(k.startsWith(PRE)&&owner(k)!==m.id)used[owner(k)]=(used[owner(k)]||0)+Buffer.byteLength(k)+c.size(v);
   const stamp=id=>{try{const t=JSON.parse(c.m.get(PRE+id)).t;return typeof t==='number'?t:0}catch(e){return 0}};const order=Object.keys(used).sort((a,b)=>stamp(a)-stamp(b));
   let total=mine+Object.values(used).reduce((a,b)=>a+b,0),left=order.length;const drop=[];for(const o of order){if(left+1<=keep&&total<=limit)break;drop.push(o);total-=used[o];left--}
   for(const k of [...c.m.keys()])if(k.startsWith(PRE)){const w=owner(k);if(drop.includes(w)||(w===m.id&&k!==head&&!fresh.has(k)))c.m.delete(k)}
   if(this.fail==='half'){const f=[...fresh][0];c.m.set(f[0],f[1]);return new Promise(()=>{})}   // 存到一半被關掉
   for(const [k,v] of fresh)c.m.set(k,v);c.m.set(head,m.info);c.log.push([m.id,total,drop.slice()]);return {ok:true,sync:this.sync,bytes:total,drop}}
  return {ok:false,err:'op'}}}
// 開一台裝置：raw＝原本 localStorage 有什麼
const FS=require('fs');const MOCK=FS.readFileSync('/home/claude/w/s7/qa/iapmock.js','utf8');
async function open(L,b,dev,{size='ipad',raw=null,url,native=true,clock=0,init=''}={}){const d=L.DEV[size];const ctx=await b.newContext({viewport:d.viewport,deviceScaleFactor:d.deviceScaleFactor||1,isMobile:!!d.isMobile,hasTouch:true,serviceWorkers:'block'});const p=await ctx.newPage();p.errs=[];p.ctx=ctx;p.dev=dev;
 p.on('pageerror',e=>p.errs.push('pageerror: '+(e.stack||e.message).split('\n').slice(0,4).join(' | ')));p.on('console',m=>{const t=m.text();if(/ic36|n36d7/.test(t))p.errs.push(t);if(/notts/.test(t)&&!/notts: 沒有錄音 [^ ]{1,6}(公主|王子)！$/.test(t))p.errs.push(t)});
 await p.route(/promo\.json/,r=>r.fulfill({status:404,body:''}));if(native)await ctx.exposeFunction('__cloudCall',m=>p.dev.handle(m));
 await p.addInitScript(([raw,native,clock,init])=>{if(native){window.webkit=window.webkit||{};window.webkit.messageHandlers=Object.assign(window.webkit.messageHandlers||{},{slCloud:{postMessage:m=>window.__cloudCall(JSON.parse(JSON.stringify(m)))}})}
  if(clock)window.__ic36now=()=>Date.now()+(+sessionStorage.getItem('__ck')||0);
  try{if(!sessionStorage.getItem('__init')){sessionStorage.setItem('__init','1');if(raw){localStorage.clear();for(const k in raw)localStorage.setItem(k,raw[k])}}}catch(e){}if(init)(0,eval)(init)},[raw,native,clock,init]);
 await p.addInitScript(MOCK);await p.goto(url||process.env.APPURL);await ready(p);return p}
const ready=async p=>{await p.waitForFunction(()=>typeof window.__ev==='function'&&document.querySelector('#screen'),null,{timeout:90000});await p.waitForTimeout(1600)};
module.exports={Cloud,Dev,open,ready};
