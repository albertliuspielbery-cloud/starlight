/* ---- f_hero：小學運動服（公主 gym31、王子 b_gym31）、黃色通學帽 cap31。照第九季 S51 的 JK／PAT／BOOT／BJ／BS 表掛法 ---- */
const GYM={w:'#FAFCFF',w2:'#E4EAF6',b:'#4A78D8',nv:'#3E5AB8',st:'#FFD24D'};
const S61DRESS={gym31:{shape:'short',c:'#4E70D2',l:'#86A4EC',dk:'#3652A8',pat:'s61gym',pc:'#FFFFFF',idol:{s51:'gym31',sl:GYM.w,se:GYM.b,sh:'#FFFFFF'}}};
const S61BOY={b_gym31:{n:'小學運動服',k:'tee',shorts:1,c:'#FFFFFF',l:'#FFFFFF',p:GYM.nv,s:'#FFFFFF',s51:{t:'gym31'},chapter:61}};
S61BOY.gym31=Object.assign({},S61BOY.b_gym31);
const S61PAT={s61gym:(x,y,c,i)=>{if(i!==0)return '';return SL('M45 110 L41.6 136 M60 111 V139 M75 110 L78.4 136','#3652A8',1.1,' opacity=".55"')+SL('M31.4 127.6 Q60 135.6 88.6 127.6','#FFFFFF',2.4)+SL('M30.6 132.6 Q60 140.8 89.4 132.6','#FFFFFF',1.4,' opacity=".9"')}};
const gymStar=(x,y,r)=>P(star5(x,y,r),GYM.st)+C(x,y,r*.32,'#FFFFFF',' opacity=".8"');
const S61JK={gym31:(g,D,J)=>{
 let o=P('M47 76.6 Q35 76 30.6 89.6 L39.6 95.4 Q41 89 46.6 86Z M73 76.6 Q85 76 89.4 89.6 L80.4 95.4 Q79 89 73.4 86Z',GYM.w)+P('M33 84 Q36 79 42 78','none',' stroke="#E4EAF6" stroke-width="1.4"')+SL('M31 90 L39.6 95.2 M89 90 L80.4 95.2',GYM.b,2);
 o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',GYM.w)+P('M44 98 Q60 101 76 98 L76 104 H44Z',GYM.w2,' opacity=".6"');
 o+=SL('M53 77.6 Q60 83.4 67 77.6',GYM.b,2.2)+SL('M46.4 82 Q45 92 45.4 103 M73.6 82 Q75 92 74.6 103',GYM.b,1,' opacity=".7"')+SL('M44.4 103.2 H75.6',GYM.b,1.6);
 return o+gymStar(67,89,3.4)+SL('M48 84 Q47 90 48 96','#FFFFFF',1.4,' opacity=".8"')}};
