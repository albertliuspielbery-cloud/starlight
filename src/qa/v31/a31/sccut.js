// 場景升級：大場景「切好的圖層」（<!--scn31--> 記號、回傳 [背景,上層] 或 {bg,top}）、objShadow:false 測試（A31）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`(()=>{const o=[];const T={};let n=0;
 const bg=()=>'<rect x="-400" y="0" width="1600" height="250" fill="#8FD0FF"/><rect x="-400" y="240" width="1600" height="160" fill="#8FD06A"/><rect id="box'+(++n)+'" x="300" y="200" width="60" height="60" fill="#C8925A"/>';
 const top=()=>'<g class="blink"><circle id="kid'+(++n)+'" cx="500" cy="300" r="20" fill="#FFD"/></g>';
 T.t1=(W,H)=>bg()+'<!--scn31-->'+top();T.t2=(W,H)=>[bg(),top()];T.t3=(W,H)=>({bg:bg(),top:top()});
 window.BG61=window.BG61||{};Object.assign(BG61,T);CHBG.t1=(W,H)=>BG61.t1(W,H);
 const cfg={n:3,sky:0,horizon:1,ground:{idx:1,tex:'grass'},objs:[{i:[2],shadow:false}],glowR:100,frame:[()=>'<rect data-fr="1" x="0" y="0" width="10" height="10"/>']};
 ['t1','t2','t3'].forEach(k=>SCN31.CFG[k]=Object.assign({},cfg));SCN31.install();SCN31.clear();
 for(const k of ['t1','t2','t3']){const s=(k==='t1'?CHBG:BG61)[k](800,400);const ok=typeof s==='string'&&s.includes('class="blink"')&&s.indexOf('class="blink"')<s.indexOf('data-fr')&&!s.includes('<!--scn31-->')&&s.includes('mask');
  const sh=(s.match(/<ellipse/g)||[]).length;o.push(k+' 字串='+(typeof s)+' 上層在框景前='+ok+' 接地陰影數='+sh)}
 // 第二次：快取用到，上層是新畫的（id 不同）
 const a=CHBG.t1(800,400),c=CHBG.t1(800,400);o.push('上層每次新畫='+(a.match(/kid\\d+/)[0]!==c.match(/kid\\d+/)[0]));
 SCN31.on=false;const off=[CHBG.t1(800,400),BG61.t2(800,400),BG61.t3(800,400)].map(s=>typeof s+':'+s.includes('blink'));SCN31.on=true;o.push('關掉時='+off.join(','));
 ['t1','t2','t3'].forEach(k=>{delete SCN31.CFG[k];delete BG61[k]});delete CHBG.t1;return o.join(' || ')})()`));
console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
