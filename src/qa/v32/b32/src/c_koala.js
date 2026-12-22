/* ---- c_koala：小無尾熊呼呼 koala32（寵物，100×100，正面坐著抱小樹枝；腳底 y≈94、影子 y≈96）
 * 會動的部位（class）：.k32hd 頭（睡覺時跟著呼吸上下）、.k32ea 耳朵（.a32xear 偶爾抖一抖）、.blink 眼睛、.a32xyo／.a32xyc／.a32xym 打哈欠（睜眼→瞇眼＋張大嘴）、
 *   .k32br 小樹枝和兩隻手（輕輕晃）、.k32lf 葉子、.pbbody 身體（走路時換成站起來的身體）、.a32xbre 睡覺呼吸（只有肚子起伏）、.a32xzz 睡覺的 Z。整隻不放大縮小。
 * st（樣張用的靜態格）：{eyes:'closed'} 眨眼、{ear:1} 耳朵抖、{yawn:1} 打哈欠、{sleep:1,br:0|1} 睡覺吸氣吐氣；遊戲裡不用 st，動畫自己跑。 */
const KO={c:'#B0ABC2',c1:'#D8D3E6',c2:'#8E88A6',ear:'#F7F5FC',belly:'#F2EEF8',nose:'#5C5474',pk:'#FFB8C8',lf:'#8FCDB2',lf2:'#6CB596',st:'#A0785A'};
const koDefs=g=>`<defs>${rg(g+'b',[[0,KO.c1],[.6,KO.c],[1,KO.c2]],.4,.3,.85)}${rg(g+'h',[[0,'#E4E0EE'],[.62,KO.c],[1,KO.c2]],.38,.3,.8)}${rg(g+'n',[[0,'#7A7294'],[1,KO.nose]],.35,.3,.8)}</defs>`;
// 毛茸茸的大耳朵（外圈一圈小圓、裡面白色絨毛）
const koEar=(x,y,side,tw,cls)=>{const r=11.6;let e=C(x,y,r,KO.c);for(let i=0;i<10;i++){const a=(side<0?150+i*24:30-i*24)*D2R;e+=C(x+Math.cos(a)*r*.94,y+Math.sin(a)*r*.94,3.3,i%2?KO.c:lt(KO.c,.08))}
 e+=C(x+side*.6,y+.8,7.6,KO.ear)+[0,1,2,3,4].map(i=>{const a=(200+i*30)*D2R;return C(x+side*.6+Math.cos(a)*6.2*side,y+.8+Math.sin(a)*6.2,2.2,KO.ear)}).join('')+E(x+side*1.6,y+2.4,3.6,3,'#E8E4F2',' opacity=".8"')+hi(x-side*4,y-5,2.6,1.4,.45);
 const org=`${n(x+side*7)}px ${n(y+9)}px`;
 return `<g class="k32ea${cls?' '+cls:''}" style="transform-box:view-box;transform-origin:${org}"${tw?` transform="rotate(${-side*20} ${n(x+side*7)} ${n(y+9)})"`:''}>${e}</g>`};
// 尤加利小樹枝（圓圓的藍綠色葉子）
const koBranch=(o={})=>{let d=SL('M36 93 Q50 80 61 70 Q71 61 80 50',KO.st,2.6)+SL('M70 62 Q78 64 84 62',KO.st,1.5)+SL('M76 55 Q74 48 76 42',KO.st,1.4);
 const lf=(x,y,r,c,sw)=>`<g class="k32lf${o.still?'':' a32xlf'}" style="animation-delay:-${(x%3).toFixed(1)}s">${E(x,y,4.4,2.8,c,` transform="rotate(${r} ${x} ${y})"`)+SL(`M${n(x-3*Math.cos(r*D2R))} ${n(y-3*Math.sin(r*D2R))} L${n(x+3*Math.cos(r*D2R))} ${n(y+3*Math.sin(r*D2R))}`,'#FFFFFF',.6,' opacity=".5"')}</g>`;
 d+=lf(82,47,-50,KO.lf)+lf(76,40,-100,KO.lf2)+lf(86,55,0,KO.lf2)+lf(87,62,20,KO.lf)+lf(80,66,60,KO.lf2)+lf(73,46,-140,KO.lf)+lf(83,40,-60,KO.lf);return d};
