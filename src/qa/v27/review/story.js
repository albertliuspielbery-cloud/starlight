// 2.7 整合：故事章節從關卡過關走正常流程（RUNS="章:關,章:關"，關是 1 起算；HERO；VP=phone）
const L=require('../../s7/lib.js');
const hero=process.env.HERO||'princess',ph=process.env.VP==='phone';const vp=ph?{width:390,height:844}:{width:1180,height:820};
const RUNS=(process.env.RUNS||'26:3').split(',').map(s=>s.split(':').map(Number));
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,voice:true,save:process.env.FIRST?L.save40(hero,{chDone:RUNS[0][0]-1,ch:RUNS[0][0]-1,progs:Array(55).fill(0).map((x,i)=>i<RUNS[0][0]-1?10:0),tutWard:1,owned:[],roomOwned:[]}):L.save40(hero,{chDone:55,ch:54,progs:Array(55).fill(10),tutWard:1}),v2:Object.assign({gateTour:1,parkSeen:{}},process.env.RWQ?{rwq27:JSON.parse(process.env.RWQ)}:{})});
 const ev=s=>page.evaluate(x=>__ev(x),s);const w=ms=>page.waitForTimeout(ms);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 for(const [CH,LV] of RUNS){const c=CH-1;
  await ev(`(()=>{setCh(${c});S.chDone=Math.max(S.chDone,${c});${process.env.FIRST?'S.prog='+(LV-1)+';':''}S.prog=${LV-1};save();go('map')})()`);await w(2500);
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
  const nl=await ev('NL');const node=page.locator(`#screen g.node[data-i="${LV-1}"]`);
  if(await node.count()){await node.first().click({force:true})}else{console.log('no node');await ev(`startLevel(${LV-1})`)}
  await w(2500);console.log(`== 第${CH}章 第${LV}/${nl}關`,'screen',await ev('S.screen+" lv"+S.level'));
  await page.evaluate(()=>{const o=document.querySelector('.stage .overlay .btn,.stage .overlay button');if(o)o.click()});await w(800);
  await ev('levelDone()');await w(2600);
  const tl=[];let last='',shotN=0,endMap=false;
  for(let k=0;k<40;k++){
   const st=await page.evaluate(()=>{const s=__ev('S.screen');const ov=[...document.querySelectorAll('.overlay')].pop();const t=(document.querySelector('.st19text')||{}).textContent||'';
     const h=ov?[...ov.querySelectorAll('.rbody h2,.rbody h3,h2,b')].map(x=>x.textContent.trim()).filter(Boolean).slice(0,2).join('/'):'';
     const btns=[...document.querySelectorAll('#screen button,.overlay button')].filter(x=>x.offsetParent).map(x=>(x.id||'')+':'+x.textContent.trim().slice(0,8));return {s,t:t.slice(0,30),h,btns}});
   const key=st.s+'|'+st.t+'|'+st.h;if(key!==last){tl.push(st.s+(st.t?' 「'+st.t+'」':'')+(st.h?' ['+st.h+']':''));last=key;
     if(/story19|chend|finale/.test(st.s)&&shotN<4&&process.env.SHOT){await w(1200);await page.screenshot({path:`${__dirname}/st_${hero}${ph?'_ph':''}_c${CH}_${++shotN}.jpg`,type:'jpeg',quality:70})}}
   if(st.s==='map'||st.s==='world'){if(k>0){endMap=true;break}}
   if(st.s==='chend'||st.s==='finale'){tl.push('  按鈕 '+st.btns.join(' '));
     // 先等開門、再按回地圖
     await w(1500);const ok=await page.evaluate(()=>{const bs=[...document.querySelectorAll('#screen button,.overlay button')].filter(x=>x.offsetParent&&!x.disabled);
       const b=bs.find(x=>/前往|下一章|繼續/.test(x.textContent))||bs.find(x=>/大地圖/.test(x.textContent))||bs.find(x=>/地圖/.test(x.textContent));if(b){b.click();return b.textContent.trim()}return ''});
     tl.push('  按了 '+ok);await w(2500);continue}
   if(st.s==='story19'){await page.evaluate(()=>{const s=document.querySelector('.st19say:not(.st19sp)');if(s)s.classList.add('on');const n=document.querySelector('#next');if(n){n.disabled=false;n.click()}});await w(700);continue}
   if(st.s==='guide'||st.s==='theater93'){const g=await page.evaluate(()=>{const bs=[...document.querySelectorAll('#screen button,.overlay button')].filter(x=>x.offsetParent&&!x.disabled);const b=bs.find(x=>/開始|出發|地圖|繼續|好|下一/.test(x.textContent))||bs.find(x=>x.id==='next');if(b){b.click();return b.textContent.trim()}return 'none:'+bs.map(x=>x.id+':'+x.textContent.trim().slice(0,6)).join(',')});if(k%10===0||/none/.test(g))tl.push('  '+st.s+' 按 '+g);await w(1200);continue}
   const r=await page.evaluate(()=>{const ov=[...document.querySelectorAll('.overlay')].pop();if(!ov)return 'noov';const bl=[...ov.querySelectorAll('button.bln')];if(bl.length){bl.forEach(x=>x.click());return 'ok'}
     const rb=ov.querySelector('#rbox,.rbox');if(rb){rb.click();return 'ok'}
     const bb=[...ov.querySelectorAll('button')].filter(x=>!x.disabled&&x.offsetParent);const b=bb.find(x=>/繼續|收下|好了|知道了|下次/.test(x.textContent))||ov.querySelector('#cont:not([disabled]),.gift,#next:not([disabled])')||bb.find(x=>!/看看|去/.test(x.textContent))||bb[0];
     if(b){b.click();return 'ok:'+b.textContent.trim().slice(0,8)}return 'none '+ov.textContent.trim().slice(0,80)});if(!/^ok$/.test(r)&&(k%10===0||/^ok:/.test(r)))tl.push('  click '+r);await w(900)}
  console.log(tl.join('\n'));
  const fin=await ev(`JSON.stringify({scr:S.screen,ch:S.ch,chDone:S.chDone,nodes:document.querySelectorAll('#screen g.node').length,ov:document.querySelectorAll('.overlay').length})`);
  console.log('獎',await ev(`JSON.stringify({prize:(CHAPTERS[${c}].prize||[]).map(x=>x.id||x),owned:S.owned.slice(-3).map(id=>id+':'+((ITEM[id]||{}).name||'')),room:S.roomOwned.slice(-4),rwq:(V2.rwq27||{})['${CH}']})`));console.log('結束',endMap?'回到地圖':'沒回到地圖',fin);
  if(endMap){// 地圖還能點：點第 1 關
   const n=page.locator('#screen g.node[data-i="0"]');if(await n.count()){await n.first().click({force:true});await w(2000);console.log('地圖點第1關 ->',await ev('S.screen'));await ev(`go('map')`);await w(1500)}}
 }
 const v=await L.voiceDump(page);const dv=v.tts.filter(x=>!/speakOne/.test(x.w));
 console.log('裝置語音',dv.length,JSON.stringify(dv.slice(0,3)),'只出字幕',v.tts.length-dv.length);
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));
 await b.close()})();
