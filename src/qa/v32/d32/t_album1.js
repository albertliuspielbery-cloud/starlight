// 第 7 項：旅行照片另外算上限。已經有 40 張動物園照片的舊存檔 → 玩一趟真的旅行拍照＋再塞 7 趟 → 動物園 40 張一張不少；再真的拍一張動物園照片 → 只換最舊的動物園照片；裝置空間不夠時只拿掉旅行照片（flock /tmp/pw.lock）
const L=require('../../s7/lib.js');const path=require('path');
const shot=(page,n)=>page.screenshot({path:path.join(__dirname,n+'.jpg'),type:'jpeg',quality:80});
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],vp:{width:1180,height:820},save:L.save40('princess',{chDone:70,progs:Array(70).fill(10)}),v2:{},errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);await page.evaluate(()=>{__ev("S.lite=false;S.liteUser=true");document.body.classList.remove('lite')});
 console.log('掛鉤',await page.evaluate(()=>JSON.stringify(window.__d32hook)));
 await page.evaluate(()=>{const ks=ZOO8.LIST.map(x=>x.k);const a=[];for(let i=0;i<40;i++){const c=document.createElement('canvas');c.width=240;c.height=200;const x=c.getContext('2d');x.fillStyle=`hsl(${i*9},70%,75%)`;x.fillRect(0,0,240,200);x.fillStyle='#fff';x.font='60px sans-serif';x.fillText(String(i+1),80,120);a.push({t:1766000000000+i*1000,k:ks[i%ks.length],q:'old'+i,d:c.toDataURL('image/jpeg',.7)})}__rawLS.set(__cam32A?'pp4photo8':'pp4photo8',JSON.stringify(a))});
 const cnt=()=>page.evaluate(()=>{const a=__PH8.albumGet();return {all:a.length,zoo:a.filter(x=>!/^c32_/.test(x.k)).length,old:a.filter(x=>/^old/.test(x.q)).length,first:(a.find(x=>/^old/.test(x.q))||{}).q,trip:a.filter(x=>/^c32_/.test(x.k)).length}});
 console.log('舊存檔',JSON.stringify(await cnt()),'鑰匙一樣',await page.evaluate(()=>__cam32?__cam32A.akey():__cam32A.akey()).catch(()=>page.evaluate(()=>__cam32A.akey())));
 // 真的玩一趟
 await ev("S.from='park';go('cam32')");await W(900);await page.click('.cm32st.op');
 for(let n=0;n<4;n++){await page.waitForFunction(n=>{const G=__cam32.G();return G&&G.qi>=n&&!G.busy},n,{timeout:20000});if(n<3)for(let z=0;z<24;z++){const ok=await page.evaluate(()=>{const G=__cam32.G(),d=G.dbg,t=d.targets();d.aim(t);return d.look(d.frame()).q});if(ok)break;await W(400)}await W(500);await page.click('#cmshut');await W(1200)}
 await page.waitForSelector('.cm32deco',{timeout:15000});console.log('小章的位置',await page.evaluate(()=>[...document.querySelectorAll('.cmth')].map(b=>{b.click();return document.querySelector('.cmobd g').getAttribute('transform')}).join(' ')));await W(400);await shot(page,'al_deco');await page.click('.cmok');await page.waitForSelector('.cm32end');await W(1500);await shot(page,'al_end');console.log('玩一趟後',JSON.stringify(await cnt()));
 // 再 7 趟（每趟 5 張）
 await page.evaluate(()=>{const d=__PH8.albumGet().slice(-1)[0].d;for(let r=0;r<7;r++)__cam32A.add([0,1,2,3,4].map(i=>({t:Date.now()+r*10+i,k:'c32_'+(60+r),q:'t'+r+i,d})))});const c8=await cnt();console.log('再 7 趟後',JSON.stringify(c8));
 await page.click('#cmalb');await W(1800);console.log('相簿標題',await page.evaluate(()=>document.querySelector('.ph8all h2').textContent+'｜'+document.querySelector('.ph8note').textContent),'格子',await page.evaluate(()=>document.querySelectorAll('.ph8th').length));await shot(page,'al_view');await page.click('.ph8all .xclose');
 // 真的拍一張動物園照片（簡單）
 await page.evaluate(()=>{document.querySelector('.ph9card[data-v="easy"]').click()});await page.waitForFunction(()=>window.__p8&&__p8.G()&&__p8.G().q,null,{timeout:9000});await W(800);await page.evaluate(()=>{const G=__p8.G();const f=__p8.solve(G.M,G.q);__p8.aim(f)});await W(500);await page.evaluate(()=>__p8.snap());await W(3500);console.log('拍一張動物園後',JSON.stringify(await cnt()));
 // 裝置空間不夠
 const q=await page.evaluate(()=>{const o=__rawLS.set;let n=0;const lim=JSON.stringify(__PH8.albumGet()).length-90000;__rawLS.set=function(k,v){if(k==='pp4photo8'&&v.length>lim){n++;throw new Error('quota')}return o.apply(this,arguments)};const d=__PH8.albumGet().slice(-1)[0].d;const ok=__cam32A.add([{t:Date.now(),k:'c32_70',q:'q1',d}]);__rawLS.set=o;return {ok,n}});console.log('空間不夠',JSON.stringify(q),JSON.stringify(await cnt()));
 // 我的畫冊看得到兩種
 await ev("S.from='home29';go('album')");await W(2500);console.log('我的畫冊',await page.evaluate(()=>document.querySelectorAll('.h25c-photo').length));
 if(process.env.VOICE){const V=await L.voiceDump(page);console.log('TTS',V.tts.length)}
 await ctx.close();console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))));await b.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
