// 第 1～20 章免費：各種存檔的開放範圍、大地圖的鎖、重開不跳章、第 20 章破完、家長文字
const L=require('../shots33/lib');
(async()=>{const b=await L.chromium.launch();let bad=0;const ck=(n,ok,x='')=>{console.log((ok?'✓ ':'✗ ')+n+' '+x);if(!ok)bad++};
 const mk=(done,ch,prog)=>L.save55('princess',{progs:[...Array(done).fill(10),...(prog!=null?[prog]:[])],ch,chDone:done});
 const claim={v2:{promo615:1}};
 const T=[['新玩家',[],mk(0,0,0),{},20],['只到第5章',[],mk(4,4,9),{},20],['領過6～15',[],mk(12,12,3),claim,20],['玩到第20章',[],mk(19,19,9),{},20],['第20章破完沒買',[],mk(20,19,10),{},20],['買完整版',['full'],mk(40,40,2),{},75],['只買舊單段 stage3',['stage3'],mk(8,8,1),{},20],['舊單段 stage5(21～25)',['stage5'],mk(20,20,1),{},25],['兌換碼 full',['full'],mk(5,5,0),{},75],['進度超過但沒買(以前買過退款)',[],mk(33,33,4),{},20]];
 for(const [n,owned,sv,o,exp] of T){const p=await L.open(b,{dev:'iphone',owned,save:sv,scale:1,...o});await L.clean(p);
  const open=await p.evaluate(()=>{const r=[];for(let i=0;i<75;i++)if(window.__appOpen(i))r.push(i+1);return r});const cont=open.every((c,i)=>c===i+1);
  ck(n+' 開放 1～'+open.length,open.length===exp&&cont);
  const st=await L.ev(p,'JSON.stringify([S.ch,S.chDone,S.progs&&S.progs[S.ch],SCREENS?S.screen:0])');
  await L.ev(p,"(()=>{hush();going=false;go('world')})()");await p.waitForTimeout(2600);
  const w=await p.evaluate(()=>{const q=[...document.querySelectorAll('.wnode')];const f=x=>q[x-1]?q[x-1].className+'|'+(q[x-1].innerHTML.match(/key|鑰匙/i)?'鑰匙':''):'無';return [6,20,21,22].map(x=>x+':'+f(x)).join('  ')});
  console.log('   存檔',st,'地圖',w);
  await p.screenshot({path:`/tmp/s35/w_${T.findIndex(t=>t[0]===n)}.png`});
  // 點第 21 章
  if(exp===20){const r=await p.evaluate(()=>{const x=[...document.querySelectorAll('.wnode')][20];if(!x)return '無';x.scrollIntoView({block:'center'});x.click();return 'ok'});await p.waitForTimeout(1600);console.log('   點第21章 →',await L.ev(p,'S.screen'),'|',await p.evaluate(()=>{const o=[...document.querySelectorAll('.overlay,.toast,#toast')].pop();return o?o.innerText.replace(/\s+/g,' ').slice(0,160):'（沒有跳出東西）'}));await p.screenshot({path:`/tmp/s35/w21_${T.findIndex(t=>t[0]===n)}.png`})}
  await L.ev(p,"(()=>{hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;go('title')})()");await p.waitForTimeout(1300);await L.ev(p,'parentPanel()').catch(()=>{});await p.waitForTimeout(900);
  const t=await p.evaluate(()=>document.body.innerText.match(/[^\n]*(第六|第 6|限時|一～五|1～5|第一～)[^\n]*/g)||[]);ck('   家長畫面沒有舊說法',!t.length,t.slice(0,3).join('／'));
  // 重開
  await p.reload();await p.waitForTimeout(4500);const st2=await L.ev(p,'JSON.stringify([S.ch,S.chDone,S.progs&&S.progs[S.ch],S.screen])');ck('   重開章節不變',JSON.parse(st)[0]===JSON.parse(st2)[0]&&JSON.parse(st)[1]===JSON.parse(st2)[1],st+' → '+st2);
  ck('   沒有錯誤',!p.errs.length,p.errs.slice(0,2).join(' '));await p.ctx.close()}
 console.log(bad?'有 '+bad+' 個不對':'全部通過');await b.close()})()
