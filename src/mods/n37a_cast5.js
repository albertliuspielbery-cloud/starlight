/* ================= 全部角色換成新畫風（mods/n37a_cast5.js：接到遊戲每一個拿角色圖的地方）—— 2026-12-31 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 只換圖，不改玩法、台詞、存檔。window.C5off=1（載入前）看改之前的樣子。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){
try{(()=>{const K=window.CAST5;if(!K||!K.headIn||window.C5off)return;const G=window;
 // 塗色本的企鵝、鴿子頁照舊圖的線稿（編號不變，已經塗好的顏色才不會跑掉）：換圖之前先記下來
 try{window.__p5old={penguin:ICONART['🐧'],pigeon:animal('pigeon','')}}catch(e){console.log('p5old',e)}
const {A,Z,star,heart,g2,g3,g5,FIT,HAT,scarf,bow,CF,SP,ink,paw,band,cloth,btns,face}=K,{P,S,E,C,op,n,mx,tone,cl}=A,XS=Z.XS;
const svg=(k,s,cls='',ex='')=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="g25body g25${k} a5 c5${cls?' '+cls:''}"${ex}>${s}</svg>`;
const one=f=>{const I=Z.mk(),s=f(I);return I.def()+s};
/* ---------- 多幾種帽子、衣服 ---------- */
HAT.grad=(I)=>P('M29 17Q50 25 71 17V26.6Q50 34.6 29 26.6Z',g2(I,'#5A5296','#332C60'))+P('M50 -3L93 9.4L50 22L7 9.4Z',g3(I,'#8A82CC','#5E56A0','#3E3874',1,1))+S('M12 9.6L50 20.4L88 9.6','#A8A0E0',1,.5)+S('M50 9.4L84 13V27','#FFD45E',2.4)+C(84,29.6,3.8,I.R([[0,'#FFF3B8'],[1,'#E8A02E']]))+S('M81.6 32L80.6 37M84 33V38.6M86.4 32L87.4 37','#FFD45E',1.6);
HAT.band=(I,c)=>P('M20.8 31.6C30 23.4 70 23.4 79.2 31.6L79.6 38.4C70 30.6 30 30.6 20.4 38.4Z',I.V([[0,mx(c,'#FFFFFF',.34)],[.5,c],[1,mx(c,ink,.2)]],24,38))+P('M77.6 32.6L91 34.6L87.6 40.4L78 38Z',c)+P('M77.6 34.6L87.6 43.4L81.6 46L76.6 38.6Z',mx(c,ink,.12))+S('M27 30.4C35 26.6 45 25.4 54 25.6','#fff',1.6,.5);
FIT.tang=(I)=>({bd:cloth(I,'#E8483E')+S('M41 48Q50 56.6 59 48','#FFD45E',2.6)+S('M50 53V92','#A82A24',1.2)+[63,71,79].map(y=>S(`M44.6 ${y}H55.4`,'#FFD45E',2.2)+C(44.4,y,1.5,'#FFD45E')+C(55.6,y,1.5,'#FFD45E')).join('')+S('M24 84.4Q50 92 76 84.4','#FFD45E',2.2),sl:'#E8483E',cuff:'#FFD45E'});
/* ---------- 1. 小客人、圖鑑、故事都從這裡拿：G25BODY ---------- */
const LAND=/^(visit25|home29|living31|study31|room|pm32visit|bath24|pcbox25|title|park|album)$/;const B=G.G25BODY||{};
const skip={dog:1,pig:1,firedog46:1};   // 小狗、小豬、斑斑在 n34b6 裡換（衣服要看是哪一關）
[...Object.keys(CF),...Object.keys(SP)].forEach(k=>{if(k[0]==='_'||skip[k]||typeof B[k]!=='function')return;const old=B[k];
 B[k]=(k==='dolphin'||k==='salmon')?function(p){let sc='';try{sc=S0('S.screen')}catch(e){}return LAND.test(sc)?K.draw(k,p==='wave'?'wave':'stand'):old.apply(this,arguments)}:function(p){try{return K.draw(k,p==='wave'?'wave':'stand')||old.apply(this,arguments)}catch(e){console.log('cast5',k,e);return old.apply(this,arguments)}};B[k].old=old});
