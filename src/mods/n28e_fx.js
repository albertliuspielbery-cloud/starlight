/* ================= 2.8 主角配件小效果（n28e_fx.js）—— 2026-12-05 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 家長：「頭飾、鞋子、道具等等，也可以有一些效果」。
 * 只動配件那一小塊，主角整體不動（不放大縮小、不轉身）：
 *   頭飾＝反光從左掃到右＋寶石小星光；耳環／項鍊／髮夾／手環／王子徽章＝偶爾一顆小星光；
 *   背後＝翅膀輕拍兩下再休息、披風下襬輕擺；手上道具＝魔法棒尖端冒小星星、氣球飄、花和其他道具輕搖、燈籠亮光呼吸；
 *   鞋子＝亮面鞋（玻璃鞋、金鞋、星星靴…）鞋尖偶爾閃，主角走路時腳下冒小亮點；寵物配件＝小星光（跟著寵物的頭一起動）。
 * 換裝間：預覽的主角效果比較常出現；剛選到的那一件會冒一圈小星光（一次）。
 * 接法：patches/9y_fx28.py 在 princess()／boySVG() 裡加一個掛勾 → FX8.g／FX8.b／FX8.shoe 把這次穿的配件包一層 <g class="fx8 …">。
 *   換裝間格子縮圖（VB.* 裁切）不加。效果元素平常 opacity 0，沒動畫時（縮圖 PNG、lite、reduced-motion）看不到。
 * 效能：同時只有畫面上最大的 3 個主角會動（svg.fx8on）；答題畫面（S.screen==='stage'）不動，跟舊的特別衣服特效一樣，不分心；寵物配件跟 2.7 寵物一樣只在 g7on 那 8 隻動。
 * window.FX8.off=1 整個關掉（測「改之前」用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const FX8=window.FX8={off:0,n:0,prev:null,BB:{},PA:{}};
FX8.BB={"g:head:crown":[44,5.2,32,28.8],"g:head:bow":[-17,-6,34,21],"g:head:tiara":[37,10,46,27],"g:head:wreath":[32.4,17.3,56.6,25.8],"g:head:moon":[38,7,44,29],"g:head:catear":[37,12,46,25],"g:head:unihorn":[37,3,46,34],"g:head:pearltiara":[38,11.8,44,24.2],"g:head:flowerband":[36.8,20.7,46.4,16.3],"g:head:bunnyear":[37,-1,46,38],"g:head:snowcrown":[-4,-4.5,80,38.5],"g:prop:wand":[84,61.2,30.6,53.8],"g:prop:bouquet":[74.1,86.9,25.8,35.1],"g:prop:heart":[84,64.6,30.4,50.4],"g:prop:lantern":[75,114,18,29.4],"g:prop:crystal":[84,59.2,31.8,55.8],"g:prop:bubble":[84,41.6,31.4,73.4],"g:prop:parasol":[76,49.8,40,66.2],"g:prop:hballoon":[84,55.3,21.9,58.7],"g:prop:magicbook":[-13,-10,122,103],"g:prop:fbasket":[75.5,106,21,24],"g:prop:pinwheel":[84,64,27,51],"g:prop:icecream":[78.5,74,13,42],"g:neck:pearl":[50.5,74.5,19,10.7],"g:neck:heartneck":[52,75,16,14.6],"g:neck:starneck":[52,75,16,15.2],"g:neck:moonneck":[52,75,16,17],"g:neck:flowerneck":[50.1,75,19.8,10.3],"g:neck:bowneck":[-9,-2.8,18,6.5],"g:neck:rainbowneck":[50.2,75,19.6,10.8],"g:ear:pearlear":[35.2,61.7,49.6,4.6],"g:ear:starear":[34.1,61.4,51.8,6.5],"g:ear:heartear":[35.2,63,49.6,4.3],"g:ear:moonear":[34.5,61,49,8],"g:ear:flowerear":[34.4,61.8,51.2,6.1],"g:ear:snowear":[-3,-3.4,6,6.8],"g:ear:crystalear":[35.8,61,48.5,9],"g:clip:starclip":[34.8,30.5,10.4,9.9],"g:clip:flowerclip":[34.1,30.9,11.8,11.6],"g:clip:ribbonclip":[-10,-3.3,20,7],"g:clip:heartclip":[36.1,32,7.9,9],"g:clip:bflyclip":[-8.5,-6.6,17,12],"g:clip:strawclip":[-5,-6,10,13],"g:clip:moonclip":[36,30,6,12],"g:back:cape":[22,73.5,76,91.5],"g:back:fairy":[8.2,46,103.6,80.9],"g:back:bwings":[4.5,45.2,111,82.5],"g:back:starcape":[22,73.5,76,91.5],"g:back:angel":[8.4,50,103.1,52.6],"g:back:petalcape":[22,73.5,76,91.5],"g:back:rwings":[5,49.6,110,79.3],"g:head:heartband":[37,16.7,46,20.3],"g:head:rainbowband":[37,22.7,46,14.3],"g:head:pinktiara":[43,13,34,22.5],"g:head:starband":[37,17.4,46,19.6],"g:prop:rainbowwand":[84,72,22,43],"g:prop:teddyprop":[77.4,89.4,21.2,30.6],"g:prop:lollipop":[82,72,20,46],"g:back:bowback":[26,91.5,68,19.1],"g:back:heartwings":[10.3,67.4,99.3,36.4],"g:back:starwings":[12.8,59.1,94.4,65.4],"g:prop:globeprop":[82,83,22,33],"g:prop:flowerwand":[84,69.6,18,45.4],"g:prop:starscepter":[84,67,27,49],"g:prop:dinoplush":[15,14,81,78],"g:prop:trafficwand":[84,66,18,50],"g:prop:carrotprop":[84,68,17,49],"g:prop:redlantern":[84,78,22,37],"g:prop:trophy":[78.6,82,30.9,33],"g:prop:basketprop":[77,83,30,32],"g:prop:magnifierprop":[81,74,28.9,45.6],"g:prop:wateringcanprop":[77.4,104.1,43.6,36.3],"g:prop:waterbottleprop":[83,82.6,24.2,36.8],"g:prop:mailbagprop":[71.6,105.6,32.4,35.6],"g:prop:micprop":[84,82.2,22.2,36.2],"g:prop:stickprop":[78.4,75,29.6,44.6],"g:prop:prop26":[77.2,78.4,31.6,47.6],"g:prop:prop27":[84.6,63,32,58],"g:prop:prop28":[-12,-7.4,127.2,88.6],"g:prop:prop29":[-6,-5.2,116.6,90.6],"g:prop:prop30":[83,72.4,15.8,47.6],"g:prop:prop35":[75.6,109.6,26.8,31],"g:prop:prop40":[75,113,18,26],"b:head:b_crown":[46.3,7.1,26.7,21.4],"b:head:b_helmet":[34,4,52.1,44],"b:head:b_spacehelm":[30,17,60,60],"b:head:b_cap":[37,16,55,23],"b:head:b_wizhat":[35,-2,52,37],"b:head:b_safari":[30,14,60,24],"b:head:b_firehat":[30,12,60,25],"b:head:b_pilothat":[36,18,48,24],"b:head:b_chefhat":[37,-1,46,33],"b:head:b_cowhat":[26,13.8,68,26.2],"b:head:b_beanie":[36,7,48,33],"b:head:b_kingcrown":[42,6,36,26],"b:prop:wand":[84,61.2,30.6,53.8],"b:prop:lantern":[75,114,18,29.4],"b:prop:bubble":[84,41.6,31.4,73.4],"b:prop:magicbook":[-13,-10,122,103],"b:prop:pinwheel":[84,64,27,51],"b:prop:icecream":[78.5,74,13,42],"b:prop:teddyprop":[77.4,89.4,21.2,30.6],"b:prop:lollipop":[82,72,20,46],"b:prop:globeprop":[82,83,22,33],"b:prop:starscepter":[84,67,27,49],"b:prop:dinoplush":[15,14,81,78],"b:prop:trafficwand":[84,66,18,50],"b:prop:carrotprop":[84,68,17,49],"b:prop:redlantern":[84,78,22,37],"b:prop:trophy":[78.6,82,30.9,33],"b:prop:b_shield":[-12,-14,24,33],"b:prop:b_rocket":[-12,-16,24,28.5],"b:prop:b_scope":[-5,-25.4,10,33.4],"b:prop:b_net":[84,69,25,47],"b:prop:b_glass":[85,83,20,33],"b:prop:b_hose":[85,62,25,56],"b:prop:b_whistle":[85,98,17,18],"b:prop:b_egg":[-8,-10,16,20],"b:prop:b_drum":[-10,-10,108,126],"b:prop:b_kite":[85,62,25,54],"b:prop:b_ball":[-9,-9,18,18],"b:prop:b_car":[-11,-12,22,19],"b:back:cape":[18,78,84,86],"b:back:starcape":[18,78,84,86],"b:back:b_redcape":[18,78,84,86],"b:back:b_dwing":[6,68.6,108,33.4],"b:back:b_jet":[38,82,44,42],"b:back:b_pack":[36,84,48,36],"b:back:b_shell":[30,76,60,52],"b:back:b_starwing":[10,63.8,100,34.2],"b:neck:b_bstar":[44.6,84.6,10.8,10.8],"b:neck:b_bhero":[44.6,84.6,10.8,10.8],"b:neck:b_bmoon":[44.6,84.6,10.8,10.8],"b:neck:b_bshield":[44.6,84.6,10.8,10.8],"b:neck:b_brain":[44.6,84.6,10.8,10.8],"b:neck:b_bfire":[44.6,84.6,10.8,10.8],"b:prop:basketprop":[77,83,30,32],"b:prop:magnifierprop":[81,74,28.9,45.6],"b:prop:wateringcanprop":[77.4,104.1,43.6,36.3],"b:prop:waterbottleprop":[83,82.6,24.2,36.8],"b:prop:mailbagprop":[71.6,105.6,32.4,35.6],"b:prop:micprop":[84,82.2,22.2,36.2],"b:prop:stickprop":[78.4,75,29.6,44.6],"b:prop:prop26":[77.2,78.4,31.6,47.6],"b:prop:prop27":[84.6,63,32,58],"b:prop:prop28":[-12,-7.4,127.2,88.6],"b:prop:prop29":[-6,-5.2,116.6,90.6],"b:prop:prop30":[83,72.4,15.8,47.6],"b:prop:prop35":[75.6,109.6,26.8,31],"b:prop:prop40":[75,113,18,26],"b:back:bag41":[14,78,92,86]};
FX8.PA={"pbow":[59.4,15.5,25.4,13.9],"pwreath":[65.2,16.1,35.6,15.3],"pstar":[64,60,18,14.4],"pcape":[32,52,38,33.6],"pcrown":[73,9,24,17],"pbell":[62,60,22,14.6],"pscarf":[61,58,26,22],"pheart":[62,60,22,14],"phat":[76,-0.6,20,26.6],"pfire":[71,8,28,21],"pchef":[69.6,1,29.7,25],"pbag":[62,58,24,18],"ptie":[64,58,18,12],"pacc26":[68,17,34,34],"pacc27":[57.4,43.6,31.2,28],"pacc28":[58.7,53.9,38.6,18.7],"pacc29":[68.6,6,35.4,23],"pacc30":[64.4,11,41.2,26.2],"pacc32":[60.6,55.6,25.4,21.8],"pacc34":[76,0.6,18,27.4],"pacc38":[66.9,9,36.3,19.2]};
// 道具的動法（沒列到的用名稱猜，猜不到就輕搖＋小星光）
FX8.TIP={bubble:[101,73]};
FX8.PTYPE={wand:'wand',heart:'wand',crystal:'wand',rainbowwand:'wand',flowerwand:'wand',starscepter:'wand',micprop:'wand',magicbook:'wand',
 bubble:'bubble',hballoon:'balloon',b_kite:'balloon',lantern:'glow',redlantern:'glow',prop40:'glow',stickprop:'glow',
 bouquet:'flower',fbasket:'flower',parasol:'flower',pinwheel:'flower'};
// 會反光的頭飾（金屬、寶石、珍珠）；布做的、毛毛的只有小星光
FX8.SHINE={crown:1,tiara:1,moon:1,unihorn:1,pearltiara:1,snowcrown:1,pinktiara:1,starband:1,heartband:1,b_crown:1,b_kingcrown:1,b_helmet:1,b_spacehelm:1};
const f1=v=>Math.round(v*10)/10;
// 四角星（凹邊），原創畫法
const spD=(x,y,r)=>{const q=r*.16;return `M${f1(x)} ${f1(y-r)}Q${f1(x+q)} ${f1(y-q)} ${f1(x+r)} ${f1(y)}Q${f1(x+q)} ${f1(y+q)} ${f1(x)} ${f1(y+r)}Q${f1(x-q)} ${f1(y+q)} ${f1(x-r)} ${f1(y)}Q${f1(x-q)} ${f1(y-q)} ${f1(x)} ${f1(y-r)}Z`};
const rnd=(a,b)=>f1(a+Math.random()*(b-a));
// 一顆小星光：dur 週期、dl 起點（負數＝隨機開始）
const sp=(x,y,r,dur,dl,cls,col)=>`<path class="fx8sp${cls?' '+cls:''}" d="${spD(x,y,r)}" fill="${col||'#FFFDF0'}" opacity="0" style="animation-duration:${dur}s;animation-delay:${dl}s"/>`;
const ESC=s=>String(s||'').replace(/[^\w-]/g,'');
// 這些 viewBox 是換裝間格子縮圖的裁切，不加效果
function thumb(vb){try{if(!vb||vb==='0 0 120 172')return false;return typeof VB!=='undefined'&&Object.values(VB).includes(vb)}catch(e){return false}}
// 配件外框（120×172 座標）：先用表（n28e 裡的 BB，量過的），沒有就用每一類的預設
const DEF={head:[40,6,40,30],neck:[52,76,16,12],ear:[35,61,50,9],clip:[34,30,12,12],wrist:[33,106,55,8],back:[14,52,92,96],prop:[76,84,24,46]};
const bb=(slot,id,k)=>FX8.BB[k+':'+slot+':'+id]||FX8.BB[slot+':'+id]||DEF[slot]||[50,50,20,20];
// 反光掃過：用配件自己的形狀當遮罩（alpha），一條斜斜的白光從左掃到右；平常停在外面
function shine(str,B,dur,dl){const u='fx8m'+(++FX8.n);const [x,y,w,h]=B;
 const m=str.replace(/<defs>[\s\S]*?<\/defs>/g,'').replace(/\s(id|class|filter|style)="[^"]*"/g,'');
 const bw=Math.max(10,w*.46),d=w+bw*2+8;
 return `<mask id="${u}" maskUnits="userSpaceOnUse" x="${x-4}" y="${y-4}" width="${w+8}" height="${h+8}" style="mask-type:alpha">${m}</mask>`+
  `<linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".25" stop-color="#FFFFFF" stop-opacity=".75"/><stop offset=".42" stop-color="#FFFFFF" stop-opacity="1"/><stop offset=".58" stop-color="#FFFFFF" stop-opacity="1"/><stop offset=".75" stop-color="#FFFFFF" stop-opacity=".75"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>`+
  `<g mask="url(#${u})"><rect class="fx8sw" x="${f1(x-bw-4)}" y="${f1(y-4)}" width="${f1(bw)}" height="${f1(h+8)}" fill="url(#${u}g)" opacity="0" transform="skewX(-18)" style="--fx8d:${f1(d)}px;transform-origin:${f1(x)}px ${f1(y+h/2)}px;animation-duration:${dur}s;animation-delay:${dl}s"/></g>`}
// 頭飾閃一次：反光掃過（會反光的才有）→ 2～3 顆十字星接著亮（同一個週期，3.5～5 秒一次）
function glint(str,B,id,old,big){const [x,y,w,h]=B;const dur=big?3.2:rnd(3.8,5),dl=rnd(-dur,0);
 const P=[[x+w*.8,y+h*.15,4.2],[x+w*.2,y+h*.3,3.2],[x+w*.55,y-1.5,2.6]].slice(0,old?2:3);
 // 星星的亮點在週期 86%（反光 66～88%）：依序晚 0.12、0.24 秒
 return (FX8.SHINE[id]?shine(str,B,dur,f1(dl)):'')+P.map(([px,py,r],i)=>sp(px,py,r,dur,f1(dl+i*.14+(FX8.SHINE[id]?.1:0)),'',i===1?'#FFF6C8':'#FFFFFF')).join('')}
// 剛選到：冒一圈小星光（一次）
const burst=B=>{const [x,y,w,h]=B,cx=x+w/2,cy=y+h/2,rx=w/2+4,ry=h/2+4;let o='';for(let i=0;i<6;i++){const a=i/6*Math.PI*2-Math.PI/2;o+=`<path class="fx8bs" d="${spD(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,i%2?2.2:3)}" fill="${i%2?'#FFF6C8':'#FFFFFF'}" opacity="0" style="animation-delay:${f1(i*.05)}s"/>`}return o};
// 道具的種類（決定動法）：wand 尖端冒星星、balloon 飄、glow 亮光呼吸、sway 輕搖（預設）
const PT={wand:/wand|star|magic|fairy|crystal|stick|scepter|staff|moon|rod|mic/i,balloon:/balloon/i,glow:/lantern|lamp|light|candle|torch|firefly/i,flower:/flower|bouquet|rose|tulip|sunflower|daisy|leaf|umbrella|parasol|fan|windmill|pinwheel/i};
function ptype(id,str){if(FX8.PTYPE&&FX8.PTYPE[id])return FX8.PTYPE[id];for(const k in PT)if(PT[k].test(id))return k;return 'sway'}
// 一般包法
// 舊的「特別衣服小特效」（m99zx51，window.__ofxMap）已經有星光的配件：這裡只加動作／反光，不再疊一層星光
const OLD=id=>{try{return !!(window.__ofxMap&&__ofxMap[id])}catch(e){return false}};
function wrap(slot,id,str,k,big,isNew){if(!str||typeof str!=='string')return str;const B=bb(slot,id,k);const [x,y,w,h]=B;let fx='',cls='fx8 fx8-'+slot,st='';const old=OLD(id);
 const T=big?.55:1;
 if(slot==='head'){fx=glint(str,B,id,old,big)}
 else if(slot==='back'){const wing=/class="pwing/.test(str);cls+=wing?' fx8-wing':' fx8-cape';
  st=wing?'':`transform-origin:60px ${k==='b'?78:76}px;animation-delay:${rnd(-5,0)}s`;
  fx=old?'':sp(x+w*.12,y+h*.18,2.4,f1(rnd(4.6,5.6)*T),rnd(-5,0))+sp(x+w*.88,y+h*.22,2.2,f1(rnd(5,6.2)*T),rnd(-6,0))}
 else if(slot==='prop'){const t=ptype(id,str);cls+=' fx8-p'+t;const hx=k==='b'?85:84,hy=k==='b'?119:113;
  st=`transform-origin:${hx}px ${hy}px;animation-delay:${rnd(-4,0)}s`;
  const tx=FX8.TIP&&FX8.TIP[id]?FX8.TIP[id][0]:x+w*.6,ty=FX8.TIP&&FX8.TIP[id]?FX8.TIP[id][1]:y+2;
  if(old)fx='';
  else if(t==='wand')fx=[0,1,2].map(i=>`<g class="fx8up" style="animation-delay:${f1(i*1.1-3.3)}s;--fx8x:${(i-1)*3}px">${sp(tx,ty,i===1?2.2:1.7,3.3,0,'fx8on1',i===1?'#FFF6C8':'#FFFFFF')}</g>`).join('');
  else if(t==='bubble')fx=[0,1,2].map(i=>`<g class="fx8up fx8bb" style="animation-delay:${f1(i*1.2-3.6)}s;--fx8x:${(i-1)*4}px"><circle class="fx8bub" cx="${f1(tx)}" cy="${f1(ty)}" r="${i===1?2.6:1.9}" fill="#DFF6FF" fill-opacity=".45" opacity="0"/><circle class="fx8bub" cx="${f1(tx-.7)}" cy="${f1(ty-.8)}" r=".6" fill="#FFFFFF" opacity="0"/></g>`).join('');
  else if(t==='glow')fx=`<circle class="fx8gl" cx="${f1(x+w/2)}" cy="${f1(y+h*.6)}" r="${f1(Math.max(w,h)*.55)}" fill="#FFF3B0" opacity="0"/>`;
  else fx=sp(tx,ty,2.2,f1(rnd(4.4,5.6)*T),rnd(-5,0))}
 else if(slot==='ear'||slot==='wrist'){if(old)return str;// 左右兩邊各一顆，分開放（關節版左右手各跟各的）
  return {ear:1}[slot]?`<g class="${cls}" data-fx8="${ESC(id)}">${str}${sp(x+3,y+1,2.3,f1(rnd(5,6.5)*T),rnd(-6,0))}${sp(x+w-3,y+1,2.3,f1(rnd(5,6.5)*T),rnd(-6,0))}${isNew?burst(B):''}</g>`
   :str+`<g class="${cls}" data-fx8="${ESC(id)}">${sp(x+4,y+1,2.3,f1(rnd(5,6.5)*T),rnd(-6,0))}${isNew?burst([x,y,10,h]):''}</g><g class="${cls}">${sp(x+w-4,y+1,2.3,f1(rnd(5,6.5)*T),rnd(-6,0))}${isNew?burst([x+w-10,y,10,h]):''}</g>`}
 else if(old)return str;
 else fx=sp(x+w*.75,y+h*.25,2.2,f1(rnd(4.6,6)*T),rnd(-6,0));
 return `<g class="${cls}" data-fx8="${ESC(id)}"${st?` style="${st}"`:''}>${str}${fx}${isNew?burst(B):''}</g>`}
// 換裝間預覽：效果常一點；剛換的那一件冒星光
function ctx(look,vb){let big=false,nw=null;try{big=S.screen==='wardrobe'&&look===S.look&&(!vb||vb==='0 0 120 172')}catch(e){}
 if(big){const p=FX8.prev;nw={};if(p)['head','neck','ear','clip','prop','back','wrist','shoe'].forEach(k=>{if(look[k]&&look[k]!==p[k])nw[k]=1});FX8.prevNext=Object.assign({},look);FX8.bigT=Date.now()}
 return {big,nw:nw||{}}}
const SL=['head','neck','ear','clip','prop','back','wrist'];
// 公主：M＝princess 裡的配件表（這次要畫的那一格換成包好的）
FX8.g=function(look,vb,M){if(FX8.off||!look||thumb(vb))return;const c=ctx(look,vb);
 for(const sl of SL){const id=look[sl];if(!id||!M[sl]||typeof M[sl][id]!=='string'||!M[sl][id])continue;M[sl][id]=wrap(sl,id,M[sl][id],'g',c.big,c.nw[sl])}};
// 王子：o＝{head,prop,back,neck}（字串），回傳包好的
FX8.b=function(look,vb,o){if(FX8.off||!look||thumb(vb))return o;const c=ctx(look,vb);const r=Object.assign({},o);
 for(const sl of ['head','prop','back','neck'])if(look[sl]&&r[sl])r[sl]=wrap(sl,look[sl],r[sl],'b',c.big,c.nw[sl]);return r};
// 鞋子：左右腳各一組（關節版各跟各的腳）。亮面鞋鞋尖偶爾閃；走路時（rjm-w_walk）腳下冒小亮點
const SHINY={glass:1,goldshoe:1,starboot:1,rainbowshoe:1,heartsandal:1,balletshoe:1,b_spaceboot:1};
FX8.shoe=function(look,vb,fy,k){if(FX8.off||!look||!look.shoe||thumb(vb))return '';const c=ctx(look,vb);const T=c.big?.55:1;
 const xs=k==='b'?[51,68]:[52,66],gy=k==='b'?165:fy+2.6;
 return xs.map((x,i)=>`<g class="fx8 fx8-shoe">`+(!OLD(look.shoe)&&(SHINY[look.shoe]||c.big)?sp(x+(k==='b'?(i?6:-6):5),gy-5,2,f1(rnd(4.4,5.6)*T),rnd(-5,0)):'')+
  [[-5,1,2.6],[1,2,3.4],[7,0,2.2]].map(([dx,dy,r],j)=>`<path class="fx8wk" d="${spD(x+dx,gy+dy,r)}" fill="${j===1?'#FFF3A8':'#FFFFFF'}" opacity="0" style="animation-delay:${f1(i*.3+j*.06)}s"/>`).join('')+
  (c.nw.shoe?burst([x-6,gy-8,14,10]):'')+`</g>`).join('')};
// 寵物配件：包一層，加一顆小星光（在頭那一組裡面，就跟著頭動）
if(typeof petAcc==='function'){const _pa=petAcc;petAcc=function(acc,g){const s=_pa.apply(this,arguments);try{if(FX8.off||!s||typeof s!=='string')return s;
 const B=FX8.PA[acc]||null;if(!B)return `<g class="fx8pa" data-fx8="${ESC(acc)}">${s}</g>`;const [x,y,w,h]=B;
 return `<g class="fx8pa${acc==='pcape'?' fx8-pcape':''}" data-fx8="${ESC(acc)}"${acc==='pcape'?` style="transform-origin:${f1(x+w/2)}px ${f1(y+3)}px;animation-delay:${rnd(-5,0)}s"`:''}>${s}${sp(x+w*.8,y+h*.2,2.2,rnd(4.6,6),rnd(-6,0))}</g>`}catch(e){return s}}}
// 寵物走路（2.8 PET28，n28a_petrig.js）：頭上的配件（皇冠、帽子、蝴蝶結、花圈…）原本畫在頭那一組外面的寵物，
// 搬進頭那一組（.p8-head 裡的 .p8-hn），座標用矩陣換回原位 → 寵物點頭、轉頭時配件跟著頭動。項圈類留在身上。沒有 PET28 時照舊。
function mtx(el,stop){let m=new DOMMatrix();const L=[];for(let p=el;p&&p!==stop;p=p.parentElement)L.unshift(p);
 for(const e of L){const tl=e.transform&&e.transform.baseVal;if(tl&&tl.numberOfItems){const c=tl.consolidate();if(c){const q=c.matrix;m=m.multiply(new DOMMatrix([q.a,q.b,q.c,q.d,q.e,q.f]))}}}return m}
function follow(s){const t=document.createElement('template');t.innerHTML=s;const sv=t.content.firstElementChild;if(!sv)return s;
 const hd=sv.querySelector('.p8-head');if(!hd)return s;let moved=0;
 sv.querySelectorAll('.fx8pa').forEach(g=>{if(hd.contains(g)||g.closest('.p8front'))return;const id=g.getAttribute('data-fx8');const B=FX8.PA[id];if(!B||B[1]>=30)return;
  const tg=hd.querySelector('.p8-hn')||hd;const M=mtx(tg,sv).inverse().multiply(mtx(g.parentElement,sv));
  const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.setAttribute('transform',`matrix(${[M.a,M.b,M.c,M.d,M.e,M.f].map(v=>+v.toFixed(4)).join(' ')})`);
  w.appendChild(g);tg.appendChild(w);moved++});
 return moved?t.innerHTML:s}
if(typeof petSVG==='function'){const _ps=petSVG;petSVG=function(kind,acc){const s=_ps.apply(this,arguments);
 try{if(!FX8.nofol&&acc&&typeof s==='string'&&s.indexOf('fx8pa')>0&&s.indexOf('p8-head')>0)return follow(s)}catch(e){}return s}}
FX8.follow=follow;
// 主角 svg 加記號（data-fx8），排程看哪幾個要動
{const _pr=princess;princess=function(look,a,vb){const s=_pr.apply(this,arguments);try{
 if(FX8.prevNext){FX8.prev=FX8.prevNext;FX8.prevNext=null}
 if(typeof s==='string'&&s.slice(0,5)==='<svg '&&s.indexOf('class="fx8 ')>0&&s.indexOf('data-fx8h')<0){sched();return '<svg data-fx8h="1" '+s.slice(5)}}catch(e){}return s}}
// 同時只讓最大的 3 個主角動（換裝間預覽、首頁、房間通常只有 1 個）
let TM=0;function sched(){if(TM)return;TM=setTimeout(()=>{TM=0;check()},150)}
function check(){try{const L=[...document.querySelectorAll('svg[data-fx8h]')];const vis=[];
 L.forEach(sv=>{const r=sv.getBoundingClientRect();const a=r.width*r.height;if(a>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth)vis.push([a,sv]);else sv.classList.remove('fx8on')});
 vis.sort((x,y)=>y[0]-x[0]);let calm=false;try{calm=S.screen==='stage'}catch(e){}
 vis.forEach(([a,sv],i)=>{sv.classList.toggle('fx8on',!calm&&i<(FX8.max||3)&&a>2400);try{sv.classList.toggle('fx8big',S.screen==='wardrobe'&&!!sv.closest('#pv'))}catch(e){}})}catch(e){}}
setInterval(check,2000);FX8.check=check;
// 一開始的首頁、房間主角是在這支載入前畫的：換成有效果的版本（跟晚上換睡衣同一種換法，不重畫整個畫面）
function refresh(){try{if(FX8.off)return;const one=(sv,a)=>{if(!sv||sv.hasAttribute('data-fx8h')||(window.RIG&&RIG.busy&&RIG.busy(sv)))return;const t=document.createElement('template');t.innerHTML=princess(S.look,a).trim();const n=t.content.firstElementChild;if(n&&n.hasAttribute('data-fx8h'))sv.replaceWith(n)};
 if(S.screen==='title')one(document.querySelector('.title .art svg.pr'),'class="pr"');
 else if(S.screen==='room'){const pr=document.querySelector('.rscene2 .rpr');one(pr&&pr.querySelector('svg'),'')}sched()}catch(e){}}
FX8.refresh=refresh;setTimeout(refresh,60);setTimeout(refresh,1500);
const O='svg.fx8on ';
const CSS=`
${O}.fx8sp{animation-name:fx8tw;animation-timing-function:ease-in-out;animation-iteration-count:infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes fx8tw{0%,78%,100%{opacity:0;transform:scale(.2) rotate(0deg)}86%{opacity:1;transform:scale(1.15) rotate(45deg)}95%{opacity:0;transform:scale(.3) rotate(90deg)}}
${O}.fx8sw{animation-name:fx8sw;animation-timing-function:ease-in-out;animation-iteration-count:infinite}
@keyframes fx8sw{0%,62%{opacity:0;transform:skewX(-18deg) translateX(0)}66%{opacity:1}84%{opacity:1}88%,100%{opacity:0;transform:skewX(-18deg) translateX(var(--fx8d,40px))}}
${O}.fx8-cape{animation:fx8cp 7s ease-in-out infinite}
@keyframes fx8cp{0%,100%{transform:skewX(0deg)}28%{transform:skewX(3.2deg)}72%{transform:skewX(-2.8deg)}}
${O}.fx8-wing .pwing{animation:fx8wg 3.6s ease-in-out infinite!important}
@keyframes fx8wg{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.82)}}
svg[data-fx8h]:not(.fx8on) .fx8-wing .pwing{animation:none!important}
${O}.fx8-psway,${O}.fx8-pflower,${O}.fx8-pwand,${O}.fx8-pglow,${O}.fx8-pbubble{animation:fx8ps 4.6s ease-in-out infinite}
@keyframes fx8ps{0%,100%{transform:rotate(0deg)}25%{transform:rotate(-3.6deg)}55%{transform:rotate(2.8deg)}80%{transform:rotate(-.8deg)}}
${O}.fx8-pballoon{animation:fx8pb 4.2s ease-in-out infinite}
@keyframes fx8pb{0%,100%{transform:rotate(0deg) translateY(0)}30%{transform:rotate(-5deg) translateY(-1.6px)}65%{transform:rotate(4.2deg) translateY(-.5px)}}
${O}.fx8up{animation:fx8up 3.3s ease-out infinite}
${O}.fx8up .fx8sp{animation-name:fx8tw2;animation-duration:3.3s!important;animation-delay:inherit!important}
.fx8up{animation-delay:inherit}
@keyframes fx8up{0%{transform:translate(0,0)}70%,100%{transform:translate(var(--fx8x,0px),-11px)}}
@keyframes fx8tw2{0%{opacity:0;transform:scale(.3) rotate(0deg)}12%{opacity:1;transform:scale(1) rotate(30deg)}55%{opacity:.7;transform:scale(.8) rotate(80deg)}70%,100%{opacity:0;transform:scale(.2) rotate(120deg)}}
${O}.fx8bb{animation-duration:3.6s}
${O}.fx8bb .fx8bub{animation:fx8tw2 3.6s ease-out infinite;animation-delay:inherit}
${O}.fx8gl{animation:fx8gl 3.6s ease-in-out infinite}
@keyframes fx8gl{0%,100%{opacity:.08}50%{opacity:.32}}
svg[data-fx8h].rj.rjm-w_walk .fx8wk{animation:fx8wk .6s ease-out infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes fx8wk{0%{opacity:0;transform:translateY(0) scale(.3) rotate(0deg)}16%{opacity:1;transform:translateY(-1.5px) scale(1.1) rotate(30deg)}70%,100%{opacity:0;transform:translateY(-6px) scale(.4) rotate(80deg)}}
${O}.fx8bs{animation:fx8bs 1.1s ease-out 1 both;transform-box:fill-box;transform-origin:50% 50%}
@keyframes fx8bs{0%{opacity:0;transform:scale(.2) rotate(0deg)}35%{opacity:1;transform:scale(1.1) rotate(40deg)}100%{opacity:0;transform:scale(.3) rotate(110deg)}}
svg.g7pm.g7on .fx8pa .fx8sp{animation:fx8tw 5.2s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}
svg.g7pm.g7on .fx8-pcape{animation:fx8cp 5.2s ease-in-out infinite}
body.lite .fx8bub,body.lite .fx8sp,body.lite .fx8sw,body.lite .fx8wk,body.lite .fx8bs,body.lite .fx8gl,body.lite .fx8up,body.lite .fx8-cape,body.lite .fx8-wing .pwing,body.lite .fx8-pcape,
body.lite [class*="fx8-p"]{animation:none!important}
@media (prefers-reduced-motion:reduce){.fx8bub,.fx8sp,.fx8sw,.fx8wk,.fx8bs,.fx8gl,.fx8up,.fx8-cape,.fx8-wing .pwing,.fx8-pcape,[class*="fx8-p"]{animation:none!important}}`;
{const st=document.createElement('style');st.id='fx8css';st.textContent=CSS;document.head.appendChild(st)}
}catch(e){console.log('n28e_fx',e)}}).toString()+')()')})();
