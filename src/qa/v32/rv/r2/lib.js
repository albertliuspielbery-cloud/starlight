// R2（3.2 獨立審查）共用：同一個來源先開 3.1、再換 3.2（真的升級）；假日期；假購買
const L=require('../../../s7/lib.js');const R=require('../../../v31/a31/r2lib.js');const fs=require('fs');
const D=__dirname+'/shots/';fs.mkdirSync(D,{recursive:true});
const MOCK=fs.readFileSync(__dirname+'/../../../iapmock.js','utf8');
const VPS={ipad:{width:1180,height:820},ph:{width:390,height:844},land:{width:844,height:390}};
const DATEHOOK=`(()=>{if(window.__dhook)return;window.__dhook=1;const RD=Date;let off=+(sessionStorage.getItem('__doff')||0);
 class FD extends RD{constructor(...a){if(a.length===0)super(RD.now()+off);else super(...a)}static now(){return RD.now()+off}}
 FD.parse=RD.parse;FD.UTC=RD.UTC;window.Date=FD;window.__setOff=ms=>{off=ms;sessionStorage.setItem('__doff',String(ms))}})()`;
const W31='/tmp/r2/w31/index.html';
// ver:'31' 或 '32'；ls：開機前寫進 localStorage（只寫一次）
async function ctx(b,{vp='ipad',ls=null,doff=0,voice=false}={}){const c=await b.newContext({viewport:VPS[vp]||vp,deviceScaleFactor:1,hasTouch:vp==='ph',timezoneId:'Asia/Taipei'});
 c.__ver='32';await c.route(u=>u.pathname==='/index.html'&&u.port==='9732',async r=>{if(c.__ver==='31')return r.fulfill({path:W31,contentType:'text/html; charset=utf-8'});return r.continue()});
 if(doff)await c.addInitScript(`if(!sessionStorage.getItem('__doff'))sessionStorage.setItem('__doff','${doff}')`);
 await c.addInitScript(DATEHOOK);
 if(ls)await c.addInitScript(ls=>{try{if(localStorage.getItem('__r2init'))return;const S=Storage.prototype.setItem;S.call(localStorage,'__r2init','1');for(const k in ls)S.call(localStorage,k,ls[k])}catch(e){console.log('init fail',e)}},ls);
 await c.addInitScript(MOCK);c.__voice=voice;return c}
async function boot(c,ver,{wait=3500}={}){c.__ver=ver;const page=await c.newPage();const errs=[];
 page.on('pageerror',e=>errs.push('pageerror: '+String(e.stack||e.message).split('\n').slice(0,3).join(' < ').slice(0,300)));
 page.on('console',m=>{const t=m.text();if(m.type()==='error'){let u='';try{u=m.location().url||''}catch(e){}errs.push('console: '+t+(/Failed to load/.test(t)?' @ '+u:''))}else if(/Error|找不到|沒有接上|先不接|undefined is not|is not a function|Cannot read|存檔存不進去/i.test(t)&&!/promo/.test(t))errs.push('log: '+t.slice(0,300))});
 await page.goto('http://127.0.0.1:9732/index.html');
 await page.waitForFunction(()=>typeof window.__ev==='function'&&document.querySelector('#screen')&&document.querySelector('#screen').children.length,null,{timeout:90000}).catch(()=>errs.push('BOOT TIMEOUT'));
 await page.waitForTimeout(wait);
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
 const shot=async n=>{const p=D+n+'.jpg';await page.screenshot({path:p,type:'jpeg',quality:62});return p};
 const txt=(n=160)=>ev(`((document.querySelector('.overlay .card')||document.querySelector('#screen')||{}).innerText||'').replace(/\\s+/g,' ').slice(0,${n})`);
 return {page,ev,W,shot,txt,errs,ctx:c}}
const ev2=(g,s)=>g.ev(`JSON.stringify(${s})`).then(x=>x===undefined?undefined:JSON.parse(x));
const clean=errs=>errs.filter(e=>!/promo|ERR_TUNNEL|favicon|403|net::|voice/.test(e));
const save=(o={})=>JSON.stringify(Object.assign({look:{dress:'basic',pet:'unicorn'},owned:[],wallet:3123,progs:Array(62).fill(10).concat([4,0,0]),ch:62,chDone:62,diff:'mid',sound:false,music:false,voice:true,name:'小星',vo:true,rest:0,liteUser:true},o));
const v2=(o={})=>JSON.stringify(Object.assign({listenFirst:false,s3pw:1,seenWorld:1,tutDone:1,parkTour:1,onb:1},o));
const base=(o={})=>Object.assign({pp4prof:JSON.stringify({cur:'c1',next:2,kids:[{id:'c1',hero:'princess',chosen:1}]}),pp4:save(),pp4v2:v2(),__iapmock_owned:'["full"]',pp4iap:'["full"]'},o);
module.exports={L,R,ctx,boot,ev2,clean,save,v2,base,D};
