/* ---------- 接進遊戲 ---------- */
const B9={spin9:bSpin,find9:bFind,home9:bHome,month9:bMonth,tall9:bTall,temp9:bTemp,chart9:bChart,land9:bLand,pin9:bPin9,clock9:bClock9};
Object.keys(B9).forEach(t=>{BUILD[t]=function(play,sp){try{return B9[t](play,sp)}catch(e){console.log('learn9',t,e);try{S.__auto=null;return BUILD.quiz(play,sp,'')}catch(_){}}}});
try{Object.assign(TNAME,{spin9:'轉轉地球',find9:'地圖找一找',home9:'送動物回家',month9:'月份排排站',tall9:'比高矮長短',temp9:'比冷熱',chart9:'圖示圖表',land9:'熱氣球降落',pin9:'拼拼看',clock9:'時鐘和一天',quest9:'大冒險'})}catch(e){}
try{REVOK.push(...Object.keys(B9))}catch(e){}
const CLS9={pin9:'zy',month9:'ma',tall9:'ma',temp9:'ma',chart9:'ma',clock9:'ma',spin9:'life',find9:'life',home9:'life',land9:'life'};
window.__s9cls=q=>{try{let t=String(q||'');if(t.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+t.slice(4));t=e?String(e.t):''}return CLS9[t.split(':')[0]]||''}catch(e){return ''}};
const hook=()=>{try{const H=window.__h22;if(!H||H.__s9t)return !!H;const o=H.cls;H.cls=q=>window.__s9cls(q)||(typeof o==='function'?o(q):'');H.__s9t=1;return true}catch(e){return false}};
if(!hook())setTimeout(hook,0);
window.__s9t={T,B9,CONT9,OCN9,RINGS,TWR,TWC,mapSVG,mapPick,mapXY,mkGlobe,proj,A9,anArt,ANN,drag9,star,uid,lg,rg,hl,eyes,blush,SV,nest,art9,MX,MY,MW,MH,FLAT,TWFLAT,whatAt,svgLL,PIN9,mCard,SEA};