function S0(c){return G.__ev?G.__ev(c):''}
if(!B.owl_plain)B.owl_plain=p=>K.draw('owl',p,{plain:1});
/* ---------- 2. 第 26～55 章的朋友：CH26／31／36／41／46／51 的 f()（題目、故事）和 svg()（破關畫面） ---------- */
const FQ=e=>({sad:e==='sad'||e==='cry'?1:0,open:e==='talk'||e==='wow'||e==='happy'||e==='cheer'?1:0,closed:e==='sleep'?1:0}),FP=e=>e==='wave'||e==='hi'?'wave':'stand';
const MAPF={sloth:e=>SP.slothHang('stand',FQ(e)),monkey:e=>SP.monkeyUp('up',FQ(e)),seal:e=>SP.sealLie(FP(e),FQ(e)),flyingsquirrel:e=>SP.fsFly('stand',FQ(e)),salmon:null,firedog46:null};
['CH26','CH31','CH36','CH41','CH46','CH51'].forEach(c=>{const T=G[c];if(!T)return;Object.keys(T).forEach(k=>{const o=T[k];if(!o||typeof o!=='object'||MAPF[k]===null||!(MAPF[k]||K.has(k)))return;const f0=o.f,s0=o.svg;
 const f=e=>{try{return MAPF[k]?MAPF[k](e):K.inner(k,FP(e),FQ(e))}catch(x){console.log('cast5 f',k,x);return f0?f0(e):''}};
 try{o.f=f;if(typeof s0==='function'||c!=='CH26')o.svg=(a,e)=>`<svg viewBox="0 0 100 100" ${a||''} aria-hidden="true">${f(e)}</svg>`}catch(e){}})});
if(G.SLOTH36)G.SLOTH36=(e,a)=>`<svg viewBox="0 0 100 100" ${a||''} aria-hidden="true">${SP.slothHang('stand',FQ(e))}</svg>`;
/* ---------- 3. animal() 的圖：頭（小圖）和整隻的 ---------- */
try{const AN0=G.__ev?G.__ev('AN'):null;if(AN0){const def=(k,g)=>{const d=Object.getOwnPropertyDescriptor(AN0,k);if(d&&d.configurable===false)return;const old=()=>d?(d.get?d.get.call(AN0):d.value):'';Object.defineProperty(AN0,k,{configurable:true,enumerable:true,get(){try{return g()||old()}catch(e){console.log('cast5 an',k,e);return old()}},set(){}})};
 const DOGHAT={dogshiba:I=>HAT.helmet(I,'#FFD04A',{st:'#FF9A3E'}),dogcorgi:I=>CF.dogcorgi.hat(I),doghusky:I=>HAT.helmet(I,'#FFD04A',{st:'#A86AE0'}),dogdach:I=>HAT.cap(I,'#5AAEEA'),dogfu:I=>HAT.cap(I,'#3F5FB0'),dogpoodle:I=>P('M33 20L36 5.6Q50 1.6 64 5.6L67 20Q50 15 33 20Z',g2(I,'#FFFFFF','#E3E8F4'),' stroke="#C9D2E8" stroke-width=".7"')+P(heart(50,11.6,4),'#FF8FB0')};
 K.DOGHAT=DOGHAT;
 Object.keys(K.HK).forEach(k=>{if(!(k in AN0)||['elephant','hen','sheep','penguin','pigeon','monkey','sloth','polarbear'].includes(k))return;def(k,()=>K.headIn(k,DOGHAT[k]?{hat:DOGHAT[k]}:{}))});
 ['shiba','corgi','poodle','dach','husky','fu'].forEach(x=>{if('pup'+x in AN0)def('pup'+x,()=>K.headIn('dog'+x))});
 def('elephant',()=>K.inner('elephantP','stand'));
 [['bird','stand'],['snowman','stand'],['star','stand'],['bee','stand'],['penguin','stand'],['dino','stand'],['hen','stand',{plain:1}],['sheep','stand',{plain:1}],['pigeon','stand'],['polarbear','stand'],['turtle','stand',{plain:1}]].forEach(([k,p,q])=>{if(k in AN0)def(k,()=>K.inner(k,p,q))});
 // 海裡的、蝴蝶：跟故事裡游泳的是同一張
 const SV=s=>{const m=/^<svg[^>]*>([\s\S]*)<\/svg>$/.exec(String(s||'').trim());return m?m[1]:''};
 ['fish','octopus','crab','butterfly'].forEach(k=>{if(k in AN0&&G.SEA33)def(k,()=>SV(G.SEA33.draw(k)))});if('salmon' in AN0)def('salmon',()=>one(I=>K.FISH.salmon(I)))}}catch(e){console.log('cast5 AN',e)}
