// 3.2 B32 第二階段：客人、故事事件、寵物、衣服、房間、書、浴室升級、小牙醫圖 —— 一次檢查（iPad 1180×820）
const L=require('../../s7/lib.js');const O=__dirname+'/shots/';
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.env.HERO||'princess';
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,vp:{width:1180,height:820},save:L.save40(hero,{chDone:70,ch:69,progs:Array(70).fill(10)})});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
 const r=JSON.parse(await ev(`JSON.stringify((()=>{const o={};const A=window.ART32;o.list=Object.entries(A.list()).map(([k,v])=>k+':'+(v.length||0)).join(' ');
  const D=window.__v25data;o.guests=[66,67,68,69,70].map(c=>D&&D.ch[c]?D.ch[c].who:'-').join(',');o.pc=[66,67,68,69,70].map(c=>(G25PC[c]?G25PC[c]().length:0)).join(',');
  o.gifts=['cr32_cupphone','rm32_rope','col32_68','bt32_cup','rm32_poster'].map(k=>(G25ART[k]?G25ART[k]().length:0)).join(',');o.g25items=G25.ITEMS.filter(x=>/32/.test(x.id)).length;
  o.st=!!window.ST32&&!!ST26.NEW[69]&&ST26.__s32===1;o.col=COL25.PICS.some(Q=>Q.id==='col32_68');
  o.pet=[!!(window.PET28&&PET28.def),typeof ICONPET!=='undefined'&&!!ICONPET.koala32,petSVG('koala32','',{}).length>500].join(',');
  o.dress=['coat32','pj32','dcoat32','run32'].map(k=>!!DRESS[k]).join(',')+'/'+['b_coat32','b_pj32','b_dcoat32','b_run32'].map(k=>!!BFIT[k]).join(',');
  o.hat=princess(Object.assign({},S.look,{head:'mask32'})).indexOf('s66hat')>=0&&princess(Object.assign({},S.look,{clip:'clip32'})).indexOf('s66hat')>=0&&boySVG({dress:'b_dcoat32',clip:'b_badge32'}).indexOf('s66hat')>=0;o.mag=princess(Object.assign({},S.look,{prop:'mag32'})).indexOf('s66mag')>=0;o.magBoy=boySVG({dress:'b_coat32',prop:'mag32'}).indexOf('s66mag')>=0;
  o.books=STORYBOOK.filter(x=>x&&x.s32).map(x=>x.id+':'+x.p.length).join(',');o.noAN=STORYBOOK.filter(x=>x&&x.s32).some(x=>x.p.some(p=>p[1].includes('bunny')&&!/bunny/.test(JSON.stringify(x))));
  o.room=['ruler32','lamp32','pillow32','guess32'].map(k=>S66.roomPlace(k).length).join(',');o.lit=window.__h32lit;
  o.dent=['dog','hippo','dolphin'].map(a=>ART32.dental(a,'open').length).join(',')+' bg '+ART32.dentBG('sea').length;
  return o})())`));
 console.log(JSON.stringify(r));
 // 故事頁（第 70 章結局頁，季完結前）
 await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.ch=64;show('story19',{mode:'st32end',c:69})})()`);await W(1500);
 await page.evaluate(()=>{document.querySelectorAll('.st19say').forEach(s=>s.classList.add('on'))});await W(400);await page.screenshot({path:O+'p2_story70.jpg',type:'jpeg',quality:80});
 // 浴室：假裝換到泡泡大浴缸、小鴨架、牙刷架、沙漏（直接呼叫浴缸前板後面的掛勾；遊戲裡放水以後才會出現，跟 3.1 的小獅子海綿同一個時候）
 const bt=await page.evaluate(()=>{window.SH32={has:id=>/^(bath32_tub|bath32_duck|brushrack32|sand32)$/.test(id)};try{const _h=SHOP12.has;window.__t_h=_h;SHOP12.has=id=>/^(bath32_tub|bath32_duck|brushrack32|sand32)$/.test(id)||_h(id)}catch(e){}const s=window.__H32tubF({floats:'x'},'tt',{tub:{x:250,y:250,w:330}},1,{x:250,y:250,w:330});
  const d=document.createElement('div');d.id='btt';d.style.cssText='position:fixed;left:0;top:0;width:500px;height:400px;z-index:99999;background:#E8F4FF';d.innerHTML=`<svg viewBox="0 0 500 400" width="500" height="400"><rect y="318" width="500" height="82" fill="#BFE0EC"/>${s}</svg>`;document.body.appendChild(d);return {len:s.length,n:d.querySelectorAll('.h32bt').length,patched:String(window.__ev).length>0}});
 console.log('bath',JSON.stringify(bt));await W(300);await page.screenshot({path:O+'p2_bath.jpg',type:'jpeg',quality:80,clip:{x:0,y:0,width:500,height:400}});await page.evaluate(()=>document.getElementById('btt').remove());
 // 房間佈置：放到畫面上點一點
 const rm=await page.evaluate(()=>{const d=document.createElement('div');d.id='rmt';d.style.cssText='position:fixed;left:0;top:0;width:800px;height:450px;z-index:99999;background:#FFF6EC';d.innerHTML=`<svg viewBox="0 0 800 450" width="800" height="450">${['ruler32','lamp32','pillow32','guess32'].map(k=>S66.roomPlace(k)).join('')}</svg>`;document.body.appendChild(d);
  const fire=id=>{const el=d.querySelector(`[data-id="${id}"]`);el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))};const v=()=>!!window.__h32lampOff;const v0=v();fire('lamp32');const v1=v();fire('lamp32');fire('ruler32');fire('guess32');
  return {lamp:v0+'>'+v1,pop:!!d.querySelector('.h32pop')}});
 console.log('room',JSON.stringify(rm));await W(400);await page.screenshot({path:O+'p2_room.jpg',type:'jpeg',quality:80,clip:{x:0,y:0,width:800,height:450}});
 const vd=await L.voiceDump(page);console.log('tts',JSON.stringify(vd.tts).slice(0,300),'said',vd.said.length);
 console.log('errs',errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,8));await b.close()})();
