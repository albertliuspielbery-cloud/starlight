// 我的家：房間、客廳（全部換到）、書房，兩種裝置：node home.js <輸出> <裝置> <hero> [房間設定]
const R=require('/home/claude/w/s7/qa/v34/fin/r2.js');(async()=>{const [out,dev,hero,room='{}',tod='day']=process.argv.slice(2);const b=await R.launch();const p=await R.open(b,dev,{hero,tod,scale:+(process.env.SC||1),v2:{festAutoOff:true}});await R.w(p,700);
await R.ev(p,`(()=>{Object.assign(S.room,${room});S.chDone=70;S.roomOwn=S.roomOwn||{};})()`);
await R.ev(p,`(()=>{const o=LIV31S.own;const g=LIV31S.SHOP.map(s=>s[0]);g.forEach(id=>{try{BIG31.SHOP[id].give()}catch(e){console.log(e)}})})()`);
const L=(process.env.ONLY||'room,living31,study31').split(',');for(const s of L){await R.ev(p,`(()=>{document.querySelectorAll('.overlay').forEach(x=>x.remove());hush();going=false;S.from='park';go('${s}')})()`);await R.w(p,3400);await R.clr(p);await R.w(p,200);await p.screenshot({path:`/tmp/cz/aud/rv/${out}_${s}.png`});console.log(s,await R.ev(p,'S.screen'),(p.errs||[]).slice(0,2))}await b.close()})()