CF.elephantP={h:'elephantA',c:'#BECBEC',c2:'#7F90C4',belly:'#EAF0FC',paw:'#D3DDF4',foot:'#93A3D4',tail:'ele',fur:0,hs:.6,hy:33.6};
/* ---------- 4. 第 12～21 章的故事角色（biped／standing）、量身高題的全身 ---------- */
const ARM={down:[[28.4,75.6],[71.6,75.6]],wave:[[28.4,75.6],[76,45]],hold:[[43.4,72],[56.6,72]],side:[[28.4,75.6],[73,70]],up:[[22,41],[78,41]],sideL:[[27,70],[71.6,75.6]],stop:[[28.4,75.6],[75.4,49]]},PMAP={down:'stand',wave:'wave',hold:'hold',side:'side',up:'up',sideL:'side',stop:'stop'};
const col=(s,re)=>{const m=re.exec(s);return m?m[1]:''};
// 舊的衣服字串 → 新的衣服
function dress(s,q){s=String(s||'');if(!s)return q;let m;
 if(s.includes('M37 57 Q31 70 34 84 Q42 87'))q.fitF=I=>FIT.coat(I,'#FFFFFF',{in:'#A8DCF2'});
 else if(s.includes('C8FF4A')){const c=col(s,/82 Q69 70 63 57 L56 55 L50 66 L44 55Z" fill="(#[0-9A-F]{6})"/i)||'#3E62B0';q.fitF=I=>FIT.jacket(I,c,{band:1,badge:1})}
 else if(s.includes('L50 63 L44 55Z" fill="#3E8FD8"')){q.fitF=I=>FIT.jacket(I,'#4A9AE0',{});q.nkF=I=>bow(I,'#FF7FA0',50,57.6,.8)}
 else if((m=/M38 66 Q35 74 35 81[^"]*" fill="(#[0-9A-F]{6})"/i.exec(s))){const c=m[1];q.fitF=I=>FIT.overall(I,c)}
 else if((m=/M41 60 H59 V82[^"]*" fill="(#[0-9A-F]{6})"/i.exec(s))){const c=m[1];q.fitF=I=>FIT.apron(I,c==='#FFFFFF'?'#F3EEF8':c,{heart:c==='#FFFFFF'?'#FF8FB0':'#FFFFFF'})}
 else if(s.includes('M46.5 63 H53.5'))q.fitF=FIT.tang;
 else if((m=/M37 57 Q31 70 34 80[^"]*" fill="(#[0-9A-F]{6})"/i.exec(s))){const c=m[1];q.fitF=I=>FIT.tee(I,c,{star:'#FFFFFF'})}
 else if(s.includes('fill="#5CBF7A"/>'))q.fitF=I=>FIT.vest(I,'#5CBF7A');
 if((m=/M38 56 Q50 63 62 56[^"]*" fill="(#[0-9A-F]{6})"/i.exec(s)))q.scarf=m[1];
 if((m=/M50 58 L43 54 V62Z[^"]*" fill="(#[0-9A-F]{6})"/i.exec(s))){const c=m[1];q.nkF=I=>bow(I,c,50,57.4,.86)}
 return q}
K.biped=(k,o={})=>{const p=o.pose||'down',q=dress(o.outfit,{calm:1,nomo:1,plain:k==='owl'||k==='elephant'?1:0});if(k==='elephant')k='elephantP';if(o.prop||o.front||p!=='down')q.hands=o.hands||ARM[p]||ARM.down;q.grip=o.prop?{hold:3,side:2,wave:2,stop:0,sideL:1,up:3}[p]||0:0;q.prop=o.prop||'';q.front=o.front||'';q.closed=o.closed;q.happy=o.happy;
 const m=/<rect x="31" y="58" width="38" height="24"[^>]*fill="(#[0-9A-F]{6})"/i.exec(o.back||'');if(m)q.bag=m[1];else if(o.back&&!/M40 56 Q30 74/.test(o.back)===false)q.backF=o.back;
 if(o.hatF)q.hatF=o.hatF;else if(o.hat)q.hatS=`<g transform="translate(50 19) scale(.84) translate(-50 -14)">${o.hat}</g>`;
 return K.inner(k,PMAP[p]||'stand',q)};
K.standing=(k,o={})=>{const q={plain:1,calm:1,nomo:1,front:o.front||'',hatF:o.hatF};if(!o.hatF&&o.hat)q.hatS=`<g transform="translate(50 19) scale(.84) translate(-50 -14)">${o.hat}</g>`;return K.inner(k,'stand',q)};
const PR=G.PR1221,CH=G.CH1221,W12=s=>`<svg viewBox="0 0 100 100" class="fb1221 c5" aria-hidden="true" overflow="visible">${s}</svg>`;
if(PR&&CH){const at=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${s}</g>`;const N={
 blackbear:()=>K.biped('blackbear',{pose:'wave',hatF:I=>HAT.cap(I,'#4668BE'),prop:PR.flag(76.6,21,'#FF6F8E')}),
 bird:()=>K.inner('bird','stand')+one(I=>`<g transform="translate(50 26) rotate(4) scale(.62) translate(-50 -24)">${HAT.cap(I,'#4E78D0')}</g>`)+PR.passport(80,80,-14),
 bunny14:()=>K.biped('bunny',{pose:'side',prop:at(72,66,1.45,PR.bouquet(72,66))}),
 deer:()=>K.biped('deer',{pose:'stop',back:PR.backpack('#7FC8FF'),front:at(42,66,1.1,PR.shield(42,66))}),
 owl:()=>K.inner('owl','hold',{plain:1,hands:[[36,75],[64,75]],hatF:HAT.grad,glasses:1,front:at(50,76,1.12,PR.book(50,76,'#5FB4F4'))}),
 owlTime:()=>K.inner('owl','stand',{plain:1,front:at(76,74,1.2,PR.hourglass(76,74))}),
 dino16:()=>K.biped('dino',{pose:'hold',hands:[[38.4,72.6],[62,71]],prop:PR.letter(50,69,-5,'#FFFFFF','#FF6F8E',26)}),
 hen:()=>K.inner('hen','stand',{plain:1,front:PR.eggBasket(24,86)}),
 cow:()=>K.biped('cow',{pose:'side',outfit:PR.overalls('#5FA8E0'),prop:PR.milk(76,71),hatF:I=>`<g transform="translate(0 -6.4)">${HAT.straw(I,'#F7DF8E',{band:'#FF6F8E'})}</g>`}),
 sheep:()=>K.inner('sheep','stand',{plain:1,front:PR.yarn(80,80,8,'#FF9AB8')+PR.needles(82,76)}),
 bunny19:()=>K.biped('bunny',{pose:'side',outfit:PR.tangJacket,prop:PR.lantern(75,78,1)}),
 bear19:()=>K.biped('bear',{pose:'hold',hands:[[35.4,72],[64.6,72]],outfit:PR.scarf('#E8403A'),prop:at(50,72,1.3,PR.mooncake(50,72))}),
 bear20:()=>K.biped('bear',{pose:'wave',outfit:PR.jersey('#FF7A6A'),front:PR.whistle(44,64),hatF:I=>HAT.band(I,'#FF5A6E')}),
 mouse21:()=>K.biped('mouse',{pose:'side',outfit:PR.scarf('#FF9AB8'),prop:PR.tote(75,76)}),
 dino20:()=>K.inner('dino','stand',{front:PR.medal(50,62)+PR.ball(82,86,8)})};
 Object.keys(N).forEach(k=>{const f0=CH[k];if(typeof f0==='function')CH[k]=()=>{try{return W12(N[k]())}catch(e){console.log('cast5 ch',k,e);return f0()}}})}
{const _f=G.fullBody;if(typeof _f==='function'){const f=function(k,o){if(k==='dog'||k==='pig'||!CF[k]&&k!=='elephant')return _f.apply(this,arguments);try{if(typeof o==='string')o={pose:o};o=o||{};if(k==='owl'){const L=o.letter;return W12(K.inner('owl',!L&&o.pose!=='down'&&!o.prop&&!o.front?'wave':'stand',{plain:1,calm:1,nomo:1,glasses:0,front:(o.front||'').replace(/<g fill="none" stroke="#5A4A7A"[\s\S]*?<\/g>/,'')+(o.prop||'')+(L?PR.letter(L[0],L[1]+2,L[2]||-10,'#FFFFFF','#FF6F8E',L[3]||22):''),hatS:o.hat&&!/#5A4A7A/.test(o.hat)?`<g transform="translate(50 17) scale(.9) translate(-50 -11)">${o.hat}</g>`:'',glasses:/#5A4A7A/.test((o.hat||'')+(o.front||''))?1:0}))}
  const b=K.biped(k,Object.assign({pose:'wave'},o)),tall=o.pose==='down'&&o.prop==='';return W12(tall?`<g transform="translate(50 96.4) scale(1.03) translate(-50 -95.4)">${b}</g>`:b)}catch(e){console.log('cast5 fb',k,e);return _f.apply(this,arguments)}};G.fullBody=f;try{G.__c5fb=f;G.__ev&&G.__ev('try{fullBody=window.__c5fb}catch(e){}')}catch(e){}}}
/* ---------- 5. 媽媽、保育員阿森 ---------- */
{const M=G.B31MK;if(M){const m0=M.mom;M.mom=p=>{try{return `<svg viewBox="0 0 100 100" aria-hidden="true" class="b31mom c5">${SP.mom29(p||'stand',{happy:p==='happy'})}</svg>`}catch(e){return m0(p)}};M.momHead=K.momHead;M.keeper=p=>K.draw('keeper44',p||'stand');M.keeperHead=()=>K.draw('keeper44','stand').replace(/viewBox="[^"]*"/,'viewBox="20 0 60 60"')}
 const W=G.W29ART;if(W){W.momSVG=p=>G.B31MK?G.B31MK.mom(p):K.draw('mom29',p);W.momHead=K.momHead;W.keeperSVG=p=>K.draw('keeper44',p||'stand')}}
/* ---------- 6. 動物園（小小攝影師、第 44 章、貼紙） ---------- */
{const Z8=G.ZOO8,N8=G.ZOO5;if(Z8&&N8){const d0=Z8.draw,ZC={};let ZU=0;
 // 同一種動物、同一個樣子只算一次，每次拿的時候換掉漸層的名字
 Z8.draw=(k,p)=>{if(N8.has(k))try{const q=k+(p||'stand');let s=ZC[q];if(!s){s=N8.draw(k,p);const ids=[...new Set([...s.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]))];ids.forEach((id,i)=>{s=s.split(` id="${id}"`).join(` id="§${i}"`).split(`url(#${id})`).join(`url(#§${i})`)});ZC[q]=s}return s.replace(/§/g,'z8'+(++ZU).toString(36)+'_')}catch(e){console.log('zoo5',k,p,e)}return d0(k,p)};Z8.svg=(k,p,a='')=>`<svg viewBox="0 0 100 100" ${a} aria-hidden="true">${Z8.draw(k,p)}</svg>`;Z8.keeper=()=>K.inner('keeper44','stand')}}
/* ---------- 7. 小圖示（題目、字卡、清單）：動物跟角色同一套 ---------- */
{const I5=G.ICON5,Z5=G.ZOO5,X=G.__ev?G.__ev('ICONART'):null;if(I5&&Z5&&X){const SV=s=>{const m=/<svg[^>]*>([\s\S]*)<\/svg>\s*$/.exec(String(s||'').trim());return m?m[1]:''},SEA=G.SEA33,pet=k=>{const s=X['pet:'+k];if(!s)return null;const vb=(/viewBox="([^"]+)"/.exec(s)||[])[1]||'0 0 100 100';return [SV(s),vb]};
 const c=(k,p,q)=>()=>[K.inner(k,p||'stand',Object.assign({plain:1,calm:1,nomo:1},q||{})),'5 3 90 95'],z=(k,p)=>()=>[Z5.draw(k,p||'stand'),'0 2 100 96'],l=k=>()=>[I5.inner(k),'0 0 100 100'],sea=k=>()=>[SV(SEA.draw(k)),'0 0 100 100'],an=k=>()=>[SV(G.__ev('animal')(k)),'5 3 90 95'];
 const gold=s=>s.replace(/#C4F0FF/g,'#FFE0A8').replace(/#5FBDF2/g,'#FF9E4E').replace(/#2E86D8/g,'#E0621E').replace(/#FFD56A/g,'#FFEFC0').replace(/#FF9A5C/g,'#FFC070').replace(/#CFEFFF/g,'#FFF0D6').replace(/#2566A8/g,'#A8481A');
 const M={'🐿️':c('squirrel'),'🐿':c('squirrel'),'🐰':c('bunny'),'🐇':c('bunny','wave'),'🦔':c('hedgehog'),'🦆':c('duck'),'🐸':c('frog'),'🐱':()=>pet('kitty'),'🐈':c('kitten'),'🐶':()=>pet('puppy'),'🐕':()=>[K.bodyFit('dog','stand',{fitF:()=>({}),calm:1,nomo:1}),'5 3 90 95'],'🐷':()=>pet('piggy'),'🐖':()=>[K.bodyFit('pig','stand',{fitF:()=>({}),calm:1,nomo:1}),'5 3 90 95'],
  '🦋':sea('butterfly'),'🐙':sea('octopus'),'🦀':sea('crab'),'🐟':sea('fish'),'🐠':()=>[gold(SV(SEA.draw('fish'))),'0 0 100 100'],'🐳':sea('whale'),'🐋':sea('whale'),'🐌':()=>[SV(SEA.extra.snail()),'0 0 100 100'],'🐬':()=>pet('dolphin'),'🐦':()=>pet('bluebird'),'🐧':c('penguin'),'🐻':c('bear'),'🐭':c('mouse'),'🐀':c('ratZ'),'🐹':an('hamster31'),
  '🐮':c('cow'),'🐄':l('cowside'),'🐔':c('hen'),'🐓':c('roosterZ'),'🐥':c('chickZ'),'🐤':c('chickZ','wave'),'🐣':l('hatch'),'🐼':c('pandaZ','sit'),'🦊':c('foxZ'),'🦁':c('lion'),'🐯':c('tigerZ'),'🐅':c('tigerZ'),'🐵':c('monkey'),'🐒':c('monkey','wave'),'🐘':c('elephantP'),'🦒':z('giraffe'),'🐢':z('turtle'),'🐑':c('sheep'),'🐏':c('ramZ'),'🐴':c('horseZ'),'🐎':l('horse'),
  '🐝':()=>[K.inner('bee','stand'),'2 0 96 98'],'🐞':()=>[K.inner('ladybug','stand'),'4 2 92 96'],'🦖':l('trex'),'🦓':z('zebra'),'🐫':()=>[K.inner('camel54','stand',{plain:1}),'0 2 100 96'],'🦩':z('flamingo'),'🦛':z('hippo'),'🦘':z('kangaroo'),'🐛':l('caterpillar'),'🐜':l('ant'),'🕷️':l('spider'),'🐍':l('snake'),'🦎':l('cham'),'🐊':z('crocodile'),'🦇':l('bat'),'🐻‍❄️':c('polarbear'),'🦅':c('eagleZ','up'),'🕊️':l('dove'),'🦐':l('shrimp'),'🐉':l('dragon'),'🦟':l('mosquito'),
  '🦢':()=>{const s=G.PET5.svg('swan');return [SV(s),(/viewBox="([^"]+)"/.exec(s)||[])[1]||'0 0 100 100']},
  '⛄':()=>[K.inner('snowman','stand'),'2 0 96 98'],'☃️':()=>[K.inner('snowman','stand'),'2 0 96 98'],'🧸':()=>pet('teddy'),
  'i:tadpole':l('tadpole'),'i:gull':l('gull'),'i:s31piggy':()=>[K.inner('dongdong','stand'),'0 4 100 94'],'i:s31piggy5':l('piggy5'),'i:s51camel':()=>[K.inner('camel54','stand',{plain:1}),'0 2 100 96'],'i:s51fennec':c('fennecZ'),'i:s51lizard':l('lizard'),'i:s51zebra':z('zebra'),'i:s51lion':c('lion'),'i:s51giraffe':z('giraffe'),'i:s51elephant':c('elephantP'),'i:s51penguin':c('penguin'),'i:s51monkey':c('monkey'),'i:s51frog':c('frog'),'i:s51toucan':l('toucan'),'i:s51fox':c('foxW'),'i:b31_bear':c('bear','wave'),'i:s46f25teddy':()=>pet('teddy'),'i:zm22cham':l('frame')};
 // 人物（職業、家人、小朋友、動作）：hero/ppl5.js
 const P5=G.PPL5;if(P5){const V='\uFE0F',ad=(k,t)=>{[k,k+V,k.replace(/\uFE0F$/,'')].forEach(q=>{if(q===k||q in X)M[q]=()=>[P5.inner(t||k),'0 0 100 100']})};P5.keys.forEach(k=>ad(k));Object.keys(P5.AL).forEach(k=>ad(k,P5.AL[k]))}
 // 物品（食物、衣服、車子、家具、天氣…）：hero/obj5.js
 const P6=G.PROP5;if(P6&&!G.O6off)Object.keys(P6.G).forEach(k=>{if(k.indexOf('i:')===0&&k in X)M[k]=()=>[P6.inner(k),'0 0 64 64']});
 const O5=G.OBJ5;if(O5&&!G.O5off){const V='\uFE0F';Object.keys(O5.G).forEach(k=>[k,k+V,k.replace(/\uFE0F$/,'')].forEach(q=>{if(q===k||q in X)M[q]=()=>[O5.inner(k),'0 0 64 64']}))}
 let UI=0;const CC={},GEN={};Object.keys(M).forEach(k=>{if(!(k in X))return;const d=Object.getOwnPropertyDescriptor(X,k);if(d&&d.configurable===false)return;const old=d&&d.get?d.get.call(X):X[k];
  const make=()=>{let r=null;try{r=M[k]()}catch(e){console.log('icon5',k,e)}if(!r||!r[0]||r[0].length<60)return old;let h=r[0].replace(/\sdata-an="[^"]*"/g,'');const ids=[...new Set([...h.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]))];ids.forEach((id,i)=>{h=h.split(` id="${id}"`).join(` id="§${i}"`).split(`url(#${id})`).join(`url(#§${i})`)});const v=r[1].split(' ').map(Number),q=64/Math.max(v[2],v[3]);if(r[1]!=='0 0 64 64')h=`<g transform="translate(${((64-v[2]*q)/2).toFixed(2)} ${((64-v[3]*q)/2).toFixed(2)}) scale(${q.toFixed(4)}) translate(${-v[0]} ${-v[1]})">${h}</g>`;return `<svg viewBox="0 0 64 64" aria-hidden="true">${h}</svg>`};   // 一律 64×64：有些地方會把小圖拆開放進 64×64 的框
  GEN[k]=()=>{const s=CC[k]||(CC[k]=make());return s===old?old:s.replace(/§/g,'i5'+(++UI).toString(36)+'_')};Object.defineProperty(X,k,{configurable:true,enumerable:true,get:GEN[k],set(){}})});   // 後面才裝的舊圖示不會蓋掉新的
 // 第九季題目的小物件（64×64）：動物也換
 const O51=G.OBJ51;if(O51)Object.keys(M).filter(k=>/^i:s51/.test(k)).forEach(k=>{const n=k.slice(5);const d=Object.getOwnPropertyDescriptor(O51,n);if(!d||d.configurable===false)return;Object.defineProperty(O51,n,{enumerable:true,configurable:true,get(){const m=/^<svg viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>$/.exec(String(GEN[k]?GEN[k]():''));if(!m)return d.get?d.get.call(O51):d.value;const v=m[1].split(' ').map(Number),q=64/Math.max(v[2],v[3]);return `<g transform="translate(${((64-v[2]*q)/2).toFixed(2)} ${((64-v[3]*q)/2).toFixed(2)}) scale(${q.toFixed(4)}) translate(${-v[0]} ${-v[1]})">${m[2]}</g>`}})});
 // 第 26～50 章題目的小圖也有直接拿「內容」去畫的（小小廚師的食材、場景裡的滅火器、泳圈…）：一起換
 [['s31','OBJ31'],['s36','OBJ36'],['s41','OBJ41'],['s46','OBJ46']].forEach(([p,nm])=>{const T=G[nm];if(!T||!P6||G.O6off)return;Object.keys(M).filter(k=>k.indexOf('i:'+p)===0&&P6.G[k]).forEach(k=>{const n=k.slice(2+p.length),d=Object.getOwnPropertyDescriptor(T,n);if(!d||d.configurable===false||typeof (d.get?d.get.call(T):d.value)!=='string')return;Object.defineProperty(T,n,{configurable:true,enumerable:true,get:()=>P6.inner(k)})})});
 G.__ICON5map=Object.keys(M)}}
K.wired=1;
})()}catch(e){console.log('cast5w',e)}
// 衣服、飾品的新畫風（hero/wear5b～wear5w）：這時候各季的衣服都裝好了，最後才接
try{if(window.W5&&W5.wire)W5.wire()}catch(e){console.log('w5 wire',e)}
try{if(window.TOY5)TOY5.wire()}catch(e){console.log('toy5 wire',e)}
try{if(window.LIV5)LIV5.wire()}catch(e){console.log('liv5 wire',e)}
try{if(window.BOARD5)BOARD5.wire()}catch(e){console.log('board5 wire',e)}
try{if(window.MINI5)MINI5.wire()}catch(e){console.log('mini5 wire',e)}
try{if(window.PROP5)PROP5.wire()}catch(e){console.log('prop5 wire',e)}
try{if(window.PEN5)PEN5.wire()}catch(e){console.log('pen5 wire',e)}
try{if(window.COLOR5)COLOR5.wire()}catch(e){console.log('color5 wire',e)}
try{if(window.CERT5)CERT5.wire()}catch(e){console.log('cert5 wire',e)}
try{if(window.ROOM5)ROOM5.wire()}catch(e){console.log('room5 wire',e)}
}).toString()+')()')})();
