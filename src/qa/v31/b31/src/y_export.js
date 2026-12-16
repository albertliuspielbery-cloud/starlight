/* ---- y_export：掛到 window（ART31、BG61、CH61、PET61、S61） ---- */
const _has=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
const CSS31=CSS31B+`
.a31xleaf{animation:a31xLeaf 10s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes a31xLeaf{0%{transform:translate(0,-10px) rotate(0deg);opacity:0}10%{opacity:1}50%{transform:translate(18px,70px) rotate(140deg)}90%{opacity:1}100%{transform:translate(-6px,150px) rotate(280deg);opacity:0}}
.a31xconf{animation:a31xConf 9s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes a31xConf{0%{transform:translate(0,-40px) rotate(0deg);opacity:0}8%{opacity:1}100%{transform:translate(14px,260px) rotate(320deg);opacity:0}}
.a31xmet{animation:a31xMet 1.2s ease-in-out infinite}@keyframes a31xMet{0%,100%{transform:rotate(-22deg)}50%{transform:rotate(22deg)}}
.a31xclap{animation:a31xClap .9s ease-in-out infinite}.a31xclap2{animation-name:a31xClap2}@keyframes a31xClap{0%,100%{transform:rotate(0)}50%{transform:rotate(-14deg)}}@keyframes a31xClap2{0%,100%{transform:rotate(0)}50%{transform:rotate(14deg)}}
.a31xmar{animation:a31xMar .45s ease-in-out infinite}@keyframes a31xMar{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}
.a31xcond{animation:a31xCond 1.6s ease-in-out infinite}@keyframes a31xCond{0%,100%{transform:rotate(-6deg)}30%{transform:rotate(10deg)}60%{transform:rotate(-2deg)}}
@media (prefers-reduced-motion:reduce){.a31xleaf,.a31xconf,.a31xmet,.a31xclap,.a31xmar,.a31xcond{animation:none!important}}
body.lite .a31xleaf,body.lite .a31xconf{animation:none!important;opacity:.8}body.lite .a31xmet,body.lite .a31xclap,body.lite .a31xmar,body.lite .a31xcond{animation:none!important}`;
const SCENE_NAME={class61:'星星班教室（收到邀請卡）',music61:'樂器教室',bands61:'四個小樂隊',concert61:'小小音樂會',rehearsal62:'排練教室',garden63:'寫生花園和佈景工作室',theater64:'小劇場和後台',stage65:'藝術節大舞台',stomp62:'身體也是樂器（院子）',rest62:'休息的那一拍',studio63:'佈景工作室',chalk63:'院子裡的粉筆畫',backstage64:'後台',seats64:'觀眾席',warmup65:'跳舞前暖身',bow65:'謝幕',
 campus91:'小學校園',desk91:'家裡書桌',playground91:'操場和走廊',lunch91:'教室午餐',hall91:'學校禮堂'};
const fid=id=>_has(FR,id)?id:(FR_ALIAS[id]||id);
const fpose=(k,p)=>{p=p||'stand';if(POSES.includes(p))return p;if(k==='owl_teacher'&&(p==='card'||p==='conduct'))return p;return 'stand'};
const ITEM31={
 cap31:()=>S61X.ICON.cap31,
 gym31:()=>svgW('0 0 100 100',(()=>{const g=uid('gy');return `<defs>${lg(g,[[0,'#FFFFFF'],[1,'#E4EAF6']])}</defs>`+shd(50,90,34,3.4)+P('M26 34 L40 24 Q50 30 60 24 L74 34 L82 48 L70 52 V84 H30 V52 L18 48Z',`url(#${g})`)+SL('M40 24 Q50 34 60 24','#4A78D8',3)+SL('M18 48 L26 34 M82 48 L74 34','#4A78D8',2.4)+SL('M30 82 H70','#4A78D8',3)+P(star5(60,44,5),'#FFD24D')+hi(36,40,4,10,.35)})(),'a31xitem'),
 b_gym31:()=>ITEM31.gym31(),
 bag:()=>svgW('0 0 100 100',T(50,88,1.6,schoolBag(0,0,1,'#FF8FB8',true)),'a31xitem'),
 pencilcase:()=>svgW('0 0 100 100',T(50,60,2.4,pcase(0,0,0)),'a31xitem'),
 beanbag:()=>svgW('0 0 100 100',T(50,52,4,beanbag(0,0,10)),'a31xitem'),
 timetable:()=>svgW('0 0 100 100',T(50,52,1,timetable(0,0,1)),'a31xitem'),
 sticker:()=>svgW('0 0 100 100',T(50,52,2,stickerSheet(0,0,1,-8)),'a31xitem'),
 honey:()=>svgW('0 0 100 100',T(50,62,3,honeyPot(0,0,1)),'a31xitem'),
 hamster31:()=>PET61.hamster31(),bee31:()=>PET61.bee31()};
