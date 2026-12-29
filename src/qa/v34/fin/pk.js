// 打包好的 App 檔（repo/app/www）開得起來、版本號對、走幾個畫面、錄音檔都在
const R=require('./r2');(async()=>{const b=await R.launch();const p=await R.open(b,'a',{hero:'princess',save:{name:'小星星',wallet:3456,sound:true,voice:true}});const miss=[];p.on('response',r=>{if(r.status()>=400&&!/promo/.test(r.url()))miss.push(r.status()+' '+r.url().split('/').slice(-2).join('/'))});
console.log('App 版本',await R.ev(p,`typeof APP_STORE_VER!=='undefined'?APP_STORE_VER:'?'`),'遊戲',await R.ev(p,'APP_VERSION'),'索引',await R.ev(p,'VOICE_INDEX'));
for(const s of ['title','park','home29','maze33','world','room','craft23','eact','farm']){await R.go(p,s);await R.w(p,1500);await R.clr(p)}
const T=['嗨，我是露比！我最喜歡跑步。你慢慢來也沒關係，我陪你！','貓頭鷹老師說：「今天有一位新朋友，想認識你。」'];for(const t of T){console.log(t.slice(0,12),await R.ev(p,`(()=>{const e=VO.idx&&VO.idx['z|${t}'];return e?JSON.stringify(e):'沒有'})()`))}
console.log('找不到的檔',miss.slice(0,5),'錯誤',p.errs.slice(0,3));await b.close()})();
