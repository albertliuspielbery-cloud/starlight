/* ---- d_pets：寵物 蜜蜂嗡嗡 bee31（120×120，朝右、會飛）、小倉鼠豆豆 hamster31（100×100，正面坐著、會站起來走） ---- */
/* 蜜蜂：部位 class
 *   .b31sh 地上的影子（不跟著飄）　.b31fly 身體整組（飄、轉彎傾斜）　.b31wgL 遠側翅膀　.b31wgR 近側翅膀　.b31hd 頭　.b31an 觸角　.blink 眼睛　.b31lg 小腳
 * 倉鼠：.pbbody 坐著的身體（走路時藏起來，換 PET28.quad 站起來的身體）　.h31hd 頭　.h31wh 鬍鬚　.h31ns 鼻子　.h31nib 捧種子的小手　.blink 眼睛 */
const BEE={y:'#FFD54A',y1:'#FFE88A',y2:'#F2A42A',st:'#6A4A3A',wg:'#EAF7FF'};
const beeDefs=g=>`<defs>${rg(g+'b',[[0,BEE.y1],[.55,BEE.y],[1,BEE.y2]],.4,.3,.75)}${rg(g+'h',[[0,'#FFF0A8'],[.6,'#FFDA5A'],[1,'#F2B03A']],.38,.3,.8)}${lg(g+'w',[[0,'#FFFFFF',.95],[1,'#BFE6FF',.55]],1,1)}<clipPath id="${g}c"><ellipse cx="52" cy="66" rx="31" ry="26"/></clipPath></defs>`;
const beeWing=(g,x,y,rx,ry,rot,op=1)=>E(x,y,rx,ry,`url(#${g}w)`,` transform="rotate(${rot} ${x} ${y})" opacity="${op}"`)+SL(`M${n(x-rx*.6)} ${n(y+ry*.2)} Q${n(x)} ${n(y-ry*.3)} ${n(x+rx*.6)} ${n(y-ry*.1)}`,'#FFFFFF',1.1,` transform="rotate(${rot} ${x} ${y})" opacity=".8"`)+E(x-rx*.25,y-ry*.35,rx*.35,ry*.18,'#FFFFFF',` transform="rotate(${rot} ${x} ${y})" opacity=".7"`);
function beeBody(g,mood,o={}){let s='';
 // 遠側翅膀（身體後面）
 s+=`<g class="b31wgL" style="transform-box:view-box;transform-origin:58px 46px">${beeWing(g,44,30,17,10,-30,.75)+beeWing(g,36,42,10,6,-12,.6)}</g>`;
 // 小腳（收在肚子下）
 s+=`<g class="b31lg">${[[44,88,-14],[54,91,-4],[64,89,8]].map(([x,y,r])=>`<path d="M${x} ${y-4} q-1 4 1 7" stroke="${BEE.st}" stroke-width="3" fill="none" stroke-linecap="round" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>`;
 // 身體：圓滾滾、黃色＋深咖啡條紋（柔和），尾巴圓圓的（不畫刺）
 s+=E(52,66,31,26,`url(#${g}b)`);
 s+=`<g clip-path="url(#${g}c)">${P('M30 40 Q22 66 30 92 L40 92 Q32 66 40 40Z',BEE.st,' opacity=".88"')+P('M50 38 Q42 66 50 94 L60 94 Q52 66 60 38Z',BEE.st,' opacity=".88"')+E(26,66,6,20,BEE.st,' opacity=".5"')}</g>`;
 s+=E(52,80,20,7,'#FFFFFF',' opacity=".14"')+hi(44,50,10,4,.5,-18)+hi(58,47,3,1.6,.6);
 // 脖子毛毛
 s+=[[70,50],[72,58],[71,66],[69,73]].map(([x,y])=>C(x,y,4.6,'#FFF0B8')).join('');
 // 頭
 let h=`<g class="b31an" style="transform-box:view-box;transform-origin:84px 34px">${SL('M80 34 Q74 22 70 16','#6A4A3A',2.6)+C(70,15,4,'#6A4A3A')+C(68.8,13.8,1.4,'#FFFFFF',' opacity=".6"')}</g>`;
 h+=`<g class="b31an b31an2" style="transform-box:view-box;transform-origin:90px 34px">${SL('M89 33 Q92 20 98 14','#6A4A3A',2.6)+C(98.6,13.4,4,'#6A4A3A')+C(97.4,12.2,1.4,'#FFFFFF',' opacity=".6"')}</g>`;
 h+=C(86,52,21,`url(#${g}h)`)+hi(78,40,6,3,.55,-25);
 if(mood==='sleep')h+=SL('M78 52 q3.4 2.6 6.8 0 M90 51 q3 2.4 6 0','#3A2A2A',1.8);
 else if(mood==='happy')h+=happyEyes(81.6,93.4,51,3,'#2A1E36');
 else h+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(81.2,50.4,4.4,5.4)}${eye(94.4,49.8,3.8,4.8)}</g>`;
 h+=cheek(75,60,3.6,.7)+cheek(100,58.6,3,.7);
 h+=mood==='sleep'?SL('M86 62 q2.4 1.4 4.6 0','#7A3A3A',1.4):mood==='happy'?openM(88,61.4,3,2.6):smile(88,61.6,3,2.4,'#7A3A3A',1.6);
 s+=`<g class="b31hd" style="transform-box:view-box;transform-origin:76px 64px">${h}</g>`;
 if(o.pot)s+=o.pot;
 // 近側翅膀（身體前面，大片透明）
 s+=`<g class="b31wgR" style="transform-box:view-box;transform-origin:60px 44px">${beeWing(g,52,24,20,11.6,-38)+beeWing(g,42,36,12,7,-16,.85)}</g>`;
 return s}
const honeyPot=(x,y,s=1)=>T(x,y,s,P('M-9 -4 Q-11 8 -6 12 H6 Q11 8 9 -4Z','#F2B84A')+R(-10,-8,20,5,'#E89A3A',2.4)+P('M-9 -6 Q-4 -2 -2 2 Q0 -2 2 -6Z','#FFD24D')+E(-3,4,2.4,3.4,'#FFFFFF',' opacity=".35"')+C(-2,3,1.4,'#FFE9A0'));
const flowerPerch=(x,y,s=1)=>T(x,y,s,SL('M0 0 Q-3 14 2 30','#5DAA5A',3.4)+E(-8,18,8,3.6,'#7CC46A',' transform="rotate(-30 -8 18)"')+E(8,24,7,3,'#7CC46A',' transform="rotate(24 8 24)"')+
 [0,60,120,180,240,300].map(a=>E(Math.cos(a*D2R)*10,Math.sin(a*D2R)*4.4-2,7,4.4,a%120?'#FF9AB8':'#FFB8CC',` transform="rotate(${a/6} ${n(Math.cos(a*D2R)*10)} ${n(Math.sin(a*D2R)*4.4-2)})"`)).join('')+E(0,-3,7,3.6,'#FFCB4D')+E(-1,-4,3,1.4,'#FFF2A8'));
const PSV61=(k,c,a='',vb)=>`<svg viewBox="${vb||(k==='bee31'?'0 0 120 120':'0 0 100 100')}" ${a||''} aria-hidden="true" data-pk="${k}">${c}</svg>`;
function beeSVG(mood='normal',o={}){const g=uid('be');let s=beeDefs(g);
 s+=`<g class="b31sh">${E(56,112,26,3.6,'#3A2A5A',' opacity=".12"')}</g>`;
 s+=`<g class="b31fly" style="transform-box:view-box;transform-origin:56px 66px">${beeBody(g,mood,o)}</g>`;
 if(o.extra)s+=o.extra;return s}
// 停在花上（樣張和寵物小屋「停下來」那一格；花在身體底下，翅膀收起來）
const petalsFront=(x,y,k)=>T(x,y,k,[[-12,1,-14],[12,1,14],[0,3,0]].map(([a,b,r],i)=>E(a,b,8,4.6,i===2?'#FFB8CC':'#FF9AB8',` transform="rotate(${r} ${a} ${b})"`)).join('')+E(0,0,6,2,'#FFCB4D',' opacity=".8"'));
function beeLand(a=''){const g=uid('bl');let s=beeDefs(g)+E(60,146,46,4,'#3A2A5A',' opacity=".1"')+flowerPerch(58,104,3)+`<g class="b31fly b31landed" style="transform-box:view-box;transform-origin:56px 66px"><g transform="translate(2 2)">${beeBody(g,'happy')}</g></g>`+petalsFront(58,104,3);return PSV61('bee31',s,a,'-18 -6 152 156')}
/* 倉鼠豆豆 */
const HM={c:'#F2B872',c1:'#FFD9A8',c2:'#D8965A',bl:'#FFF4E2',pk:'#FFB0C0'};
function hamSit(mood='normal',o={}){const g=uid('hm');let s=`<defs>${rg(g+'b',[[0,HM.c1],[.6,HM.c],[1,HM.c2]],.4,.3,.8)}${rg(g+'h',[[0,'#FFE4BC'],[.6,HM.c],[1,HM.c2]],.38,.3,.8)}</defs>`+shd(50,96,26,3.4,.15);
 s+=`<g class="pbbody">`+E(40,92.6,6,3.2,HM.pk)+E(60,92.6,6,3.2,HM.pk)+SL('M37.6 93.6 v-1.6 M40 94 v-1.6 M42.4 93.6 v-1.6 M57.6 93.6 v-1.6 M60 94 v-1.6 M62.4 93.6 v-1.6','#E88AA0',.8)+
  E(50,72,28,22,`url(#${g}b)`)+E(50,77,18,15,HM.bl)+hi(36,62,6,3,.35,-30)+E(26,78,3,4,HM.c2,' opacity=".5"')+'</g>';
 // 頭（頰囊鼓鼓、小粉紅耳朵）
 let h=C(31,27,7.4,HM.c2)+C(31,27,4.6,HM.pk)+C(69,27,7.4,HM.c2)+C(69,27,4.6,HM.pk)+C(29.6,25.6,1.6,'#FFFFFF',' opacity=".5"');
 h+=E(50,44,23,19.6,`url(#${g}h)`)+E(30.6,52,9.4,8.6,HM.c1)+E(69.4,52,9.4,8.6,HM.c1)+E(50,53,14,9,HM.bl)+E(50,30,4,7,HM.c2,' opacity=".45"')+hi(40,32,6,2.6,.5,-20);
 h+=cheek(30,53,4.4,.55)+cheek(70,53,4.4,.55);
 if(mood==='sleep')h+=SL('M38 44 q3.4 2.6 6.8 0 M55.2 44 q3.4 2.6 6.8 0','#3A2A2A',1.6);
 else if(mood==='happy')h+=happyEyes(41.4,58.6,43,2.8);
 else h+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(41.4,43,3.4,4)}${eye(58.6,43,3.4,4)}</g>`;
 h+=`<g class="h31ns" style="transform-box:fill-box;transform-origin:50% 50%">${P('M47.6 48.4 Q50 47 52.4 48.4 Q51.6 51 50 51.4 Q48.4 51 47.6 48.4Z','#FF8FA8')+hi(49.4,48.6,.9,.5,.7)}</g>`;
 h+=SL('M50 51.4 V53 M47.4 54 Q48.8 55.6 50 53.6 Q51.2 55.6 52.6 54','#8A4A3A',1)+R(48.7,54,1.3,2,'#FFFFFF',.4)+R(50.1,54,1.3,2,'#FFFFFF',.4);
 h+=`<g class="h31wh" style="transform-box:fill-box;transform-origin:100% 50%">${SL('M40 50 L27 47 M40 52.4 L26.6 53 M40.4 54.4 L28.6 58','#C89070',.8,' opacity=".85"')}</g>`;
 h+=`<g class="h31wh h31wh2" style="transform-box:fill-box;transform-origin:0% 50%">${SL('M60 50 L73 47 M60 52.4 L73.4 53 M59.6 54.4 L71.4 58','#C89070',.8,' opacity=".85"')}</g>`;
 s+=`<g class="h31hd pbhead" style="transform-box:view-box;transform-origin:50px 62px">${h}</g>`;
 // 捧著小種子（葵花子）啃
 if(mood!=='sleep'&&!o.noSeed)s+=`<g class="pbbody h31nibw"><g class="h31nib" style="transform-box:view-box;transform-origin:50px 64px">${P('M50 54.6 Q53.6 58 52.6 64 Q50 66.6 47.4 64 Q46.4 58 50 54.6Z','#5A5060')+SL('M50 56.4 V64','#F4F0E8',1.2)+SL('M48.4 59 V63.4 M51.6 59 V63.4','#F4F0E8',.7,' opacity=".7"')+
  E(44.6,62.6,4,3.4,HM.c1)+E(55.4,62.6,4,3.4,HM.c1)+SL('M42.6 61.4 l1.2 1 M44.4 60.6 l.8 1.2 M57.4 61.4 l-1.2 1 M55.6 60.6 l-.8 1.2',HM.c2,.7)}</g></g>`;
 if(o.extra)s+=o.extra;return s}
function hamCurl(){const g=uid('hc');return `<defs>${rg(g,[[0,HM.c1],[.6,HM.c],[1,HM.c2]],.4,.3,.8)}</defs>`+shd(50,96,30,3.4,.15)+E(50,80,30,17,`url(#${g})`)+C(70,70,6,HM.c2)+C(70,70,3.6,HM.pk)+E(60,82,12,9,HM.c1)+SL('M56 80 q3 2.4 6 0','#3A2A2A',1.4)+cheek(64,85,3,.5)+E(52,82,2,1.4,'#FF8FA8')+hi(38,70,8,3,.35,-15)+`<g class="rd4tw">${P(star5(84,56,4),'#FFF2A8')}</g>`+``+SL('M80 38 h6 l-6 7 h6','#8A7AD8',1.8)+``}
// 姿勢（寵物小屋：睡覺、吃、玩、洗澡、刷牙）
const SPK61=(x,y,r)=>P(star5(x,y,r),'#FFF2A8');
const bubbles=pts=>pts.map(([x,y,r],k)=>`<g class="rd4bob" style="animation-delay:${k*.3}s">${C(x,y,r,'#E8F8FF',' opacity=".85" stroke="#9AD8F2" stroke-width="1"')}${C(x-r*.35,y-r*.35,r*.3,'#FFFFFF')}</g>`).join('');
function petPose(kind,act,a=''){
 if(kind==='bee31'){
  if(act==='sleep')return PSV61('bee31',(()=>{const g=uid('bs');return beeDefs(g)+flowerPerch(58,104,3)+`<g transform="translate(2 2)">${beeBody(g,'sleep')}</g>`+petalsFront(58,104,3)+`<g class="rd4tw">${SPK61(104,26,4)}</g>`+SL('M98 8 h7 l-7 8 h7','#8A7AD8',2)+``})(),a,'-18 -6 152 156');
  if(act==='eat')return PSV61('bee31',beeSVG('happy',{pot:honeyPot(70,84,1.1)}),a);
  if(act==='play')return PSV61('bee31',beeSVG('happy',{extra:`<g transform="translate(16 92)">${C(0,0,8,'#FF8FB8')}${SL('M-8 0 Q0 4 8 0','#FFFFFF',1.6)}</g><g class="rd4tw">${SPK61(16,70,4)+SPK61(104,24,3)}</g>`}),a);
  if(act==='bath')return PSV61('bee31',beeSVG('happy',{extra:bubbles([[26,30,6],[104,30,7],[18,76,5],[104,84,6]])}),a);
  if(act==='brush')return PSV61('bee31',beeSVG('happy',{extra:`<g class="rd4tw">${[[30,24,5],[108,40,4],[18,80,4]].map(([x,y,r])=>SPK61(x,y,r)).join('')}</g>`}),a);
  if(act==='land')return beeLand(a);
  return PSV61('bee31',beeSVG(),a)}
 if(act==='sleep')return PSV61('hamster31',hamCurl(),a);
 if(act==='eat')return PSV61('hamster31',hamSit('happy',{extra:`<g transform="translate(80 88)">${E(0,4,12,4,'#C8CCD8')+P('M-10 0 Q0 8 10 0 L8 -3 H-8Z','#7EC6F0')+[-5,0,5].map(x=>C(x,-4,2.4,'#FFE08A')).join('')}</g>`}),a);
 if(act==='play')return PSV61('hamster31',hamSit('happy',{noSeed:1,extra:`<g transform="translate(16 80)">${C(0,0,9,'none',' stroke="#B8A4F4" stroke-width="3"')+SL('M-9 0 H9 M0 -9 V9','#D8CCFA',1.4)}</g><g class="rd4tw">${SPK61(84,30,4)}</g>`}),a);
 if(act==='bath')return PSV61('hamster31',hamSit('happy',{noSeed:1,extra:bubbles([[20,30,6],[82,24,7],[14,70,5],[88,66,5]])}),a);
 if(act==='brush')return PSV61('hamster31',hamSit('happy',{extra:`<g class="rd4tw">${[[18,26,5],[84,30,4],[14,72,4]].map(([x,y,r])=>SPK61(x,y,r)).join('')}</g>`}),a);
 return PSV61('hamster31',hamSit(),a)}
const PET61={
 bee31:(a='',acc,st)=>PSV61('bee31',beeSVG(),a),
 hamster31:(a='',acc,st)=>PSV61('hamster31',hamSit(),a),
 pose:(kind,act,a)=>petPose(kind,act,a),
 land:a=>beeLand(a),
 preview:(kind,a)=>kind==='bee31'?PSV61('bee31',beeSVG(),a):PSV61('hamster31',hamSit(),a),
 // 剪影（寵物小屋還沒換到時用；沒有五官，紫色）
 sil:(kind,a='',c='#8C7CE6')=>{let s=(kind==='bee31'?PET61.bee31():PET61.hamster31()).replace(/<g class="b31sh">[\s\S]*?<\/g>/,'').replace(/<ellipse cx="50" cy="96"[^>]*\/>/,'');
  s=s.replace(/fill="(?!none)[^"]*"/g,`fill="${c}"`).replace(/stroke="(?!none)[^"]*"/g,`stroke="${c}"`).replace(/\s(?:stop-|fill-)?opacity="[^"]*"/g,'').replace(/<g class="blink"[\s\S]*?<\/g>/,'');return a?s.replace('<svg ',`<svg ${a} `):s},
 anchor:{bee31:{h:[86,32],n:[72,66],s:.7},hamster31:{h:[50,25],n:[50,62],s:.72}},
 p19:{bee31:{hd:'pb',pv:[78,62]},hamster31:{hd:'pb',pv:[50,60]}},
 NAME:{bee31:'小蜜蜂嗡嗡',hamster31:'小倉鼠豆豆'},
 // 2.8 走路系統定義（n31g 會 PET28.def）；bee31 的步態 buzz 是 n31g 新加的「飛」
 rig:{
  bee31:{view:'side',face:'R',gait:'buzz',cx:56,ground:110,lift:0,bob:0,wrap:[['wingL','.b31wgL'],['wingR','.b31wgR'],['head','.b31hd']]},
  hamster31:{view:'front',face:'R',gait:'step',cx:50,ground:96,look:4,walkHx:9,walkHy:8,wrap:[['sit','.pbbody'],['sit','.h31nibw'],['head','.h31hd'],['face','.blink'],['face','.h31ns']]}}
};