function koalaSit(o={}){const g=uid('ko');const st=o.st||{};const slp=!!(o.sleep||st.sleep);const br=st.br?1:0;let s=koDefs(g)+shd(50,96,26,3.4,.15);
 // 身體（坐著；腳掌有淡粉肉墊）＋肚子
 let bd=E(38.6,92.2,7.4,3.8,KO.c2)+E(61.4,92.2,7.4,3.8,KO.c2)+E(38.6,91.4,3.6,1.8,'#C8B8D0',' opacity=".8"')+E(61.4,91.4,3.6,1.8,'#C8B8D0',' opacity=".8"');
 bd+=E(50,73,25,21,`url(#${g}b)`)+hi(34,64,6,3,.3,-30)+E(26,79,3,4,KO.c2,' opacity=".4"')+E(74,79,3,4,KO.c2,' opacity=".4"');
 const belly=E(50,77.6+(br?-.8:0),15.4+(br?.6:0),(br?15.2:13.8),KO.belly)+E(50,72,9,3,'#FFFFFF',' opacity=".35"');
 bd+=st.sleep?belly:`<g class="${slp?'a32xbre':''}">${belly}</g>`;
 s+=`<g class="pbbody">${bd}</g>`;
 // 小樹枝和兩隻手（手握住樹枝）
 const hands=C(46,80,4.6,KO.c)+C(63,68.4,4.6,KO.c)+hi(44.8,78.6,1.6,1,.45)+hi(61.8,67,1.6,1,.45)+SL('M44 82.6 l1 -1.2 M46.4 83.4 l.6 -1.4 M61 71 l1 -1.2 M63.4 71.8 l.6 -1.4',KO.c2,.7);
 const armsD=SL('M31 64 Q33 76 44.6 80',KO.c,7.6)+SL('M69 63 Q68 67 63 68.4',KO.c,7.6);
 if(!o.noBranch)s+=`<g class="pbbody"><g class="k32br${o.still||st.sleep?'':' a32xbr'}" style="transform-origin:50px 86px">${armsD+koBranch(o)+hands}</g></g>`;
 else s+=`<g class="pbbody">${SL('M31 64 Q33 74 40 80',KO.c,7.6)+SL('M69 64 Q67 74 60 80',KO.c,7.6)+C(40.6,80.4,4.4,KO.c)+C(59.4,80.4,4.4,KO.c)}</g>`;
 // 頭（大大的圓頭、毛茸茸的大耳朵、大鼻子）
 let h=koEar(27,28,-1,!!st.ear,o.still||slp?'':'a32xear')+koEar(73,28,1,false,o.still||slp?'':'a32xear a32xear2');
 h+=E(50,42,23.4,20.6,`url(#${g}h)`)+hi(40,28,7,2.6,.45,-18)+E(50,54.4,9.6,5.4,'#E4E0EE',' opacity=".7"');
 h+=cheek(33.4,49,3.6,.55)+cheek(66.6,49,3.6,.55);
 const closed=SL('M36.4 41.4 q3.4 2.8 6.8 0 M56.8 41.4 q3.4 2.8 6.8 0','#3A2E46',1.6);
 const yawnEyes=SL('M36 40 q3.6 -2.2 7.2 .6 M56.8 40.6 q3.6 -2.8 7.2 -.6','#3A2E46',1.6);
 const openEyes=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(40,41,3,3.6)}${eye(60,41,3,3.6)}</g>`;
 if(slp)h+=closed;
 else if(st.yawn)h+=yawnEyes;
 else if(st.eyes==='closed')h+=closed;
 else if(o.happy)h+=happyEyes(40,60,41,2.8);
 else h+=o.still?openEyes:`<g class="a32xyo">${openEyes}</g><g class="a32xyc" opacity="0">${yawnEyes}</g>`;
 h+=E(50,47.6,6.6,8.2,`url(#${g}n)`)+hi(47.8,44,1.9,2.8,.5,-10)+C(52.6,51.6,.9,'#FFFFFF',' opacity=".35"');
 const sm=SL('M46.6 57.6 Q50 60.4 53.4 57.6','#5A3A4A',1.3),ym=E(50,61.4,3.8,4.6,'#7A3A52')+E(50,63.8,2.4,1.6,'#FF8FA8')+hi(48.8,59.2,1,.6,.5);
 if(slp)h+=SL('M47.4 58 Q50 59.4 52.6 58','#5A3A4A',1.1);
 else if(st.yawn)h+=ym;
 else h+=o.still?sm:`<g class="a32xys">${sm}</g><g class="a32xym" opacity="0">${ym}</g>`;
 const hb=slp&&!st.sleep?' a32xhb':'';const hy=st.sleep&&br?-1.8:0;
 s+=`<g class="k32hd pbhead${hb}" style="transform-box:view-box;transform-origin:50px 62px"${hy?` transform="translate(0 ${hy})"`:''}>${h}</g>`;
 if(slp)s+=[[76,30,4.6,0],[83,20,3.6,1.4],[88,10,3,2.8]].map(([x,y,k,dl])=>`<g class="${st.sleep?'':'a32xzz'}" style="animation-delay:-${dl}s"${st.sleep?' opacity=".9"':''}>${SL(`M${x} ${y} h${k} l-${k} ${k} h${k}`,'#8A7AD8',1.6)}</g>`).join('');
 if(o.extra)s+=o.extra;return s}
