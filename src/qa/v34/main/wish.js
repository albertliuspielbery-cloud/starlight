const L=require('/home/claude/w/s7/qa/v33/shots33/lib');const assert=require('assert');(async()=>{const b=await L.chromium.launch();const O='/home/claude/w/s7/qa/v34/main/';
for(const dev of ['ipad','iphone']){const p=await L.open(b,{dev,owned:['full'],save:L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75}),scale:1});await L.clean(p);
 // 家長專區那一列、面板
 await L.ev(p,`homeHub()`);await p.waitForTimeout(500);console.log(dev,'列',await p.evaluate(()=>{const r=document.querySelector('.hrow[data-k="wish36"]');return r&&r.textContent+'｜'+r.closest('.s8sec').dataset.sec}));await p.screenshot({path:O+'w_'+dev+'_hub.png'});
 await p.click('.hrow[data-k="wish36"]');await p.waitForTimeout(400);
 for(const c of ['y','p','g']){await p.click(`.w36b[data-c="${c}"]`);await p.waitForTimeout(800)}
 await p.waitForTimeout(300);await p.screenshot({path:O+'w_'+dev+'_parent.png'});console.log('  送三顆後',await p.evaluate(()=>[document.querySelector('.w36t').textContent,[...document.querySelectorAll('.w36b')].every(b=>b.disabled),WISH36.pend().length].join('|')));
 console.log('  第四顆',await p.evaluate(()=>WISH36.give('b')));
 await L.ev(p,`document.querySelectorAll('.overlay').forEach(x=>x.remove());hush();going=false;S.from='title';go('park')`);await p.waitForTimeout(2200);await p.evaluate(()=>document.querySelectorAll('.overlay').forEach(x=>x.remove()));await p.screenshot({path:O+'w_'+dev+'_park.png'});console.log('  牌子',await p.evaluate(()=>!!document.querySelector('.w36n')));
 await p.evaluate(()=>document.querySelector('.w36n').click());await p.waitForTimeout(2300);await p.evaluate(()=>document.querySelectorAll('.overlay').forEach(x=>x.remove()));await p.waitForTimeout(2400);await p.screenshot({path:O+'w_'+dev+'_fly.png'});await p.waitForTimeout(22000);await p.screenshot({path:O+'w_'+dev+'_room.png'});
 console.log('  掛好',await p.evaluate(()=>[WISH36.count(),WISH36.pend().length,document.querySelectorAll('.w36l [data-c]').length].join('|')));
 // 換金色：剛好 10 顆、不夠
 await L.ev(p,`V2.big31={n:12,d:'',m:0};BIG31.buy('wish36',{})`);await p.waitForTimeout(400);await p.screenshot({path:O+'w_'+dev+'_buy.png'});await p.click('.b31yes');await p.waitForTimeout(400);await p.click('.b31ok');console.log('  換金色後大寶石',await p.evaluate(()=>BIG31.n()+'｜等著 '+WISH36.pend().length));await L.ev(p,`BIG31.buy('wish36',{})`);await p.waitForTimeout(300);console.log('  不夠時有沒有「換」',await p.evaluate(()=>!!document.querySelector('.b31yes')));await p.evaluate(()=>document.querySelectorAll('.overlay').forEach(x=>x.remove()));
 // 換日
 console.log('  隔天',await L.ev(p,`(()=>{V2.wish36.d='2020-01-01';return WISH36.left()})()`));
 // 第十顆：星座
 await L.ev(p,`(()=>{V2.wish36.q=[];V2.wish36.n=9;V2.wish36.l=[['y','12/20'],['g','12/21'],['p','12/21'],['b','12/22'],['o','12/23'],['v','12/24'],['gold','12/25'],['y','12/26'],['p','12/27']];WISH36.give('v');hush();going=false;S.from='park';go('room')})()`);await p.waitForTimeout(3000);await p.evaluate(()=>document.querySelectorAll('.overlay').forEach(x=>x.remove()));await p.waitForTimeout(12000);await p.screenshot({path:O+'w_'+dev+'_ten.png'});console.log('  第十顆後',await p.evaluate(()=>WISH36.count()));
 console.log('  錯誤',p.errs.slice(0,3).join('|')||'沒有');await p.close()}
await b.close()})()
