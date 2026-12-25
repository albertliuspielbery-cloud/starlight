// 流暢模式：預設關、不自動開、自動開過的關回來、家長選的照舊
const L=require('../shots33/lib');(async()=>{const b=await L.chromium.launch();let bad=0;const ck=(n,ok,x='')=>{console.log((ok?'✓ ':'✗ ')+n,x);if(!ok)bad++};
 const base=()=>L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 for(const [n,o,exp] of [['新的（沒有設定過）',null,false],['以前自動打開的',{lite:true},false],['家長自己開的',{lite:true,liteUser:true},true],['家長自己關的',{lite:false,liteUser:true},false]]){
  const sv=base();delete sv.lite;delete sv.liteUser;Object.assign(sv,o||{});const p=await L.open(b,{dev:'iphone',save:sv,scale:1});
  const q=()=>L.ev(p,"JSON.stringify([!!S.lite,document.body.classList.contains('lite'),!!S.liteUser])");const a=JSON.parse(await q());ck(n,a[0]===exp&&a[1]===exp,JSON.stringify(a));
  if(!o){const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:12});await p.reload();await p.waitForTimeout(25000);await c.send('Emulation.setCPUThrottlingRate',{rate:1});await p.waitForTimeout(1500);const z=JSON.parse(await q());ck('  很慢的裝置也不自動打開',!z[0]&&!z[1],JSON.stringify(z)+' '+await p.evaluate(()=>[...document.querySelectorAll('.toast,#toast')].map(x=>x.innerText).join('|')))
   // 家長手動開 → 重開還在 → 再關
   await L.clean(p);await L.ev(p,"(()=>{S.lite=true;S.liteUser=true;save();applyLite()})()");await p.reload();await p.waitForTimeout(5000);ck('  手動開，重開還在',JSON.parse(await q())[0])}
  ck('  沒有錯誤',!p.errs.length,p.errs.slice(0,2).join(' '));await p.ctx.close()}
 console.log(bad?'不對 '+bad:'全部通過');await b.close()})()
