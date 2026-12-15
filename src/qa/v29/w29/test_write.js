// W29 描描寫寫測試：第 55 章存檔、各季寫過字（BAG.w，ㄚ 被標「需要再練」）
// A. 挑字邏輯 200 輪：5 個不同、注音英文分開、只出學過的；第 47 章存檔只出到第 47 章的字
// B. App 裡實際玩：選單 → 注音一輪寫完 5 題 → 英文一輪寫完 5 題，記下每題的字、題數、字卡
const L=require('../../s7/lib.js');const fs=require('fs');
const SHOT=process.env.SHOT==='1';
const LEARN='ㄅㄆㄇㄈㄉㄊㄋㄌABCDEFGHIJㄍㄎㄏㄐㄑㄒKLMNOPㄓㄔㄕㄖㄗㄘQRSTUVㄙㄧㄨㄩWXYZabcdㄚㄛㄜㄝefghijkㄞㄟㄠㄡlmnopqrs';
async function setBag(page,chars,back){await page.evaluate(([chars,back])=>__ev(`(()=>{BAG.w={};const d='2026-11-20';[...${JSON.stringify(chars)}].forEach(c=>{BAG.w[c]={n:1,best:3,d:[d],rev:0,ord:0,off:0,asst:0,st:{1:d,2:d,3:d},d3:{[d]:3},back:false,last:{date:d,stage:3,stars:3,asst:0}}});
 ${JSON.stringify(back)}.split('').forEach(c=>{if(BAG.w[c]){BAG.w[c].back=true;BAG.w[c].last.asst=3}});saveBag()})()`),[chars,back])}
async function writeAuto(page){
 for(let n=0;n<40;n++){const st=await page.evaluate(()=>__ev(`(()=>{const s=__WR.state();if(!s||!s.live)return null;const C=__WR.CH[s.ch];return {s,P:(C.forms[s.forms&&s.forms[0]||0]||C.forms[0]).map(e=>e.points),lock:S.lock}})()`));
  if(!st||st.lock||st.s.phase!=='write'){if(st&&st.s.phase==='done')return 'done';await page.waitForTimeout(400);continue}
  const [bx,by,bs]=st.s.lay.box;const pts=st.P[st.s.k]||st.P[0];const m=p=>[bx+p[0]/100*bs,by+p[1]/100*bs];
  const a=m(pts[0]);await page.mouse.move(a[0],a[1]);await page.mouse.down();
  for(let i=1;i<pts.length;i++){const p0=pts[i-1],p1=pts[i];for(let t=1;t<=4;t++){const q=m([p0[0]+(p1[0]-p0[0])*t/4,p0[1]+(p1[1]-p0[1])*t/4]);await page.mouse.move(q[0],q[1])}}
  await page.mouse.up();await page.waitForTimeout(500)}return 'gaveup'}
const idle=page=>page.waitForFunction(()=>__ev('!going'),null,{timeout:20000});
async function round(page,kind,shotName){
 await idle(page);await page.evaluate(()=>__ev(`go('practice')`));await page.waitForTimeout(600);await idle(page);
 await page.evaluate(()=>__ev(`startPractice('write4')`));await page.waitForSelector('.w29opt',{timeout:10000});
 const menu=await page.evaluate(()=>[...document.querySelectorAll('.w29opt')].map(b=>b.textContent.trim()+(b.disabled?'(關)':'')).join(' / '));
 if(shotName)await page.screenshot({path:shotName,type:'jpeg',quality:82});
 await page.click(`.w29opt[data-k="${kind}"]`);
 await page.waitForFunction(()=>__ev(`S.screen==='stage'&&!!__WR.state()&&__WR.state().live`),null,{timeout:20000});
 const chars=[],stages=[];let q0=-1;
 for(let i=0;i<8;i++){const info=await page.evaluate(()=>__ev(`({scr:S.screen,q:S.q,n:S.qs.length,st:__WR.state()})`));
  if(info.scr!=='stage')break;if(info.q===q0){await page.waitForTimeout(500);continue}
  q0=info.q;chars.push(info.st.ch);stages.push(info.st.stage+1);const r=await writeAuto(page);
  if(i===1&&process.env.SHOTQ)await page.screenshot({path:process.env.SHOTQ,type:'jpeg',quality:82});
  if(info.q>=info.n-1){await page.waitForTimeout(2500);break}await page.waitForFunction(q=>__ev(`S.screen!=='stage'||S.q>${q}`),info.q,{timeout:25000}).catch(()=>{})}
 const end=await page.evaluate(()=>__ev(`({scr:S.screen,n:(S.qs||[]).length,keep:window.KEEP29?KEEP29.list('write').map(x=>x.id):null})`));
 return {menu,chars,stages,end}}
(async()=>{const b=await L.chromium.launch();const errs=[];const res={};
 // A. 挑字邏輯
 {const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
  await setBag(page,LEARN,'ㄚ');
  res.A55=await page.evaluate(([LEARN])=>__ev(`(()=>{const W=__w29;const o={};for(const k of ['zy','en']){let bad=[],cnt={},aa=0;const P=W.pool(k);
   for(let i=0;i<200;i++){const r=W.pickRound(k,5);if(r.length!==5||new Set(r).size!==5)bad.push('dup:'+r.join(''));r.forEach(c=>{if(W.kindOf(c)!==k)bad.push('kind:'+c);if(!P.includes(c))bad.push('pool:'+c);cnt[c]=(cnt[c]||0)+1});if(r.includes('ㄚ'))aa++}
   const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);o[k]={pool:P.length,bad:bad.slice(0,5),nbad:bad.length,roundsWithㄚ:aa,top:top.slice(0,6).map(x=>x.join(':')).join(' '),least:top.slice(-3).map(x=>x.join(':')).join(' ')}}return o})()`),[LEARN]);
  await page.context().close()}
 {const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:47,ch:47,progs:Array(47).fill(10).concat(Array(8).fill(0))})});
  await setBag(page,'','');
  res.A47=await page.evaluate(()=>__ev(`({zy:__w29.pool('zy').join(''),en:__w29.pool('en').join('')})`));
  await page.context().close()}
 // B. App 裡玩兩輪
 {const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),diff:'mid'})});
  await setBag(page,LEARN,'ㄚ');
  res.Bzy=await round(page,'zy',SHOT?'shot_menu.jpg':null);
  res.Ben=await round(page,'en',null);
  res.bagA=await page.evaluate(()=>__ev(`JSON.stringify(BAG.w['ㄚ']&&{back:BAG.w['ㄚ'].back})`));
  await page.context().close()}
 console.log(JSON.stringify(res,null,1));console.log('errs',errs.filter(e=>!/promo.json|TUNNEL/.test(e)).slice(0,8));
 fs.writeFileSync(__dirname+'/test_write.log',JSON.stringify(res,null,1)+'\nerrs '+JSON.stringify(errs.filter(e=>!/promo.json|TUNNEL/.test(e)).slice(0,8)));await b.close()})();