const S61BOOT={gym31:J=>{const fy=166;return [52,66].map(x=>R(x-4.4,fy-13,8.8,9,'#FFFFFF',2)+SL(`M${x-4.4} ${fy-12} H${x+4.4}`,GYM.b,1.2)+
 P(`M${x-5} ${fy-5.4} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,'#FFFFFF')+
 SL(`M${x-5.4} ${fy+1.8} H${x+9.6}`,'#D4DAEA',1.4)+R(x-3.6,fy-4.6,9.6,2.6,'#7EC6F0',1.2)).join('')}};
const S61BJ={gym31:(g,F,J)=>SL('M52 76.6 Q60 83 68 76.6',GYM.b,2.6)+SL('M43 81 Q41.6 100 41.4 120 M77 81 Q78.4 100 78.6 120',GYM.b,1.1,' opacity=".6"')+
 P('M39.4 116.6 Q60 121.6 80.6 116.6 L81 122 Q60 127 39 122Z',GYM.b)+gymStar(69,90,4)+SL('M46 84 Q44.6 92 45.6 100','#FFFFFF',1.6,' opacity=".6"')+
 R(45.4,155,13.2,3,'#7EC6F0',1.4)+R(61.4,155,13.2,3,'#7EC6F0',1.4)};
const S61BS={gym31:J=>''};
// 黃色通學帽（公主 120×172 座標；王子往下 3）：圓圓的帽子＋一圈短帽沿＋反光帶＋小星星
const capIn=(dy=0)=>{const g=uid('cp');return `<g class="s61hat" transform="translate(0 ${dy})"><defs>${rg(g,[[0,'#FFF2A0'],[.55,'#FFD84A'],[1,'#F2B420']],.38,.25,.9)}</defs>`+
 P('M25 31 Q60 43 95 31 Q98 36 90 38.6 Q60 47 30 38.6 Q22 36 25 31Z','#F0B828')+P('M26.6 30.4 Q60 41.4 93.4 30.4 Q91.6 34 86.6 35.4 Q60 42.6 33.4 35.4 Q28.4 34 26.6 30.4Z','#FFD43C')+
 P('M31 32 Q28 5 60 3 Q92 5 89 32 Q60 39 31 32Z',`url(#${g})`)+
 P('M30.2 24.6 Q60 31.4 89.8 24.6 L90 30 Q60 37 30 30Z','#F2F4FA')+P('M30.2 24.6 Q60 31.4 89.8 24.6 L89.9 26.2 Q60 33 30.1 26.2Z','#FFFFFF',' opacity=".8"')+
 SL('M44 6.4 Q41 16 42 25 M76 6.4 Q79 16 78 25','#E8A820',1,' opacity=".5"')+C(60,3.6,2.6,'#F0B020')+P(star5(73,16,4),'#FFFFFF',' opacity=".95"')+
 SL('M38 19 Q40 9 50 6','#FFFFFF',2.2,' opacity=".55"')+'</g>'};
const S61X={DRESS:S61DRESS,BOY:S61BOY,DRESS_NAME:{gym31:'小學運動服',b_gym31:'小學運動服'},HEAD:{cap31:{c:'#FFD84A',name:'黃色通學帽'}},
 HAT:{cap31:capIn},ICON:{get cap31(){return `<svg viewBox="14 -4 92 54" aria-hidden="true">${capIn(0)}</svg>`}},
 PAT:S61PAT,JK:S61JK,BOOT:S61BOOT,BJ:S61BJ,BS:S61BS};
const insTop61=(s,add)=>{let i=s.lastIndexOf('</g>');const secs=s.match(/data-rs="([a-z]+)"/g);if(secs&&secs[secs.length-1]==='data-rs="head"')i=s.lastIndexOf('</g>',i-1);return i>0?s.slice(0,i)+add+s.slice(i):s};
S61X.wrapPrincess=fn=>function(look){const s=fn.apply(this,arguments);if(!look||look.head!=='cap31')return s;return insTop61(s,capIn(0))};
S61X.wrapBoy=fn=>function(look){const s=fn.apply(this,arguments);if(!look||look.head!=='cap31')return s;return insTop61(s,capIn(3))};
// 掛進遊戲：衣服登記到 DRESS／BFIT、畫法加進 S51 的表（S51 的掛勾已經是動態查表）、帽子包一層 princess／boySVG。可以重複呼叫。
S61X.hook=function(){const E=G.__ev;if(typeof E!=='function')return false;
 try{const S51=G.S51;if(S51){if(typeof S51.hook==='function')S51.hook(true);['PAT','JK','BOOT','BJ','BS'].forEach(k=>{if(!S51[k])S51[k]={}});Object.assign(S51.PAT,S61PAT);Object.assign(S51.JK,S61JK);Object.assign(S51.BOOT,S61BOOT);Object.assign(S51.BJ,S61BJ);Object.assign(S51.BS,S61BS)}}catch(e){console.log('s61 tables',e)}
 try{const DR=E('DRESS'),BF=E('BFIT');Object.keys(S61DRESS).forEach(k=>{DR[k]=Object.assign({},S61DRESS[k])});Object.keys(S61BOY).forEach(k=>{BF[k]=Object.assign({},S61BOY[k])})}catch(e){console.log('s61 reg',e)}
 if(G.__s61hat)return true;G.__s61hat=1;
 try{E('princess=window.S61.wrapPrincess(princess);boySVG=window.S61.wrapBoy(boySVG)');if(G.RIG&&G.RIG.girl){G.RIG.girl=S61X.wrapPrincess(G.RIG.girl);if(G.RIG.boy)G.RIG.boy=S61X.wrapBoy(G.RIG.boy)}}catch(e){console.log('s61 hat',e)}
 return true};
