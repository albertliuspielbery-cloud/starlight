/* ================= 3.3 星光迷宮（n34d_maze.js，畫面 maze33，D33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 完成第 5 章打開。一局三關，由小到大；每一關的迷宮自動產生（n34d1_mazegen.js，保證走得到），畫面 n34d2_mazedraw.js（C33 的 MAZEART33 有就用）。
 * 走法：手指拖著走（離路有點遠也會跟）；點一個地方自己走過去。貼著樹籬推，葉子抖一下、掉一片葉子（好笑，不是錯）。
 * 路上：走散的朋友排隊跟著走（已破章節的圓潤全身）、一道鑰匙門（注音／字母／數字，只出學過的；撿錯的鑰匙笑一笑跳回去）、三顆寶物、彈簧蘑菇（一定會經過）、
 *   驚喜五種輪流：草叢跳出小動物、睡著的小刺蝟、抓著氣球飛過樹籬、花瓣雨指路、松鼠丟橡果。
 * 寵物帶路：8 秒沒動、一直繞同樣的路，寵物往對的方向走兩步、地上出現小腳印；點寵物隨時可以問路。
 * 結尾：小屋亮燈、畫面拉遠、把走過的路畫成彩色緞帶、朋友排一排揮手。開始前選小屋裡要準備的點心，最後吃得到。沒有輸、不扣分、不倒數。
 * 順不順：迷宮只畫一次（點陣圖）；主角和朋友的走路是先畫好的小張（8 格、6 格），每一格只移動位置，不量版面。
 * 存檔 V2.mz33={n:玩過幾次, ev:[接下來的驚喜], k:[鑰匙種類順序], sp:1 看過彈簧示範}。寶石 V2.maze33Day（每天第一次 3 顆、之後 1 顆）。台詞 lines/MZ33_maze.tsv。lite、減少動態：不飄、不晃，直接到位置。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||!window.MZGEN33||!window.MZDRAW33||!window.MZMENU34)return;
const GN=window.MZGEN33,DR=window.MZDRAW33,PC=DR.piece;
/*MZ33LINES*/
const CL={
MZ33_card:'星光迷宮！帶朋友走回小屋！',
MZ33_lock:'完成第五章，星光迷宮就會打開喔！',
MZ33_snack:'小屋裡要準備什麼點心呢？',
MZ33_go:'手指拖著走，把走散的朋友帶回小屋吧！',
MZ33_l2:'第二個迷宮，走進玫瑰花園囉！',
MZ33_l3:'最後一個迷宮，太陽快下山了，我們回家吧！',
MZ33_door:'找一找，哪一把鑰匙跟門上的一樣？',
MZ33_wrong:'嘻嘻，不是我喔！',
MZ33_open:'門打開了！',
MZ33_spring:'踩上彈簧蘑菇，咻一下跳過樹籬！',
MZ33_hog:'小刺蝟睡著了，輕輕叫牠起床吧！',
MZ33_hog2:'早安！我也要一起走！',
MZ33_balloon:'抓好氣球，飛過樹籬囉！',
MZ33_pop:'草叢裡有誰？哇，跳出來了！',
MZ33_petal:'下花瓣雨了，跟著花瓣走走看！',
MZ33_nut:'小松鼠丟橡果下來了！',
MZ33_left:'還有朋友沒回來，我們去接牠！',
MZ33_run:'等等我！我自己跑回來了！',
MZ33_pet:'跟著小腳印走走看！',
MZ33_ribbon:'你走過的路，變成一條彩色緞帶了！',
MZ33_home:'大家都回到小屋了！',
MZ33_end:'點心準備好了，大家一起吃吧！',
MZ33_menu:'今天想去哪裡走迷宮呢？',
MZ33_lk6:'完成第六章，珊瑚海底就會打開喔！',
MZ33_lk8:'完成第八章，冰雪樂園就會打開喔！',
MZ33_lk9:'完成第九章，糖果王國就會打開喔！',
MZ33_lk10:'完成第十章，星空雲朵就會打開喔！',
MZ33_draw:'自己畫迷宮！',
MZ33_n_forest:'星光森林！',
MZ33_n_sea:'珊瑚海底！',
MZ33_n_ice:'冰雪樂園！',
MZ33_n_candy:'糖果王國！',
MZ33_n_space:'星空雲朵！',
MZ33_night:'晚上了，螢火蟲來幫我們照路！',
MZ33_day:'天亮了！',
MZ33_go2:'下一個迷宮更大喔，出發！',
MZ33_go3:'最後一個迷宮，大家一起回家吧！',
MZ33_g_seaflow:'走進水流，泡泡會帶你漂過去！',
MZ33_g_iceslide:'冰滑滑的，咻一下滑到底！',
MZ33_g_candybtn:'踩紅按鈕，紅色的門就打開，藍色的門會關起來！',
MZ33_g_spaceport:'兩顆一樣的星星門，走進去就到另一邊！',
MZ33_g_treeport:'鑽進樹洞，會從另一個樹洞跑出來！',
MZ33_g_shellport:'走進大貝殼，會從另一個貝殼出來！',
MZ33_g_igloo:'鑽進冰屋，會從另一個冰屋出來！',
MZ33_g_stream:'坐上荷葉船，順著小溪漂過去！',
MZ33_g_choco:'坐上餅乾船，順著巧克力河漂過去！',
MZ33_g_milky:'坐上星星，順著銀河飛過去！',
MZ33_g_jelly:'小水母變成彈簧床，彈一下就跳過去！',
MZ33_g_snow:'踩上雪球，彈一下就跳過去！',
MZ33_g_pudding:'踩上果凍，彈一下就跳過去！',
MZ33_g_moon:'踩上月亮，彈一下就跳過去！',
MZ33_btn2:'這扇門關起來了，找一找一樣顏色的按鈕！',
MZ33_rain:'彩虹出來了，走過的地方都會變顏色！',
MZ33_para:'小隊伍來了，跟牠們打招呼！',
MZ33_flut:'有小客人停在你頭上，牠要一起去！',
MZ33_chest:'打開寶箱，星星跳出來了！',
MZ33_music:'音樂石頭！走一步，唱一個音！',
MZ33_new:'找到新的寶物了！',
MZ33_t_acorn33:'金橡果！',
MZ33_t_clover33:'幸運草！',
MZ33_t_cherry33:'紅櫻桃！',
MZ33_t_pearl33:'亮亮珍珠！',
MZ33_t_shell33:'彩色貝殼！',
MZ33_t_starfish33:'小海星！',
MZ33_t_flake33:'水晶雪花！',
MZ33_t_mitten33:'暖暖手套！',
MZ33_t_snowman33:'小雪人！',
MZ33_t_lolli33:'彩虹棒棒糖！',
MZ33_t_cookie33:'星星餅乾！',
MZ33_t_gummy33:'愛心軟糖！',
MZ33_t_meteor33:'小流星！',
MZ33_t_planet33:'彩色星球！',
MZ33_t_moon33:'月亮石！'
};
/*MZ33END*/
const OLD={found:'找到了！',thx:'謝謝你！',wow:'哇！',good:'好棒！',go:'出發！',g3:'送你三顆寶石！',g1:'送你一顆寶石！',again:'再點一次，就進去囉！'};
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const snd=k=>{try{sfx(k)}catch(e){}};const sv=()=>{try{save2()}catch(e){}};
const wt=ms=>new Promise(r=>setTimeout(r,ms));const race=(p,ms)=>Promise.race([p,wt(ms)]);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const $1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)];
function sayL(list){const q=[];(Array.isArray(list)?list:[list]).filter(Boolean).forEach((t,i)=>{if(i)q.push({pause:260});q.push(t)});if(!q.length)return Promise.resolve();try{hush()}catch(e){}try{return Promise.resolve(say(q)).catch(()=>{})}catch(e){return Promise.resolve()}}
const talking=()=>document.body.classList.contains('speaking');
const st=()=>{let o=V2.mz33;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.mz33={};return o};
const PRINCE=()=>{try{return window.HERO==='prince'}catch(e){return false}};

/* ================= 1. 聲音（合成） ================= */
let AC=null,NZ=null;
function au(){try{const a=audio();if(!a||!S.sound||a.state!=='running')return null;if(AC!==a){AC=a;const n=NZ=a.createBuffer(1,a.sampleRate,a.sampleRate),d=n.getChannelData(0);let x=5;for(let i=0;i<d.length;i++){x=(x*16807)%2147483647;d[i]=x/1073741823.5-1}}return a}catch(e){return null}}
const vo=()=>talking()?1.1:2.1;
function tn(type,f,dl,v,d,f2){const a=au();if(!a)return;const t=a.currentTime+dl+.005,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*vo(),t+.008);g.gain.exponentialRampToValueAtTime(.0006,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.04)}
function ns(dl,v,d,f,q=.8,type='bandpass',f2){const a=au();if(!a)return;const t=a.currentTime+dl+.005,s=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain();s.buffer=NZ;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.linearRampToValueAtTime(f2,t+d);b.Q.value=q;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*vo(),t+.012);g.gain.exponentialRampToValueAtTime(.0006,t+d);s.connect(b).connect(g).connect(a.destination);s.start(t,Math.random()*.5);s.stop(t+d+.04)}
let stN=0;
const FX={step:()=>{stN++;ns(0,.05,.05,stN%2?1500:1150,1.4)},leaf:()=>{[0,.05,.11].forEach(d=>ns(d,.09,.07,3600+Math.random()*1200,.7,'highpass'))},
 boing:()=>{tn('sine',180,0,.26,.16,620);tn('triangle',520,.12,.12,.4,980);tn('sine',760,.16,.07,.34,420)},land:()=>{tn('sine',240,0,.16,.12,120);ns(0,.08,.08,700)},
 friend:n=>{const f=[523,587,659,784,880][n%5];tn('triangle',f,0,.17,.32);tn('triangle',f*1.5,.1,.14,.4)},gem:n=>{[784,988,1175,1568].slice(0,3+n%2).forEach((f,i)=>tn('sine',f,i*.06,.12,.36))},
 key:()=>{[1568,1976,1760].forEach((f,i)=>tn('triangle',f,i*.07,.09,.2))},giggle:(d=0)=>{[0,.1,.2,.32].forEach((x,i)=>tn('triangle',[760,920,800,980][i]*(1+Math.random()*.08),d+x,.1,.09,[1020,1120,1000,1200][i]))},
 door:()=>{tn('sawtooth',130,0,.05,.34,190);[523,659,784,1047].forEach((f,i)=>tn('triangle',f,.24+i*.08,.15,.45))},knock:()=>{[0,.13].forEach(d=>{tn('sine',210,d,.2,.08,130);ns(d,.08,.05,500)})},
 pop:()=>{tn('sine',300,0,.2,.12,900);ns(0,.1,.1,2200)},whee:()=>{tn('sine',420,0,.12,.7,1100);tn('sine',440,.7,.1,.9,520)},nut:i=>tn('triangle',620-i*60,0,.16,.09,320),snore:()=>{ns(0,.05,.7,240,1.2,'bandpass',420);ns(.8,.035,.7,420,1.2,'bandpass',260)},
 paw:i=>tn('sine',700+i*70,0,.06,.1,900+i*70),home:()=>[523,659,784,1047,1319].forEach((f,i)=>{tn('triangle',f,i*.1,.17,.55);tn('sine',f*2,i*.1,.05,.4)}),slide:()=>{ns(0,.12,.8,2600,.7,'highpass',5200);tn('sine',900,0,.09,.6,1700)},water:()=>{ns(0,.1,1,700,.8,'bandpass',1300);[0,.18,.4,.62].forEach((d,i)=>tn('sine',500+i*90,d,.09,.14,820+i*80))},warp:()=>{[523,784,1047,1568,1319].forEach((f,i)=>tn('sine',f,i*.07,.11,.3,f*1.2))},dig:()=>ns(0,.05,.05,900,1),mus:i=>{const f=[523,587,659,784,659,880,784,1047][i%8];tn('triangle',f,0,.2,.6);tn('sine',f*2,0,.06,.45)},rib:i=>tn('sine',[523,587,659,784,880,1047,1175,1319][i%8],0,.09,.3)};