/* ---------- 樣式（只有淡入、移動、亮光；角色不放大縮小） ---------- */
const st=document.createElement('style');st.id='m8te-css';st.textContent=`
.s9dg{touch-action:none;-webkit-user-select:none;user-select:none;cursor:grab}
.s9drag{z-index:40;position:relative;transition:none!important;box-shadow:0 10px 24px rgba(60,30,120,.28)!important;cursor:grabbing}
.s9over{box-shadow:0 0 0 4px #FFD24D,0 0 18px #FFE27A!important}
.s9sel{box-shadow:0 0 0 4px #FFD24D!important}
.s9ok{box-shadow:0 0 0 4px #6FE3A8,0 0 18px rgba(111,227,168,.8)!important;border-radius:18px}
.gone,.gone9{opacity:0!important;pointer-events:none}
.s9fly{position:fixed;z-index:60;pointer-events:none;display:grid;place-items:center;font-size:40px;color:#4A2A7A;font-weight:700}.s9fly svg{width:100%;height:100%}
.s9nums{display:flex;gap:clamp(10px,2.4vmin,20px);justify-content:center;flex-wrap:wrap;margin-top:6px}
.s9num{min-width:clamp(64px,12vmin,96px);min-height:clamp(56px,11vmin,84px);border-radius:20px;border:3px solid #fff;background:linear-gradient(#B99CFF,#8C6CF0);color:#fff;font:800 clamp(30px,6vmin,46px)/1 var(--latin,'Baloo 2',sans-serif);box-shadow:0 4px 0 #6A4AC8;animation:s9in .35s both}
@keyframes s9in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.s9okb{min-width:112px;min-height:56px;padding:0 22px;border-radius:999px;border:3px solid #fff;background:linear-gradient(#FFE27A,#FFB83A);color:#6A3A00;font-weight:800;font-size:clamp(18px,3.2vmin,24px);box-shadow:0 4px 0 #D88A1A}
.s9in{position:static!important}
/* spin9 */
.s9spin{display:grid;grid-template-columns:auto auto;grid-template-rows:auto auto;align-items:center;justify-content:center;gap:clamp(6px,2vmin,18px);width:fit-content;max-width:100%;margin:auto;box-sizing:border-box;padding:clamp(8px,2vmin,16px);border-radius:26px;background:radial-gradient(circle at 30% 40%,#3A3290,#1E1A5A 70%);box-shadow:0 4px 18px rgba(20,10,60,.35)}   /* 太空小窗：背景場景的太陽不會搶走「太陽在左邊」 */
.s9sun{width:clamp(70px,15vmin,130px);border:none;cursor:pointer}.s9sun svg{width:100%;display:block}.s9spin.back .s9sun{grid-column:2;grid-row:1}.s9spin.back .s9gw{grid-column:1;grid-row:1}
.s9gw{width:min(56vmin,400px);aspect-ratio:1}.s9spin.land .s9gw{width:min(calc(100vh - 200px),400px)}
.s9globe{width:100%;height:100%}.s9globe svg{width:100%;height:100%;display:block;cursor:grab}
.s9globe.flip .s9gc,.s9globe.flip .s9gm{transform:none}.s9globe.flip g[clip-path]{transform:scaleX(-1)}
.s9side{grid-column:1/3;display:flex;flex-direction:column;align-items:center;gap:8px}.s9spin.land{grid-template-columns:auto auto auto}.s9spin.land .s9side{grid-column:auto}
.s9arr{display:flex;gap:18px}.s9rb{width:64px;height:56px;border-radius:18px;border:3px solid #fff;background:linear-gradient(#C9B8F8,#8C6CF0);color:#fff;font-size:24px;box-shadow:0 4px 0 #6A4AC8}
.s9spin.back .s9arr{display:none}
.s9dn{display:flex;gap:14px}.s9dc{display:flex;flex-direction:column;align-items:center;gap:2px;width:clamp(96px,18vmin,140px);border-radius:22px;border:3px solid #fff;background:linear-gradient(#FFFFFF,#EFE8FF);padding:8px;box-shadow:0 4px 0 rgba(90,60,160,.18)}
.s9dc svg{width:70%}.s9dc b{font-size:clamp(18px,3vmin,24px);color:#4A2A7A}
.s9pt{animation:s9pu 1.6s ease-in-out infinite}@keyframes s9pu{50%{opacity:.35}}
/* find9 */
.s9find{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}.s9find.land{flex-direction:row;justify-content:center}
.s9mapw{position:relative;width:min(100%,900px,calc((100vh - 300px)*2.24));min-width:300px}.s9find.land .s9mapw{width:min(78vw,calc((100vh - 130px)*2.24))}
.s9map{width:100%;display:block;border-radius:14px;box-shadow:0 4px 14px rgba(20,10,60,.25);cursor:pointer;touch-action:manipulation}
.s9map .s9on{font-size:7px;font-weight:800;fill:#fff;opacity:.9}
.s9map .s9ct.s9hv{stroke:#fff;stroke-width:1.6}.s9map .s9ct.s9fl{animation:s9fl 1.4s ease-in-out 2}.s9map .s9ct.s9got{stroke:#6FE3A8;stroke-width:2.2;filter:drop-shadow(0 0 3px #6FE3A8)}
@keyframes s9fl{50%{stroke:#fff;stroke-width:2.4;filter:brightness(1.1)}}
.s9map .s9lab text{font-size:7.5px;font-weight:800;fill:#4A2A7A}.s9map .s9lab.keep rect{fill:#DFFFEF}
.s9ring{position:absolute;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;border:5px solid #FFE27A;box-shadow:0 0 16px #FFE27A;pointer-events:none;animation:s9pu 1s ease-in-out infinite}
.s9tray{display:flex;align-items:center;justify-content:center}.s9bal{width:clamp(70px,13vmin,110px);border-radius:20px;background:rgba(255,255,255,.55);padding:4px}.s9bal svg{width:100%;display:block}
/* home9 */
.s9home{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9home.land{flex-direction:row;justify-content:center}
.s9zones{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(6px,1.6vmin,14px);width:min(100%,760px)}.s9home.n2 .s9zones{grid-template-columns:repeat(2,minmax(0,1fr))}
.s9home.land .s9zones{width:min(68vw,760px)}.s9home.land.n4 .s9zones{grid-template-columns:repeat(4,minmax(0,1fr))}
.s9zone{position:relative;border:none;border-radius:20px;overflow:hidden;min-height:clamp(96px,22vmin,180px);padding:0;box-shadow:0 4px 0 rgba(60,40,120,.18);background:#fff}
.s9zbg{position:absolute;inset:0;display:block}.s9zbg svg{width:100%;height:100%;display:block}
.s9zone>b,.s9zt>b{position:absolute;left:8px;top:6px;background:rgba(255,255,255,.92);border-radius:12px;padding:1px 10px;font-size:clamp(16px,2.6vmin,20px);color:#4A2A7A;z-index:1}
.s9zin{position:absolute;left:0;right:0;bottom:4px;display:flex;justify-content:center;gap:2px;flex-wrap:wrap}
.s9zone.split{display:grid;grid-template-rows:1fr 1fr}.s9zone.split .s9zt{position:relative;border:none;background:transparent;min-height:0}.s9zone.split .s9zt+.s9zt{border-top:3px dashed #7FB8E8}
.s9lost{display:flex;gap:clamp(6px,1.6vmin,14px);flex-wrap:wrap;justify-content:center}.s9home.land .s9lost{flex-direction:column;max-height:calc(100vh - 160px);flex-wrap:wrap}
.s9an{width:clamp(64px,13vmin,100px);aspect-ratio:1;border-radius:20px;border:3px solid #fff;background:linear-gradient(#FFFFFF,#F2ECFF);box-shadow:0 4px 0 rgba(90,60,160,.18);padding:4px}.s9an svg{width:100%;height:100%;display:block}
.s9zin .s9an{width:clamp(46px,8vmin,70px);border-width:2px;box-shadow:none;background:rgba(255,255,255,.75);animation:s9bob 2.4s ease-in-out infinite}
@keyframes s9bob{50%{transform:translateY(-4px)}}
/* month9 */
.s9mon,.s9sea{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9mon.land,.s9sea.land{flex-direction:row;justify-content:center}
.s9cal{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(4px,1vmin,8px);width:min(100%,720px)}.s9mon.land .s9cal{width:min(64vw,720px)}
.s9ms{aspect-ratio:80/84;border-radius:14px;border:3px dashed #B99CFF;background:rgba(255,255,255,.5);padding:0;display:grid;place-items:center;min-height:44px}.s9ms.fix{border:none;background:none}.s9ms svg{width:100%;display:block}.s9ms.on{border-style:solid;border-color:#6FE3A8}
.s9mtray{display:flex;gap:clamp(6px,1.4vmin,12px);flex-wrap:wrap;justify-content:center;max-width:min(100%,720px)}.s9mon.land .s9mtray,.s9sea.land .s9mtray{max-width:30vw}
.s9mc{width:clamp(58px,11vmin,92px);aspect-ratio:80/84;border:none;background:none;padding:0}.s9mc svg{width:100%;display:block;filter:drop-shadow(0 3px 0 rgba(90,60,160,.18))}
.s9ms .s9mc{width:100%}
.s9bsk{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(6px,1.4vmin,12px);width:min(100%,760px)}.s9sea.land .s9bsk{width:min(62vw,760px)}
.s9bk{position:relative;border-radius:22px;border:3px solid #fff;background:linear-gradient(#FFFFFF,#F2ECFF);min-height:clamp(120px,26vmin,220px);display:flex;flex-direction:column;align-items:center;padding:6px 4px;box-shadow:0 4px 0 rgba(90,60,160,.18)}
.s9bk.spring{background:linear-gradient(#FFF0F6,#FFD0E4)}.s9bk.summer{background:linear-gradient(#FFFBE0,#FFEFA0)}.s9bk.autumn{background:linear-gradient(#FFF2E4,#FFD8B0)}.s9bk.winter{background:linear-gradient(#EEF8FF,#D0ECFF)}
.s9bi{width:clamp(36px,7vmin,56px)}.s9bi svg{width:100%;display:block}.s9bk b{font-size:clamp(16px,2.6vmin,22px);color:#4A2A7A}
.s9bk .s9zin{position:static;margin-top:4px}.s9bk .s9mc{width:clamp(34px,6.4vmin,52px)}
/* tall9 */
.s9tall,.s9day,.s9tmp.ord{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9tall.land,.s9day.land,.s9tmp.ord.land{flex-direction:row;justify-content:center}
.s9slots{display:flex;gap:clamp(6px,1.4vmin,12px);justify-content:center}
.s9sl{position:relative;width:clamp(70px,14vmin,128px);min-height:clamp(96px,19vmin,170px);border-radius:18px;border:3px dashed #B99CFF;background:rgba(255,255,255,.55);padding:22px 4px 4px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
.s9sl>i{position:absolute;top:2px;left:0;right:0;font-style:normal;font-weight:800;font-size:clamp(14px,2.2vmin,18px);color:#7A5AB0}.s9sl.on{border-style:solid;border-color:#6FE3A8}
.s9sl .s9zin{position:static}.s9sl .s9tc{width:100%;box-shadow:none;border:none;background:transparent}
.s9ttray{display:flex;gap:clamp(6px,1.4vmin,12px);flex-wrap:wrap;justify-content:center}
.s9tc{width:clamp(70px,14vmin,128px);border-radius:18px;border:3px solid #fff;background:linear-gradient(#FFFFFF,#EEF6FF);padding:4px;box-shadow:0 4px 0 rgba(90,60,160,.18);display:flex;flex-direction:column;align-items:center}
.s9tc svg{width:100%;display:block;aspect-ratio:1}.s9tall.riv .s9tc svg{aspect-ratio:100/60}.s9tc b{font-size:clamp(14px,2.2vmin,18px);color:#2E7A58}.s9tc.s9tap{animation:s9pu2 1.6s ease-in-out infinite}
@keyframes s9pu2{50%{box-shadow:0 0 0 4px #FFE27A}}
.s9blk{display:flex;align-items:flex-end;justify-content:center;gap:clamp(10px,3vmin,30px);width:100%}
.s9bm{display:flex;align-items:flex-end;gap:6px;height:min(50vh,360px);background:linear-gradient(#DDF4FF,#F6FCFF);border-radius:20px;padding:10px 14px;box-sizing:border-box}
.s9bmt{height:calc(var(--h)*min(6.2vh,44px));aspect-ratio:1}.s9bmt svg{width:100%;height:100%;display:block}
.s9col{width:min(6.2vh,44px);height:calc(var(--h)*min(6.2vh,44px));border:3px dashed #FFB33A;border-radius:8px;display:flex;flex-direction:column-reverse;cursor:pointer;min-width:44px}
.s9col i{display:block;width:100%;aspect-ratio:1}.s9col i svg{width:100%;height:100%;display:block}
.s9bside{display:flex;flex-direction:column;align-items:center;gap:10px}.s9pile{display:flex;flex-direction:column;border:none;background:rgba(255,255,255,.6);border-radius:16px;padding:6px;width:64px}.s9pile svg{width:100%}
/* temp9 */
.s9tmp{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9tmp.land{flex-direction:row;justify-content:center}
.s9ths{display:flex;gap:clamp(10px,3vmin,30px);justify-content:center;align-items:flex-end}
.s9th{position:relative;border:none;background:rgba(255,255,255,.6);border-radius:18px;padding:6px 10px;width:clamp(64px,11vmin,96px)}.s9th svg{width:100%;display:block}
.s9th .s9tok{position:absolute;right:-18px;top:-6px;width:44px}
.s9thw{display:flex;flex-direction:column;align-items:center;gap:6px}
.s9ts{width:clamp(86px,16vmin,130px);min-height:clamp(70px,12vmin,100px);border-radius:16px;border:3px dashed #B99CFF;background:rgba(255,255,255,.55);padding:2px;position:relative}.s9ts.on{border-style:solid;border-color:#6FE3A8}.s9ts .s9zin{position:static}.s9ts .s9pc{width:100%;box-shadow:none}
.s9ttk{display:flex;justify-content:center}.s9tok{width:clamp(64px,12vmin,96px);border:none;background:rgba(255,255,255,.6);border-radius:50%;padding:6px}.s9tok svg{width:100%;display:block}
.s9pc{width:clamp(86px,16vmin,130px);border-radius:16px;border:3px solid #fff;background:#fff;padding:3px;box-shadow:0 4px 0 rgba(90,60,160,.18);display:flex;flex-direction:column;align-items:center}
.s9pc b{font-size:clamp(14px,2.2vmin,17px);color:#4A2A7A}
.s9pl{position:relative;display:block;width:100%;aspect-ratio:160/100;border-radius:12px;overflow:hidden}.s9pl>svg{width:100%;height:100%;display:block}
.s9pl .s9dk{position:absolute;inset:0;background:rgba(30,24,90,.55)}.s9pl .s9mo,.s9pl .s9su{position:absolute;right:4%;top:4%;width:30%}.s9pl .s9mo svg,.s9pl .s9su svg{width:100%;display:block}
.s9thc svg{height:clamp(80px,15vmin,130px);width:auto!important;aspect-ratio:auto!important}
/* chart9 */
.s9cht{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}.s9cht.land{flex-direction:row;justify-content:center;align-items:flex-end;flex-wrap:wrap}
.s9park{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:min(100%,640px);background:linear-gradient(#E8FFE8,#C8F0C8);border-radius:18px;padding:8px}.s9cht.land .s9park{max-width:40vw}.s9park.done{display:none}
.s9it{border:none;background:rgba(255,255,255,.7);border-radius:14px;padding:3px;width:clamp(50px,9vmin,72px);aspect-ratio:1}.s9it svg{width:100%;height:100%;display:block}
.s9cols{display:flex;gap:clamp(10px,3vmin,26px);align-items:flex-end;justify-content:center}
.s9cc{display:flex;flex-direction:column;align-items:center;border:none;background:rgba(255,255,255,.6);border-radius:16px;padding:6px;gap:4px}.s9cc.ask{animation:s9pu2 1.6s infinite}
.s9cells{display:flex;flex-direction:column-reverse;gap:2px}.s9cells i{width:clamp(44px,8vmin,64px);height:clamp(22px,min(4.4vmin,calc((100vh - 340px)/var(--r))),40px);min-height:16px;border:2px dashed #D0C4F0;border-radius:6px;display:grid;place-items:center;box-sizing:border-box}
.s9cells i.on{border:2px solid #fff;background:#fff}.s9cells i svg{height:100%;width:auto}
.s9clab{display:flex;flex-direction:column;align-items:center}.s9clab svg{width:clamp(44px,8vmin,64px);height:auto;border-radius:8px}.s9clab b{font-size:clamp(14px,2.2vmin,17px);color:#4A2A7A}
.s9cq:empty{display:none}
/* land9 */
.s9land{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}
.s9sky{width:min(100%,820px);display:flex;justify-content:center;background:linear-gradient(#BFE6FF,#EAF8FF);border-radius:20px;padding:6px 0}.s9bal.big{width:clamp(80px,15vmin,130px)}
.s9spots{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:clamp(6px,1.4vmin,12px);width:min(100%,820px)}.s9spots.n2{--n:2}.s9spots.n3{--n:3}.s9spots.n4{--n:4}
.s9sp{position:relative;border:none;border-radius:18px;overflow:hidden;aspect-ratio:1;max-height:calc(100vh - 380px);padding:0;box-shadow:0 4px 0 rgba(60,40,120,.18);min-height:80px}.s9sp svg{width:100%;height:100%;display:block}
.s9sp b{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);background:rgba(255,255,255,.92);border-radius:12px;padding:1px 10px;font-size:clamp(16px,2.6vmin,20px);color:#4A2A7A;white-space:nowrap}.s9sp b:empty{display:none}
.s9land.land{flex-direction:row;align-items:stretch}.s9land.land .s9sky{width:auto;flex-direction:column;justify-content:center;padding:6px}.s9land.land .s9spots{width:min(70vw,calc((100vh - 140px)*var(--n,4)))}.s9land.land .s9sp{max-height:none}
/* pin9 */
.s9pin{display:flex;flex-direction:column;align-items:center;gap:clamp(8px,2.4vmin,22px);width:100%}
.s9pinrow{display:flex;align-items:center;justify-content:center;gap:clamp(10px,3vmin,28px)}
.s9cons,.s9tones{display:flex;flex-direction:column;gap:12px}.s9tones:empty{display:none}
.s9zy{width:clamp(80px,17vmin,150px);min-height:clamp(80px,17vmin,150px);border-radius:26px;display:grid;place-items:center;font-size:clamp(46px,10vmin,90px);font-weight:700;color:#4A2A7A;border:3px solid #fff;box-shadow:0 5px 0 rgba(90,60,160,.25);padding:6px 0;box-sizing:border-box}
.s9c{background:linear-gradient(#FFD0E4,#FF9FC8)}.s9v{background:linear-gradient(#DDF4FF,#A8DDFF);outline:3px dashed #6FB8F0;outline-offset:-10px}
.s9v.merged{outline:none;background:linear-gradient(#FFF6D0,#FFE27A);font-size:clamp(36px,7.4vmin,62px)}
.s9tk{width:clamp(56px,10vmin,80px);height:clamp(56px,10vmin,80px);border-radius:20px;border:3px solid #fff;background:linear-gradient(#E6FFE8,#9FE8B8);font-size:clamp(34px,7vmin,56px);color:#2E7A58;font-weight:800;box-shadow:0 4px 0 rgba(46,122,88,.3)}.s9tk:disabled{opacity:.45}
.s9pin.hard .s9cons{flex-direction:row}.s9pin.hard .s9zy{width:clamp(72px,13vmin,110px);min-height:clamp(72px,13vmin,110px)}
.s9arw{width:clamp(40px,7vmin,64px);opacity:.9}
@media (max-aspect-ratio:1/1){.s9pin.hard .s9pinrow{flex-direction:column;gap:8px}.s9pin.hard .s9arw{transform:rotate(90deg)}.s9pin.hard .s9tones{flex-direction:row}}
.s9zv{display:inline-flex;flex-direction:column;align-items:center;position:relative;line-height:1.02;vertical-align:middle}.s9zv>span{position:relative;display:block}.s9tm{position:absolute;right:-.62em;top:10%;font-style:normal;font-size:.62em;line-height:1}
.s9pics{display:flex;gap:clamp(10px,2.6vmin,24px);justify-content:center;min-height:clamp(84px,18vmin,150px)}
.s9pic{width:clamp(88px,18vmin,150px);height:clamp(88px,18vmin,150px);border-radius:24px;background:#fff;border:3px solid #E8DEFF;box-shadow:0 5px 0 rgba(90,60,160,.18);padding:8px;animation:s9in .4s both;animation-delay:var(--dl)}
.s9pic svg{width:100%;height:100%}.s9pinq{display:inline-block;width:1.9em;height:1.9em;vertical-align:middle;background:#fff;border-radius:12px;padding:2px}.s9pinq svg{width:100%;height:100%}
/* clock9 */
.s9clk{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9clk.land{flex-direction:row;justify-content:center}
.s9face{width:min(60vmin,340px);aspect-ratio:1}.s9face svg{width:100%;height:100%;display:block;touch-action:none;cursor:grab}.s9clk.land .s9face{width:min(calc(100vh - 170px),340px)}
.s9cside{display:flex;align-items:center;gap:14px}.s9clk.land .s9cside{flex-direction:column}
.s9per{display:flex;flex-direction:column;align-items:center;width:clamp(90px,16vmin,130px)}.s9per svg{width:100%;border-radius:14px}.s9per small{font-size:clamp(16px,2.4vmin,20px);font-weight:800;color:#4A2A7A}
.s9dyc svg{aspect-ratio:120/90!important}
/* temp9 pair、month9 cal／bday */
.s9tmp.pair .s9th{display:flex;flex-direction:column;align-items:center;gap:4px;width:clamp(120px,24vmin,200px);padding:8px}.s9prp{display:block;width:100%;aspect-ratio:1.3;border-radius:12px;overflow:hidden}.s9prp svg{width:100%;height:100%;display:block}
.s9tmp.pair .s9th>svg{width:46%}.s9tmp.pair .s9th b{font-size:clamp(16px,2.6vmin,20px);color:#4A2A7A}.s9tmp.pair .s9th .s9tok{position:absolute;right:-10px;top:-10px;width:52px}
.s9calq{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9calq.land{flex-direction:row;justify-content:center}
.s9cpage{background:#fff;border-radius:18px;padding:8px 10px;box-shadow:0 4px 0 rgba(90,60,160,.18);width:min(92vw,380px)}.s9ch{text-align:center;font-weight:800;color:#4A2A7A;font-size:20px;background:#FFB0CF;border-radius:12px;margin-bottom:4px}.s9ch b{font:800 30px/1.2 var(--latin,'Baloo 2',sans-serif)}
.s9cg{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}.s9cg i{font-style:normal;text-align:center;font:700 clamp(14px,2.4vmin,18px)/1.7 var(--latin,'Baloo 2',sans-serif);color:#5A4A7A;border-radius:8px}.s9cg i.h{font-family:inherit;color:#B07AC8;font-size:clamp(14px,2.4vmin,16px)}
.s9cg i.td{background:#FFE27A;box-shadow:0 0 0 3px #FF8FB8;color:#4A2A7A}
.s9cside2{display:flex;flex-direction:column;align-items:center;gap:10px}.s9sent{font-size:clamp(20px,3.6vmin,30px);font-weight:800;color:#4A2A7A;background:rgba(255,255,255,.9);border-radius:18px;padding:8px 14px;display:flex;align-items:center;gap:6px}
.s9blank{min-width:64px;min-height:56px;border-radius:14px;border:3px dashed #B99CFF;background:#F6F2FF;font:800 30px/1 var(--latin,'Baloo 2',sans-serif);color:#4A2A7A}.s9blank.on{border-style:solid;border-color:#6FE3A8;background:#fff}
.s9ncards{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.s9nc{min-width:60px;min-height:56px;border-radius:16px;border:3px solid #fff;font:800 28px/1 var(--latin,'Baloo 2',sans-serif);color:#fff;box-shadow:0 4px 0 rgba(90,60,160,.25)}.s9nc.m{background:linear-gradient(#FFB0CF,#FF7FAE)}.s9nc.d{background:linear-gradient(#B99CFF,#8C6CF0)}
.s9bd{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9bd.land{flex-direction:row;justify-content:center}.s9bdl{display:flex;align-items:flex-end;gap:8px}.s9bear{width:clamp(70px,13vmin,110px)}.s9bear svg{width:100%}
.s9cake{width:clamp(64px,12vmin,96px);border:none;background:rgba(255,255,255,.6);border-radius:18px;padding:4px}.s9cake svg{width:100%;display:block}.s9cake.on{position:absolute;right:-6px;top:-10px;width:50px;background:none}.s9ms.bd{position:relative;border-style:solid;border-color:#fff;background:transparent}
@media (prefers-reduced-motion:reduce){.s9pt,.s9ring,.s9tc.s9tap,.s9cc.ask,.s9zin .s9an,.s9pic,.s9num,.s9map .s9ct.s9fl{animation:none!important}}
body.lite .s9pt,body.lite .s9ring,body.lite .s9zin .s9an,body.lite .s9tc.s9tap,body.lite .s9cc.ask{animation:none!important}
`;document.head.appendChild(st);
}catch(e){console.log('m8te_learn9',e)}
}).toString()+')()')})();