Object.keys(ITEMF).forEach(k=>{if(!ITEM31[k])ITEM31[k]=ITEMF[k]});
const ART31={
 scene:(k,W,H)=>{W=W||800;H=H||450;if(!_has(BGS,k))return '';let d;SHR31={};try{d=BGS[k](W,H)}finally{SHR31=null}return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="a31xscene" aria-hidden="true">${d}</svg>`},
 friend:(id,pose)=>{const k=fid(id);return _has(FR,k)?svgW('0 0 100 100',FR[k](fpose(k,pose)),'a31xfr a31x-'+k):''},
 friendIn:(id,pose)=>{const k=fid(id);return _has(FR,k)?FR[k](fpose(k,pose)):''},
 item:id=>_has(ITEM31,id)?ITEM31[id]():'',
 card:w=>card31(w),   // phonics 圖卡 17 個字
 list:()=>({scenes:Object.keys(BGS).filter(k=>!/91$/.test(k)),friends:Object.keys(FR).filter(k=>!/_school$/.test(k)),poses:POSES.concat(['card','conduct']),items:Object.keys(ITEM31),cards:Object.keys(CARD31),pets:['bee31','hamster31']}),
 FRIEND_NAME:FR_NAME,SCENE_NAME,ALIAS:FR_ALIAS
};
G.ART31=ART31;
G.BG61=Object.assign(G.BG61||{});Object.keys(BGS).forEach(k=>{G.BG61[k]=function(W,H){let d;SHR31={};try{d=BGS[k](W,H)}finally{SHR31=null}try{if(typeof G.__b31scan==='function'){const r=G.__b31scan(k,d,W,H);if(typeof r==='string')d=r}}catch(e){}return d}});   // 場景升級（n31d4）在這裡記下每一層的位置
G.BG61_CH={61:'music61',62:'rehearsal62',63:'garden63',64:'theater64',65:'stage65'};
// 章的故事頁（A31 的 pgBg）：第 1 頁用 BG61_OPEN，第 2～4 頁輪流用 BG61_STORY，最後一頁用主場景；照每一頁的文字配（12/15 審查後對過一次）
G.BG61_OPEN={61:'class61',62:'rehearsal62',63:'studio63',64:'theater64',65:'stage65'};
G.BG61_STORY={61:['class61','music61','bands61'],62:['stomp62','rest62','rehearsal62'],63:['studio63','garden63','garden63'],64:['backstage64','backstage64','theater64'],65:['stage65','warmup65','warmup65']};G.BG61_FIN='bow65';
G.BG91_SCHOOL={91:'campus91',92:'desk91',93:'playground91',94:'lunch91',95:'hall91'};
{const CH=G.CH61||{};Object.keys(FR).filter(k=>!/_school$/.test(k)).forEach(k=>{CH[k]={f:e=>FR[k](e==='talk'?'talk':'happy'),svg:(a,e)=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" ${a||''} aria-hidden="true">${FR[k](e==='talk'?'talk':'happy')}</svg>`}});G.CH61=CH;
 G.CH61_NAME={owl_teacher:'博博老師',alpaca61:'蹦蹦',raccoon62:'收收',zebra63:'條條',fox64:'毛毛'}}
G.PET61=PET61;G.PET61_NAME={bee31:'小蜜蜂嗡嗡',hamster31:'小倉鼠豆豆'};
const S61=G.S61||{};S61.LIVE=true;Object.assign(S61,S61X);G.S61=S61;
if(typeof document!=='undefined'){try{if(!document.getElementById('a31xcss')){const st=document.createElement('style');st.id='a31xcss';st.textContent=CSS31;(document.head||document.documentElement).appendChild(st)}}catch(e){}}

G.__MK31=(kind,o)=>svgW('0 0 100 100',MK(kind,o));

G.G31ART=G31ART;G.COL31={P:COL31,DEMO:COL31DEMO};G.CR31={NEWCR:NEWCR31,NEWSAMPLE:NEWSAMPLE31,GIFTK:{cr31_shaker:'shaker31'}};
G.ALB31={fest:ALB31.fest,home:ALB31.home,pet:ALB31.pet,DEMO:ALBDEMO31,NAME:{fest31:'藝術節',home31:'我的家',pet31:'我的寵物'},thumb:(P,size)=>svgW('0 0 200 200',P.r.map(([t,a],k)=>`<${t} ${a} fill="${ALBDEMO31[k%ALBDEMO31.length]}" stroke="${CINK}" stroke-width="4" stroke-linejoin="round"/>`).join('')+P.deco43)};
