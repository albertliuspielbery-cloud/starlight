// T30 小客人 56～60（每章開一次，存檔照 A30 mixvisit 的做法）＋注音名牌聲調符號
const T=require('./t30lib.js');const hero=process.env.HERO||'princess';const CHS=(process.env.CHS||'56,57,58,59,60').split(',').map(Number);
(async()=>{const b=await T.L.chromium.launch();const log=(...a)=>console.log(...a);
for(const CH of CHS){const {page,ctx,ev,W,shot,kill,audit,errs}=await T.open(b,{hero,save:T.L.save40(hero,{chDone:CH,ch:CH-1,progs:Array(CH).fill(10).concat(Array(60-CH).fill(0))}),v2:{g25:{got:{},fresh:{},visit:{ch:CH-1,round:1}}}});
 await ev(`go('visit25')`);await W(3500);const seen=[];
 for(let i=0;i<10;i++){const r=await ev(`(()=>{const ck=e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true}));const bs=[...document.querySelectorAll('#screen button, .overlay button')].filter(x=>x.offsetParent&&!/p88back|xclose/.test(x.className)&&!/首頁|遊樂園|再聽/.test(x.textContent));
   const t=((document.querySelector('.overlay')||document.querySelector('#screen')).innerText||'').replace(/\\s+/g,' ').slice(0,120);const b=bs.find(x=>/陪我玩|明信片|打開|看看|好|繼續|收下|謝謝|下一|寫|回信|送/.test(x.textContent))||bs[0];if(b){const bt=b.textContent.trim().slice(0,8);ck(b);return bt+' :: '+t}return 'none :: '+t})()`);
  seen.push(r);if(i===0||i===2||i===4)await shot(`pv_visit${CH}_${i}`);if(/^none/.test(r))break;await W(2600)}
 log('visit',CH,'\n   '+seen.join('\n   '));log('  aud',(await audit()).join(';'),'ERRS',JSON.stringify(T.clean(errs).slice(0,4)));
 if(CH===CHS[CHS.length-1]&&process.env.ZN){await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('room')`);await W(2600);await kill();await page.click('.rscene2 .rtclock',{force:true});await W(900);
  log('em:',await ev(`(()=>{const e=document.querySelector('.zn30tag em');if(!e)return 'none';const r=e.getBoundingClientRect();const c=getComputedStyle(e);const at=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return JSON.stringify({r:[r.x,r.y,r.width,r.height].map(Math.round),color:c.color,ff:c.fontFamily.slice(0,40),fs:c.fontSize,vis:c.visibility,op:c.opacity,at:at&&(at.tagName+'.'+at.className),i:(()=>{const q=e.parentElement.getBoundingClientRect();return [q.x,q.y,q.width,q.height].map(Math.round)})()})})()`))}
 await ctx.close()}
await b.close()})();
