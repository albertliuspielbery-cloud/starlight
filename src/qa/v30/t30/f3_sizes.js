// T30 尺寸：VP=ph|se|land|ph440|ipad；第十季題目、證書、護照遊戲、時鐘換款式選單、故事屋最後一頁、家長專區「時間」
const T=require('./t30lib.js');
const hero=process.env.HERO||'princess';const VP=process.env.VP||'ph';const PART=process.env.PART||'qcpkst';
(async()=>{const b=await T.L.chromium.launch();
const {page,ev,W,shot,kill,audit,tts,errs}=await T.open(b,{hero,vp:VP,save:T.L.save40(hero,{chDone:60,ch:59,progs:Array(60).fill(10)})});
const log=(...a)=>console.log(...a);
const Q=async(n,ch,code,wait=1500)=>{await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${ch-1});S.lock=false;startLevel(0)`);await W(1300);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
 await ev(`(()=>{hush();S.lock=false;S.qs=[${JSON.stringify(code)}];S.q=0;renderQ()})()`);await W(wait);const a=await audit();log(n,code,a.join(' ; ')||'ok');await shot('sz_'+n)};
if(PART.includes('q')){
await Q('flag',56,'flag30:n:vn|th|in');
await Q('hello',58,'hello30:ca|mx|th');
await Q('pass',57,'pass30:gb',3500);
await Q('pin',59,'pin30:ㄒㄧㄠˇ|ㄏㄨㄚ');
await Q('pinsp',59,'pin30:sp:ㄧㄠ|ㄨㄛ|ㄩㄝ');
await Q('chart',58,'chart30:post');
await Q('shape',56,'shape30:vn|jp|in|th');
await Q('same',59,'same30:heavy');
await Q('ear',57,'ear30:ㄣㄥ');
await Q('len',58,'len30:river');
await Q('diff',60,'flag30:diff:au-nz');
await Q('quest',60,'quest30:60',2500);
await Q('wryao',59,'write:ㄧㄠ:1',2500);
await Q('wrt',56,'write:t:1',2500);
}
if(PART.includes('c')){
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('world')`);await W(1500);await kill();
await ev(`cert10Show()`);await W(1800);log('cert10',(await audit()).join(' ; ')||'ok');await shot('sz_cert10');await kill();
await ev(`zy60Show()`);await W(2200);log('zy60',(await audit()).join(' ; ')||'ok');await shot('sz_zy60');
log('zy cells:',await ev(`(()=>{const o=document.querySelector('.s10zov');if(!o)return 'none';const sc=o.querySelector('.card')||o;return 'sh='+sc.scrollHeight+' ch='+sc.clientHeight+' btns='+[...o.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>{const r=b.getBoundingClientRect();return (b.id||b.textContent.trim().slice(0,4))+'@'+Math.round(r.bottom)}).slice(-4).join(',')})()`));
await ev(`(()=>{const o=document.querySelector('.s10zov .card')||document.querySelector('.s10zov');if(o)o.scrollTop=9999})()`);await W(400);await shot('sz_zy60_bottom');await kill();
}
if(PART.includes('p')){
await ev(`hush();S.from='park';go('pass30')`);await W(2000);log('pass menu',(await audit()).join(' ; ')||'ok');await shot('sz_passmenu');
await ev(`document.querySelector('.ps30cc[data-c="oc"]').click()`);await W(4200);log('pass play',(await audit()).join(' ; ')||'ok');await shot('sz_passplay');
await ev(`document.querySelector('#ps30book').click()`);await W(1200);log('pass book',(await audit()).join(' ; ')||'ok');await shot('sz_passbook');await kill();
}
if(PART.includes('k')){
await ev(`hush();CLOCK30.own('cuckoo');CLOCK30.own('bear');CLOCK30.own('cloud');CLOCK30.set('starmoon');go('room')`);await W(2600);await kill();
await ev(`window.__rtNow=new Date(2026,11,8,10,40).getTime()`);await page.click('.rscene2 .rtclock',{force:true});await W(3800);
log('picker:',await ev(`(()=>{const p=document.querySelector('.c30pick');if(!p)return 'none';const r=p.getBoundingClientRect();return '['+[r.x,r.y,r.width,r.height].map(Math.round)+'] vw='+innerWidth+' vh='+innerHeight+' n='+p.children.length+' bw='+[...p.children].map(c=>Math.round(c.getBoundingClientRect().width)+'x'+Math.round(c.getBoundingClientRect().height)).join(',')})()`),(await audit()).join(' ; '));await shot('sz_picker');
}
if(PART.includes('s')){
await ev(`hush();go('storyhouse')`);await W(1500);await kill();
for(const n of [0,1]){await ev(`hush();readStory(__books30.idx[${n}])`);await W(1500);for(let k=0;k<7;k++){await ev(`(()=>{const n=document.getElementById('rnext');if(n)n.click()})()`);await W(700)}
 await W(800);log('book'+n+' p8',(await audit()).join(' ; ')||'ok');await shot('sz_book'+n+'_p8');await ev(`(()=>{const n=document.getElementById('rnext');if(n)n.click()})()`);await W(1800);log('book'+n+' quiz',(await audit()).join(' ; ')||'ok');await shot('sz_book'+n+'_q');await kill()}
}
if(PART.includes('f')){
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(59);S.prog=10;go('chend')`);await W(2500);
for(let i=0;i<8;i++){const r=await ev(`(()=>{if(document.querySelector('.fin10'))return 'F';const ck=e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true}));const n=document.querySelector('#next');if(S.screen==='story19'&&n){if(!n.classList.contains('on')){const a=document.querySelector('.st19tap');if(a)ck(a);return 't'}n.click();return 'n'}return S.screen})()`);if(r==='F')break;await W(1500)}
await W(6000);await kill();
log('fin10:',await ev(`(()=>{const f=document.querySelector('.fin10');if(!f)return 'none';const R=e=>{if(!e)return '-';const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).join(',')};return JSON.stringify({cls:f.className,f:R(f),trio:R(f.querySelector('.trio')),endh:R(f.querySelector('.endh')),endp:R(f.querySelector('.endp')),btns:R(f.querySelector('.endbtns')),s10:R(f.querySelector('.s10')),par:R(f.querySelector('.gparade')),disp:getComputedStyle(f).display,fpos:getComputedStyle(f).position,endpc:getComputedStyle(f.querySelector('.endp')).color,s10t:(f.querySelector('.s10')||{}).textContent,pos:getComputedStyle(f.querySelector('.endbtns')).position})})()`));
await shot('sz_fin10');
}
if(PART.includes('t')){
await ev(`hush();go('world')`);await W(1200);await kill();await ev(`parentPanel()`);await W(1200);
await ev(`(()=>{const r=document.querySelector('.s8row[data-c="time"]');if(r)r.click()})()`);await W(1000);
log('time segs:',await ev(`[...document.querySelectorAll('.overlay .seg button, .overlay .s8blk button')].filter(b=>b.offsetParent).map(b=>{const r=b.getBoundingClientRect();const rg=document.createRange();rg.selectNodeContents(b);const tops=new Set([...rg.getClientRects()].filter(x=>x.width>1).map(x=>Math.round(x.top)));const sg=b.closest('.seg');return (sg&&sg.scrollWidth>sg.clientWidth+1?'[OVF]':'')+b.textContent.trim().slice(0,8)+':'+Math.round(r.width)+'x'+Math.round(r.height)+(tops.size>1?'(WRAP)':'')}).join(' | ')`));
await shot('sz_parent_time');
}
log('TTS',JSON.stringify(await tts()));log('ERRS',JSON.stringify(T.clean(errs).slice(0,12)));await b.close()})();