/* ================= 2. 演員：先把每一格畫成小張 ================= */
const DPR=()=>Math.min(2,window.devicePixelRatio||1);
const raster=(svg,w,h)=>new Promise(res=>{let s=String(svg||'');if(!s)return res(null);if(!/^<svg[^>]*xmlns=/.test(s))s=s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');s=s.replace('<svg ',`<svg width="${w}" height="${h}" `);const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);res(c)}catch(e){res(null)}};im.onerror=()=>res(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)});
const T3=(x,y,r=0)=>`translate(${x}px,${y}px) rotate(${r}deg)`;
// 主角：關節 rj-*；每一格只改關節的角度，不縮放整個人
function hPose(f){const o={fx:'none',ring:'none'};if(/^w/.test(f)){const s=Math.sin(+f.slice(1)/8*Math.PI*2),a=Math.max(0,s),b=Math.max(0,-s);Object.assign(o,{legL:T3(0,-7.5*a,5*s),legR:T3(0,-7.5*b,5*s),uaL:T3(0,0,-24*s+4),uaR:T3(0,0,-24*s-4),faL:T3(0,0,-16),faR:T3(0,0,16),root:T3(0,-2.2*Math.abs(s),-1.8*s),skirt:T3(0,0,3*s),head:T3(0,0,2.4*s),cape:T3(0,0,3.4*s)})}
 else if(f==='hop')Object.assign(o,{uaL:T3(0,0,138),uaR:T3(0,0,-138),faL:T3(0,0,16),faR:T3(0,0,-16),legL:T3(-1,-6,6),legR:T3(1,-3,-6),head:T3(0,0,-3),propR:T3(0,0,120)});
 else if(f==='c1'||f==='c2'){const k=f==='c1'?1:-1;Object.assign(o,{uaR:T3(0,0,-128),faR:T3(0,0,-38+22*k),uaL:T3(0,0,8),head:T3(0,0,-4*k),root:T3(0,k>0?-1.5:0),propR:T3(0,0,130)})}return o}
function pose(svg,P,pre){let s=svg;for(const j of Object.keys(P)){const v=P[j];s=s.split(`class="${pre}${j}" style="`).join(`class="${pre}${j}" style="${v==='none'?'opacity:0;':'transform:'+v+';'}`)}return s}
let HS=['',''];const HM=new Map();   // 主角的圖：同一套衣服只算一次；留兩種大小（選單、迷宮各一），來回就不用重畫
function heroSrc(){let s='';try{const L=Object.assign({},S.look);s=String((PRINCE()?RIG.svgOf.b(L):RIG.svgOf.g(L))||'')}catch(e){try{s=String(princess(S.look))}catch(_){}}
 // 平常看不到的圖層（後腦勺、背面衣服、光環…）靠頁面的樣式藏起來；單獨畫成小張的時候沒有那些樣式，先拿掉
 try{const d=document.createElement('div');d.style.cssText='position:absolute;left:-9999px;top:0;width:120px;height:172px;visibility:hidden';d.innerHTML=s;const v=d.firstElementChild;v.setAttribute('class','pr rj');document.body.appendChild(d);const X=[...v.querySelectorAll('g,path,ellipse,circle,rect,use')].filter(e=>{if(e.closest('defs'))return false;const c=getComputedStyle(e);return c.display==='none'||c.opacity==='0'});X.forEach(e=>e.remove());const o=v.outerHTML;d.remove();if(o&&o.length>2000)s=o}catch(e){console.log('mz33 hero',e)}return s}
const HV=[-19,-18,158,194],HFOOT=(168+18)/194;   // 圖框留一點邊，手舉高不會切到
const HFR=['idle','w0','w1','w2','w3','w4','w5','w6','w7','hop','c1','c2'];
function heroFrames(px){const lk=JSON.stringify(S.look)+PRINCE(),key=lk+'|'+px+'|'+DPR();if(HM.has(key)){const q=HM.get(key);HM.delete(key);HM.set(key,q);return q}if(HS[0]!==lk)HS=[lk,heroSrc()];const src=HS[1];const F={};HM.set(key,F);while(HM.size>2)HM.delete(HM.keys().next().value);const base=src.replace(/viewBox="[^"]*"/,`viewBox="${HV.join(' ')}"`);const h=Math.round(px*HV[3]/172*DPR()),w=Math.round(h*HV[2]/HV[3]);
 F.ready=(async()=>{for(const f of HFR){F[f]=await raster(pose(base,hPose(f),'rj-j rj-'),w,h);await wt(0)}return F})();return F}
// 朋友：n33a2_dice 的關節圖（12 種），走路抬腳、擺手
const HAVE={bunny:1,frog:1,bear:1,kitten:1,pig:2,duck:2,penguin:8,mouse:9,elephant:10,cow:18,sloth:36,monkey:40};
// 第十三季的新朋友（B33 的 ART33.friend）：沒有關節，走路用小跳步
const NEW33={donkey71:71,rhino72:72,cheetah73:73,parrot74:74};try{for(const k in NEW33)if(window.ART33&&ART33.friend&&String(ART33.friend(k,{pose:'stand'})||'').length>200)HAVE[k]=NEW33[k]}catch(e){}
const FSZ={mouse:.86,frog:.9,duck:.9,elephant:1.12,bear:1.06,cow:1.06};
const FC={};const FV='-6 -8 112 112',FFOOT=(94.5+8)/112;
const ORG={'up':'50px 88px',hd:'50px 50px',aL:'35px 60px',aR:'65px 60px',lL:'41px 80px',lR:'59px 80px'};
const FFR=['idle','w0','w1','w2','w3','w4','w5','hop','c1','c2'];
function fPose(f){const o={};if(/^w/.test(f)){const s=Math.sin(+f.slice(1)/6*Math.PI*2),a=Math.max(0,s),b=Math.max(0,-s);Object.assign(o,{lL:T3(0,-6.5*a),lR:T3(0,-6.5*b),up:T3(0,-1.6*Math.abs(s),-3*s),aL:T3(0,0,24*s),aR:T3(0,0,24*s),hd:T3(0,0,2*s)})}else if(f==='hop')Object.assign(o,{aL:T3(0,0,128),aR:T3(0,0,-128),lL:T3(-1,-4),lR:T3(1,-2)});else if(f==='c1'||f==='c2'){const k=f==='c1';Object.assign(o,{aR:T3(0,0,k?-140:-108),hd:T3(0,0,k?-4:3)})}return o}
const oneSVG=(k,f)=>{const inner=window.__DC33A?__DC33A.rigSVG(k):'';if(!inner)return '';let h=inner;const P=fPose(f);for(const j of Object.keys(P))h=h.replace(`class="j-${j}"`,`class="j-${j}" style="transform-origin:${ORG[j]};transform:${P[j]}"`);return `<svg viewBox="${FV}">${h}</svg>`};
function friendFrames(k,px){const key=k+px;if(FC[key])return FC[key];const F=FC[key]={};const w=Math.round(px*1.12*DPR());if(NEW33[k]){F.hopw=1;const P={idle:'stand',hop:'happy',c1:'wave',c2:'happy'};F.ready=(async()=>{for(const f in P){const s=String(ART33.friend(k,{pose:P[f],ear:'up'})||'').replace(/viewBox="[^"]*"/,`viewBox="${FV}"`);F[f]=await raster(s,w,w);await wt(0)}return F})();return F}F.ready=(async()=>{for(const f of FFR){F[f]=await raster(oneSVG(k,f),w,w);await wt(0)}return F})();return F}
const bodyS=(k,p)=>{try{return String(roundBody(k,p||'stand')||'')}catch(e){return ''}};
function propFrames(k,px){const key='p'+k+px;if(FC[key])return FC[key];const F=FC[key]={};const w=Math.round(px*1.12*DPR());const s=bodyS(k).replace(/viewBox="[^"]*"/,`viewBox="${FV}"`);F.ready=(async()=>{F.idle=await raster(s,w,w);return F})();return F}
// 一位演員：一張小畫布，換格只重畫這一小張；位置用 translate3d
function Actor(host,cls,w,h,foot,F){const c=document.createElement('canvas');c.className='mzac '+(cls||'');const d=DPR();c.width=Math.round(w*d);c.height=Math.round(h*d);c.style.width=w+'px';c.style.height=h+'px';host.appendChild(c);const x=c.getContext('2d');let cur='',zi=-1;
 return {el:c,w,h,F,set(f){const im=F[f]||F.idle;const k=im?f:'';if(!im||cur===k&&this.im===im)return;cur=k;this.im=im;x.clearRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height)},
  put(px,py,r){c.style.transform=`translate3d(${(px-w/2).toFixed(1)}px,${(py-h*foot).toFixed(1)}px,0)${r?` rotate(${r.toFixed(1)}deg)`:''}`},z(n){n=Math.round(n);if(n!==zi){zi=n;c.style.zIndex=n}},rm(){c.remove()}}}
const HOG=()=>`<svg viewBox="-6 -8 112 112"><defs><radialGradient id="mzhg" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#B98A62"/><stop offset="1" stop-color="#7E5638"/></radialGradient></defs><ellipse cx="50" cy="93" rx="38" ry="4.6" fill="#3A2A1A" opacity=".18"/><path d="M12 88 Q4 78 10 70 Q4 60 14 54 Q12 42 24 40 Q26 28 38 32 Q46 22 56 30 Q68 24 72 36 Q84 38 82 50 Q92 56 88 68 Q94 80 84 90Z" fill="url(#mzhg)"/><path d="M24 58 l-6 -7 M34 46 l-4 -8 M48 40 l0 -9 M62 44 l5 -8 M74 54 l7 -5 M40 58 l-5 -7 M56 54 l3 -8" stroke="#F2D9B8" stroke-width="3.4" stroke-linecap="round" opacity=".7"/><path d="M34 90 Q28 62 54 60 Q84 60 90 78 Q92 90 78 91Z" fill="#F6DDBC"/><circle cx="91" cy="78" r="4.6" fill="#5A3A2E"/><path d="M58 74 Q63 79 68 74" stroke="#5A3A2E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M76 72 Q80 76 84 72" stroke="#5A3A2E" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="66" cy="83" rx="5" ry="3" fill="#FF9FA8" opacity=".7"/><circle cx="46" cy="60" r="7.4" fill="#E8C49C"/><circle cx="46" cy="61" r="4" fill="#F2B8A8"/><ellipse cx="46" cy="90" rx="8" ry="4" fill="#E8C49C"/><ellipse cx="70" cy="91" rx="8" ry="4" fill="#E8C49C"/></svg>`;

/* ================= 3. 鑰匙上的字：只出學過的 ================= */
const uniq=a=>[...new Set(a)];const DIG=/^\d+$/;
function pool(kind){try{if(kind==='num'){const n=S.diff==='easy'?6:S.diff==='hard'?20:10;return Array.from({length:n},(_,i)=>String(i+1))}
 const zy=kind==='zy',re=zy?/^[ㄅ-ㄩ]$/:/^[A-Z]$/;let base=[];try{base=(zy?zyPool():letterPool()).filter(x=>re.test(x))}catch(e){}if(!base.length)base=zy?[...'ㄅㄆㄇㄈ']:[...'ABCDE'];
 let L=[];try{const g=(typeof BAG!=='undefined'&&BAG.g)||{};L=Object.keys(g).filter(x=>re.test(x)&&g[x]&&base.includes(x))}catch(e){}
 try{const f=zy?window.__s4Learned:window.__s5Learned;if(typeof f==='function')L=L.concat([...String(f()||'')].filter(x=>re.test(x)))}catch(e){}try{if(typeof window.__r26pool==='function')L=L.concat([...(window.__r26pool(zy?'zy':'ab')||[])].filter(x=>re.test(x)))}catch(e){}
 L=uniq(L);return L.length>=4?L:uniq(L.concat(base.slice(0,4)))}catch(e){return []}}
// 長得太像的不放在一起
const LOOK=['ㄇㄈㄩ','ㄋㄌㄎㄅ','ㄉㄌ','ㄗㄙㄕ','ㄓㄔ','ㄠㄡㄆ','ㄢㄤ','ㄣㄥㄤ','ㄧㄒ','IJL','OQCGD','MNW','UV','PRB','EF'];
const like=(a,b)=>LOOK.some(g=>g.includes(a)&&g.includes(b));
let lastSym='';
function symbols(kind,n){const P=shuf(pool(kind));let a=P.find(x=>x!==lastSym)||P[0];if(!a)return null;lastSym=a;const o=[a];for(const x of P){if(o.length>=n)break;if(o.includes(x)||o.some(y=>like(x,y)))continue;o.push(x)}for(const x of P){if(o.length>=n)break;if(!o.includes(x))o.push(x)}return o}
const symSay=(kind,s)=>{try{if(kind==='zy')return {zh:(typeof ZREAD!=='undefined'&&ZREAD[s])||s,slow:1};if(kind==='ab')return {en:s,slow:1}}catch(e){}return String(s)};

/* ================= 4. 畫面 ================= */
let tok=0,G=null;const EVS=['bush','petal','balloon','hog','nut','rain','para','flut','chest','music'];const EVK={bush:'bunny',petal:'petal',balloon:'balloon',hog:'hog',nut:'squirrel',rain:'rainbow',para:'parade',flut:'flutter',chest:'chest',music:'music'};
/* 五個地方：每一關換一種機關（第一關是那個地方最特別的），t＝C33 的寶物代號 */
const PL={forest:{n:'星光森林',ch:5,g:[['spring','spring'],['portal','g_treeport'],['flow','g_stream']],t:['acorn33','clover33','cherry33'],boat:'leaf'},
 sea:{n:'珊瑚海底',ch:6,g:[['flow','g_seaflow'],['portal','g_shellport'],['spring','g_jelly']],t:['pearl33','shell33','starfish33'],boat:'bubble'},
 ice:{n:'冰雪樂園',ch:8,g:[['slide','g_iceslide'],['spring','g_snow'],['portal','g_igloo']],t:['flake33','mitten33','snowman33'],boat:''},
 candy:{n:'糖果王國',ch:9,g:[['button','g_candybtn'],['spring','g_pudding'],['flow','g_choco']],t:['lolli33','cookie33','gummy33'],boat:'cookie'},
 space:{n:'星空雲朵',ch:10,g:[['portal','g_spaceport'],['flow','g_milky'],['spring','g_moon']],t:['meteor33','planet33','moon33'],boat:'star'}};const PK=Object.keys(PL);
const TNAME={acorn33:'金橡果',clover33:'幸運草',cherry33:'紅櫻桃',pearl33:'亮亮珍珠',shell33:'彩色貝殼',starfish33:'小海星',flake33:'水晶雪花',mitten33:'暖暖手套',snowman33:'小雪人',lolli33:'彩虹棒棒糖',cookie33:'星星餅乾',gummy33:'愛心軟糖',meteor33:'小流星',planet33:'彩色星球',moon33:'月亮石'};const TID=Object.keys(TNAME);
const hasT=id=>{const o=st();return !!(o.t&&o.t[id])};
const GOLD=5,nT=id=>{const o=st();return o.t&&+o.t[id]||0},isG=id=>nT(id)>=GOLD;let gid=0;
// 找到 5 次就變金色：原本的圖換成金色，加兩顆亮亮
const goldS=s=>{const u='mzgo'+(++gid).toString(36),vb=(String(s).match(/viewBox="([^"]*)"/)||[])[1]||'0 0 100 100',[x,y,w,h]=vb.split(/[ ,]+/).map(Number);const sp=(a,b,k)=>`<path transform="translate(${(x+w*a).toFixed(1)} ${(y+h*b).toFixed(1)}) scale(${(w*k/20).toFixed(3)})" d="M0 -10L2.6 -2.6L10 0L2.6 2.6L0 10L-2.6 2.6L-10 0L-2.6 -2.6Z" fill="#FFFFFF" stroke="#FFB41E" stroke-width="2" stroke-linejoin="round" paint-order="stroke"/>`;return String(s).replace(/^\s*<svg([^>]*)>/,(m,a)=>`<svg${a}><defs><filter id="${u}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feColorMatrix values=".32 .5 .18 0 0 .32 .5 .18 0 0 .32 .5 .18 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues=".55 .86 1 1 1"/><feFuncG type="table" tableValues=".28 .55 .74 .88 .98"/><feFuncB type="table" tableValues=".04 .1 .16 .4 .82"/></feComponentTransfer></filter></defs><g filter="url(#${u})">`).replace(/<\/svg>\s*$/,`</g>${sp(.82,.2,.3)}${sp(.16,.74,.2)}</svg>`)};
const tSVG=id=>{const s=DR.piece('treasure',id)[0];return isG(id)?goldS(s):s};
const SNACK={cake:'蛋糕',soup:'熱湯',fruit:'水果'};
const handSVG=()=>{try{return IST.handSVG}catch(e){return ''}};
const known=()=>Object.keys(HAVE).filter(k=>(S.chDone|0)>=HAVE[k]);
const petKind=()=>{try{const k=S.look.pet;if(k&&petSVG(k,''))return k}catch(e){}return 'unicorn'};
const appOK=()=>{try{if(typeof IS_APP==='undefined'||!IS_APP)return true;return typeof window.__appOpen==='function'?!!window.__appOpen(4):true}catch(e){return true}};
const gate=()=>!((S.chDone|0)>=5)?'ch':!appOK()?'app':'';

/* 選單：五個地方＋自己畫；晚上開關；寶物小架子 */
const lock=k=>!((S.chDone|0)>=PL[k].ch)||(()=>{try{return typeof IS_APP!=='undefined'&&IS_APP&&typeof window.__appOpen==='function'&&!window.__appOpen(PL[k].ch-1)}catch(e){return false}})();
const EDGE={forest:'#4FA85A',sea:'#3F9FCF',ice:'#7C9FE6',candy:'#EE6A9C',space:'#7E62DC',draw:'#F09A3E'};const LKT={sea:'完成第六章打開',ice:'完成第八章打開',candy:'完成第九章打開',space:'完成第十章打開',forest:'完成第五章打開'};
function menu(){const my=++tok;const live=()=>my===tok&&S.screen==='maze33';const o=st(),calm=RM(),U=window.MZMENU34;document.body.classList.add('mz33on');const off=()=>{if(S.screen!=='maze33')document.body.classList.remove('mz33on');else setTimeout(off,600)};setTimeout(off,1500);
 const ti=tSVG;
 screen.innerHTML=`<div class="mz33 mzmenu${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="mzback" type="button">回遊樂園</button><h2 class="gtitle">星光迷宮</h2><span class="phsp"></span></div><div class="mzpk"><div class="mzbgx"></div><div class="mzks">${PK.map((k,i)=>{const lk=lock(k);return `<button type="button" class="mzk${lk?' lk':''}" data-k="${k}" style="--e:${EDGE[k]};--i:${i}" aria-label="${PL[k].n}"><span class="sc" style="background:${{forest:'#BFE8A0',sea:'#9BD8EE',ice:'#DCEBFA',candy:'#FFD6E6',space:'#5A52B8'}[k]}"></span><span class="nm"><b>${PL[k].n}</b>${lk?`<small>${LKT[k]}</small>`:`<span class="tt">${PL[k].t.map(id=>`<i class="${hasT(id)?'on':''}" data-t="${id}"></i>`).join('')}</span>`}</span>${lk?`<i class="lo">${ICON.lock('#FFD98A')}</i>`:''}</button>`}).join('')}<button type="button" class="mzk dr" data-k="draw" style="--e:${EDGE.draw};--i:5" aria-label="自己畫迷宮"><span class="sc"></span><span class="nm"><b>自己畫迷宮</b></span></button></div><button type="button" class="mzlp" aria-label="${o.nt?'換成白天':'換成晚上'}">${U.lamp(o.nt)}</button><button type="button" class="mzhr" aria-label="${PRINCE()?'王子':'公主'}"></button><button type="button" class="mzpt2" aria-label="寵物"><span class="mzpet">${petSVG(petKind(),'')}</span></button><div class="mzsh2">${U.shelf(5,3)}<div class="mzts">${[0,1,2].map(r=>PK.map(k=>PL[k].t[r])).flat().map(id=>`<button type="button" data-id="${id}" class="${hasT(id)?'on':''}${isG(id)?' gd':''}" aria-label="${hasT(id)?TNAME[id]:'還沒找到的寶物'}"><s data-t="${id}"></s>${hasT(id)&&!isG(id)?`<u>${[0,1,2,3,4].map(i=>`<i${i<nT(id)?' class="o"':''}></i>`).join('')}</u>`:''}</button>`).join('')}</div></div></div></div>`;
 const root=$1('.mz33'),pk=$1('.mzpk'),bg=$1('.mzbgx'),ks=$1('.mzks'),hr=$1('.mzhr'),pt=$1('.mzpt2'),lp=$1('.mzlp'),sh=$1('.mzsh2');const api={friendFrames};let HA=null,last='';
 const box=(e,x,y,w,h)=>{e.style.left=x.toFixed(1)+'px';e.style.top=y.toFixed(1)+'px';e.style.width=w.toFixed(1)+'px';e.style.height=h.toFixed(1)+'px'};
 // 大小：iPad 三欄兩排，下面是草地；手機直放兩欄三排；手機橫放卡片在左、草地在右
 function lay(){if(!live())return;const W=pk.clientWidth,H=pk.clientHeight;if(W<50||H<50)return;if(last===W+'x'+H)return;last=W+'x'+H;const p=W<H*1.05,low=!p&&H<370;let g,hh;root.classList.toggle('pt',p);root.classList.toggle('low',low);root.classList.toggle('sm',p&&H<610);
  if(low){const rw=clamp(W*.3,172,230),x0=W*.03+8,gy=H*.72,cw=W-rw-x0-10;g={hy:28,gy,cx:1-rw*.5/W};box(ks,x0,26,cw,H-26-9);const sw=rw-22;box(sh,W-rw+3,34,sw,Math.min(H*.42,sw*.66));hh=Math.min(H*.42,136,rw*.74);const hy=H-10,hx=W-rw*.52;box(hr,hx-hh*.3,hy-hh,hh*.6,hh);const q=hh*.46;box(pt,W-q-W*.025,hy-q+3,q,q);const l=hh*.98;box(lp,W-rw-6,hy-l+4,l*.44,l)}
  else if(p){const sm=H<610,fg=clamp(H*.235,122,190),top=sm?32:46;g={hy:top,gy:H-fg*.93};const mx=W*.075;box(ks,mx,top+(sm?4:10),W-2*mx,H-fg-top-(sm?8:16));const sw=Math.min(W*.455,330),shh=Math.min(fg*.84,sw*.72);box(sh,W-sw-W*.035,H-shh-8,sw,shh);hh=Math.min(fg*.92,W*.345,210);const hy=H-9,l=hh*.96;box(lp,W*.015,hy-l,l*.44,l);const hx=W*.265;box(hr,hx-hh*.27,hy-hh,hh*.54,hh);const q=hh*.42;box(pt,Math.min(hx+hh*.25,W-sw-W*.035-q*.96),hy-q+4,q,q)}
  else{const fg=clamp(H*.27,150,240),top=clamp(H*.1,56,92);g={hy:top,gy:H-fg*.92};const mx=W*.055;box(ks,mx,top+12,W-2*mx,H-fg-top-20);const shh=fg*.93,sw=shh*1.62;box(sh,W-sw-W*.06,H-shh-10,sw,shh);hh=fg*.95;const hy=H-14;box(lp,W*.07,hy-hh*1.05,hh*.48,hh*1.05);box(hr,W*.44-hh*.36,hy-hh,hh*.72,hh);const q=hh*.5;box(pt,W*.44+hh*.33,hy-q+4,q,q)}
  root.style.setProperty('--ch',(ks.clientHeight/(p?3:2)).toFixed(0)+'px');const key=last;/* 先讓選單出現，下一格再畫大圖，按返回才會馬上換頁 */const big1=()=>{if(!live()||last!==key)return;$a('[data-t]',root).forEach(e=>{const t=document.createElement('span');t.innerHTML=ti(e.dataset.t);const v=t.firstElementChild;if(e.nodeName==='S'){if(v)e.replaceWith(v);else e.remove()}else{e.innerHTML='';if(v)e.appendChild(v)}e.removeAttribute('data-t')});U.park(bg,W,H,g,!!o.nt);cards()};
  hr.innerHTML='';const px1=Math.round(hh);const F=heroFrames(px1);HA=Actor(hr,'',hh*HV[2]/172,hh*HV[3]/172,HFOOT,F);HA.el.style.left='50%';HA.el.style.top='auto';HA.el.style.bottom=(-hh*HV[3]/172*(1-HFOOT)).toFixed(1)+'px';HA.el.style.marginLeft=(-hh*HV[2]/344).toFixed(1)+'px';F.ready.then(()=>wave(calm?1:8));
  const cards=async()=>{for(const b of $a('.mzk',ks)){if(!live()||last!==W+'x'+H)return;const e=$1('.sc',b),k=b.dataset.k;await(k==='draw'?U.paper(e,e.clientWidth,e.clientHeight):U.place(e,k,e.clientWidth,e.clientHeight,api));b.classList.add('ok');await wt(0)}};/* 畫過的直接貼上，不用等 */const had=U.RC&&[...U.RC.keys()].some(k=>k.indexOf('park'+(o.nt?'n':'d'))===0&&k.indexOf('|'+Math.round(W)+'x'+Math.round(H)+'|')>0);if(window.__mzNow||had)big1();else{let u1=0;const go1=()=>{if(!u1){u1=1;big1()}};requestAnimationFrame(()=>setTimeout(go1,0));setTimeout(go1,120)}}
 let wk=0;const wave=n=>{const k=++wk;const f=i=>{if(!live()||k!==wk||!HA)return;HA.set(i>=n?'idle':i%2?'c1':'c2');if(i<n)setTimeout(()=>f(i+1),240)};f(0)};
 lay();let rz=0;const ro=()=>{if(!live()){removeEventListener('resize',ro);return}clearTimeout(rz);rz=setTimeout(()=>{last='';lay()},180)};addEventListener('resize',ro);
 $1('#mzback').onclick=()=>{snd('pop');tok++;try{hush()}catch(e){}go('park')};let u=0;
 $a('.mzk',root).forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(u)return;if(k==='draw'){u=1;snd('pop');sayL([CL.MZ33_draw]);const A=API();const d=MZED34.slots(A);b.classList.add('sel');setTimeout(()=>{if(live())d.some(Boolean)?MZED34.gallery(A):MZED34.editor(A,0)},calm?20:240);return}
  if(b.classList.contains('lk')){FX.knock();b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');sayL([CL['MZ33_lk'+PL[k].ch]]);return}u=1;snd('pop');b.classList.add('sel');wk++;if(HA)HA.set('hop');setTimeout(()=>{if(live())SCREENS.maze33({place:k})},calm?20:240)});
 lp.onclick=()=>{o.nt=o.nt?0:1;sv();lp.innerHTML=U.lamp(o.nt);lp.setAttribute('aria-label',o.nt?'換成白天':'換成晚上');last='';lay();o.nt?FX.warp():FX.home();sayL([o.nt?CL.MZ33_night:CL.MZ33_day])};
 const jy=e=>{if(calm)return;e.classList.remove('jy');void e.offsetWidth;e.classList.add('jy')};
 hr.onclick=()=>{FX.giggle();jy(hr);wave(8)};pt.onclick=()=>{FX.paw(2);FX.paw(4);jy(pt)};
 $a('.mzts button',root).forEach(b=>b.onclick=()=>{jy(b);if(b.classList.contains('on')){FX.gem(1);sayL([CL['MZ33_t_'+b.dataset.id]])}else FX.leaf()});
 sayL([CL.MZ33_menu])}
// 給畫圖板（n34d4_draw.js）用的工具
const API=()=>({begin:()=>{const my=++tok;return ()=>my===tok&&S.screen==='maze33'},menu,play:c=>SCREENS.maze33({custom:c}),st,sv,snd,sayL,sayS:(k,s)=>sayL([symSay(k,s)]),RM,FX,Actor,heroFrames,friendFrames,HV,HFOOT,FFOOT,FSZ,pool,petKind,known,friendPic:k=>NEW33[k]?String(ART33.friend(k,{pose:'stand'})||''):oneSVG(k,'idle')});
SCREENS.maze33=function(o){o=o&&(o.place||o.custom||o.seed)?o:{};if(gate()){setTimeout(()=>{try{go('park')}catch(e){}},0);return}
 if(!o.place&&!o.custom){if(o.seed)o.place='forest';else return menu()}
 const CU=o.custom||null,PLC=CU?CU.m.place:o.place,P0=PL[PLC]||PL.forest;DR.setTheme(PLC,0);
 const my=++tok;const live=()=>my===tok&&S.screen==='maze33';const sv0=st(),calm=RM();
 screen.innerHTML=`<div class="mz33${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="mzback" type="button">${CU?'回我畫的':'回選單'}</button><h2 class="gtitle">${CU?(CU.parent?'考爸爸媽媽':'我畫的迷宮'):P0.n}</h2><span class="phsp"></span></div><div class="mzhud" id="mzhud"><div class="mzfs"></div><div class="mztr"></div></div><div class="mzsc" id="mzsc"><div class="mzst" id="mzst"></div><div class="mzrow" id="mzrow" hidden></div><div class="mztip" id="mztip" hidden><em hidden></em><span></span><button type="button" class="speak mzsp" aria-label="再聽一次">${ICON.speaker('#2A2266')}</button></div><div class="mzhand" id="mzhand" hidden aria-hidden="true">${handSVG()}</div></div><button type="button" class="mzpb" id="mzpb" aria-label="請寵物帶路"><span>${petSVG(petKind(),'')}</span><i>${DR.A.paw('#FF9A5A')}</i></button></div>`;
 const root=$1('.mz33'),sc=$1('#mzsc'),stg=$1('#mzst'),tipE=$1('#mztip'),hand=$1('#mzhand'),hud=$1('#mzhud'),row=$1('#mzrow');
 // 手機直放：提示放在標題那一排（迷宮外面），不蓋住小屋；轉橫的就放回迷宮裡
 const tipMQ=matchMedia('(max-width:700px) and (orientation:portrait)'),tipAt=()=>{if(!root||!root.isConnected){try{tipMQ.removeEventListener('change',tipAt)}catch(e){}return}const to=tipMQ.matches?root:sc;if(tipE.parentNode!==to)to.appendChild(tipE)};tipAt();try{tipMQ.addEventListener('change',tipAt)}catch(e){}
 const back1=()=>{try{hush()}catch(e){}CU?CU.back():menu()};$1('#mzback').onclick=()=>{snd('pop');back1()};
 function leave(){tok++;try{hush()}catch(e){}go('park')}
 const g=G={lv:0,state:'pick',minis:[],all:[],gems:0,snack:'',used:[],perf:[],t0:performance.now(),touch:Date.now(),seed:o.seed||(Math.random()*1e9|0)};
 // 這一局的朋友：學過的章節裡抽，不重複；不夠就輪流
 const FR=shuf(known());while(FR.length<7)FR.push(...shuf(FR.slice(0,Math.min(FR.length,7-FR.length))));
 // 驚喜輪流：不會連兩局一樣
 const EVP={forest:EVS,sea:['bush','balloon','para','flut','chest','music'],ice:['bush','balloon','hog','para','flut','chest','music'],candy:['bush','petal','balloon','hog','rain','para','flut','chest','music'],space:['balloon','rain','para','flut','chest','music']}[PLC]||EVS;const used1=[];
 const nextEv=()=>{let q=(sv0.ev||[]).filter(x=>EVS.includes(x));const ok=x=>EVP.includes(x)&&!used1.includes(x);let i=q.findIndex(ok);if(i<0){q=q.concat(shuf(EVS.filter(x=>!q.includes(x))));i=q.findIndex(ok)}if(i<0)return null;const k=q.splice(i,1)[0];sv0.ev=q;used1.push(k);return k};
 const evs=CU?[[],[],[]]:[[nextEv()],[nextEv()],[nextEv(),nextEv()]].map(a=>a.filter(Boolean));let ks=(sv0.k||[]).filter(x=>['zy','ab','num'].includes(x));if(ks.length!==3)ks=shuf(['zy','ab','num']);sv0.k=[ks[1],ks[2],ks[0]];sv();
 const talkT=k=>ht(CL[k]);
 const tip=(k,extra,ms,pre)=>{const t=CL[k]||k;if(!t)return Promise.resolve();g.tipK=(pre||[]).concat([t],extra||[]);$1('span',tipE).textContent=ht(t);{const b=$1('em',tipE);b.hidden=k!=='MZ33_door';b.textContent=g.sym?g.sym.s:''}tipE.hidden=false;const up=!g.h?0:Z.port?g.hy>Z.h-98:g.hy>Z.oy+Z.p;tipE.classList.toggle('up',!!up);tipE.classList.remove('in');void tipE.offsetWidth;tipE.classList.add('in');clearTimeout(g.tipT);g.tipT=setTimeout(()=>{if(live())tipE.hidden=true},ms||4600);return sayL(g.tipK)};
 // 別人正在說話就等一下再說；等太久（情況過了）就不說
 const tipQ=(k,extra,ok,max)=>{const t0=Date.now();const f=()=>{if(!live()||ok&&!ok())return;if(talking()&&Date.now()-t0<(max||3600)){setTimeout(f,160);return}if(!talking())tip(k,extra)};setTimeout(f,60)};
 $1('.mzsp',tipE).addEventListener('pointerdown',e=>{e.stopPropagation()});$1('.mzsp',tipE).onclick=()=>{if(g.tipK)sayL(g.tipK)};
 /* ----- 大小 ----- */
 const Z={};let R=null;
 const px=x=>Z.ox+x*Z.p,py=y=>Z.oy+y*Z.p;const CX=c=>c%g.m.cols+.5,CY=c=>(c/g.m.cols|0)+.5;const FD=.2;   // 腳在格子中間再下面一點
 function fitZ(lv,m){R=sc.getBoundingClientRect();const w=Math.max(200,R.width),h=Math.max(200,R.height);const f=GN.fit(w,h,lv);Object.assign(Z,{w,h,port:m?m.port:f.port});const C=m?m.cols:f.cols,W=m?m.rows:f.rows,q=m&&m.mine?{l:.5,r:.5,t:.95,b:.5}:m&&m.port!==f.port?(m.port?GN.MG.port:GN.MG.land):f.mg;Z.p=Math.min(w/(C+q.l+q.r),h/(W+q.t+q.b),124);Z.ox=(w-(C+q.l+q.r)*Z.p)/2+q.l*Z.p;Z.oy=(h-(W+q.t+q.b)*Z.p)*(Z.port?.2:.5)+q.t*Z.p;Z.hh=clamp(Z.p*1.27,66,150);Z.fh=clamp(Z.p*1.02,52,118);return f}
 function house(){const m=g.m,p=Z.p,hp=PC('house',false);let w=p*hp[1],hh=p*hp[2];let cx,by;if(m.mine){w=p*1.55;hh=w*hp[2]/hp[1];cx=px(CX(m.goal));by=py(CY(m.goal))+p*.43}else if(m.port){cx=clamp(px(CX(m.goal)),w*.52,Z.w-w*.52);by=py(0)-p*.1}else{cx=px(m.cols)+p*.14+w/2;by=Math.min(Z.h-4,py(CY(m.goal))+p*.46)}Z.hs=[cx-w/2,by-hh,w,hh];Z.hx=cx;Z.hy=by-p*.02;return Z.hs}
 function paint(){const m=g.m,d=DPR();const c=g.bg||document.createElement('canvas');c.className='mzbg';c.width=Math.round(Z.w*d);c.height=Math.round(Z.h*d);c.style.width=Z.w+'px';c.style.height=Z.h+'px';const x=c.getContext('2d');DR.setTheme(PLC,CU?0:g.lv-1);x.fillStyle=(()=>{const T=DR.TH();return PLC!=='forest'&&T&&T.color&&T.color.base||['','#BFE8A0','#C9EBC0','#EBCF90'][g.lv]})();sc.style.background=x.fillStyle;x.fillRect(0,0,c.width,c.height);const h=house();g.bg=c;g.ready=DR.compose(c,m,{p:Z.p,ox:Z.ox,oy:Z.oy,w:Z.w,h:Z.h},g.lv,{house:h,hx:Z.hx,lite:calm,dpr:d,theme:PLC,tone:CU?0:g.lv-1});return c}
 /* ----- 東西：放一個小圖在格子裡 ----- */
 const item=(cls,html,x,y,w,h,z)=>{const e=document.createElement('div');e.className='mzit '+cls;e.style.cssText=`left:${(px(x)-w/2).toFixed(1)}px;top:${(py(y)-h).toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;z-index:${Math.round(100+(z==null?y:z)*20)}`;e.innerHTML=`<span>${html}</span>`;stg.appendChild(e);return e};
 const put=(cls,P,x,y,z)=>item(cls,P[0],x,y+P[3],P[1]*Z.p,P[2]*Z.p,z);
 const spark=(x,y,n=8,cs)=>{if(calm)return;if(stg.childElementCount>130)return;cs=cs||['#FFE27A','#FFFFFF','#FF9FC4','#9FE0FF'];for(let i=0;i<n;i++){const s=document.createElement('i');s.className='mzsk';const a=i/n*Math.PI*2+Math.random()*.5,d=Z.p*(.5+Math.random()*.5);s.style.cssText=`left:${px(x)}px;top:${py(y)}px;--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d*.8).toFixed(0)}px;--c:${cs[i%cs.length]}`;stg.appendChild(s);setTimeout(()=>s.remove(),700)}};
 // 一個東西沿著弧線跳過去
 const arc=(e,x0,y0,x1,y1,hi,ms,done)=>{const t0=performance.now();const w=e.offsetWidth||Z.p*.5,h=e.offsetHeight||Z.p*.5;e.style.left=e.style.top='0';e.style.zIndex=900;const f=()=>{if(!live()||!e.isConnected)return;const k=calm?1:Math.min(1,(performance.now()-t0)/ms);e.style.transform=`translate3d(${(px(x0+(x1-x0)*k)-w/2).toFixed(1)}px,${(py(y0+(y1-y0)*k-Math.sin(k*Math.PI)*hi)-h).toFixed(1)}px,0)`;if(k<1)requestAnimationFrame(f);else done&&done()};f()};

 /* ================= 5. 開一關 ================= */
 function level(lv,quiet){g.lv=lv;if(g.pbg){g.pbg.remove();g.pbg=null}g.state='play';g.next=null;root.dataset.lv=lv;row.hidden=true;row.innerHTML='';stg.className='mzst';stg.style.cssText='';Z.cam=null;stg.innerHTML='';g.bg=null;g.big=null;
  DR.setTheme(PLC,CU?0:lv-1);const f=fitZ(lv,CU&&CU.m);const nf=lv===3&&new Set(FR).size>=7?3:2;const kinds=evs[lv-1].slice();g.gadL=CU?null:P0.g[lv-1];
  const m=g.m=CU?Object.assign({},CU.m,{open:CU.m.open.slice(),exit:null}):GN.make({gad:g.gadL[0],cols:f.cols,rows:f.rows,seed:(g.seed+lv*7919)>>>0,port:f.port,level:lv,keys:lv===1?2:3,friends:nf,gems:3,far:lv===1?2:3,want:[0,.36,.34,.32][lv],fun:kinds.map(k=>EVK[k])});
  // 自己畫的迷宮：路上的空格放一、兩個驚喜（草叢、寶箱、花瓣雨），每次走都不一樣
  if(CU){m.fun={};const {D}=GN.bfs(m,m.start,false);const bad=new Set([m.start,m.goal,...(m.door||[]),...m.keys,...m.friends,...m.gems,...m.spring.flat(),...m.portals.flat(),...m.btn.map(x=>x[0]),...m.gates.flatMap(x=>x.e)]);const P=GN.path(m,m.start,m.goal,false)||[];const L=[];for(let c=0;c<D.length;c++)if(D[c]>=2&&!bad.has(c)&&!GN.runOf(m,c))L.push(c);const KS=shuf(['bush','chest','petal']).sort((a,b)=>(sv0.mf===a?1:0)-(sv0.mf===b?1:0)),take1=ok=>{const q=L.filter(ok);if(!q.length)return null;const c=pick(q);for(let i=L.length-1;i>=0;i--)if(Math.abs(CX(L[i])-CX(c))+Math.abs(CY(L[i])-CY(c))<3)L.splice(i,1);return c};const a=take1(c=>P.includes(c)&&P.indexOf(c)<P.length-1);const a1=a==null?take1(()=>true):a;if(a1!=null){m.fun[EVK[KS[0]]]=a1;kinds.push(KS[0]);sv0.mf=KS[0];const b=D.filter(x=>x>=0).length>=12?take1(()=>true):null;if(b!=null){m.fun[EVK[KS[1]]]=b;kinds.push(KS[1])}}}
  if(!CU){m.port=f.port;m.exit={c:m.goal,d:f.port?0:1}}
  // 特別的路：跳、傳送、漂（滑）
  g.EK={};const ek=(a,b,o)=>{g.EK[a+'_'+b]=o};m.spring.forEach(([a,b])=>{ek(a,b,{k:1});ek(b,a,{k:1})});m.portals.forEach(([a,b],i)=>{ek(a,b,{k:2,i});ek(b,a,{k:2,i})});m.runs.forEach(r=>{const a=r[0],b=r[r.length-1];ek(a,b,{k:3,r});ek(b,a,{k:3,r:r.slice().reverse()})});g.pt2={};m.portals.forEach(([a,b])=>{g.pt2[a]=b;g.pt2[b]=a});g.gc=new Set([m.spring,m.portals,m.runs.map(r=>[r[0],r[r.length-1]]),m.gates.map(x=>x.e),m.btn.map(x=>[x[0]])].flat(2));
  kinds.forEach((k,i)=>{const e=EVK[k];if(m.fun[e]!=null||m.fun['_'+e]==null)return;const a=['chest','music','flut','para'].find(x=>!used1.includes(x))||'chest';used1.push(a);m.fun[EVK[a]]=m.fun['_'+e];kinds[i]=a});
  stg.appendChild(paint());const p=Z.p;
  // 小屋
  g.house=item('mzhouse',PC('house',false)[0],0,0,Z.hs[2],Z.hs[3]);Object.assign(g.house.style,{left:Z.hs[0]+'px',top:Z.hs[1]+'px',zIndex:Math.round(100+(Z.hy-Z.oy)/p*20-4)});
  g.house.addEventListener('pointerdown',()=>{});
  // 門和鑰匙
  let kd=g.kinds?g.kinds[lv-1]:ks[lv-1],sy;if(CU){kd=m.door?m.sym.k:'num';sy=m.door?[m.sym.s]:[]}else{sy=symbols(kd,m.keys.length);if(!sy||sy.length<m.keys.length){kd='num';sy=symbols('num',m.keys.length)}}
  g.sym={kd,s:sy[0],all:sy};g.open=!m.door;g.wrong=0;g.metKey=0;g.door=null;
  if(m.door){const [a,b]=m.door,x=(CX(a)+CX(b))/2,y=(CY(a)+CY(b))/2;g.dd=(b===a+1||a===b+1)?'h':'v';const P=PC('door',sy[0],false,g.dd),q=Math.max(1,66/(p*P[2]));g.door=put('mzdoor',[P[0],P[1]*q,P[2]*q,P[3]],x,y,y+.3)}
  g.keys=m.keys.map((c,i)=>{const P=PC('key',sy[i],i),q=Math.max(1,(DR.has()?58:44)/(p*P[2]));const e=put('mzkey',[P[0],P[1]*q,P[2]*q,P[3]],CX(c),CY(c),CY(c)-.1);e.style.setProperty('--d',(-i*.7)+'s');return {c,i,s:sy[i],e,ok:i===0}});
  // 傳送門、顏色門、按鈕、上下船的地方
  g.ptE={};m.portals.forEach(([a,b],i)=>[a,b].forEach(c=>{g.ptE[c]=put('mzptl',PC('portal',i,false),CX(c),CY(c),CY(c)-.1)}));
  g.gt=m.gates.map(x=>{const [a,b]=x.e,d=(b===a+1||a===b+1)?'h':'v';return {k:x.k,d,e:put('mzgate',PC('gate',x.k,m.gs===x.k,d),(CX(a)+CX(b))/2,(CY(a)+CY(b))/2,(CY(a)+CY(b))/2+.3)}});g.bt=m.btn.map(([c,k])=>({c,k,e:put('mzbtn',PC('button',k,m.gs===k),CX(c),CY(c),CY(c)-.2)}));
  if(PLC==='sea'&&m.gad==='flow'){const T=DR.TH();if(T)m.runs.forEach(r=>[[r[0],r[1]],[r[r.length-1],r[r.length-2]]].forEach(([a,b])=>{try{const s1=T.gadget('current','idle',{dir:b===a+1?'right':b===a-1?'left':b>a?'down':'up'});if(String(s1).indexOf('<svg')>=0)put('mzcur',[s1,.96,.96,.3],CX(a),CY(a),CY(a)-.2)}catch(e){}}))}
  // 彈簧蘑菇
  g.spr=[];m.spring.forEach(([a,b])=>[[a,b],[b,a]].forEach(([c,to])=>{const dx=CX(to)-CX(c),dy=CY(to)-CY(c);const dir=dx>0?'right':dx<0?'left':dy>0?'down':'up';const e=put('mzspr',PC('spring','up',dir),CX(c)+dx*.05,CY(c)+dy*.05,CY(c)-.1);g.spr.push({c,to,e,dir})}));
  // 寶物
  // 還沒找過的寶物先放
  const TR=shuf(P0.t).sort((a,b)=>(hasT(a)?1:0)-(hasT(b)?1:0));g.gm=m.gems.map((c,i)=>{const id=TR[i%TR.length],T0=PC('treasure',id),e=put('mzgem'+(isG(id)?' gd':''),isG(id)?[goldS(T0[0]),...T0.slice(1)]:T0,CX(c),CY(c),CY(c)-.1);e.style.setProperty('--d',(-i*.9)+'s');return {c,e,id}});g.got=[];
  // 走散的朋友
  const fr=g.fr0=CU?m.fk.slice():FR.slice(g.fi||0,(g.fi||0)+nf);g.fi=(g.fi||0)+nf;
  g.fr=m.friends.map((c,i)=>{const k=fr[i],sz=Z.fh*(FSZ[k]||1);const F=friendFrames(k,Math.round(g.fpx*(FSZ[k]||1)));const A=Actor(stg,'fr',sz*1.12,sz*1.12,FFOOT,F);A.k=k;A.hopw=F.hopw;A.c=c;A.m='wait';A.x=CX(c);A.y=CY(c);A.zz=0;A.ph=Math.random()*6;const im=()=>{A.set('idle')};im();F.ready.then(im);return A});
  // 主角、寵物
  g.hero=Actor(stg,'hero',Z.hh*HV[2]/172,Z.hh*HV[3]/172,HFOOT,g.HF);g.hero.set('idle');g.HF.ready.then(()=>{if(live())g.hero.set('idle')});
  const pw=Math.max(40,p*.78);const pe=document.createElement('div');pe.className='mzpet';pe.style.width=pe.style.height=pw+'px';pe.innerHTML=petSVG(petKind(),'');const psv=pe.querySelector('svg');if(psv)psv.classList.add('g7on');stg.appendChild(pe);g.pet={el:pe,w0:pw,w:false,x:CX(m.start)-.3,y:CY(m.start)+.03,z:0,m:'follow',dir:'R',ph:0};try{PET28.setDir(pe,'R')}catch(e){}
  Object.assign(g,{h:{path:[m.start],t:0,lim:1,v:0,hop:null,ride:null,warp:null},hx:0,hy:0,x:CX(m.start),y:CY(m.start),vx:CX(m.start),vy:CY(m.start),zz:0,ph:0,lean:0,walked:[[CX(m.start),CY(m.start),0]],seen:new Set([m.start]),stars:0,loop:0,down:null,train:[],fun:{},missed:0,asks:0,askT:Date.now(),pull:0,drop:null,air:0,awake:false,sprSeen:0,wpd:null,rainT:0,flutE:null,mus:null});
  g.chain=[m.start];g.airE={};
  // 驚喜
  for(const k of kinds){const c=m.fun[EVK[k]];if(c==null)continue;
   if(k==='bush'){const w=p*.86;g.fun.bush={c,e:item('mzbush',bushOf(),CX(c),CY(c)+.4,w,w*.75,CY(c)-.1)}}
   else if(k==='petal'){const w=p*.5;g.fun.petal={c,e:item('mzbud',bud(),CX(c),CY(c)+.36,w,w*1.1,CY(c)-.1)}}
   else if(k==='balloon'){const w=p*.8;g.fun.balloon={c:c[0],to:c[1],e:item('mzbal',balls(),CX(c[0]),CY(c[0])+.36,w,w*1.35,CY(c[0])-.1)}}
   else if(k==='nut'){const sz=Z.fh*.86;const F=propFrames('squirrel',Math.round(g.fpx*.86));const A=Actor(stg,'sq',sz*1.12,sz*1.12,FFOOT,F);A.set('idle');F.ready.then(()=>A.set('idle'));const sx=c%m.cols>=m.cols-1?-.56:.56;A.put(px(CX(c)+sx),py(CY(c)-.4));A.z(100+(CY(c)-.3)*20);g.fun.nut={c,A,sx}}
   else if(k==='hog'){const w=p*.86;const e=item('mzhog',HOG(),CX(c),CY(c)+.42,w,w);e.insertAdjacentHTML('beforeend',`<i class="mzz">${DR.A.zzz()}</i>`);g.fun.hog={c,e}}
   else if(k==='rain'){const w=p*.8;g.fun.rain={c,e:item('mzbud',puddle(),CX(c),CY(c)+.42,w,w*.6,CY(c)-.2)}}
   else if(k==='chest'){const w=p*.72;g.fun.chest={c,e:item('mzchest',chest(0),CX(c),CY(c)+.38,w,w*.86,CY(c)-.1)}}
   else if(k==='music'){const w=p*.7;g.fun.music={c,e:item('mzbud',stone('#FFD86A',1),CX(c),CY(c)+.4,w,w*.7,CY(c)-.2)}}
   else if(k==='flut'){const w=p*.44;const e=item('mzflut',flutter(),CX(c),CY(c)-.05,w,w,CY(c)+.4);g.fun.flut={c,e,w}}
   else if(k==='para'){const w=p*.6;g.fun.para={c,e:item('mzbud',flag(),CX(c),CY(c)+.36,w,w,CY(c)-.1)}}}
  hudSet();night(true);g.touch=Date.now();draw(0,performance.now());
  g.ready.then(()=>{if(live()&&g.m===m)stg.classList.add('in')});
  if(quiet)g.state='pick';else if(CU)tip(CU.line,null,3600);else tip(PLC==='forest'?(lv===2?'MZ33_l2':lv===3?'MZ33_l3':'MZ33_go'):['','MZ33_go','MZ33_go2','MZ33_go3'][lv],null,5200)}
 // 晚上：周圍暗暗的，她身邊一圈亮，螢火蟲跟著（一小張漸層放大用，很省）
 function night(quiet){g.nt=null;const on=!!sv0.nt&&!CU;root.classList.toggle('nt',on);if(!on)return;const c=document.createElement('canvas');c.width=c.height=256;c.className='mznt';const S0=Math.max(Z.w,Z.h)*2.3/256,r=Math.min(.5,Z.p*2.1/(S0*128));const x=c.getContext('2d'),gr=x.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,'rgba(24,26,86,0)');gr.addColorStop(r,'rgba(24,26,86,0)');gr.addColorStop(Math.min(.95,r*1.9),'rgba(24,26,86,.6)');gr.addColorStop(1,'rgba(20,22,78,.66)');x.fillStyle=gr;x.fillRect(0,0,256,256);stg.appendChild(c);g.nt=c;g.ntS=S0.toFixed(3);
  if(!calm)for(let i=0;i<7;i++){const e=document.createElement('i');e.className='mzfy';e.style.cssText=`--d:${(-i*1.3).toFixed(1)}s;--r:${(Z.p*(.7+i%3*.45)).toFixed(0)}px;--t:${(5+i%4)}s`;g.fyb=g.fyb&&g.fyb.isConnected?g.fyb:stg.appendChild(Object.assign(document.createElement('div'),{className:'mzfyb'}));g.fyb.appendChild(e)}}
 const bushOf=()=>{const c={sea:['#7FE0D0','#2FA79A','#5CCBB8','#1F8478'],ice:['#FFFFFF','#CFE8FA','#EAF6FF','#A8D0EC'],candy:['#FFD0E6','#FF9CC8','#FFC0DC','#F27FB4'],space:['#CDB8FF','#8E74E8','#B49CFF','#6E54CC']}[PLC];let b=DR.A.bush();if(c)b=b.replace('#9BE07E',c[0]).replace('#4FA95A',c[1]).replace('#6CC46A',c[2]).replace('#3A8F50',c[3]);return b};
 const puddle=()=>`<svg viewBox="0 0 100 60" aria-hidden="true"><path d="M8 40 Q4 24 26 22 Q40 10 58 20 Q88 16 94 36 Q92 54 60 54 Q20 58 8 40Z" fill="#8FD4FF"/>${['#FF9FB4','#FFC98A','#FFF0A0','#B6EEA8','#CFB8FF'].map((c,i)=>`<path d="M${22+i*4} 46 Q${50} ${14+i*7} ${78-i*4} 46" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}<ellipse cx="30" cy="30" rx="8" ry="3" fill="#fff" opacity=".8"/></svg>`;
 const chest=o1=>`<svg viewBox="0 0 100 86" aria-hidden="true"><ellipse cx="50" cy="80" rx="42" ry="5" fill="#2A2A4A" opacity=".18"/>${o1?'<path d="M14 40 L20 6 Q22 2 28 2 H72 Q78 2 80 6 L86 40Z" fill="#8A5630"/><path d="M20 38 L25 10 H75 L80 38Z" fill="#5E3A20"/><ellipse cx="50" cy="40" rx="32" ry="9" fill="#FFF3A8"/>':'<path d="M12 42 Q12 12 40 12 H60 Q88 12 88 42Z" fill="#D8924E"/><path d="M20 36 Q22 18 40 18" stroke="#F6C48A" stroke-width="5" fill="none" stroke-linecap="round"/>'}<rect x="10" y="40" width="80" height="38" rx="8" fill="#C07A3A"/><path d="M10 48 H90" stroke="#FFD86A" stroke-width="7"/><rect x="42" y="42" width="16" height="18" rx="5" fill="#FFD86A"/><circle cx="50" cy="50" r="3" fill="#8A5630"/><path d="M26 78 V52 M74 78 V52" stroke="#FFD86A" stroke-width="6"/></svg>`;
 const stone=(c,n)=>`<svg viewBox="0 0 100 70" aria-hidden="true"><ellipse cx="50" cy="44" rx="44" ry="22" fill="#3A2A5A" opacity=".2"/><ellipse cx="50" cy="38" rx="42" ry="21" fill="${c}"/><ellipse cx="50" cy="34" rx="36" ry="16" fill="#fff" opacity=".35"/>${n?'<path d="M40 46 V20 L64 15 V40" stroke="#5A3A9A" stroke-width="5" fill="none" stroke-linejoin="round"/><ellipse cx="35" cy="47" rx="7" ry="5" fill="#5A3A9A"/><ellipse cx="59" cy="41" rx="7" ry="5" fill="#5A3A9A"/>':''}</svg>`;
 const flag=()=>`<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M20 76 V8" stroke="#C98A54" stroke-width="7" stroke-linecap="round"/><path d="M22 10 L70 22 L22 40Z" fill="#FF7FA8"/><circle cx="36" cy="24" r="5" fill="#fff"/><ellipse cx="22" cy="76" rx="12" ry="3" fill="#2A2A4A" opacity=".2"/></svg>`;
 // 停在頭上的小客人：蝴蝶、小魚、小雪鳥、小星星
 const flutter=()=>({sea:`<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M22 40 L4 24 Q12 40 4 56Z" fill="#FF9A4A"/><path d="M16 40 Q28 18 52 20 Q74 24 76 40 Q74 56 52 60 Q28 62 16 40Z" fill="#FFC24A"/><path d="M34 24 Q42 40 34 56 M50 20 Q58 40 50 60" stroke="#fff" stroke-width="6" fill="none"/><circle cx="64" cy="35" r="4" fill="#3A2A4A"/><circle cx="65" cy="34" r="1.4" fill="#fff"/></svg>`,space:DR.A.treasure('star'),ice:`<svg viewBox="0 0 80 80" aria-hidden="true"><ellipse cx="40" cy="44" rx="25" ry="23" fill="#fff"/><path class="mzwg" d="M18 40 Q2 34 6 52 Q14 60 24 54Z M62 40 Q78 34 74 52 Q66 60 56 54Z" fill="#BFDDF4"/><circle cx="32" cy="40" r="3.4" fill="#3A2A4A"/><circle cx="48" cy="40" r="3.4" fill="#3A2A4A"/><path d="M36 46 L44 46 L40 52Z" fill="#FF9A4A"/><ellipse cx="26" cy="48" rx="4" ry="2.4" fill="#FF9FB8" opacity=".7"/><ellipse cx="54" cy="48" rx="4" ry="2.4" fill="#FF9FB8" opacity=".7"/></svg>`}[PLC]||`<svg viewBox="0 0 80 80" aria-hidden="true"><g class="mzwg"><path d="M38 42 Q14 4 6 22 Q2 40 36 46 Q10 48 14 64 Q24 74 38 48Z" fill="#FF8FC0"/><path d="M42 42 Q66 4 74 22 Q78 40 44 46 Q70 48 66 64 Q56 74 42 48Z" fill="#B79BFF"/><circle cx="18" cy="26" r="5" fill="#fff"/><circle cx="62" cy="26" r="5" fill="#fff"/></g><path d="M40 28 V62" stroke="#5A3A6A" stroke-width="6" stroke-linecap="round"/><path d="M39 28 Q34 16 28 16 M41 28 Q46 16 52 16" stroke="#5A3A6A" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`);
 // 坐的小船
 const BOAT={leaf:['<svg viewBox="0 0 120 60" aria-hidden="true"><ellipse cx="60" cy="38" rx="56" ry="20" fill="#3F9A54"/><path d="M4 34 Q60 0 116 34 Q60 62 4 34Z" fill="#7ED07A"/><path d="M10 34 H110 M60 16 V52 M34 22 L44 46 M86 22 L76 46" stroke="#B6EE96" stroke-width="3" opacity=".8"/></svg>',1.0,.5],cookie:['<svg viewBox="0 0 120 60" aria-hidden="true"><ellipse cx="60" cy="36" rx="54" ry="22" fill="#B87840"/><ellipse cx="60" cy="30" rx="54" ry="21" fill="#E8B06A"/><g fill="#7A4424"><circle cx="30" cy="28" r="6"/><circle cx="58" cy="20" r="5"/><circle cx="86" cy="30" r="6"/><circle cx="64" cy="40" r="5"/></g></svg>',.96,.48],star:['<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M60 2 L74 24 L116 28 L84 44 L94 68 L60 56 L26 68 L36 44 L4 28 L46 24Z" fill="#FFD25A" stroke="#FFF3B0" stroke-width="5" stroke-linejoin="round"/></svg>',1.04,.6]};
 const boatEl=sm=>{const k=P0.boat;const e=document.createElement('div');e.className='mzboat '+(k==='bubble'?'bb':'');let w,h,s1;if(k==='bubble'){const T=DR.TH();s1='';try{s1=T?T.gadget('bubble'):''}catch(e){}if(String(s1).indexOf('<svg')<0)s1='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#CFF2FF" opacity=".45"/><circle cx="50" cy="50" r="46" fill="none" stroke="#fff" stroke-width="4" opacity=".9"/><path d="M24 40 Q28 22 44 18" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></svg>';w=h=Z.p*(sm?1.12:1.5)}else if(BOAT[k]){s1=BOAT[k][0];w=Z.p*BOAT[k][1]*(sm?.8:1);h=Z.p*BOAT[k][2]*(sm?.8:1)}else return null;e.style.cssText=`width:${w}px;height:${h}px`;e.innerHTML=s1;stg.appendChild(e);return {el:e,w,h,bb:k==='bubble'}};
 const boatAt=(b,x,y,sz,zi)=>{b.el.style.transform=b.bb?`translate3d(${(x-b.w/2).toFixed(1)}px,${(y-sz*.5-b.h/2).toFixed(1)}px,0)`:`translate3d(${(x-b.w/2).toFixed(1)}px,${(y-b.h*.62).toFixed(1)}px,0)`;const z=Math.round(b.bb?zi+1:zi-1);if(z!==b.z){b.z=z;b.el.style.zIndex=z}};
 const bud=()=>`<svg viewBox="0 0 80 88" aria-hidden="true"><path d="M40 84 Q36 60 40 44" stroke="#5FAE54" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M40 70 Q18 70 12 54 Q32 50 40 66 Q50 48 68 54 Q62 70 40 70Z" fill="#7CCB6A"/>${[0,60,120,180,240,300].map(a=>`<ellipse cx="40" cy="14" rx="10" ry="14" fill="${a%120?'#FFB3D1':'#FF8FB8'}" transform="rotate(${a} 40 30)"/>`).join('')}<circle cx="40" cy="30" r="10" fill="#FFE27A"/><circle cx="37" cy="27" r="3" fill="#fff" opacity=".8"/></svg>`;
 const balls=()=>`<svg viewBox="0 0 100 135" aria-hidden="true"><path d="M50 118 Q30 80 26 50 M50 118 V54 M50 118 Q70 80 74 50" stroke="#fff" stroke-width="2.6" fill="none"/>${[[26,34,'#FF8FB8','#F0608A'],[74,34,'#8FD0FF','#4F9CE8'],[50,24,'#FFE27A','#F5B02F']].map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="20" ry="24" fill="${b}"/><ellipse cx="${x-1}" cy="${y-1.6}" rx="18" ry="21.6" fill="${a}"/><ellipse cx="${x-7}" cy="${y-10}" rx="4.4" ry="7" fill="#fff" opacity=".75" transform="rotate(20 ${x-7} ${y-10})"/>`).join('')}<rect x="40" y="114" width="20" height="14" rx="5" fill="#C98A54"/><path d="M36 128 H64" stroke="#8A5A2E" stroke-width="5" stroke-linecap="round"/></svg>`;
 /* ----- 上面的小格子：找到幾位朋友、幾顆寶物 ----- */
 function hudSet(){const a=$1('.mzfs',hud),b=$1('.mztr',hud);a.innerHTML='';g.fr.forEach(f=>{const c=document.createElement('canvas');const n=Math.round(46*DPR());c.width=c.height=n;c.className='mzf';a.appendChild(c);f.hud=c;const dr=()=>{const im=f.F.idle;if(im)c.getContext('2d').drawImage(im,0,0,n,n)};dr();f.F.ready.then(dr)});b.innerHTML=g.gm.map(x=>`<i>${tSVG(x.id)}</i>`).join('');g.gm.forEach((x,i)=>x.hud=b.children[i])}

 /* ================= 6. 走路 ================= */
 const nbr=(c,d)=>GN.nb(g.m,c,d);const opn=(a,d)=>{const n=nbr(a,d);return n>=0&&(g.m.open[a]&GN.BIT[d])&&!(!g.open&&GN.isE(g.m.door,a,n))&&!GN.gateShut(g.m,a,n)&&!GN.runOf(g.m,n)&&!GN.runOf(g.m,a)};
 const isSpr=(a,b)=>g.m.spring.some(e=>GN.isE(e,a,b));
 const remain=()=>{const h=g.h;return h.path.length<2?0:h.path.length-1-h.t-(1-h.lim)};
 // 從主角現在的地方到 F 最短的路（主角在兩格中間的時候，兩頭都試）
 function best(F){const h=g.h,a=h.path[0],b=h.t>0?h.path[1]:null;const A=GN.path(g.m,a,F,!g.open);let o=A&&{p:A,via:'a',c:A.length-1+h.t};if(b!=null){const B=GN.path(g.m,b,F,!g.open);if(B&&(!o||B.length-1+1-h.t<o.c))o={p:B,via:'b',c:B.length-h.t}}return o}
 function route(o,soft,amt){const h=g.h;let P;if(o.via==='b')P=[h.path[0],...o.p];else if(h.t>0){if(o.p[1]===h.path[1])P=o.p.slice();else{P=[h.path[1],...o.p];h.t=1-h.t}}else P=o.p.slice();let lim=1;
  if(soft!=null){if(P.length>=2&&P[P.length-2]===soft){if(P.length===2)lim=1-amt}else{P.push(soft);lim=amt}}h.path=P;h.lim=lim}
 function aim(fx,fy,tap){const h=g.h,m=g.m;g.la=[fx,fy,tap];if(g.state!=='play'||h.hop||g.air||h.ride||h.warp){g.pend=[fx,fy,tap];return}g.pend=null;
  const cx=clamp(Math.floor(fx),0,m.cols-1),cy=clamp(Math.floor(fy),0,m.rows-1),F=cy*m.cols+cx;
  // 手指在小屋上：當成要走到出口
  const inH=px(fx)>Z.hs[0]&&px(fx)<Z.hs[0]+Z.hs[2]&&py(fy)>Z.hs[1]&&py(fy)<Z.hs[1]+Z.hs[3];let T=inH?m.goal:F;{// 手指在漂流（滑冰）的路上：目標是另一頭
   const r=GN.runOf(m,T);if(r){const a=r[0],b=r[r.length-1],c0=h.path[0];if(c0===a)T=b;else if(c0===b)T=a;else{const A=GN.path(m,c0,a,!g.open),B=GN.path(m,c0,b,!g.open);T=!A?b:!B?a:A.length<=B.length?a:b}}}
  const soft=()=>{if(inH)return [null,0];const ox=fx-(cx+.5),oy=fy-(cy+.5);const d=Math.abs(ox)>Math.abs(oy)?(ox>0?1:3):(oy>0?2:0),a=Math.min(.5,Math.max(Math.abs(ox),Math.abs(oy)));if(a<.14||!opn(T,d))return [null,0];return [nbr(T,d),a]};
  let o=best(T);const ok=o&&(o.c<=(tap?9:7)||(tap&&o.c<=16&&o.p.every(c=>g.seen.has(c))));
  if(ok){const [s,a]=soft();route(o,s,a)}
  else{// 手指畫得比她快：接在後面
   let done=false;if(!tap&&h.path.length>1){const P=h.lim<1?h.path.slice(0,-1):h.path.slice();const e=P[P.length-1];const q=P.length>1&&GN.path(m,e,T,!g.open);if(q&&q.length-1<=3){const N=P.slice();for(const c of q.slice(1)){if(N.length>=2&&N[N.length-2]===c&&N.length-1>1)N.pop();else N.push(c)}if(N.length>=2&&N[1]===h.path[1]){h.path=N;h.lim=1;done=true}}}
   if(!done&&(!tap||!o||o.c>9)){// 走不到那裡：到附近最近的地方等
    const {D}=GN.bfs(m,h.path[0],!g.open);const hd=Math.hypot(g.x-fx,g.y-fy);let b=null;for(let c=0;c<D.length;c++){if(D[c]<0||D[c]>(tap?6:4))continue;const d=Math.hypot(CX(c)-fx,CY(c)-fy)+D[c]*.1;if(!b||d<b.d)b={c,d}}if(b&&b.d<hd-.3){const r=best(b.c);if(r)route(r)}}}
  if(!tap)bump(fx,fy)}
 let bT=0;
 function bump(fx,fy){if(Math.abs(remain())>.25)return;const ox=fx-g.x,oy=fy-g.y;if(Math.max(Math.abs(ox),Math.abs(oy))<.5)return;const c=g.h.t>.5?g.h.path[1]:g.h.path[0];const d=Math.abs(ox)>Math.abs(oy)?(ox>0?1:3):(oy>0?2:0);const n=nbr(c,d);if(n>=0&&!g.open&&GN.isE(g.m.door,c,n)){knock();return}if(n>=0&&(g.m.open[c]&GN.BIT[d])&&GN.gateShut(g.m,c,n)){gateKnock(c,n);return}if(opn(c,d)||n>=0&&(isSpr(c,n)||GN.runOf(g.m,n)))return;const t=performance.now();if(t-bT<1100)return;bT=t;rustle(CX(c)+GN.DX[d]*.5,CY(c)+GN.DY[d]*.5)}
 // 樹籬抖一下，掉一片葉子（偶爾掉在頭上）
 function rustle(x,y){FX.leaf();if(calm)return;const w=Z.p*.5;const cs=DR.PAL[g.lv];const e=item('mzrs',`<svg viewBox="0 0 60 50"><g fill="${cs.top}"><circle cx="16" cy="28" r="13"/><circle cx="42" cy="28" r="14"/><circle cx="29" cy="20" r="15"/></g><g fill="${cs.hi}"><circle cx="24" cy="14" r="4"/><circle cx="40" cy="20" r="4"/><circle cx="14" cy="24" r="3"/></g></svg>`,x,y+.12,w,w*.83,y+.5);setTimeout(()=>e.remove(),520);
  const n=1+(Math.random()<.35);for(let i=0;i<n;i++){const l=document.createElement('i');l.className='mzlf';l.style.cssText=`left:${px(x)}px;top:${py(y)-Z.p*.2}px;width:${Z.p*.2}px;height:${Z.p*.2}px;--x:${((g.x-x)*Z.p*.7+(Math.random()-.5)*20).toFixed(0)}px;--y:${(Z.p*.55).toFixed(0)}px`;l.innerHTML=DR.A.leafy([cs.top,cs.hi,'#FFC04A'][Math.floor(Math.random()*3)]);stg.appendChild(l);setTimeout(()=>l.remove(),1500)}}
 let kT=0;function knock(){const t=performance.now();if(t-kT<1500)return;kT=t;FX.knock();g.door.classList.remove('kn');void g.door.offsetWidth;g.door.classList.add('kn');g.metKey=1;if(!talking())tip('MZ33_door',[symSay(g.sym.kd,g.sym.s)]);glowKey()}
 const glowKey=()=>{if(g.wrong>=2)g.keys.forEach(k=>k.ok&&k.e.classList.add('gl'))};
 function move(dt){const h=g.h;
  if(g.air){fly(dt);return}
  if(h.ride){riding(dt);return}
  if(h.warp){warping(dt);return}
  if(h.hop){h.hop.t+=dt/(calm?.12:.58);const k=Math.min(1,h.hop.t),a=h.path[0],b=h.path[1];g.x=CX(a)+(CX(b)-CX(a))*k;g.y=CY(a)+(CY(b)-CY(a))*k;g.zz=calm?0:Math.sin(k*Math.PI)*.95;if(k>=1){g.zz=0;h.hop=null;h.path.shift();h.t=0;FX.land();const q=g.spr.find(s=>s.c===b);if(q)squash(q);arrive(b);pendAim()}g.mv=6;return}
  const rem=remain();let v=0;if(Math.abs(rem)>.004){const drag=!!g.down&&!g.down.tap;v=rem<0?3:drag?clamp(rem*13,2.4,14):clamp(2.9+rem*.55,2.9,6.4)}
  h.v+=(v-h.v)*Math.min(1,dt*(v>h.v?16:22));let d=Math.min(h.v*dt,Math.abs(rem));
  if(rem<0){h.t=Math.max(h.lim,h.t-d);if(h.t<=0){h.path=[h.path[0]];h.t=0;h.lim=1}}
  else for(let i=0;i<6&&d>1e-6&&h.path.length>1;i++){const a=h.path[0],b=h.path[1];
   const EK=h.t===0&&g.EK[a+'_'+b];if(EK){if(EK.k===1)jump(a,b);else if(EK.k===2)warp(a,b);else ride(a,b,EK.r);break}
   const hz=g.fun.hog&&!g.fun.hog.up&&b===g.fun.hog.c;if(hz&&h.t>=.2-1e-6){h.v=0;h.path=[a,b];h.lim=h.t=.2;poke();break}
   {const f=h.t>.35&&g.fr.find(f=>f.c===b&&f.m==='wait');if(f)join(f)}
   const mx=(hz?.2:h.path.length===2?h.lim:1)-h.t,s=Math.min(d,mx);h.t+=s;d-=s;if(h.t>=1-1e-6){h.path.shift();h.t=0;arrive(h.path[0]);if(g.state!=='play'||g.air)break}else if(s<=1e-9)break}
  const a=h.path[0],b=h.path.length>1?h.path[1]:a;g.x=CX(a)+(CX(b)-CX(a))*h.t;g.y=CY(a)+(CY(b)-CY(a))*h.t;g.mv=h.v>.25&&Math.abs(rem)>.004?h.v:0;
  // 手指還按著、她已經到了：再看一次手指在哪裡
  if(g.down&&!g.down.tap&&g.state==='play'&&!h.hop&&!g.air&&Math.abs(remain())<.02&&g.now-(g.reT||0)>140){g.reT=g.now;aim(g.down.x,g.down.y)}}
 /* ----- 漂（海流、小溪、巧克力河、銀河）和滑（冰）：一路到另一頭 ----- */
 function ride(a,b,r){const h=g.h,ice=g.m.gad==='slide';h.ride={r,b,t:0,L:r.length-1,ice};h.v=0;const bt=!ice&&!calm&&boatEl();h.ride.bt=bt;ice?FX.slide():FX.water();seenG(a)}
 function riding(dt){const h=g.h,q=h.ride;const sp=q.ice?6.4:4.4;q.t+=dt*(calm?20:sp)/q.L;const k=Math.min(1,q.t),o=k*q.L,i=Math.min(q.L-1,Math.floor(o)),f=o-i,a=q.r[i],b=q.r[i+1];g.x=CX(a)+(CX(b)-CX(a))*f;g.y=CY(a)+(CY(b)-CY(a))*f;g.mv=0;g.zz=0;if(!calm&&g.now-(q.s||0)>110){q.s=g.now;spark(g.x,g.y+.25,2,q.ice?['#FFFFFF','#CFEFFF']:['#FFFFFF','#A8E0FF'])}
  if(k>=1){h.ride=null;if(q.bt){const e=q.bt.el;e.classList.add('off');setTimeout(()=>e.remove(),420)}q.r.slice(1,-1).forEach(c=>g.walked.push([CX(c),CY(c),0]));h.path=h.path.length>1?h.path.slice(1):[q.b];h.path[0]=q.b;h.t=0;if(h.path.length<2)h.lim=1;FX.land();arrive(q.b);if(q.ice&&!calm&&!h.warp)snowfall();pendAim()}}
 // 滑到底：樹上的雪掉下來一點點，好笑的
 function snowfall(){const x=g.x,y=g.y-Z.hh/Z.p*.9;spark(x,y,7,['#FFFFFF','#EAF6FF']);FX.leaf();g.bonk=g.now}
 const pendAim=()=>{if(g.pend){const z=g.pend;g.pend=null;if(g.down||z[2])aim(z[0],z[1],z[2])}};
 /* ----- 傳送：走進去，從另一個出來 ----- */
 function warp(a,b){const h=g.h;h.warp={a,b,t:0,s:0};h.v=0;FX.warp();[a,b].forEach(c=>{const e=g.ptE[c];if(e)e.querySelector('span').innerHTML=PC('portal',g.EK[a+'_'+b].i,true)[0]});spark(CX(a),CY(a)-.2,9);seenG(a)}
 function warping(dt){const h=g.h,q=h.warp;q.t+=dt/(calm?.1:.72);g.mv=0;const el=g.hero.el;const o=q.t<.45?1-q.t/.45:q.t<.55?0:Math.min(1,(q.t-.55)/.4);el.style.opacity=o.toFixed(2);if(q.t>=.5&&!q.s){q.s=1;g.x=g.vx=CX(q.b);g.y=g.vy=CY(q.b);spark(g.x,g.y-.2,12);FX.gem(1)}if(q.t>=1){el.style.opacity='';h.warp=null;g.walked.push([CX(q.b),CY(q.b),2]);g.wpd=q.b;h.path=h.path.length>1?h.path.slice(1):[q.b];h.path[0]=q.b;h.t=0;if(h.path.length<2)h.lim=1;arrive(q.b);setTimeout(()=>[q.a,q.b].forEach(c=>{const e=g.ptE[c];if(e&&e.isConnected)e.querySelector('span').innerHTML=PC('portal',0+(g.EK[q.a+'_'+q.b]||{i:0}).i,false)[0]}),500);pendAim()}}
 /* ----- 顏色按鈕：踩哪個顏色，哪個顏色的門打開 ----- */
 function press(b){const m=g.m;if(m.gs===b.k){FX.knock();return}m.gs=b.k;FX.key();FX.door();b.e.classList.add('dn');g.bt.forEach(x=>x.e.querySelector('span').innerHTML=PC('button',x.k,x.k===b.k)[0]);g.gt.forEach(x=>{x.e.querySelector('span').innerHTML=PC('gate',x.k,x.k===b.k,x.d)[0];x.e.classList.remove('kn');void x.e.offsetWidth;x.e.classList.add('kn');const y=x.e.style;y.zIndex=y.zIndex});const G1=g.m.gates.find(x=>x.k===b.k);if(G1)spark((CX(G1.e[0])+CX(G1.e[1]))/2,(CY(G1.e[0])+CY(G1.e[1]))/2,12);seenG(b.c);
  // 本來要走的路被關起來了：重新看一次
  const h=g.h;for(let i=1;i<h.path.length;i++)if(GN.gateShut(m,h.path[i-1],h.path[i])){h.path=h.path.slice(0,i);h.lim=1;break}}
 let gT=0;function gateKnock(a,b){const t=performance.now();if(t-gT<1500)return;gT=t;FX.knock();const i=g.m.gates.findIndex(x=>GN.isE(x.e,a,b));const q=g.gt[i];if(q){q.e.classList.remove('kn');void q.e.offsetWidth;q.e.classList.add('kn');g.bt.filter(x=>x.k===q.k).forEach(x=>{x.e.classList.add('gl');setTimeout(()=>x.e.classList.remove('gl'),3500)})}if(!talking())tip('MZ33_btn2')}
 // 第一次用到這一關的機關：說一句
 function seenG(c){if(g.sprSeen||!g.gadL)return;g.sprSeen=1;tipQ('MZ33_'+g.gadL[1])}
 const squash=q=>{q.e.innerHTML=`<span>${PC('spring','down',q.dir)[0]}</span>`;setTimeout(()=>{if(q.e.isConnected)q.e.innerHTML=`<span class="bo">${PC('spring','bo',q.dir)[0]}</span>`},170);setTimeout(()=>{if(q.e.isConnected)q.e.innerHTML=`<span>${PC('spring','up',q.dir)[0]}</span>`},720)};
 function jump(a,b){const h=g.h;h.hop={t:0};h.v=4;FX.boing();const q=g.spr.find(s=>s.c===a);if(q)squash(q);if(!g.sprDone){g.sprDone=1;sv0.sp=1;sv()}}
 /* ----- 走到一格 ----- */
 function arrive(c){g.moved=1;const was=g.wpd;g.wpd=null;const m=g.m;const ch=g.chain;if(ch[0]!==c){if(ch[1]===c&&!g.airE[ch[0]+'_'+c])ch.shift();else ch.unshift(c);if(ch.length>60)ch.length=60}const W=g.walked,l=W[W.length-1];if(l[0]!==CX(c)||l[1]!==CY(c))W.push([CX(c),CY(c),0]);
  if(g.seen.has(c))g.loop++;else{g.seen.add(c);g.loop=0}
  if(g.loop>=16&&Date.now()-g.askT>9000){g.loop=0;ask(true)}
  const f=g.fr.find(f=>f.c===c&&f.m==='wait');if(f)join(f);
  const x=g.gm.find(x=>x.c===c&&!x.got);if(x)take(x);
  const k=g.keys.find(k=>k.c===c&&!k.got);if(k)tryKey(k);
  // 快走到鑰匙或門：說一次要找哪一把
  if(!g.open&&!g.metKey){const n=[...g.keys.map(k=>k.c),m.door[0]];if(n.some(q=>Math.abs(CX(q)-CX(c))+Math.abs(CY(q)-CY(c))<=2)){g.metKey=1;g.door.classList.add('gl');setTimeout(()=>g.door.classList.remove('gl'),3000);tipQ('MZ33_door',[symSay(g.sym.kd,g.sym.s)],()=>!g.open&&g.state==='play')}}
  if(!g.sprSeen&&g.gadL&&(g.gc.has(c)||GN.steps(m,c).some(([z])=>g.gc.has(z)))){g.sprSeen=1;if(m.gad==='spring')demoSpring(c);else{tipQ('MZ33_'+g.gadL[1]);[...Object.values(g.ptE),...g.bt.map(b=>b.e)].forEach(e=>{e.classList.add('gl');setTimeout(()=>e.classList.remove('gl'),4000)})}}
  const bt=g.bt.find(b=>b.c===c);if(bt)press(bt);
  if(g.rainT>g.now)paintStep(c);if(g.mus&&g.mus.L.has(c))note(c);
  if(g.pt2[c]!=null&&was!==c&&g.state==='play'){const h=g.h;if(h.path[1]!==g.pt2[c]){h.path=[c,g.pt2[c]];h.lim=1}}
  const u=g.fun;if(u.bush&&!u.bush.on&&c===u.bush.c)popBush();if(u.petal&&!u.petal.on&&c===u.petal.c)petals();if(u.nut&&!u.nut.on&&c===u.nut.c)nuts();if(u.balloon&&!u.balloon.on&&c===u.balloon.c)lift();if(u.rain&&!u.rain.on&&c===u.rain.c)rainbow();if(u.chest&&!u.chest.on&&c===u.chest.c)openChest();if(u.music&&!u.music.on&&c===u.music.c)music();if(u.flut&&!u.flut.on&&c===u.flut.c)flutOn();if(u.para&&!u.para.on&&c===u.para.c)parade();
  if(c===m.goal)atGoal()}
 function join(f){f.m='join';f.jt=0;f.sx=f.x;f.sy=f.y;g.train.push(f);if(f.hud)f.hud.classList.add('on');FX.friend(g.train.length);spark(f.x,f.y-.3,9);if(!g.sfT||g.now-g.sfT>1800){g.sfT=g.now;if(!talking())sayL([g.train.length===1?OLD.found:pick([OLD.found,OLD.thx])])}}
 function take(x){x.got=1;g.got.push(x.id);g.gems++;FX.gem(g.got.length);if(!x.bonus)keep(x.id);else starHud();spark(CX(x.c),CY(x.c)-.1,8);if(x.hud)x.hud.classList.add('on');x.e.classList.add('up');setTimeout(()=>x.e.remove(),520)}
 const starHud=()=>{g.stars=(g.stars||0)+1;let i=$1('.mztr .st',hud);if(!i){i=document.createElement('i');i.className='on st';i.innerHTML=DR.A.treasure('star')+'<b></b>';$1('.mztr',hud).appendChild(i)}i.classList.remove('on');void i.offsetWidth;i.classList.add('on');$1('b',i).textContent=g.stars>1?g.stars:''};
 // 迷宮寶物：放進收藏櫃（只存代號），第一次找到會說名字
 function keep(id){if(!TNAME[id])return;const o=sv0;if(!o.t||typeof o.t!=='object')o.t={};const nw=!o.t[id];o.t[id]=Math.min(99,(o.t[id]|0)+1);sv();try{window.KEEP29&&KEEP29.add('maze33','mz33_'+id,{name:TNAME[id],svg:''})}catch(e){console.log('mz33 keep',e)}if(nw){(g.newT=g.newT||[]).push(id);tipQ('MZ33_new',[CL['MZ33_t_'+id]])}else if(o.t[id]===GOLD){(g.newT=g.newT||[]).push(id);FX.home();FX.gem(2);goldPop(id);setTimeout(()=>{if(live()&&!talking())sayL([CL['MZ33_t_'+id]])},calm?60:700)}}
 // 第五次找到：變成金色，在她頭上轉一圈
 function goldPop(id){const w=Z.p*1.25;const e=item('mzgold',goldS(PC('treasure',id)[0]),g.x,Math.max(1.2,g.y-.9),w,w,60);spark(g.x,g.y-1.2,14,['#FFE27A','#FFFFFF','#FFC23A']);setTimeout(()=>{e.classList.add('up');setTimeout(()=>e.remove(),520)},calm?900:1900)}
 function tryKey(k){g.metKey=1;const y=symSay(g.sym.kd,k.s);
  if(!k.ok){g.wrong++;FX.giggle();k.e.classList.remove('no');void k.e.offsetWidth;k.e.classList.add('no');setTimeout(()=>k.e.classList.remove('no'),1500);if((!g.wrT||g.now-g.wrT>2600)&&(!k.sayT||g.now-k.sayT>8000)){g.wrT=k.sayT=g.now;if(g.wrong===1)tip('MZ33_wrong',[y]);else sayL([y])}glowKey();return}
  k.got=1;FX.key();const [a,b]=g.m.door,dx=(CX(a)+CX(b))/2,dy=(CY(a)+CY(b))/2;k.e.classList.add('fly');arc(k.e,CX(k.c),CY(k.c)+.3,dx,dy+.1,1.3,820,()=>{k.e.remove();openDoor()});tip('MZ33_open',null,2600,[y])}
 function openDoor(){if(g.open)return;g.open=true;FX.door();const [a,b]=g.m.door;spark((CX(a)+CX(b))/2,(CY(a)+CY(b))/2,14);g.door.classList.add('op');setTimeout(()=>{if(g.door.isConnected){g.door.querySelector('span').innerHTML=PC('door',g.sym.s,true,g.dd)[0];g.door.classList.add('done');g.door.style.zIndex=Math.round(100+((CY(a)+CY(b))/2-.45)*20)}},calm?0:420);g.keys.filter(k=>!k.got).forEach(k=>k.e.classList.add('ok'))}

 /* ================= 7. 驚喜 ================= */
 const bonus=(x,y)=>{const w=Z.p*.42;const e=item('mzgem mzst2',DR.A.treasure('star'),x,y,w,w);setTimeout(()=>{if(!live())return;g.gems++;g.bonus=(g.bonus||0)+1;FX.gem(1);spark(x,y-.3,8);e.classList.add('up');starHud();setTimeout(()=>e.remove(),520)},calm?300:900)};
 // 草叢：跳出一隻小動物，跳三下、揮揮手，留下一顆星星
 function popBush(){const u=g.fun.bush;u.on=1;FX.leaf();u.e.classList.add('pop');tipQ('MZ33_pop');const k=pick(['bunny','frog','kitten','duck'].filter(k=>!g.fr0.includes(k)))||'bunny';const sz=Z.fh*.9;const F=friendFrames(k,Math.round(g.fpx*(FSZ[k]||1)));const A=Actor(stg,'pp',sz*1.12,sz*1.12,FFOOT,F);const x=CX(u.c),y=CY(u.c);F.ready.then(async()=>{if(!live()||!A.el.isConnected)return;FX.pop();FX.giggle(.15);const hopTo=(x0,y0,x1,y1,hi,ms)=>new Promise(r=>{const t0=performance.now();A.set('hop');const f=()=>{if(!live()||!A.el.isConnected)return r();const q=calm?1:Math.min(1,(performance.now()-t0)/ms);const yy=y0+(y1-y0)*q;A.put(px(x0+(x1-x0)*q),py(yy+FD-Math.sin(q*Math.PI)*hi));A.z(700);if(q<1)requestAnimationFrame(f);else{A.set('idle');FX.land();r()}};f()});
   const sd=x>g.m.cols/2?-1:1;await hopTo(x,y,x,y-.02,1.1,520);if(!live())return;bonus(x+.02,y+.3);await hopTo(x,y,x+sd,y,.9,460);if(!live())return;for(let i=0;i<4;i++){A.set(i%2?'c1':'c2');await wt(calm?80:190);if(!live())return}const up=y>1.5?-1:1;await hopTo(x+sd,y,x+sd*1.9,y+up*.9,1,480);if(!live())return;A.el.classList.add('bye');setTimeout(()=>A.rm(),420)});A.z(700)}
 // 花瓣雨：往目標的路上鋪花瓣
 function petals(){const u=g.fun.petal;u.on=1;u.e.classList.add('pop');FX.gem(0);tipQ('MZ33_petal');const cs=['#FFB3D1','#FF8FB8','#FFD6E6','#FFE9A8','#D8C0FF'];if(!calm)for(let i=0;i<26;i++){const e=document.createElement('i');e.className='mzpt';e.style.cssText=`left:${(Math.random()*100).toFixed(1)}%;width:${Z.p*.2}px;height:${Z.p*.2}px;--h:${Z.h}px;--d:${(Math.random()*1.4).toFixed(2)}s;--x:${((Math.random()-.4)*Z.p*2).toFixed(0)}px`;e.innerHTML=DR.A.petal(cs[i%5]);stg.appendChild(e);setTimeout(()=>e.remove(),4400)}
  const P=toward(7);P.forEach((c,i)=>{for(let j=0;j<5;j++){const e=document.createElement('i');e.className='mzfp';const w=Z.p*(.2+Math.random()*.07);e.style.cssText=`left:${px(CX(c)+(Math.random()-.5)*.5)-w/2}px;top:${py(CY(c)+(Math.random()-.5)*.4+.05)-w/2}px;width:${w}px;height:${w}px;--d:${(.5+i*.16+j*.05).toFixed(2)}s;transform:rotate(${Math.random()*360|0}deg)`;e.innerHTML=DR.A.petal(cs[(i+j)%5]);stg.appendChild(e);setTimeout(()=>{e.classList.add('out');setTimeout(()=>e.remove(),800)},11000)}})}
 // 松鼠：丟橡果，咚咚咚敲在頭上彈開
 function nuts(){const u=g.fun.nut;u.on=1;tipQ('MZ33_nut');const x=CX(u.c)+u.sx,y=CY(u.c)-.5;u.A.el.classList.add('hap');for(let i=0;i<4;i++)setTimeout(()=>{if(!live())return;const w=Z.p*.26;const e=item('mznut',DR.A.treasure('acorn'),x,y,w,w);const tx=g.x,ty=g.y-Z.hh/Z.p*.72;arc(e,x,y-.4,tx,ty,.7,420,()=>{FX.nut(i);g.bonk=g.now;const a=(i%2?1:-1)*(.5+Math.random()*.5);arc(e,tx,ty,tx+a,g.y+.3,.45,380,()=>{e.classList.add('up');setTimeout(()=>e.remove(),500)})})},calm?i*80:300+i*330);setTimeout(()=>{if(live())bonus(CX(u.c),CY(u.c)+.3)},calm?400:1900)}
 // 彩虹水窪：頭上出現彩虹，走過的地方都變顏色
 function rainbow(){const u=g.fun.rain;u.on=1;u.e.classList.add('pop');FX.home();tipQ('MZ33_rain');g.rainT=g.now+13000;g.rainN=0;if(!calm){const e=document.createElement('div');e.className='mzarc';e.style.width=Z.p*4+'px';e.style.height=Z.p*2.2+'px';e.innerHTML=`<svg viewBox="0 0 200 110" aria-hidden="true">${['#FF9FB4','#FFC98A','#FFF0A0','#B6EEA8','#A8DCFF','#CFB8FF'].map((c,i)=>`<path d="M${8+i*9} 108 A${92-i*9} ${92-i*9} 0 0 1 ${192-i*9} 108" stroke="${c}" stroke-width="9.6" fill="none"/>`).join('')}</svg>`;e.style.left=px(g.x)-Z.p*2+'px';e.style.top=py(g.y)-Z.p*2.6+'px';stg.appendChild(e);setTimeout(()=>e.classList.add('out'),3600);setTimeout(()=>e.remove(),4600)}paintStep(u.c)}
 function paintStep(c){const i=g.rainN++;FX.rib(i%8);const e=document.createElement('i');e.className='mzfl';const w=Z.p*.62;e.style.cssText=`left:${px(CX(c))-w/2}px;top:${py(CY(c)+.06)-w*.36}px;width:${w}px;height:${w*.72}px;--c:${['#FF9FB4','#FFC98A','#FFE88A','#A8E89A','#9AD4FF','#C9B0FF'][i%6]}`;stg.appendChild(e)}
 // 寶箱：三顆星星跳出來，滾到旁邊等她撿
 function openChest(){const u=g.fun.chest;u.on=1;FX.door();FX.gem(1);tipQ('MZ33_chest');u.e.querySelector('span').innerHTML=chest(1);spark(CX(u.c),CY(u.c)-.3,14);const {D}=GN.bfs(g.m,u.c,!g.open);const bad=new Set([g.m.goal,...g.gc,...g.keys.map(k=>k.c),...g.gm.filter(x=>!x.got).map(x=>x.c),...g.fr.filter(f=>f.m==='wait').map(f=>f.c)]);const L=[];for(let c=0;c<D.length;c++)if(D[c]>=1&&D[c]<=4&&!bad.has(c)&&!GN.runOf(g.m,c))L.push(c);shuf(L).slice(0,3).forEach((c,i)=>{const w=Z.p*.42;const e=item('mzgem',DR.A.treasure('star'),CX(u.c),CY(u.c),w,w);setTimeout(()=>{if(!live())return;FX.pop();arc(e,CX(u.c),CY(u.c),CX(c),CY(c)+.3,1.1,520,()=>{e.style.zIndex=Math.round(100+(CY(c)-.1)*20);const x={c,e,id:'star',bonus:1};g.gm.push(x);if(g.h.path[0]===c)take(x)})},calm?i*60:200+i*170)})}
 // 音樂石頭：往目標的路上亮出一排石頭，踩一顆唱一個音
 function music(){const u=g.fun.music;u.on=1;tipQ('MZ33_music');FX.mus(0);const P=toward(9).filter(c=>!GN.runOf(g.m,c)&&!g.gc.has(c)).slice(0,7);const cs=['#FFB3C8','#FFD28A','#FFF0A0','#BFF0A8','#A8DCFF','#CFC0FF','#FFB3E8'];g.mus={L:new Map(),n:1};P.forEach((c,i)=>{const w=Z.p*.66;const e=item('mzstone',stone(cs[i%7],0),CX(c),CY(c)+.4,w,w*.7,CY(c)-.45);e.style.setProperty('--d',(i*.1)+'s');g.mus.L.set(c,e)})}
 function note(c){const e=g.mus.L.get(c);g.mus.L.delete(c);FX.mus(g.mus.n++);if(e){e.classList.add('on');spark(CX(c),CY(c),6)}if(!g.mus.L.size){g.mus=null;setTimeout(()=>{if(live()){FX.home();bonus(CX(c),CY(c)+.3)}},420)}}
 // 小客人停在頭上，一路跟到小屋
 function flutOn(){const u=g.fun.flut;u.on=1;FX.friend(2);tipQ('MZ33_flut');u.e.classList.add('fly');u.e.style.zIndex=865;g.flutE={e:u.e,w:u.w,x:px(CX(u.c)),y:py(CY(u.c)-.4)}}
 // 小隊伍：五隻一隻接一隻跳過去，最後一隻掉一顆星星
 function parade(){const u=g.fun.para;u.on=1;u.e.classList.add('pop');tipQ('MZ33_para');FX.friend(1);const k={ice:'penguin',candy:'mouse',space:'frog',sea:'frog'}[PLC]||'duck';const F=friendFrames(k,Math.round(g.fpx*(FSZ[k]||1)));const sz=Z.fh*.56,x0=CX(u.c),y0=CY(u.c);const sd=x0>g.m.cols/2?1:-1;const A=[0,1,2,3,4].map(i=>{const a=Actor(stg,'pr',sz*1.12,sz*1.12,FFOOT,F);a.i=i;a.el.style.opacity=0;return a});F.ready.then(()=>{const t0=performance.now();let st0=0;const f=()=>{if(!live()||!A[0].el.isConnected)return;const t=(performance.now()-t0)/1000;let left=0;A.forEach(a=>{const q=(t-a.i*.3)/(calm?.5:2.6);if(q>=1){if(a.el.isConnected&&a.on)a.el.style.opacity=0;return}left++;if(q<0)return;a.on=1;const x=x0+sd*(3.2-6.4*q),h=Math.abs(Math.sin(q*6*Math.PI))*.42;a.el.style.opacity=Math.min(1,q*8,(1-q)*8);a.set(h>.12?'hop':'idle');a.put(px(x),py(y0-.34+FD-h));a.z(872)});const n=Math.floor(t/.24);if(n!==st0){st0=n;if(n<14)FX.paw(n%5)}if(left)requestAnimationFrame(f);else{A.forEach(a=>a.rm());bonus(x0,y0+.3)}};f()})}
 // 刺蝟擋路：靠過去輕輕叫，牠醒了也加入隊伍
 function poke(){const u=g.fun.hog;if(u.on)return;u.on=1;FX.snore();tipQ('MZ33_hog',null,()=>{if(!talking())u.said=Date.now();return !u.up});u.e.classList.add('pk');const t0=Date.now();const f=()=>{if(!live()||u.up)return;const d=Date.now()-t0;/* 「輕輕叫牠起床吧」說完才醒；她自己點牠就馬上醒 */if(d>9000||d>(calm?500:2300)&&u.said&&Date.now()-u.said>500&&!talking())wake();else g.hogT=setTimeout(f,150)};g.hogT=setTimeout(f,300)}
 function wake(){const u=g.fun.hog;if(!u||u.up)return;clearTimeout(g.hogT);u.on=1;u.up=1;FX.giggle();FX.friend(3);spark(CX(u.c),CY(u.c)-.2,9);const sz=Z.fh*.86;const F=propFrames('hedgehog',Math.round(g.fpx*.86));const A=Actor(stg,'fr',sz*1.12,sz*1.12,FFOOT,F);A.k='hedgehog';A.hopw=1;A.x=CX(u.c);A.y=CY(u.c);A.zz=0;A.ph=0;A.c=-1;F.ready.then(()=>{if(!live())return;A.set('idle');u.e.remove();A.m='join';A.jt=0;A.sx=A.x;A.sy=A.y;A.extra=1;g.train.push(A)});tipQ('MZ33_hog2',null,()=>g.state==='play',5400)/* 前一句錄音 4.1 秒 */;if(!g.down&&g.la)aim(...g.la)}
 // 氣球：抓著飛過樹籬，後面的朋友一人一顆
 function lift(){const u=g.fun.balloon;u.on=1;u.e.remove();FX.whee();tipQ('MZ33_balloon');const h=g.h;h.path=[u.c];h.t=0;h.lim=1;h.v=0;const e=document.createElement('div');e.className='mzfb';const w=Z.p*.95;e.style.cssText=`width:${w}px;height:${w*1.2}px`;e.innerHTML=balls().replace(/<rect[\s\S]*?\/>|<path d="M36 128[^>]*>/g,'');stg.appendChild(e);g.air={t:0,q:0,c:u.c,x0:CX(u.c),y0:CY(u.c),x1:CX(u.to),y1:CY(u.to),to:u.to,e,w,D:Math.hypot(CX(u.to)-CX(u.c),CY(u.to)-CY(u.c))}}
 function fly(dt){const a=g.air;a.t+=dt/(calm?.3:1.1+a.D*.32);const k=Math.min(1,a.t),q=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;g.x=a.x0+(a.x1-a.x0)*q;g.y=a.y0+(a.y1-a.y0)*q;a.q=q;g.zz=calm?0:flyZ(k);g.mv=0;
  if(k>=1){g.air=0;g.zz=0;a.e.classList.add('off');setTimeout(()=>a.e.remove(),1500);FX.land();g.walked.push([CX(a.to),CY(a.to),1]);g.h.path=[a.to];g.h.t=0;g.h.lim=1;g.airE[a.to+'_'+a.c]=a.D;g.chain.unshift(a.to);arrive(a.to);if(g.pend){const z=g.pend;if(g.down)aim(z[0],z[1],z[2]);g.pend=null}}}

 /* ================= 8. 寵物帶路 ================= */
 function objective(){const m=g.m,a=g.h.path[0];const L=g.fr.filter(f=>f.m==='wait').map(f=>f.c);if(!g.open)L.push(g.keys.find(k=>k.ok).c);let b=null;L.forEach(c=>{const p=GN.path(m,a,c,!g.open);if(p&&(!b||p.length<b.length))b=p});if(b)return b;if(!L.length){const q=GN.path(m,a,m.goal,!g.open);if(q)return q}
  // 被顏色門擋住：先去踩另一個顏色的按鈕
  const bt=m.btn.find(([,k])=>k!==m.gs);if(bt){const q=GN.path(m,a,bt[0],!g.open);if(q)return q}return GN.path(m,a,m.goal,!g.open)||[a]}
 const toward=n=>objective().slice(1,n+1);
 let pwT=[];
 function ask(auto){if(g.state!=='play'||g.air)return;g.askT=Date.now();g.touch=Date.now();g.asks++;const P=objective();const n=Math.min(P.length-1,g.asks>2?7:5);if(n<1){return}pwT.forEach(e=>e.remove());pwT=[];
  for(let i=0;i<n;i++){const a=P[i],b=P[i+1],an=Math.atan2(CY(b)-CY(a),CX(b)-CX(a))*180/Math.PI+90;if(g.EK[a+'_'+b])continue;[.3,.75].forEach((k,j)=>{const e=document.createElement('i');e.className='mzpw';const w=Z.p*.21,sd=(j?1:-1)*.1,vx=CX(b)-CX(a),vy=CY(b)-CY(a);e.style.cssText=`left:${px(CX(a)+vx*k-vy*sd)-w/2}px;top:${py(CY(a)+vy*k+vx*sd+.08)-w/2}px;width:${w}px;height:${w}px;--r:${an.toFixed(0)}deg;--d:${((i+j*.5)*.17).toFixed(2)}s`;e.innerHTML=DR.A.paw(['#FF8A5A','#FF6F9F','#8A6AF0'][g.lv-1]);stg.appendChild(e);pwT.push(e);if(!calm)setTimeout(()=>{if(live()&&e.isConnected)FX.paw(i)},(i+j*.5)*170)})}
  const mine=pwT;setTimeout(()=>mine.forEach(e=>{e.classList.add('out');setTimeout(()=>e.remove(),700)}),8000);
  const q=g.pet;q.m='go';q.P=[[q.x,q.y,0]].concat((()=>{const O=P.slice(0,Math.min(4,P.length)),i=O.findIndex((c,i)=>i&&g.EK[O[i-1]+'_'+c]&&g.EK[O[i-1]+'_'+c].k>1);return i>0?O.slice(0,i):O})().map((c,i)=>[CX(c),CY(c),i&&isSpr(P[i-1],c)?1:0]));q.i=0;q.t=0;q.wait=0;if(!talking())tip('MZ33_pet',null,3400)}
 // 第一次看到蘑菇：寵物先跳給你看
 function demoSpring(c){const s=g.spr.find(s=>s.c===c||GN.steps(g.m,c).some(([z])=>z===s.c));if(!s)return;tipQ('MZ33_'+(g.gadL?g.gadL[1]:'spring'));s.e.classList.add('gl');setTimeout(()=>s.e.classList.remove('gl'),4000);if(calm)return;const q=g.pet;q.m='go';q.P=[[q.x,q.y,0],[CX(s.c),CY(s.c),0],[CX(s.to),CY(s.to),1]];q.i=0;q.t=0;q.wait=0}
 $1('#mzpb').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();g.pbd=1;pbTap()});$1('#mzpb').addEventListener('click',()=>{if(g.pbd){g.pbd=0;return}pbTap()});
 function pbTap(){if(g.state!=='play')return;const b=$1('#mzpb');b.classList.remove('jy');void b.offsetWidth;b.classList.add('jy');snd('pop');ask()}
 // 一開始沒動：小手示範拖著走
 function handDemo(){const P=GN.path(g.m,g.m.start,g.m.goal,true)||g.keys[0]&&GN.path(g.m,g.m.start,g.keys[0].c,true);let L=(P||[g.m.start]).slice(0,5);{const i=L.findIndex((c,i)=>i&&g.EK[L[i-1]+'_'+c]);if(i>1)L=L.slice(0,i)}let i=0;hand.hidden=false;const go1=()=>{if(!live()||g.moved||g.down||g.state!=='play'){hand.hidden=true;return}const c=L[i%L.length];hand.style.transition=i%L.length&&!calm?'transform .42s linear':'none';hand.style.transform=`translate(${px(CX(c)).toFixed(0)}px,${py(CY(c)+.1).toFixed(0)}px)`;i++;setTimeout(go1,i%L.length===0?900:420)};go1()}

 /* ================= 9. 每一格畫面 ================= */
 /* 隊伍站的地方：主角走過的格子排成一條線（往回走就把那一格收掉，朋友跟著退開），所以不會跟主角疊在一起。
    at(d)＝主角後面 d 格的位置；路不夠長（走進死路又走回來）就接旁邊走過的路，再沒有就站旁邊、畫在主角後面（cl） */
 const lenE=(a,b)=>{const e=g.EK[a+'_'+b];return g.airE[a+'_'+b]||(e&&e.k===3?e.r.length-1:1)};
 const flyZ=k=>Math.min(1,k*5,(1-k)*5)*1.15;
 function edgeP(a,b,k){const E=g.EK[a+'_'+b];if(E&&E.k===3){const o=k*(E.r.length-1),i=Math.min(E.r.length-2,Math.floor(o)),f=o-i,c=E.r[i],d=E.r[i+1];return {x:CX(c)+(CX(d)-CX(c))*f,y:CY(c)+(CY(d)-CY(c))*f,z:0,ride:k>.02&&k<.98}}if(E&&E.k===2){const c=k<.5?a:b;return {x:CX(c),y:CY(c),z:0,tp:c}}const L=g.airE[a+'_'+b]||g.airE[b+'_'+a];return {x:CX(a)+(CX(b)-CX(a))*k,y:CY(a)+(CY(b)-CY(a))*k,z:L?flyZ(k):isSpr(a,b)?Math.sin(k*Math.PI)*.95:0,air:!!L}}
 function longer(e){const C=g.chain,t=C[C.length-1];for(const [n,j] of GN.steps(g.m,t,!g.open))if(!j&&n!==e&&g.seen.has(n)&&!C.includes(n)){C.push(n);return true}return false}
 function onC(o,e){const C=g.chain;for(let i=0;i<60;i++){if(i+1>=C.length&&!longer(e)){const c=C[C.length-1];return {x:CX(c),y:CY(c),z:0,cl:1}}const L=lenE(C[i],C[i+1]);if(o<=L)return edgeP(C[i],C[i+1],Math.max(0,o)/L);o-=L}return {x:g.x,y:g.y,z:0,cl:1}}
 function at(d){const h=g.h,c0=g.chain[0];if(g.air){const a=g.air,s0=a.q*a.D;return d<=s0?{x:a.x0+(a.x1-a.x0)*(s0-d)/a.D,y:a.y0+(a.y1-a.y0)*(s0-d)/a.D,z:flyZ((s0-d)/a.D),air:true}:onC(d-s0)}
  if(g.state==='home'){const H=g.hm.s||0;d=Math.max(0,d-g.pull);if(d<=H){const k=H?(H-d)/g.hm.D:0,a=CX(g.m.goal),b=CY(g.m.goal);return {x:a+(g.hm.x-a)*k,y:b+(g.hm.y-b)*k,z:0,end:d<.06}}return onC(d-H)}
  let e=null,t=0;if(h.path[0]===c0){if(h.path.length>1){e=h.path[1];t=h.hop?Math.min(1,h.hop.t):h.ride?Math.min(1,h.ride.t):h.t}}else{e=h.path[0];t=1-h.t}
  if(h.ride&&e!=null){const s0=t*h.ride.L;if(e===g.chain[1])return onC(s0+d,e);return d<=s0?edgeP(c0,e,(s0-d)/h.ride.L):onC(d-s0,e)}
  if(e==null||t<=0)return onC(d,e);if(e===g.chain[1])return onC(t+d,e);if(d<=t)return edgeP(c0,e,t-d);return onC(d-t,e)}
 function draw(dt,now){const p=Z.p;
  // 轉角順一點：畫出來的位置跟著實際位置，慢 30 毫秒
  const e=dt?1-Math.exp(-dt/.03):1;g.vx+=(g.x-g.vx)*e;g.vy+=(g.y-g.vy)*e;const mvx=g.x-g.vx;
  g.lean+=(clamp(mvx*16,-5,5)-g.lean)*(dt?Math.min(1,dt*10):1);
  if(Z.cam&&g.state!=='done')camTo(dt?1-Math.exp(-dt/.16):1);
  const h=g.hero;const bk=g.bonk&&now-g.bonk<200?Math.sin((now-g.bonk)/200*Math.PI)*.05:0;g.hx=px(g.vx);g.hy=py(g.vy);
  if(g.state!=='done'){let f='idle';if(g.air||g.h.hop||g.h.ride&&g.h.ride.ice)f='hop';else if(g.h.ride)f=Math.floor(now/260)%2?'c1':'c2';else if(g.mv){const k=Math.min(3,.95+g.mv*.24);g.ph+=dt*k*8;f='w'+(Math.floor(g.ph)%8);const q=Math.floor(g.ph/4);if(q!==g.stp){g.stp=q;if(g.mv<7||q%2)FX.step()}}else g.ph=0;h.set(f);h.put(g.hx,py(g.vy+FD-g.zz+bk),calm?0:g.lean);h.z(g.hzi=g.zz>.2?800:101+(g.vy+.2)*20)}
  if(g.h.ride&&g.h.ride.bt)boatAt(g.h.ride.bt,g.hx,py(g.vy+FD),Z.hh*.86,g.hzi);
  if(g.flutE){const u=g.flutE,tx=g.hx+Math.sin(now/700)*4,ty=py(g.vy+FD-g.zz)-Z.hh*.93+Math.sin(now/330)*3;const k=dt?1-Math.exp(-dt/.11):1;u.x+=(tx-u.x)*k;u.y+=(ty-u.y)*k;u.e.style.left=(u.x-u.w/2).toFixed(1)+'px';u.e.style.top=(u.y-u.w*.8).toFixed(1)+'px'}
  if(g.fyb&&g.nt)g.fyb.style.transform=`translate3d(${g.hx.toFixed(1)}px,${(py(g.vy)-Z.hh*.4).toFixed(1)}px,0)`;
  if(g.nt)g.nt.style.transform=`translate3d(${(g.hx-128).toFixed(1)}px,${(py(g.vy)-Z.hh*.2-128).toFixed(1)}px,0) scale(${g.ntS})`;
  if(g.air){const a=g.air;a.e.style.transform=`translate3d(${(g.hx-a.w/2).toFixed(1)}px,${(py(g.vy+FD-g.zz)-Z.hh*.74-a.w*1.05).toFixed(1)}px,0)`}
  // 隊伍
  const calmZ=calm?0:1;const pt=g.pet;
  g.train.forEach((f,i)=>{const q=at(1.9+i*.78);let x=q.x,y=q.y,z=q.z*calmZ;if(q.cl){x+=[.3,-.3,.17,-.17,.3][i%5];y-=.05+(i%3)*.04}
   // 位置一下子差很遠（換到主角另一邊）：跳過去，不要滑過去
   if(f.m==='in'&&q.tp!=null&&f.tp!==q.tp&&Math.hypot(x-f.x,y-f.y)>.95){f.x=x;f.y=y;spark(x,y-.2,6)}f.tp=q.tp;
   if(f.m==='in'&&!q.air&&g.state==='play'&&Math.hypot(x-f.x,y-f.y)>.95){f.m='join';f.jt=0;f.sx=f.x;f.sy=f.y}if(f.m==='join'){f.jt=Math.min(1,f.jt+dt/(calm?.1:.5));const k=f.jt;x=f.sx+(x-f.sx)*k;y=f.sy+(y-f.sy)*k;z=Math.max(z,Math.sin(k*Math.PI)*.75*calmZ);if(k>=1)f.m='in'}
   const k2=dt?1-Math.exp(-dt/.05):1;const ox=f.x,oy=f.y;f.x+=(x-f.x)*k2;f.y+=(y-f.y)*k2;f.zz=z;const sp=dt?Math.hypot(f.x-ox,f.y-oy)/dt:0;let fr='idle',hz=0;if(z>.12||q.ride&&g.m.gad==='slide')fr='hop';else if(q.ride)fr='idle';else if(sp>.35){f.ph+=dt*Math.min(3.2,1.1+sp*.26)*6;fr='w'+(Math.floor(f.ph)%6);if(f.hopw)hz=Math.abs(Math.sin(f.ph*.52))*.13*calmZ}f.set(fr);f.put(px(f.x),py(f.y+FD-z-hz),0);f.zv=100+(f.y+.2)*20;f.z(q.cl||f.m==='join'?Math.min(g.hzi-1,z>.2?780:100+(f.y+.2)*20):z>.2?780:100+(f.y+.2)*20);
   if(q.ride&&!calm&&g.m.gad==='flow'){if(!f.bt)f.bt=boatEl(1);if(f.bt)boatAt(f.bt,px(f.x),py(f.y+FD),f.h*.8,f.zv||100)}else if(f.bt){const e=f.bt.el;f.bt=null;e.classList.add('off');setTimeout(()=>e.remove(),420)}
   if(q.air&&!f.bl&&!calm){f.bl=document.createElement('div');f.bl.className='mzsb';const w=f.w*.42;f.bl.style.cssText=`width:${w}px;height:${w*2}px`;f.bl.innerHTML=DR.A.balloon(1,[['#FF9CC0','#F0608A'],['#8FD0FF','#4F9CE8'],['#FFE27A','#F5B02F'],['#C4A0FF','#8A6AF0']][i%4]);stg.appendChild(f.bl)}
   if(f.bl){if(z>.1&&q.air)f.bl.style.transform=`translate3d(${(px(f.x)+f.w*.06).toFixed(1)}px,${(py(f.y+FD-z)-f.h*1.36).toFixed(1)}px,0)`;else if(f.m==='in'&&!f.bo){f.bo=1;const b=f.bl;b.classList.add('off');setTimeout(()=>{b.remove()},900);setTimeout(()=>{f.bl=null;f.bo=0},950)}}
   if(g.state==='home'&&g.pull&&q.end&&!f.gone){f.gone=1;f.el.classList.add('bye')}});
  // 還在等的朋友：偶爾揮揮手
  g.fr.forEach(f=>{if(f.m!=='wait')return;f.ph+=dt;const t=f.ph%3.4;f.set(calm||t<2.2?'idle':Math.floor(t*4.6)%2?'c1':'c2');f.put(px(f.x),py(f.y+FD),0);f.z(100+(f.y+.2)*20)});
  // 寵物
  {let x=pt.x,y=pt.y,z=0;if(pt.m==='go'){const a=pt.P[pt.i],b=pt.P[pt.i+1];if(b){const D=Math.max(.05,Math.hypot(b[0]-a[0],b[1]-a[1]));pt.t+=dt*(b[2]?1.75:4.2/D);const k=Math.min(1,pt.t);x=a[0]+(b[0]-a[0])*k;y=a[1]+(b[1]-a[1])*k;z=b[2]?Math.sin(k*Math.PI)*.95:0;if(k>=1){pt.i++;pt.t=0;pt.d0=Math.hypot(g.x-b[0],g.y-b[1]);if(b[2])FX.land()}else if(b[2]&&!pt.bz){pt.bz=1;FX.boing()}}else{pt.wait+=dt;const dd=Math.hypot(g.x-pt.x,g.y-pt.y);if(pt.wait>5||dd<.75||pt.wait>1.4&&dd>pt.d0+1.2){pt.m='follow';pt.back=.5;pt.bz=0}}}
   else{const q=at(1.12);if(q.cl){q.x-=.32;q.y+=.03}if(q.tp!=null&&pt.tp!==q.tp&&Math.hypot(q.x-pt.x,q.y-pt.y)>.95){pt.x=q.x;pt.y=q.y}pt.tp=q.tp;if(Math.hypot(q.x-pt.x,q.y-pt.y)>.95&&!q.air&&!(pt.back>0))pt.back=.35;pt.end=q.end;pt.back=Math.max(0,(pt.back||0)-dt);const k=dt?1-Math.exp(-dt/(.05+(pt.back||0)*.3)):1;x=pt.x+(q.x-pt.x)*k;y=pt.y+(q.y-pt.y)*k;z=q.z*calmZ}
   const sp=dt?Math.hypot(x-pt.x,y-pt.y)/dt:0,dx=x-pt.x;pt.x=x;pt.y=y;const w=sp>.3;pt.still=w?0:(pt.still||0)+dt;if(w!==pt.w&&(w||pt.still>.18)){pt.w=w;try{PET28.walk(pt.el,w)}catch(e){}}pt.ac=Math.sign(dx)===Math.sign(pt.ac||0)?(pt.ac||0)+dx:dx;if(Math.abs(pt.ac)>.12){const D=pt.ac>0?'R':'L';if(D!==pt.dir){pt.dir=D;try{PET28.face(pt.el,D)}catch(e){}}}
   pt.el.style.transform=`translate3d(${(px(x)-pt.w0/2).toFixed(1)}px,${(py(y+FD+.04-z)-pt.w0*.96).toFixed(1)}px,0)`;const zi=Math.round(z>.2?790:100+(y+.2)*20);if(zi!==pt.zi){pt.zi=zi;pt.el.style.zIndex=zi}if(g.state==='home'&&g.pull&&pt.end&&!pt.gone){pt.gone=1;pt.el.classList.add('bye')}}}
 let lt=0;
 function frame(now){if(!live()){const ck=()=>{if(S.screen!=='maze33')document.body.classList.remove('mz33on');else if(my===tok||!document.querySelector('.mz33'))setTimeout(ck,400)};ck();if(my+1===tok&&S.screen==='maze33')setTimeout(ck,1500);return}const t0=performance.now();const dt=lt?Math.min(.05,(now-lt)/1000):.016;g.gap=lt?now-lt:16;lt=now;g.now=now;
  if(g.state==='play'){move(dt);if(g.mv)g.touch=Date.now();if(!g.down&&!talking()&&g.moved&&Date.now()-g.touch>8000&&!g.air)ask(true)}else if(g.state==='home')walkIn(dt);
  // 字幕碰到她就換到另一邊（不量版面，用算的）
  if(g.state==='play'&&!tipE.hidden&&now-(g.tipC||0)>250){g.tipC=now;const C=Z.cam,X1=g.hx-(C?C.x:0),Y1=g.hy-(C?C.y:0),W1=C?C.vw:Z.w,H1=C?C.vh:Z.h;const u=tipE.classList.contains('up'),nr=Math.abs(X1-W1/2)<Math.min(W1*.5,360);if(u&&nr&&Y1-Z.hh<70)tipE.classList.remove('up');else if(!u&&nr&&Y1>H1-84)tipE.classList.add('up')}
  if(g.h&&g.state!=='pick'&&g.state!=='done')draw(dt,now);
  if(g.perfOn)g.perf.push([+(performance.now()-t0).toFixed(2),+g.gap.toFixed(1)]);requestAnimationFrame(frame)}

 /* ================= 10. 手指 ================= */
 const toC=e=>[(e.clientX-R.left+(Z.cam?Z.cam.x:0)-Z.ox)/Z.p,(e.clientY-R.top+(Z.cam?Z.cam.y:0)-Z.oy)/Z.p];
 sc.addEventListener('pointerdown',e=>{if(g.state!=='play'||e.target.closest&&e.target.closest('button'))return;if(g.down)return;e.preventDefault();try{sc.setPointerCapture(e.pointerId)}catch(_){}R=sc.getBoundingClientRect();hand.hidden=true;g.touch=Date.now();const [x,y]=toC(e);
  // 點寵物：問路；點睡著的刺蝟：叫醒牠
  const pt=g.pet;if(Math.hypot((x-pt.x)*Z.p,(y-pt.y+.2)*Z.p)<Math.max(24,Z.p*.34)&&Math.hypot(x-g.x,y-g.y)>.45){g.down={id:e.pointerId,pet:1,x,y,x0:x,y0:y,t:performance.now()};return}
  const hg=g.fun.hog;if(hg&&hg.on&&!hg.up&&Math.hypot(x-CX(hg.c),y-CY(hg.c))<.7){wake();}
  g.down={id:e.pointerId,x,y,x0:x,y0:y,tap:1,t:performance.now()};
  if(g.missed&&g.h.path[0]===g.m.goal&&px(x)>Z.hs[0]&&px(x)<Z.hs[0]+Z.hs[2]&&py(y)>Z.hs[1]&&py(y)<Z.hs[1]+Z.hs[3]){atGoal();return}aim(x,y,true)});
 sc.addEventListener('pointermove',e=>{const d=g.down;if(!d||d.id!==e.pointerId)return;const [x,y]=toC(e);d.x=x;d.y=y;g.touch=Date.now();if((d.tap||d.pet)&&Math.hypot(x-d.x0,y-d.y0)*Z.p>9){d.tap=0;d.pet=0}if(!d.tap&&!d.pet){g.mt=performance.now();aim(x,y)}});
 const upF=e=>{const d=g.down;if(!d||e&&e.pointerId!=null&&d.id!==e.pointerId)return;g.down=null;if(d.pet&&g.state==='play'){snd('pop');ask()}};
 ['pointerup','pointercancel','lostpointercapture'].forEach(n=>sc.addEventListener(n,upF));sc.addEventListener('contextmenu',e=>e.preventDefault());
 const off=()=>{if(!live()){document.removeEventListener('visibilitychange',off);['blur','pagehide'].forEach(n=>removeEventListener(n,off));return}g.down=null;g.pend=null;lt=0;g.touch=Date.now()};document.addEventListener('visibilitychange',off);['blur','pagehide'].forEach(n=>addEventListener(n,off));
 // 轉方向、改大小：同一個迷宮重新放
 // 格子小於 40：放大到 48，畫面跟著主角捲動
 function camSet(){const q=g.m.mine?{l:.5,r:.5,t:.95,b:.5}:g.m.port?GN.MG.port:GN.MG.land;stg.style.cssText='';Z.cam=null;if(Z.p>=40)return;const vw=Z.w,vh=Z.h,p=48;Z.p=p;Z.w=Math.max(vw,(g.m.cols+q.l+q.r)*p);Z.h=Math.max(vh,(g.m.rows+q.t+q.b)*p);Z.ox=(Z.w-(g.m.cols+q.l+q.r)*p)/2+q.l*p;Z.oy=(Z.h-(g.m.rows+q.t+q.b)*p)/2+q.t*p;Z.hh=clamp(p*1.27,66,150);Z.fh=clamp(p*1.02,52,118);Z.cam={vw,vh,x:0,y:0};camTo(1);stg.style.width=Z.w+'px';stg.style.height=Z.h+'px';stg.style.transition='none'}
 function camTo(k){const c=Z.cam,x=clamp(px(g.vx)-c.vw/2,0,Z.w-c.vw),y=clamp(py(g.vy)-c.vh*.55,0,Z.h-c.vh);c.x+=(x-c.x)*k;c.y+=(y-c.y)*k;stg.style.transform=`translate3d(${-c.x.toFixed(1)}px,${-c.y.toFixed(1)}px,0)`}
 let rz=0;const onR=()=>{if(!live()){removeEventListener('resize',onR);return}clearTimeout(rz);rz=setTimeout(()=>{if(live()&&g.m&&(g.state==='play'))relay()},180)};addEventListener('resize',onR);
 function relay(){const p0=Z.p,ox=Z.ox,oy=Z.oy,h0=Z.hh,f0=Z.fh;fitZ(g.lv,g.m);camSet();const k=Z.p/p0;$a('.mzit',stg).forEach(e=>{if(e===g.house)return;const w=parseFloat(e.style.width)*k,h=parseFloat(e.style.height)*k,x=(parseFloat(e.style.left)-ox)/p0,y=(parseFloat(e.style.top)-oy)/p0;Object.assign(e.style,{width:w+'px',height:h+'px',left:Z.ox+x*Z.p+'px',top:Z.oy+y*Z.p+'px'})});paint();Object.assign(g.house.style,{left:Z.hs[0]+'px',top:Z.hs[1]+'px',width:Z.hs[2]+'px',height:Z.hs[3]+'px'});const rs=(A,k)=>{A.w*=k;A.h*=k;A.el.style.width=A.w+'px';A.el.style.height=A.h+'px'};rs(g.hero,Z.hh/h0);g.fr.concat(g.train.filter(f=>f.extra)).forEach(f=>rs(f,Z.fh/f0));if(g.fun.nut){const u=g.fun.nut;rs(u.A,Z.fh/f0);u.A.put(px(CX(u.c)+u.sx),py(CY(u.c)-.4))}g.pet.w0=Math.max(40,Z.p*.78);g.pet.el.style.width=g.pet.el.style.height=g.pet.w0+'px';lt=0;draw(0,performance.now())}

 /* ================= 11. 到小屋 ================= */
 function atGoal(){const miss=g.fr.filter(f=>f.m==='wait');if(miss.length&&!g.missed){g.missed=1;tip('MZ33_left');const h=g.h;h.path=[g.m.goal];h.t=0;h.lim=1;setTimeout(()=>{if(live()&&g.state==='play')ask()},900);return}
  // 還有朋友沒接到：他們自己跑回來，不擋她
  if(miss.length){tip('MZ33_run');miss.forEach((f,i)=>{const F=f.F;f.m='run';const x0=f.x,y0=f.y;const t0=performance.now()+i*160;const hx=(Z.hx-Z.ox)/Z.p,hy=(Z.hy-Z.oy)/Z.p-FD;const N=Math.max(3,Math.ceil(Math.hypot(hx-x0,hy-y0)/1.3));const st1=()=>{if(!live()||!f.el.isConnected)return;const k=clamp((performance.now()-t0)/(calm?200:N*250),0,1);f.set('hop');f.put(px(x0+(hx-x0)*k),py(y0+(hy-y0)*k+FD-Math.abs(Math.sin(k*N*Math.PI))*.6*(calm?0:1)));f.z(770);if(k<1)requestAnimationFrame(st1);else f.el.classList.add('bye')};st1();if(f.hud)f.hud.classList.add('on')})}
  g.state='home';g.down=null;g.hm={t:0,s:0,D:1,x:CX(g.m.goal),y:CY(g.m.goal)};g.pull=0;tipE.hidden=true;FX.friend(4)}
 function walkIn(dt){const h=g.hm;const gx=CX(g.m.goal),gy=CY(g.m.goal),hx=(Z.hx-Z.ox)/Z.p,hy=(Z.hy-Z.oy)/Z.p-FD+.04;const D=Math.hypot(hx-gx,hy-gy);h.D=D;h.x=hx;h.y=hy;if(h.t<1){h.t=Math.min(1,h.t+dt*3.2/D);h.s=h.t*D;g.x=gx+(hx-gx)*h.t;g.y=gy+(hy-gy)*h.t;g.mv=3.2;if(h.t>=1)g.hero.el.classList.add('bye')}else{g.mv=0;g.pull+=dt*(calm?20:4.6);const need=1.9+Math.max(0,g.train.length-1)*.78+.1;if(g.pull>=need&&!h.done){h.done=1;setTimeout(()=>{if(live())party()},calm?60:300)}}}
 // 彩虹緞帶、大家揮手的時候點一下就跳過：緞帶馬上畫完，停一下看得到，再接下去（點喇叭、按鈕不算）
 const sw=ms=>new Promise(r=>{const t0=performance.now();const f=()=>{if(g.skip||!live()||performance.now()-t0>=ms)return r();setTimeout(f,40)};f()});
 // 新的按鈕剛跳出來的那一下（手指本來就放在那裡）不算，才不會跳過緞帶就誤按「下一個」
 root.addEventListener('click',e=>{if(g&&g.uiT&&performance.now()-g.uiT<350&&e.target.closest&&e.target.closest('.mzch,.mznw,.mzcard')){e.stopPropagation();e.preventDefault()}},true);
 root.addEventListener('click',e=>{if(!live()||g.state!=='done'||g.skip||performance.now()-(g.pT||1e12)<250)return;if(e.target.closest&&e.target.closest('button,.mzch,.mznw'))return;g.skip=1},true);
 async function party(){g.state='done';g.skip=0;g.pT=performance.now();const lv=g.lv;const hs=$1('span',g.house);hs.innerHTML=PC('house',true)[0];g.house.classList.add('lit');FX.home();
  g.all.push(...g.train.concat(g.fr.filter(f=>f.m==='run')).map(f=>({k:f.k,F:f.F})));const mem=g.train.concat(g.fr.filter(f=>f.m==='run'));
  // 拉遠
  g.rows(mem);{const b=document.createElement('div');b.className='mzpg';b.innerHTML=partyBG(lv);sc.insertBefore(b,stg);g.pbg=b}stg.classList.add('zoom');if(Z.cam){const c=Z.cam,k=Math.min(c.vw*.92/Z.w,c.vh*.68/Z.h);stg.style.transition='transform .7s';stg.style.transformOrigin='0 0';stg.style.transform=`translate(${((c.vw-Z.w*k)/2).toFixed(0)}px,8px) scale(${k.toFixed(3)})`}row.hidden=false;const sp=tip(CU?CU.done:lv===1?'MZ33_ribbon':'MZ33_home',null,4200);tipE.classList.add('pt');
  const cv=document.createElement('canvas');const d=Math.min(DPR(),1.5);cv.className='mzrb';cv.width=Z.w*d;cv.height=Z.h*d;stg.appendChild(cv);await sw(calm?60:420);if(!live())return;await ribbon(cv,d);if(g.skip)await wt(350);if(!live())return;
  // 小縮圖：結束卡用
  try{const m=g.m,p=Z.p,mi=m.mine,x0=px(mi?-.45:-.35),y0=py(mi?-.9:m.port?-1.7:-.75),w=p*(m.cols+(mi?.9:m.port?.7:2.1)),h=p*(m.rows+(mi?1.35:m.port?2.1:1.1));const c=document.createElement('canvas');const s=Math.min(1,(mi?620:360)/Math.max(w,h));c.width=w*s;c.height=h*s;const x=c.getContext('2d');const D=DPR();x.drawImage(g.bg,x0*D,y0*D,w*D,h*D,0,0,c.width,c.height);const im=await DR.img(PC('house',true)[0],Z.hs[2]*s*2|0,Z.hs[3]*s*2|0);if(im)x.drawImage(im,(Z.hs[0]-x0)*s,(Z.hs[1]-y0)*s,Z.hs[2]*s,Z.hs[3]*s);x.drawImage(cv,x0*d,y0*d,w*d,h*d,0,0,c.width,c.height);g.minis.push(c)}catch(e){console.log('mz mini',e)}
  if(!live())return;if(CU){await Promise.race([sp,sw(1500)]);await sw(calm?400:900);if(live())mineCard();return}
  if(lv===1){snackPick();return}
  // 第二關走完：▶ 再走一個，或是按小屋開心收工。不會自己開始第三關
  if(lv<3){const w=document.createElement('div');w.className='mznw';w.innerHTML=`<button type="button" class="mznx" aria-label="下一個迷宮"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#FFC23A"/><circle cx="50" cy="47" r="42" fill="#FFD86A"/><path d="M34 26 L70 48 L34 70Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="8" stroke-linejoin="round"/></svg></button><button type="button" class="mznh" aria-label="回小屋"><i>${PC('house',true)[0]}</i></button>`;sc.appendChild(w);g.uiT=performance.now();let u=0;const one=f=>()=>{if(u||!live()||g.lv!==lv||g.state!=='done')return;u=1;w.remove();tipE.classList.remove('pt');tipE.hidden=true;f()};const nx=one(()=>level(lv+1)),hm=one(()=>endCard());$1('.mznx',w).onclick=()=>{snd('pop');nx()};$1('.mznh',w).onclick=()=>{snd('pop');hm()};g.next=nx;g.toHome=hm}
  else{await Promise.race([sp,sw(1500)]);await sw(calm?500:1500);if(live())endCard()}}
 // 拉遠以後後面的風景：天空、彩虹、開滿花的小山坡
 const partyBG=lv=>{const C=[0,['#BFE9FF','#F2FCFF','#A8E08A','#7CC872'],['#FFD9EA','#FFF6FA','#A6E4BE','#6CC79A'],['#FFB98A','#FFEBC0','#D8D07A','#A8B45C']][lv],w=Math.round(Z.w),h=Math.round(Z.h),R=DR.rng(lv*31+5),y=h*.86;const fl=[];for(let i=0;i<Math.round(w/34);i++){const x=R()*w,q=y+h*(.03+R()*.1),r=4+R()*3,c=['#FF8FB8','#FFFFFF','#FFE27A','#B79BFF','#FF9A5A'][i%5];fl.push([0,1,2,3,4].map(k=>`<circle cx="${(x+Math.cos(k*1.257)*r).toFixed(1)}" cy="${(q+Math.sin(k*1.257)*r).toFixed(1)}" r="${(r*.76).toFixed(1)}" fill="${c}"/>`).join('')+`<circle cx="${x.toFixed(1)}" cy="${q.toFixed(1)}" r="${(r*.6).toFixed(1)}" fill="#FFC23A"/>`)}
  const cl=(x,y0,s)=>`<g fill="#fff" opacity=".9"><ellipse cx="${x}" cy="${y0}" rx="${46*s}" ry="${15*s}"/><circle cx="${x-16*s}" cy="${y0-12*s}" r="${17*s}"/><circle cx="${x+14*s}" cy="${y0-15*s}" r="${22*s}"/></g>`;
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="mzpgs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset="1" stop-color="${C[1]}"/></linearGradient><linearGradient id="mzpgg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[2]}"/><stop offset="1" stop-color="${C[3]}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#mzpgs)"/>${['#FF9FB4','#FFC98A','#FFF0A0','#B6EEA8','#A8DCFF','#CFB8FF'].map((c,i)=>`<circle cx="${w/2}" cy="${h}" r="${Math.min(w,h*1.5)*(.6-i*.026)}" fill="none" stroke="${c}" stroke-width="${Math.min(w,h*1.5)*.027}" opacity=".8"/>`).join('')}${cl(w*.07,h*.2,h/760)}${cl(w*.94,h*.13,h/680)}${cl(w*.93,h*.62,h/900)}<path d="M0 ${y+h*.03} Q${w*.25} ${y-h*.07} ${w*.5} ${y} T${w} ${y-h*.02} V${h} H0Z" fill="url(#mzpgg)"/>${fl.join('')}</svg>`};
 // 大家排一排揮手（全身、看得到臉）；中間是主角
 g.rows=mem=>{row.innerHTML='';const n=mem.length+1;const H=Math.min(row.parentNode.getBoundingClientRect().height*.255,186);const L=mem.slice();const half=Math.ceil(L.length/2);const seq=[...L.slice(0,half).map(f=>({f})),{h:1},...L.slice(half).map(f=>({f}))];const wid=Math.min((Z.cam?Z.cam.vw:Z.w)*.95/(n+.3),H*.74);const A=seq.map(x=>{const hero=!!x.h;const hh=hero?H:H*.84*Math.min(1.06,(FSZ[x.f&&x.f.k]||1));const w=hero?hh*HV[2]/HV[3]:hh;const d=document.createElement('div');d.className='mzra';d.style.width=wid+'px';row.appendChild(d);const a=Actor(d,'',w,hh,1,hero?g.HF:x.f.F);a.set('c1');a.el.style.position='relative';a.el.style.marginLeft=a.el.style.marginRight=((wid-w)/2).toFixed(1)+'px';return a});let i=0;const tk=()=>{if(!live()||!row.isConnected||row.hidden)return;i++;if(!calm)A.forEach((a,j)=>{const t=(i+j*2)%9;a.set(t===7?'hop':t%2?'c1':'c2');a.el.style.transform=t===7?'translateY(-14%)':'none'});setTimeout(tk,230)};tk()};
 // 緞帶：把走過的路畫成一條彩虹色的帶子
 async function ribbon(cv,d){const x=cv.getContext('2d');x.scale(d,d);x.lineCap='round';x.lineJoin='round';const W=g.walked.concat([[(Z.hx-Z.ox)/Z.p,(Z.hy-Z.oy)/Z.p-.1,0]]);const PP=[[]];for(let i=1;i<W.length;i++){const a=W[i-1],b=W[i],n=b[2]===1?14:6;let P=PP[PP.length-1];if(b[2]===2){P.push([px(a[0]),py(a[1]+.06)]);PP.push([]);continue}for(let k=0;k<n;k++){const q=k/n;P.push([px(a[0]+(b[0]-a[0])*q),py(a[1]+(b[1]-a[1])*q+.06-(b[2]===1?Math.sin(q*Math.PI)*.8:0))])}}const l=W[W.length-1];PP[PP.length-1].push([px(l[0]),py(l[1])]);
  // 轉角磨圓；一段一段接起來（傳送的地方斷開）
  const Q=[];PP.filter(P=>P.length).forEach(P=>P.forEach((p,i)=>{const r=2;let a=0,b=0,n=0;for(let j=-r;j<=r;j++){const q=P[clamp(i+j,0,P.length-1)];a+=q[0];b+=q[1];n++}Q.push([a/n,b/n,i===0?1:0])}));
  const w=Z.p*.2,N=Q.length;const seg=(i0,i1,ww,col)=>{x.lineWidth=ww;for(let i=i0;i<i1;i++){x.strokeStyle=col||`hsl(${(330+i/N*330)%360} 92% 66%)`;x.beginPath();const A=Q[i][2]?Q[i]:Q[Math.max(0,i-1)],B=i+1<N&&!Q[i+1][2]?Q[i+1]:Q[i];x.moveTo(A[0],A[1]);x.lineTo(Q[i][0],Q[i][1]);x.lineTo(B[0]+.1,B[1]);x.stroke()}};
  if(calm){seg(0,N,w*1.5,'rgba(255,255,255,.95)');seg(0,N,w);return}
  const T=clamp(N*9,1100,2300),t0=performance.now();let i=0,nn=0;await new Promise(r=>{const f=()=>{if(!live())return r();const k=g.skip?1:Math.min(1,(performance.now()-t0)/T),j=Math.ceil(N*k);if(j>i){const s=Math.max(0,i-7);seg(i,j,w*1.5,'rgba(255,255,255,.95)');seg(s,j,w);i=j;const q=Math.floor(k*14);if(q!==nn){nn=q;FX.rib(q)}}if(k<1)requestAnimationFrame(f);else r()};f()})}
 // 第一關走完：選小屋裡要準備的點心（選了就往下一關走），最後吃得到
 function snackPick(){const c=document.createElement('div');c.className='mzch';c.innerHTML=`<div class="mzcb"><b class="mzct">${esc(CL.MZ33_snack)}</b><div class="mzcr">${shuf(Object.keys(SNACK)).map((k,i)=>`<button type="button" data-k="${k}" style="--i:${i}" aria-label="${SNACK[k]}"><span>${DR.A[k]()}</span><b>${SNACK[k]}</b></button>`).join('')}</div></div>`;const lv=g.lv;sw(calm?200:900).then(()=>{if(!live()||g.lv!==lv||g.state!=='done')return;sc.appendChild(c);g.uiT=performance.now();tipE.hidden=true;const sp=sayL([CL.MZ33_snack]);const pk1=b=>{if(g.snack||!live()||g.lv!==lv)return;g.snack=b.dataset.k;b.classList.add('sel');FX.gem(1);setTimeout(()=>{if(!live()||g.lv!==lv)return;c.remove();tipE.classList.remove('pt');level(lv+1)},calm?80:420)};$a('button',c).forEach(b=>b.onclick=()=>{snd('pop');pk1(b)});setTimeout(()=>{if(live()&&c.isConnected)pk1(pick($a('button',c)))},16000)})}
 // 自己畫的迷宮走完
 function mineCard(){if(g.ended)return;g.ended=1;g.uiT=performance.now();g.state='end';try{if(!calm)confetti()}catch(e){}tipE.hidden=true;row.hidden=true;const I=CU.IC;const ov=overlay(root,`<div class="card mzcard mzsh"><h2>${esc(CU.done)}</h2><div class="mzbig"></div><div class="mz3"><button type="button" data-a="again">${I.play()}<b>再走一次</b></button><button type="button" data-a="parent">${I.parents()}<b>考爸爸媽媽</b></button><button type="button" data-a="edit">${I.path()}<b>改一改</b></button></div><button type="button" class="btn2 mzcl">回我畫的</button></div>`);const h=$1('.mzbig',ov);if(g.minis[0])h.appendChild(g.minis[0]);let u=0;const go2=f=>()=>{if(u)return;u=1;snd('pop');f()};$1('.mzcl',ov).onclick=go2(CU.back);$1('[data-a="again"]',ov).onclick=go2(()=>CU.again(CU.parent));$1('[data-a="parent"]',ov).onclick=go2(()=>CU.again(true));$1('[data-a="edit"]',ov).onclick=go2(CU.edit)}
 function endCard(){if(g.ended)return;g.ended=1;g.uiT=performance.now();g.state='end';sv0.n=(sv0.n||0)+1;sv();let gm=0;try{gm=(window.__P5&&__P5.gems)?__P5.gems('maze33Day'):0}catch(e){}try{if(!calm)confetti()}catch(e){}tipE.hidden=true;row.hidden=true;
  const ov=overlay(root,`<div class="card mzcard"><h2>大家都回到小屋了！</h2><div class="mzmi"></div><div class="mztf"></div><div class="mzgt">${g.gems?`<span>${DR.A.treasure('acorn')}</span><b>找到 ${g.gems} 個寶物</b>`:''}${(g.newT||[]).length?`<span class="ng"><em>新的</em>${g.newT.map(id=>`<span class="nw">${tSVG(id)}</span>`).join('')}</span>`:''}<b class="gold">得到 ${gm} 顆寶石！</b></div><div class="row"><button class="btn" id="mza1">再玩一次</button><button class="btn2" id="mzx1">去別的地方</button></div></div>`);
  const mi=$1('.mzmi',ov);mi.classList.toggle('n2',g.minis.length<3);g.minis.forEach((c,i)=>{c.style.setProperty('--i',i);mi.appendChild(c)});
  const tf=$1('.mztf',ov);const ks2=[];g.all.forEach(f=>{if(!ks2.some(x=>x.k===f.k))ks2.push(f)});const put=(F,hero)=>{const im=F&&(F.c1||F.idle);if(!im)return;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);c.className=hero?'h':'';tf.appendChild(c)};const hf=Math.ceil(ks2.length/2);ks2.slice(0,hf).forEach(f=>put(f.F));put(g.HF,1);if(DR.A[g.snack])tf.insertAdjacentHTML('beforeend',`<span class="mzsn">${DR.A[g.snack]()}</span>`);ks2.slice(hf).forEach(f=>put(f.F));
  // 排得下就排一排，太小就分兩排
  {const W=tf.clientWidth||300,n=ks2.length,u=n*.96+1.1+.98,sm=innerHeight<=500,one=(W-n*0)/u*.97,cap=sm?innerHeight*.135:Math.min(104,innerHeight*.115);const fh=one>=54||sm?Math.min(cap,one):Math.min(cap,W/(Math.ceil((n+2)/2)+.3)*.97);tf.style.setProperty('--fh',Math.floor(fh)+'px')}
  sayL([CL.MZ33_end,gm===3?OLD.g3:gm===1?OLD.g1:null]);let u=0;$1('#mza1',ov).onclick=()=>{if(u)return;u=1;snd('pop');SCREENS.maze33({place:PLC})};$1('#mzx1',ov).onclick=()=>{if(u)return;u=1;snd('pop');menu()}}

 /* ================= 12. 出發 ================= */
 {const f1=fitZ(1,CU&&CU.m);g.hpx=Math.round(Z.hh);g.fpx=Math.round(Z.fh);g.HF=heroFrames(g.hpx);if(Object.keys(FC).length>18)Object.keys(FC).forEach(k=>delete FC[k]);
  (async()=>{await g.HF.ready;for(const k of new Set(FR)){if(!live())return;await friendFrames(k,Math.round(g.fpx*(FSZ[k]||1))).ready;await wt(30)}})()}
 g.kinds=o.kinds;if(o.evs)evs.splice(0,3,...o.evs);
 level(o.lv||1);if(!CU&&g.lv===1){g.tipK=[CL['MZ33_n_'+PLC],CL.MZ33_go];sayL(g.tipK)}
 setTimeout(()=>{if(live()&&g.lv===1&&g.state==='play'&&!g.moved&&!g.down)handDemo()},calm?600:CU?2600:1900);
 g.api={g,keep,evs,Z,aim,arrive,ask,objective,level,party,endCard,move,best,px,py,CX,CY,relay,live,leave,FR};
 document.body.classList.add('mz33on');requestAnimationFrame(frame)};
/* ================= 13. 遊樂園卡片 ================= */
const GT={};
try{const X=window.__gateExt=window.__gateExt||{};X.zones=Object.assign(X.zones||{},{maze33:'games'});X.gemDay=Object.assign(X.gemDay||{},{maze33:'maze33Day'});X.newest=['maze33'].concat((X.newest||[]).filter(k=>k!=='maze33'))}catch(e){}
try{if(typeof UXPD!=='undefined')UXPD.maze33='星光迷宮：找路、認注音和字母、數字'}catch(e){}
const cardIcon=()=>{const u='mzci';const bd=(k,x,y,s)=>{const b=bodyS(k).replace(/^\s*<svg[^>]*>|<\/svg>\s*$/g,'');return b?`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`:''};const H='M18 34 V24 H50 V36 M66 22 H82 V44 M82 60 V78 H62 M46 80 H18 V52 M34 38 V52 H48 M66 38 V56 H54';return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D8"/><stop offset="1" stop-color="#FFE0A0"/></linearGradient></defs><circle cx="50" cy="50" r="46" fill="url(#${u})"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${H}" stroke="#2F7F48" stroke-width="10" transform="translate(0 3)"/><path d="${H}" stroke="#66C169" stroke-width="10"/><path d="M18 32 V22 H48 M66 20 H80 M34 38 V50 M18 54 V74" stroke="#B6EE96" stroke-width="2.6"/></g><g transform="translate(60 -4) scale(.19)">${DR.A.house(true).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>${bd('bunny',20,52,.34)}${bd('bear',42,54,.34)}</svg>`};
try{if(!Object.prototype.hasOwnProperty.call(ICONART,'i:maze33'))Object.defineProperty(ICONART,'i:maze33',{configurable:true,enumerable:true,get(){if(!GT.ic)GT.ic=cardIcon();return GT.ic}})}catch(e){}
function mkCard(gr){if(!gr||gr.querySelector('[data-k="maze33"]'))return;const s=gate(),lk=!!s;const first=[...gr.querySelectorAll('.pcard')].find(b=>b.dataset.gz==='games')||gr.querySelector('[data-k="hop31"]');
 const b=document.createElement('button');b.className='pcard'+(lk?' lockd':'');b.dataset.k='maze33';b.style.setProperty('--dl','.1s');b.innerHTML=`<span class="pic">${ICONART['i:maze33']}</span><b>星光迷宮</b><span>${s==='ch'?'完成第五章就會打開':'帶朋友走回小屋'}</span>${lk?`<span class="lk">${(()=>{try{return ICON.lock('#FFD98A')}catch(e){return ''}})()}</span>`:''}`;
 b.dataset.gz='games';try{const gz=window.__gate;if(gz&&document.querySelector('#screen>.park.gzon')&&gz.cur!=='games')b.classList.add('gzoff')}catch(e){}gr.insertBefore(b,first||null)}
{const _pk=SCREENS.park;SCREENS.park=function(){const r=_pk.apply(this,arguments);try{mkCard($1('#screen>.park>.pgrid')||$1('.pgrid'));try{window.__parklock&&__parklock.fixCards()}catch(_){}}catch(e){console.log('park maze33',e)}return r}}
try{PARKS.push('maze33')}catch(e){}
let pickT=0;
document.addEventListener('click',e=>{try{if(S.screen!=='park')return;const c=e.target.closest&&e.target.closest('.pcard[data-k="maze33"]');if(!c)return;if(c.dataset.applk==='1')return;
 e.stopImmediatePropagation();e.preventDefault();const s=gate();
 if(s){sayL([CL.MZ33_lock]);c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');return}
 V2.parkSeen=V2.parkSeen||{};const enter=()=>{V2.parkSeen.maze33=(V2.parkSeen.maze33||0)+1;sv();snd('pop');S.from='park';try{hush()}catch(_){}go('maze33')};
 if((V2.parkSeen.maze33||0)>=2||(c.classList.contains('uxsel')&&Date.now()-pickT<8000))return enter();
 $a('.pcard.uxsel',c.parentNode).forEach(x=>{x.classList.remove('uxsel');const h=x.querySelector('.uxhand');if(h)h.remove()});c.classList.add('uxsel');c.insertAdjacentHTML('beforeend','<span class="uxhand">'+(typeof CHAND!=='undefined'?CHAND:'')+'</span>');pickT=Date.now();snd('pop');sayL([CL.MZ33_card,OLD.again])}catch(_){}},true);
// 收藏櫃「迷宮寶物」：只存代號，要看的時候再畫（分類在 patches/9zzp_d33.py）
try{const A=window.KEEPART33=window.KEEPART33||{};A.mz33=id=>TNAME[id]?tSVG(id):'';const K=window.KEEP29;if(K&&!K.__d34){K.__d34=1;const _l=K.list;K.list=function(){const L=_l.apply(this,arguments);L.forEach(x=>{const m=/^mz33_(.+)$/.exec(String(x.id));if(!m||x.svg)return;let c=null;Object.defineProperty(x,'svg',{configurable:true,enumerable:true,get(){if(c==null){try{c=String(A.mz33(m[1])||'')}catch(e){c=''}}return c},set(v){c=v}})});return L}}}catch(e){console.log('mz33 cab',e)}
window.__MZ33={menu,API,PL,G:()=>G,CL,pool,symbols,heroFrames,friendFrames,FX,HFR,FFR,hPose,pose};
/* ================= 14. 樣式 ================= */
{const s=document.createElement('style');s.textContent=`
.pcard[data-k="maze33"]{order:3!important}
.mz33{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;width:100%;box-sizing:border-box;overflow:hidden}
.mz33 .phead{flex:none;position:relative;z-index:3;min-height:54px}
.mzsc{isolation:isolate;z-index:1;position:relative;flex:1 1 0;min-height:0;overflow:hidden;border-radius:26px 26px 0 0;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;background:#BFE8A8;box-shadow:0 0 0 4px rgba(255,255,255,.75)}
.mzst{position:absolute;inset:0;transform-origin:50% 0;transition:transform .7s cubic-bezier(.3,.7,.3,1);opacity:0}
.mzst.in{opacity:1;transition:transform .7s cubic-bezier(.3,.7,.3,1),opacity .35s}
.mzst.zoom{transform:translateY(1.6%) scale(.715);border-radius:34px;overflow:hidden;box-shadow:0 0 0 12px #fff,0 14px 34px rgba(60,40,90,.35)}.mzpg{position:absolute;inset:0;animation:mzfi .4s}.mzpg svg{width:100%;height:100%;display:block}
.mz33[data-lv="2"] .mzsc{background:#C4EDD0}.mz33[data-lv="3"] .mzsc{background:#FBCF9C}
.mzbg,.mzrb{position:absolute;left:0;top:0;pointer-events:none}.mzrb{width:100%;height:100%;z-index:1200}
.mzbg{z-index:0}
/* 迷宮幾乎蓋滿整個畫面：後面看不到的星空先停下來，走路才會順 */
.mz33on .h28sky *,.mz33on .h28night *,.mz33on .rd41tw,.mz33on .rd41dr,.mz33on .rd41ff,.mz33on .h28tw,.mz33on .twl,.mz33on .shoot{animation-play-state:paused!important}
.mzac{position:absolute;left:0;top:0;pointer-events:none;will-change:transform;transform-origin:50% 96%}
.mzpet{position:absolute;left:0;top:0;pointer-events:none;will-change:transform}.mzpet svg{width:100%;height:100%;display:block;overflow:visible}
.mzit{position:absolute;pointer-events:none}.mzit>span,.mzit>span>svg{display:block;width:100%;height:100%;overflow:visible}
.mzkey>span,.mzgem>span{animation:mzfl 2.6s ease-in-out infinite;animation-delay:var(--d,0s)}
@keyframes mzfl{0%,100%{transform:translateY(0)}50%{transform:translateY(-9%)}}
.mzkey.no{z-index:860!important}.mzkey.no>span{animation:mzno 1.5s ease-in-out}@keyframes mzno{0%,100%{transform:translate(0,0) rotate(0)}16%{transform:translate(0,-138%) rotate(0)}28%{transform:translate(0,-128%) rotate(-16deg)}40%{transform:translate(0,-138%) rotate(16deg)}52%{transform:translate(0,-128%) rotate(-16deg)}64%{transform:translate(0,-138%) rotate(12deg)}76%{transform:translate(0,-133%) rotate(0)}92%{transform:translate(0,6%)}}
.mzkey.gl>span{animation:mzgl 1s ease-in-out infinite}@keyframes mzgl{0%,100%{filter:drop-shadow(0 0 2px #FFF3A0)}50%{filter:drop-shadow(0 0 12px #FFD84F) brightness(1.08)}}
.mzkey.fly>span{animation:none}.mzkey.ok{opacity:.55;transition:opacity .5s}
.mzgem.up{transition:transform .5s ease-in,opacity .5s;transform:translateY(-120%)!important;opacity:0}.mznut.up{transition:opacity .4s;opacity:0}
.mzdoor.kn>span{animation:mzkn .5s}@keyframes mzkn{0%,100%{transform:translateX(0)}25%{transform:translateX(-4%)}50%{transform:translateX(4%)}75%{transform:translateX(-3%)}}
.mzdoor.gl>span,.mzspr.gl>span{animation:mzgl 1s ease-in-out infinite}
.mzdoor.op .mzleaf{transform-box:fill-box;transform-origin:50% 100%;transition:transform .42s ease-in,opacity .42s;transform:translateY(70%);opacity:0}
.mzspr .bo{animation:mzbo .5s ease-out}@keyframes mzbo{0%{transform:translateY(8%)}40%{transform:translateY(-10%)}100%{transform:none}}
.mzbush>span{animation:mzsh 2.6s ease-in-out infinite;transform-origin:50% 100%}@keyframes mzsh{0%,62%,100%{transform:rotate(0)}68%{transform:rotate(-5deg)}76%{transform:rotate(5deg)}84%{transform:rotate(-4deg)}92%{transform:rotate(3deg)}}
.mzbud>span{animation:mzsh 3.2s ease-in-out infinite;transform-origin:50% 100%}.mzbal>span{animation:mzfl 2.2s ease-in-out infinite}.mzbal.gone{opacity:0}
.mzhog.pk>span{animation:mzkn .5s 3}.mzz{position:absolute;right:-6%;top:-26%;width:52%;animation:mzfl 2s ease-in-out infinite}.mzz svg{width:100%;display:block}

.mzsk{position:absolute;width:9px;height:9px;margin:-4px;border-radius:50%;background:var(--c);z-index:880;pointer-events:none;animation:mzsk .68s ease-out forwards}@keyframes mzsk{0%{transform:translate(0,0);opacity:1}100%{transform:translate(var(--x),var(--y));opacity:0}}
.mzrs>span{animation:mzkn .25s 2}.mzlf,.mzpt{position:absolute;z-index:870;pointer-events:none}.mzlf svg,.mzpt svg,.mzfp svg,.mzpw svg{display:block;width:100%;height:100%}
.mzlf{animation:mzlf 1.45s ease-in-out forwards}@keyframes mzlf{0%{transform:translate(0,0) rotate(0)}30%{transform:translate(calc(var(--x)*.5 + 12px),calc(var(--y)*.3)) rotate(60deg)}60%{transform:translate(calc(var(--x)*.8 - 10px),calc(var(--y)*.7)) rotate(-30deg);opacity:1}100%{transform:translate(var(--x),var(--y)) rotate(30deg);opacity:0}}
.mzpt{top:-30px;animation:mzpt 2.8s linear var(--d) both}@keyframes mzpt{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(calc(var(--x)*.8),calc(var(--h)*.5)) rotate(180deg)}100%{transform:translate(var(--x),calc(var(--h) + 60px)) rotate(400deg)}}
.mzfp{position:absolute;z-index:60;pointer-events:none;animation:mzfi .5s ease-out var(--d) both}.mzfp.out,.mzpw.out{opacity:0!important;transition:opacity .7s;animation:none}@keyframes mzfi{0%{opacity:0}100%{opacity:1}}
.mzpw{position:absolute;z-index:62;pointer-events:none;transform:rotate(var(--r));animation:mzfi .25s ease-out var(--d) both}
.mzfb,.mzsb{position:absolute;left:0;top:0;z-index:801;pointer-events:none}.mzsb{z-index:779}.mzfb svg,.mzsb svg{width:100%;height:100%;display:block}
.mzfb.off,.mzsb.off{transition:opacity 1s;opacity:0}.mzfb.off svg,.mzsb.off svg{transition:transform 1.1s ease-in;transform:translateY(-260%)}
.mzac.bye,.mzpet.bye{opacity:0;transition:opacity .35s}.mzbush.pop>span,.mzbud.pop>span{animation:mzkn .4s 2}
.mzhud{position:absolute;right:88px;left:104px;top:0;z-index:4;display:flex;align-items:center;justify-content:space-between;height:50px;pointer-events:none}
.mzfs,.mztr{display:flex;align-items:center;gap:3px;background:rgba(255,255,255,.82);border-radius:28px;padding:1px 9px;min-height:44px;box-sizing:border-box}
.mzf{width:44px;height:44px;filter:grayscale(1) brightness(.8);opacity:.5}.mzf.on{filter:none;opacity:1;animation:mzpo .45s}@keyframes mzpo{0%{transform:translateY(0)}40%{transform:translateY(-22%)}100%{transform:none}}
.mztr i{width:30px;height:30px;filter:grayscale(1) brightness(.85);opacity:.5;display:block}.mztr i.on{filter:none;opacity:1;animation:mzpo .45s}.mztr svg{width:100%;height:100%;display:block}.mztr .st{position:relative}.mztr .st b{position:absolute;right:-5px;bottom:-5px;font-style:normal;font-size:15px;line-height:1;color:#7A3A00;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff}
.mzpb{position:absolute;right:4px;top:-4px;z-index:5;width:74px;height:58px;border:0;border-radius:33px;background:#FFFFFF;box-shadow:0 3px 0 #E8C8F0,0 4px 12px rgba(80,40,120,.22);padding:0;cursor:pointer;touch-action:manipulation}
.mzpb span{position:absolute;left:6px;top:3px;width:50px;height:50px}.mzpb span svg{width:100%;height:100%;display:block}.mzpb i{position:absolute;right:5px;bottom:5px;width:24px;height:24px}.mzpb i svg{width:100%;height:100%}.mzpb.jy span{animation:mzpo .45s}
.mztip{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);z-index:1300;display:flex;align-items:center;gap:8px;max-width:min(86%,660px);background:rgba(255,255,255,.95);color:#4A2A7A;font-size:22px;font-weight:800;line-height:1.35;border-radius:24px;padding:8px 10px 8px 20px;box-shadow:0 4px 14px rgba(60,40,20,.22);pointer-events:none}.mztip[hidden]{display:none}
.mztip.up{bottom:auto;top:12px}.mztip.pt{bottom:auto;top:10px}.mztip em{flex:none;font-style:normal;min-width:46px;height:46px;line-height:42px;text-align:center;border-radius:50%;background:#FFF6D8;border:3px solid #FFC23A;box-sizing:border-box;font-size:28px;margin-left:-8px;color:#4A2A7A}.mztip em[hidden]{display:none}.mztip .mzsp{pointer-events:auto;flex:none;width:44px;height:44px}
.mztip.in{animation:mzfi .25s}
.mzhand{position:absolute;left:0;top:0;width:64px;height:64px;margin:-6px 0 0 -18px;z-index:1250;pointer-events:none}.mzhand[hidden]{display:none}.mzhand svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))}
.mzrow{position:absolute;left:0;right:0;bottom:1.5%;z-index:1210;display:flex;justify-content:center;align-items:flex-end;pointer-events:none}.mzrow[hidden]{display:none}.mzra{display:flex;align-items:flex-end;flex:none}.mzra .mzac{position:relative;flex:none}
.mznw{position:absolute;right:3%;top:20%;z-index:1320;display:flex;flex-direction:column;align-items:center;gap:22px;pointer-events:none}.mznw button{pointer-events:auto;border:0;padding:0;cursor:pointer;touch-action:manipulation}.mznh{width:92px;height:92px;border-radius:50%;background:radial-gradient(circle at 50% 36%,#FFFFFF,#FFE9F1 70%,#FFCFE0);box-shadow:0 0 0 4px #FF9FC0,0 6px 8px 3px rgba(120,40,80,.3);display:grid;place-items:center}.mznh i{width:70%;height:70%;display:grid;place-items:center}.mznh svg{max-width:100%;max-height:100%;width:100%;height:100%;display:block}.mznx{width:104px;height:104px;background:none;animation:mznx 1.1s ease-in-out infinite}.mznx svg{width:100%;height:100%;display:block;filter:drop-shadow(0 5px 6px rgba(120,70,0,.35))}@keyframes mznx{0%,100%{transform:translateX(0)}50%{transform:translateX(8px)}}
.mzch{position:absolute;inset:0;z-index:1400;display:flex;align-items:center;justify-content:center;background:rgba(255,250,235,.55);transition:opacity .25s}.mzch.out{opacity:0;pointer-events:none}
.mzcb{background:#FFFDF6;border-radius:32px;padding:18px 24px 22px;box-shadow:0 10px 30px rgba(80,50,20,.25);text-align:center;max-width:94%;box-sizing:border-box}.mzct{display:block;font-size:26px;color:#4A2A7A;margin-bottom:12px}
.mzcr{display:flex;gap:16px;justify-content:center}.mzcr button{width:168px;border:0;border-radius:26px;background:linear-gradient(#FFF3D0,#FFE2A8);box-shadow:0 5px 0 #F0C070;padding:12px 10px 10px;font:inherit;color:#5A2E8A;cursor:pointer;touch-action:manipulation;animation:mzin .4s calc(var(--i)*.08s) both}.mzcr button:nth-child(2){background:linear-gradient(#FFE4EF,#FFC8DC);box-shadow:0 5px 0 #F2A0C0}.mzcr button:nth-child(3){background:linear-gradient(#DFF3FF,#B8E0FA);box-shadow:0 5px 0 #88C0E8}@keyframes mzin{0%{transform:translateY(24px);opacity:0}100%{transform:none;opacity:1}}
.mzcr span{display:block;width:100%;aspect-ratio:1}.mzcr svg{width:100%;height:100%;display:block}.mzcr b{display:block;font-size:24px;margin-top:4px}.mzcr button.sel{outline:5px solid #FFB43A}
.mz33 .overlay{border-radius:26px;z-index:20}.mzcard{max-width:760px!important;width:100%!important;min-width:0;box-sizing:border-box;gap:0!important;overflow-x:hidden!important}.mzcard h2{margin:0 0 8px}.mzcard>*{max-width:100%}
.mzmi{display:flex;justify-content:center;align-items:center;gap:12px;width:100%;min-width:0}.mzmi canvas{display:block;flex:0 1 auto;min-width:0;max-width:calc((100% - 24px)/3);max-height:min(24vh,190px);width:auto;height:auto;box-sizing:border-box;border-radius:16px;border:5px solid #fff;box-shadow:0 4px 12px rgba(20,10,60,.35);animation:mzin .45s calc(var(--i)*.15s) both}
.mztf{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:center;width:100%;min-width:0;margin:10px 0 6px}.mztf canvas,.mztf .mzsn{display:block;flex:none;height:var(--fh,84px);width:auto;margin:0 -2px}.mztf canvas.h{height:calc(var(--fh,84px)*1.32)}.mztf .mzsn{width:calc(var(--fh,84px)*.9);height:calc(var(--fh,84px)*.9);margin:0 4px}.mztf .mzsn svg{width:100%;height:100%;display:block}
.mzmi.n2 canvas{max-width:calc((100% - 12px)/2)!important}.mzgt{display:flex;align-items:center;justify-content:center;gap:4px 8px;font-size:21px;font-weight:800;color:#FFF6DC;margin-bottom:12px;flex-wrap:wrap}.mzgt span{width:32px;height:32px}.mzgt span svg{width:100%;height:100%;display:block}.mzgt .gold{color:#FFD95E;margin-left:8px}
.mzboat{position:absolute;left:0;top:0;pointer-events:none;will-change:transform}.mzboat svg{width:100%;height:100%;display:block}.mzboat.off{opacity:0;transition:opacity .4s}
.mzptl.gl>span,.mzbtn.gl>span{animation:mzgl 1s ease-in-out infinite}.mzgate.kn>span{animation:mzkn .5s}.mzptl>span{animation:mzfl 3s ease-in-out infinite}
.mzarc{position:absolute;z-index:59;pointer-events:none;animation:mzfi .5s;opacity:.85}.mzarc svg{width:100%;height:100%;display:block}.mzarc.out{opacity:0;transition:opacity .9s;animation:none}
.mzfl{position:absolute;border-radius:50%;background:var(--c);opacity:.62;z-index:58;pointer-events:none;animation:mzfi2 .3s}@keyframes mzfi2{0%{opacity:0}100%{opacity:.62}}
.mzstone{animation:mzfi .4s var(--d,0s) both}.mzstone.on{opacity:.35;transition:opacity .8s;animation:none}
.mzflut>span{animation:mzfl 1.2s ease-in-out infinite}.mzwg{transform-box:fill-box;transform-origin:50% 50%;animation:mzwg .32s ease-in-out infinite alternate}@keyframes mzwg{0%{transform:scaleX(1)}100%{transform:scaleX(.55)}}
.mznt{position:absolute;left:0;top:0;width:256px;height:256px;z-index:880;pointer-events:none;will-change:transform;transform-origin:50% 50%}.mzfyb{position:absolute;left:0;top:0;width:0;height:0;z-index:890;pointer-events:none}.mzfy{position:absolute;width:9px;height:9px;margin:-4px;border-radius:50%;background:#FFF6A0;box-shadow:0 0 12px 5px rgba(255,240,130,.75);animation:mzfy var(--t) linear var(--d) infinite}@keyframes mzfy{0%{transform:rotate(0) translateX(var(--r)) scale(1)}25%{opacity:.4}50%{transform:rotate(180deg) translateX(calc(var(--r)*.6)) scale(.8);opacity:1}75%{opacity:.5}100%{transform:rotate(360deg) translateX(var(--r)) scale(1)}}
.mzgt em{font-style:normal;background:#FF7FA8;color:#fff;border-radius:14px;padding:1px 10px;font-size:.82em}.mzgt .ng{display:inline-flex;align-items:center;gap:5px;width:auto;height:auto;white-space:nowrap}.mzgt .nw{width:38px;height:38px}
.mzpk{position:relative;flex:1 1 0;min-height:0;overflow:hidden;border-radius:28px;box-shadow:0 0 0 4px rgba(255,255,255,.75);background:#A9DCF6;margin-bottom:8px;isolation:isolate}.mzbgx{position:absolute;inset:0}.mzcv{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
.mzks{position:absolute;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:16px 20px}.mz33.pt .mzks{grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(3,1fr);gap:10px 12px}.mz33.low .mzks{gap:9px 10px}
.mzk{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0;border:0;padding:0;border-radius:26px;background:#FFFDF6;box-shadow:0 0 0 5px #FFFDF6,0 8px 0 4px var(--e),0 14px 20px rgba(30,40,70,.35);font:inherit;color:#4A2A7A;cursor:pointer;touch-action:manipulation;transition:transform .12s;animation:mzin .35s calc(var(--i)*.05s) both}.mzk:active{transform:translateY(5px)}
.mzk .sc{position:relative;flex:1 1 0;min-height:0;border-radius:22px 22px 6px 6px;overflow:hidden;background:rgba(255,255,255,.5)}.mzk .sc .mzcv{animation:mzfi .3s}
.mzk .nm{flex:none;display:flex;align-items:center;justify-content:center;gap:12px;height:48px;padding:0 8px;position:relative}.mzk .nm::before{content:'';position:absolute;left:12px;right:12px;top:0;border-top:3px dashed var(--e);opacity:.55}.mzk .nm b{font-size:25px;line-height:1.1;white-space:nowrap}.mzk .nm small{font-size:16px;color:#7A6A9A;white-space:nowrap}
.mzk .tt{display:flex;gap:3px}.mzk .tt i{width:34px;height:34px;display:block;filter:grayscale(1) brightness(1.15);opacity:.3}.mzk .tt i.on{filter:none;opacity:1}.mzk .tt svg{width:100%;height:100%;display:block}
.mzk.lk .sc .mzcv{filter:saturate(.35) brightness(1.04) contrast(.9);opacity:.8}.mzk .lo{position:absolute;right:9px;top:9px;width:46px;height:46px;border-radius:50%;background:rgba(50,36,120,.9);display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 3px rgba(255,255,255,.8)}.mzk .lo svg{width:27px;height:27px}.mzk.sel{outline:7px solid #FFC23A;outline-offset:3px}.mzk.shake{animation:mzkn .5s}
.mzlp,.mzhr,.mzpt2{position:absolute;border:0;background:none;padding:0;cursor:pointer;touch-action:manipulation}.mzlp svg{width:100%;height:100%;display:block}.mzhr .mzac{left:50%}.mzpt2 .mzpet{position:absolute;inset:0;width:100%;height:100%}.mzhr.jy,.mzpt2.jy{animation:mzpo .45s}
.mzsh2{position:absolute}.mzsh2>svg{position:absolute;inset:0;width:100%;height:100%;display:block}.mzts{position:absolute;left:5%;right:5%;top:12.5%;bottom:9%;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(3,1fr)}.mzts button{border:0;background:none;padding:0 2px 9%;min-width:0;min-height:0;cursor:pointer;display:flex;align-items:flex-end;justify-content:center}.mzts button svg{width:100%;height:100%;display:block;filter:grayscale(1) brightness(.62);opacity:.26}.mzts button.on svg{filter:none;opacity:1}.mzts button{position:relative}.mzts button.gd svg,.mzk .tt i.on svg{filter:none}.mzts button.gd{filter:drop-shadow(0 0 5px rgba(255,214,90,.95))}.mzts u{position:absolute;left:0;right:0;bottom:1px;display:flex;justify-content:center;gap:2px;text-decoration:none}.mzts u i{width:5px;height:5px;border-radius:50%;background:#C99A66}.mzts u i.o{background:#FFD23A;box-shadow:0 0 0 1px #B8701E}.mz33.pt .mzts u i,.mz33.low .mzts u i{width:4px;height:4px;gap:1px}.mzgem.gd>span{filter:drop-shadow(0 0 5px rgba(255,220,90,.95))}.mzgold{z-index:1190!important}.mzgold>span{animation:mzgd 1.8s ease-out both;filter:drop-shadow(0 0 12px rgba(255,214,80,.95))}@keyframes mzgd{0%{transform:scale(.3) rotate(-30deg)}30%{transform:scale(1.12) rotate(8deg)}50%,100%{transform:none}}.calm .mzgold>span{animation:none}.mzts button.jy{animation:mzpo .45s}
.mz33.pt .mzk{border-radius:20px;box-shadow:0 0 0 4px #FFFDF6,0 6px 0 3px var(--e),0 10px 14px rgba(30,40,70,.32)}.mz33.pt .mzk .sc{border-radius:17px 17px 5px 5px}.mz33.pt .mzk .nm{height:34px;gap:5px;padding:0 3px}.mz33.pt .mzk .nm b{font-size:20px}.mz33.pt .mzk .tt{gap:0}.mz33.pt .mzk .tt i{width:20px;height:20px}.mz33.pt .mzk.lk .nm{flex-direction:column;gap:0}.mz33.pt .mzk.lk .nm b{font-size:17px}.mz33.pt .mzk .nm small{font-size:14px;line-height:1}.mz33.pt .mzk .lo{width:36px;height:36px;right:6px;top:6px}.mz33.pt .mzk .lo svg{width:21px;height:21px}
.mz33.sm .mzk .tt{display:none}
.mz33.low .mzk{border-radius:18px;box-shadow:0 0 0 3px #FFFDF6,0 5px 0 2px var(--e),0 8px 12px rgba(30,40,70,.32)}.mz33.low .mzk .sc{border-radius:16px 16px 4px 4px}.mz33.low .mzk .nm{height:27px;gap:4px;padding:0 3px}.mz33.low .mzk .nm::before{border-top-width:2px}.mz33.low .mzk .nm b{font-size:17px}.mz33.low .mzk .tt{display:none}.mz33.low .mzk .nm small{font-size:14px}.mz33.low .mzk.lk .nm b{display:none}.mz33.low .mzk .lo{width:32px;height:32px;right:5px;top:5px}.mz33.low .mzk .lo svg{width:18px;height:18px}
@media (min-width:701px) and (orientation:portrait){.mz33.pt .mzk .nm{height:52px;gap:12px}.mz33.pt .mzk .nm b{font-size:27px}.mz33.pt .mzk .tt i{width:36px;height:36px}.mz33.pt .mzks{gap:20px 26px}}
@media (max-width:700px) and (orientation:portrait){.mz33.mzmenu,.mz33.mzgal{padding-bottom:calc(6px + env(safe-area-inset-bottom))!important}.mzpk{border-radius:22px;margin-bottom:0}}
@media (max-height:500px){.mzpk{border-radius:20px;margin-bottom:5px}}
@media (max-width:700px) and (orientation:portrait){
 .mz33 .phead{min-height:0}.mz33 .gtitle{font-size:22px}.mzhud{left:0;right:0;top:auto;gap:8px;bottom:calc(8px + env(safe-area-inset-bottom));justify-content:flex-start;padding-left:10px;height:64px}.mz33{padding-bottom:calc(78px + env(safe-area-inset-bottom))}.mzsc{border-radius:20px}
 .mzpb{top:auto;bottom:calc(8px + env(safe-area-inset-bottom));right:10px;width:76px;height:64px}.mzf{width:36px;height:36px}.mztr i{width:24px;height:24px}.mzfs,.mztr{padding:3px 7px;gap:0}
 .mztip{font-size:18px;max-width:94%;width:max-content;padding:6px 8px 6px 16px;border-radius:20px}.mz33>.mztip.mztip{left:62px;right:6px;top:0;bottom:auto;transform:none;width:auto;max-width:none;font-size:17.500px;line-height:1.3;padding:3px 6px 3px 14px;min-height:48px;box-sizing:border-box}.mz33>.mztip>span:not([hidden]){flex:1;text-wrap:balance}.mzcb{padding:16px 12px 18px;border-radius:26px}.mzct{font-size:21px}.mzcr{gap:9px}.mzcr button{width:31%;max-width:128px;padding:9px 6px 8px;border-radius:20px}.mzcr b{font-size:19px}.mznx{width:84px;height:84px}.mznh{width:76px;height:76px}.mznw{gap:18px}.mzhand{width:52px;height:52px}
 .mz33 .overlay{padding:10px}.mzcard{padding:16px 12px 18px!important;border-radius:26px}.mzcard h2{font-size:23px}.mzmi{gap:7px}.mzmi canvas{border-width:3px;border-radius:11px;max-height:25vh;max-width:calc((100% - 14px)/3)}.mzgt{font-size:19px;margin-bottom:10px}.mzgt .gold{flex:1 0 100%;margin-left:0}.mzgt .nw{width:32px;height:32px}}
@media (max-width:700px) and (orientation:portrait) and (max-height:700px){.mzmi canvas{max-height:21vh}.mztf{margin:6px 0 3px}.mzcard{padding:11px 12px 13px!important}.mzcard h2{margin-bottom:5px}.mzgt{margin-bottom:6px;font-size:18px}}
@media (max-height:500px){
 .mz33{padding-left:calc(66px + env(safe-area-inset-left))}.mz33 .phead{position:absolute;left:0;top:0;width:64px;height:0;min-height:0;padding:0;margin:0}.mz33 .gtitle,.mz33 .phsp{display:none}.mzsc{border-radius:20px 0 0 20px}
 .mzpb{left:calc(5px + env(safe-area-inset-left));right:auto;top:24px;width:56px;height:56px;border-radius:28px}.mzpb span{left:4px;top:3px;width:44px;height:44px}.mzpb i{width:20px;height:20px;right:2px;bottom:2px}
 .mzhud{left:calc(5px + env(safe-area-inset-left));right:auto;top:88px;bottom:4px;height:auto;width:56px;flex-direction:column;justify-content:flex-start;gap:5px}.mzfs,.mztr{flex-direction:column;padding:4px 0;width:56px;gap:0;min-height:0;border-radius:18px}.mzf{width:36px;height:36px}.mztr{flex-direction:row!important;flex-wrap:wrap;justify-content:center}.mztr i{width:25px;height:25px}
 .mztip{font-size:17px;padding:4px 6px 4px 14px;border-radius:18px;bottom:6px;max-width:80%}.mztip.up,.mztip.pt{top:6px}.mzcb{padding:10px 16px 14px}.mzct{font-size:20px;margin-bottom:8px}.mzcr button{width:122px;padding:6px 8px 8px}.mzcr b{font-size:18px;margin-top:0}.mznx{width:78px;height:78px}.mznh{width:68px;height:68px}.mznw{top:12%;gap:16px}.mzhand{width:48px;height:48px}
 .mz33 .overlay{padding:6px 8px;border-radius:20px 0 0 20px}.mzcard{padding:8px 14px 10px!important;border-radius:22px}.mzcard h2{font-size:19px;line-height:1.2;margin-bottom:5px}.mzmi canvas{max-height:21vh;border-width:3px;border-radius:10px}.mztf{margin:4px 0 3px;flex-wrap:nowrap}.mzgt{font-size:17px;margin-bottom:5px}.mzgt span{width:24px;height:24px}.mzgt .ng{width:auto;height:auto}.mzgt .nw{width:27px;height:27px}.mzcard .row{gap:12px;flex-wrap:nowrap}.mzcard .row .btn,.mzcard .row .btn2{height:48px!important;min-height:0!important;padding-top:0!important;padding-bottom:0!important;margin:0!important;font-size:18px}}
@media (min-width:701px) and (min-height:501px) and (orientation:portrait){.mzmi canvas{max-height:22vh}}
.mz33.calm *{animation:none!important;transition:none!important}.mz33.calm .mzst{opacity:1}
@media (prefers-reduced-motion:reduce){.mz33 *{animation:none!important;transition:none!important}.mz33 .mzst{opacity:1}}
`;document.head.appendChild(s)}
}catch(e){console.log('maze33',e)}}).toString()+')()')})();
