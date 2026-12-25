const L=require('../shots33/lib');
(async()=>{const b=await L.chromium.launch();let k=0;
 for(const [n,ch,done,owned,v2] of [['第5章破完(沒買)',4,4,[],{}],['第5章再玩一次(證書拿過)',4,5,[],{f3cert1:{d:'2026-12-20'}}],['第5章重玩(舊玩家)',4,30,['full'],{}],['第10章',9,9,[],{}],['第15章',14,14,[],{}],['第20章沒買',19,19,[],{}],['第20章已買',19,19,['full'],{}]]){k++;
  const sv=L.save55('princess',{progs:Array(75).fill(0).map((x,i)=>i<done?10:0),ch,chDone:done});const p=await L.open(b,{dev:'iphone',owned,save:sv,scale:1,v2});await L.clean(p);
  await L.ev(p,`(()=>{hush();going=false;S.ch=${ch};S.progs[${ch}]=10;S.prog=10;S.chDone=Math.max(S.chDone,${ch+1});save();go(S.ch===4||S.ch===9?'finale':'chend')})()`);
  let seen=[];for(let i=0;i<40;i++){await p.waitForTimeout(700);const s=await p.evaluate(()=>{const c=[...document.querySelectorAll('button')].find(b=>b.offsetWidth&&b.innerText.trim()==='跳過');if(c)c.click();const o=[...document.querySelectorAll('.overlay')].pop();return o?o.innerText.replace(/\s+/g,' ').slice(0,90)+' 鈕:'+[...o.querySelectorAll('button')].map(b=>b.innerText.trim()).join('/'):''});if(s&&!seen.includes(s)){seen.push(s);await p.waitForTimeout(900);await p.screenshot({path:`/tmp/s35/fx_${k}.png`})}if(i>22&&!seen.length&&ch!==4)break}
  if(!seen.length)await p.screenshot({path:`/tmp/s35/fx_${k}.png`});
  console.log(n,await p.evaluate(()=>[...document.querySelectorAll('.endbtns button,.endbtns .btn')].filter(b=>b.offsetWidth).map(b=>b.innerText.replace(/\s+/g,' ')).join('/')+' '+(document.querySelector('.locknext')?document.querySelector('.locknext').innerText:'')),'｜跳出:',seen.join(' ＞ '),await L.ev(p,'JSON.stringify([S.screen,S.ch,S.chDone,V2.f3cert1||0])'),p.errs.slice(0,2).join(' '));await p.ctx.close()}
 await b.close()})()