const PSV66=(c,a='',vb)=>`<svg viewBox="${vb||'0 0 100 100'}" ${a||''} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-pk="koala32">${c}</svg>`;
const SPK66=(x,y,r)=>P(star5(x,y,r),'#FFF2A8');
const bub66=pts=>pts.map(([x,y,r],k)=>`<g class="rd4bob" style="animation-delay:${k*.3}s">${C(x,y,r,'#E8F8FF',' opacity=".85" stroke="#9AD8F2" stroke-width="1"')}${C(x-r*.35,y-r*.35,r*.3,'#FFFFFF')}</g>`).join('');
function koalaPose(act,a=''){
 if(act==='sleep')return PSV66(koalaSit({sleep:1}),a);
 if(act==='yawn')return PSV66(koalaSit({st:{yawn:1}}),a);
 if(act==='eat')return PSV66(koalaSit({happy:1,extra:`<g class="rd4tw">${SPK66(84,30,3.4)}</g>`}),a);
 if(act==='play')return PSV66(koalaSit({happy:1,noBranch:1,extra:`<g transform="translate(16 82)">${C(0,0,8,'#FF9AB8')+SL('M-8 0 Q0 4 8 0','#FFFFFF',1.6)}</g><g class="rd4tw">${SPK66(84,30,4)}</g>`}),a);
 if(act==='bath')return PSV66(koalaSit({happy:1,noBranch:1,extra:bub66([[16,34,6],[84,26,7],[12,70,5],[88,68,5]])}),a);
 if(act==='brush')return PSV66(koalaSit({happy:1,extra:`<g class="rd4tw">${[[16,26,5],[86,30,4],[12,72,4]].map(([x,y,r])=>SPK66(x,y,r)).join('')}</g>`}),a);
 return PSV66(koalaSit(),a)}
const PET66={
 koala32:(a='',acc,st)=>PSV66(koalaSit(st&&typeof st==='object'?{st}:{}),a),
 pose:(kind,act,a)=>koalaPose(act,a),
 preview:(kind,a)=>PSV66(koalaSit(),a),
 frame:(st,a)=>PSV66(koalaSit({st,still:1}),a),   // 樣張：靜態一格
 sil:(kind,a='',c='#8C7CE6')=>{let s=PET66.koala32().replace(/<ellipse cx="50" cy="96"[^>]*\/>/,'');
  s=s.replace(/fill="(?!none)[^"]*"/g,`fill="${c}"`).replace(/stroke="(?!none)[^"]*"/g,`stroke="${c}"`).replace(/\s(?:stop-|fill-)?opacity="[^"]*"/g,'').replace(/<g class="blink"[\s\S]*?<\/g>/,'');return a?s.replace('<svg ',`<svg ${a} `):s},
 anchor:{koala32:{h:[50,22],n:[50,62],s:.72}},
 p19:{koala32:{hd:'pb',pv:[50,60]}},
 NAME:{koala32:'小無尾熊呼呼'},
 // 2.8 走路系統定義（第二階段 n32g 會 PET28.def；站起來走路的身體用 PET28.quad 的 front，跟倉鼠一樣）
 rig:{koala32:{view:'front',face:'R',gait:'step',cx:50,ground:96,look:4,walkHx:9,walkHy:8,wrap:[['sit','.pbbody'],['head','.k32hd'],['face','.blink']]}}
};
