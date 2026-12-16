/* ================= 3.1 小客人第 61～65 章＋故事事件（n31f_guests.js）—— 2026-12-15 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 做法照 n30f_guests.js（第十季）。圖來自 n31e 的 ART31／G31ART／COL31／CR31（圓潤全身，不是 fullBody）。
 * 第一段（純美術）：客人全身 G25BODY、明信片 G25PC[61～65]、禮物圖 G25ART、浴缸版 G25TUB、塗色頁 col31_63。
 * 第二段（接進遊戲）：G25.ITEMS 加 5 樣、__v25data.ch[61～65]（直接設定，A31 的退路只在沒資料時放）、AN 登記、手作沙鈴、小獅子海綿、
 *   房間小鈴鐺串點了叮鈴響、故事事件（第 3、6、9 關後＋結局；第 65 章結局頁放在季完結前）。
 * 台詞：lines/G31_v.tsv（客人）、G31_st.tsv（故事）、H31_home.tsv（我的家）；沒錄音只出字幕。 */
(function(G){try{
const A=()=>G.ART31||null;
const KEYS={alpaca61:'alpaca61',raccoon62:'raccoon62',zebra63:'zebra63',fox64:'fox64',owl65:'owl_teacher'};
G.G25BODY=G.G25BODY||{};
Object.keys(KEYS).forEach(k=>{G.G25BODY[k]=pose=>{const a=A();const s=a?a.friend(KEYS[k],pose==='wave'?'wave':(k==='owl65'?'conduct':'stand')):'';return s?s.replace('class="a31xfr','class="g25body g25'+k+' a31xfr'):''}});
G.__g31bodyKeys=Object.keys(KEYS);
const inner=s=>String(s||'').replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const PCBG={61:'music61',62:'rehearsal62',63:'garden63',64:'theater64',65:'stage65'};
const PCK={61:'alpaca61',62:'raccoon62',63:'zebra63',64:'fox64',65:'owl_teacher'};
const PCPROP={61:'drum',62:'maracas',63:'palette',64:'lionmask',65:'poster'};
G.G25PC=G.G25PC||{};
Object.keys(PCBG).forEach(ch=>{G.G25PC[ch]=function(){const a=A();let bg='';try{const f=G.BG61&&G.BG61[PCBG[ch]];if(f)bg=f(800,400)}catch(e){}
 if(!bg)bg=`<rect width="800" height="400" fill="#FFF2E6"/><rect y="280" width="800" height="120" fill="#F2D2A0"/>`;
 let fr='',pr='';try{fr=inner(a.friend(PCK[ch],ch==65?'conduct':'wave'))}catch(e){}try{pr=inner(a.item(PCPROP[ch]))}catch(e){}
 return `<svg viewBox="0 0 800 400" class="g25pc" aria-hidden="true">${bg}<rect width="800" height="400" fill="#FFFFFF" opacity=".16"/>`+
  (pr?`<g transform="translate(560 40)"><circle cx="90" cy="80" r="84" fill="#FFFFFF" opacity=".9"/><svg x="20" y="10" width="140" height="140" viewBox="0 0 100 100">${pr}</svg></g>`:'')+
  (fr?`<svg x="40" y="150" width="240" height="240" viewBox="0 0 100 100" overflow="visible">${fr}</svg>`:'')+`</svg>`}});
G.G25ART=G.G25ART||{};G.G25TUB=G.G25TUB||{};
['rm31_bells','cr31_shaker','col31_63','bt31_sponge','rm31_poster'].forEach(id=>{G.G25ART[id]=size=>{try{let s=G.G31ART[id]();if(size)s=s.replace('<svg ',`<svg width="${size}" height="${size}" `);return s}catch(e){return ''}}});
G.G25TUB.bt31_sponge=(x,y,s)=>{try{return `<g class="g25tub" transform="translate(${x} ${y}) scale(${s}) translate(-32 -40)">${inner(G.G31ART.bt31_sponge())}</g>`}catch(e){return ''}};
try{const C25=G.COL25;if(C25&&Array.isArray(C25.PICS)&&G.COL31&&!C25.PICS.some(Q=>Q.id==='col31_63'))C25.PICS.push(G.COL31.P);if(C25&&C25.DEMO&&G.COL31)C25.DEMO.col31_63=G.COL31.DEMO}catch(e){console.log('n31f col',e)}
}catch(e){try{console.log('n31f art',e)}catch(_){}}})(typeof window!=='undefined'?window:globalThis);

(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const G=window;
const has=id=>{try{return !!(window.G25&&G25.has(id))}catch(e){return false}};
const sv2=()=>{try{save2()}catch(e){}};
const LITE=()=>{try{return document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* ---------- 1. 禮物登記 ---------- */
const ADD=[['rm31_bells','room',61,'小鈴鐺串'],['cr31_shaker','craft',62,'手作沙鈴'],['col31_63','color',63,'院子裡的粉筆畫塗色頁'],['bt31_sponge','bath',64,'小獅子洗澡海綿'],['rm31_poster','room',65,'藝術節海報']];
try{const GG=window.G25;if(GG&&Array.isArray(GG.ITEMS)){const PUT=GG.PUT||{};ADD.forEach(([id,kind,ch,name])=>{if(!GG.ITEMS.some(x=>x.id===id))GG.ITEMS.push({id,kind,ch,name,line:PUT[kind]||''})})}}catch(e){console.log('n31f items',e)}
/* ---------- 2. 小客人資料（content31 v2 第三節；文字照抄） ---------- */
const giveLine=(kind,name)=>kind==='color'?'送你一張新的塗色頁！':kind==='craft'?`這是給你家的${name}材料包！`:kind==='bath'?`這是給你家浴室的${name}！`:`這是給你家的${name}！`;
const VD={
 61:['alpaca61','小羊駝姊姊蹦蹦',['那天你把樂器輕輕拿、輕輕放，大家都好喜歡你！','我學會打小鼓了，咚咚咚，好好聽！'],'我想把你的回信貼在我的小鼓上，塗一塗、貼一貼吧！','music61'],
 62:['raccoon62','小浣熊收收',['你數拍子數得好準，連休息的那一拍都沒有忘記！','我做了一對沙鈴，搖起來沙沙沙！'],'我想把你的回信放進我的樂器盒，塗一塗、貼一貼吧！','rehearsal62'],
 63:['zebra63','小斑馬條條',['謝謝你提醒我：拿剪刀的時候，尖尖的那一頭朝下；遞給別人的時候，先把剪刀合起來，圈圈那一邊給別人！','我身上的條紋，被大家畫成好多漂亮的線條了！'],'我想把你的回信貼在畫架上，塗一塗、貼一貼吧！','garden63'],
 64:['fox64','小狐狸毛毛',['那天我上台好緊張，謝謝你陪我慢慢吸氣、慢慢吐氣。','我演的小獅子，大家都拍手了！'],'我想把你的回信放在後台的化妝桌上，塗一塗、貼一貼吧！','theater64'],
 65:['owl65','貓頭鷹老師博博',['藝術節那天，你跳得好開心，謝幕時還記得鞠躬說謝謝！','下一次的藝術節，老師還要再看你表演！'],'我想把你的回信貼在大舞台的旁邊，塗一塗、貼一貼吧！','stage65']};
try{const D=window.__v25data&&typeof window.__v25data==='object'?window.__v25data:(window.__v25data={ver:1,ch:{},items:{},ids:{}});['ch','items','ids'].forEach(k=>{if(!D[k]||typeof D[k]!=='object')D[k]={}});
 ADD.forEach(([gift,kind,ch,gname])=>{const [who,name,card,reply,bg]=VD[ch];const c=String(ch);
  D.ch[ch]={who,name,come:`${name}來找你玩了！`,card,pic:{bg},gift,give:[giveLine(kind,gname)],reply};
  D.ids[ch]={come:`G31_c${c}`,card:[`G31_k${c}a`,`G31_k${c}b`],give:[`G31_g${c}`],reply:`G31_r${c}`};D.items[gift]={name:gname}})}catch(e){console.log('n31f vdata',e)}
/* ---------- 3. AN：五位角色（animal() 用） ---------- */
const AK={alpaca61:'alpaca61',raccoon62:'raccoon62',zebra63:'zebra63',fox64:'fox64',owl65:'owl_teacher',owl_teacher:'owl_teacher'};
try{if(typeof AN==='object')Object.keys(AK).forEach(k=>{if(Object.prototype.hasOwnProperty.call(AN,k))return;
 Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){try{return window.ART31?ART31.friendIn(AK[k],'happy'):''}catch(e){return ''}}})})}catch(e){console.log('n31f AN',e)}
/* ---------- 4. 我的家：手作沙鈴、小獅子海綿、小鈴鐺串 ---------- */
const T={n_shaker31:'手作沙鈴！',d_shaker31:'小瓶子裝進豆子，蓋子請大人封好，貼上貼紙，搖一搖沙沙沙！',r_shaker31:'這是我做的沙鈴！',
 bt_sponge:'小獅子海綿，搓一搓，好多泡泡！',bt_new_sponge:'浴缸裡多了小獅子洗澡海綿！洗澡的時候點點看！',cr_new:'手作小工坊有新的作品可以做了！',bells:'叮鈴叮鈴！'};
const say31=(...ks)=>{try{const a=[];ks.filter(Boolean).forEach((k,i)=>{if(i)a.push({pause:300});a.push(T[k]||k)});if(!a.length)return;try{hush()}catch(e){}return say(a)}catch(e){}};
const AR=window.CR31;
function crInstall(){try{const H=window.__H23&&__H23.art;if(!H||!H.CR||!AR)return false;
 Object.keys(AR.NEWCR).forEach(k=>{if(!H.CR[k])H.CR[k]=AR.NEWCR[k];if(H.SAMPLE&&!H.SAMPLE[k])H.SAMPLE[k]=AR.NEWSAMPLE[k]});
 const O=window.__H23ORD;if(Array.isArray(O))Object.keys(AR.NEWCR).forEach(k=>{if(!O.includes(k))O.push(k)});
 const TT=window.__H23T;if(TT&&typeof TT==='object')['n_shaker31','d_shaker31','r_shaker31'].forEach(k=>{if(!TT[k])TT[k]=T[k]});
 return Array.isArray(O)}catch(e){console.log('h31 cr',e);return false}}
crInstall();setTimeout(crInstall,0);
function showCraft(id){try{if(id!=='cr31_shaker'||!has(id)||typeof SCREENS.craft23!=='function')return false;crInstall();
 try{V2.cr23last='shaker31';sv2()}catch(e){}try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
 S.from='park';go('craft23');setTimeout(()=>{if(S.screen!=='craft23')return;const b=document.querySelector('.cr23opt[data-k="shaker31"]');if(b){try{b.scrollIntoView({block:'center'})}catch(_){}b.classList.add('g22newc')}say31('cr_new','n_shaker31')},1400);return true}catch(e){console.log('h31 craft',e);return false}}
const BT31=[['bt31_sponge',352,248,.6]];
const _tub=window.__H25tub;
window.__H25tub=function(o,u,GEO,fm){let d='';try{d=typeof _tub==='function'?(_tub.apply(this,arguments)||''):''}catch(e){console.log('h31 tub0',e)}
 try{if(o&&o.floats)BT31.forEach(([id,x,y,s])=>{if(!has(id))return;let g='';try{g=String(G25TUB[id](x,y-13*s,s)||'')}catch(_){}if(g)d+=`<g class="bt24duck h31tb" data-k="${id}">${g}</g>`})}catch(e){console.log('h31 tub',e)}return d};
// 小鈴鐺串（房間擺飾架上）點了叮鈴響（合成音效）
function ding(){try{const C=window.__ac31||(window.__ac31=new (window.AudioContext||window.webkitAudioContext)());[0,.12,.24].forEach((t,i)=>{const o=C.createOscillator(),g=C.createGain();o.type='sine';o.frequency.value=[1568,1976,2349][i];g.gain.setValueAtTime(.0001,C.currentTime+t);g.gain.exponentialRampToValueAtTime(.18,C.currentTime+t+.01);g.gain.exponentialRampToValueAtTime(.0001,C.currentTime+t+.6);o.connect(g);g.connect(C.destination);o.start(C.currentTime+t);o.stop(C.currentTime+t+.7)})}catch(e){}}
document.addEventListener('pointerdown',e=>{try{const t=e.target;if(!t||!t.closest)return;const g=t.closest('.h31tb');
 if(g){if(!LITE()){g.classList.remove('h31sq');void g.getBBox();g.classList.add('h31sq');setTimeout(()=>g.classList.remove('h31sq'),1100)}try{hush()}catch(_){}say([T.bt_sponge]);return}
 const b=t.closest('[data-id="rm31_bells"],[data-k="rm31_bells"]');if(b){ding()}}catch(_){}},true);
function showBath(id){try{if(id!=='bt31_sponge'||!has(id)||typeof SCREENS.bath24!=='function')return false;
 try{const o=V2.bath24&&typeof V2.bath24==='object'?V2.bath24:(V2.bath24={});o.last='bath';sv2()}catch(e){}try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
 S.from='park';go('bath24');setTimeout(()=>{if(S.screen==='bath24')say31('bt_new_sponge')},1200);return true}catch(e){console.log('h31 bath',e);return false}}
try{const SEE=window.G25SEE=window.G25SEE||{};const _b=SEE.bath,_c=SEE.craft;
 SEE.bath=function(id){if(/^bt31_/.test(id))return showBath(id);return _b?_b.apply(this,arguments):false};
 SEE.craft=function(id){if(/^cr31_/.test(id))return showCraft(id);return _c?_c.apply(this,arguments):false}}catch(e){}
try{const HS=window.H25&&H25.show;if(HS)H25.show=function(id){id=String(id||'');if(/^bt31_/.test(id))return showBath(id);if(/^cr31_/.test(id))return showCraft(id);return HS.apply(this,arguments)}}catch(e){}
/* ---------- 5. 故事事件（content31 v2 第四節；第 3、6、9 關後＋結局；章是 0 起算） ---------- */
const NEW31={   // 12/15 晚重寫：接在開場故事後面往下走（第 3、6、9 關後是小事件，最後一段照舊收在結局）
 60:['蹦蹦把小鼓借給主角試一試。咚！好大聲，大家都嚇了一跳，又一起笑了。','〈伴〉拿起小提琴，拉出「嘰——」的聲音。蹦蹦說：「第一次都這樣，慢慢拉，就會越來越好聽！」','四個小樂隊第一次一起演奏，有的快、有的慢，可是每個人都笑得好開心。','蹦蹦說：「吹的樂器不跟別人共用，敲的樂器輕輕敲，樂器才不會壞掉喔！」'],
 61:['收收遞給主角一個沙鈴：「你搖沙沙，我拍咚咚，我們一起來！」','大家越拍越快，收收舉起尾巴：「停一下！我們慢慢來，一、二，一、二。」','收收拍拍自己的肚子，「咚」的一聲，大家都笑了：原來肚子也會打鼓！','咚、咚、拍！大家的拍子終於拍在一起了，收收開心地搖搖尾巴。'],
 62:['主角在大畫布上畫了一個圓圓的太陽，條條在旁邊畫了一棵大大的樹。','一不小心，畫布上滴了一滴藍色顏料。條條說：「沒關係，我們把它畫成一隻小鳥！」','〈伴〉和主角在佈景的角落，各畫了一顆小星星，這是兩個人的小記號。','條條用粉筆在院子地上畫了一個跳格子：「休息的時候，我們一起來跳！」'],
 63:['大家先排練一次。毛毛學小獅子「吼——」，聲音小小的，像小貓在打哈欠，大家都笑了。','〈伴〉戴上小貓的耳朵，主角拿著故事書，當說故事的人，準備上台囉！','演到一半，毛毛忘了下一句。主角小聲提醒他，毛毛接著演下去，演得好棒！','小戲演完了，台下的觀眾坐得好好的，一起拍拍手！'],
 64:['台下坐滿了老朋友。鴿子嚕嚕揮揮翅膀，樹懶慢慢，也慢慢地拍手：「加——油——！」','〈伴〉的蝴蝶結歪了，主角幫忙綁好；兩個人對著鏡子，一起笑了。','音樂響起，〈伴〉牽起主角的手，在大舞台上一起跳舞。','謝幕的時候，大家一起鞠躬說：「謝謝大家！」博博老師說：「你是星光小藝術家！」']};
const HERO=()=>{try{return window.HERO==='prince'?'王子':'公主'}catch(e){return '公主'}};
const NEWX={};const syncHero=()=>{const h=HERO(),p=h==='王子'?'公主':'王子';Object.keys(NEW31).forEach(c=>{NEWX[c]=NEW31[c].map(t=>t.replace(/〈伴〉/g,p).replace(/主角/g,h))})};syncHero();
window.ST31={NEW:NEW31,list:()=>NEWX};
const ENDCH31=[64];
const SPK31={'博博老師':'owl_teacher','貓頭鷹老師博博':'owl_teacher','蹦蹦':'alpaca61','小羊駝姊姊蹦蹦':'alpaca61','收收':'raccoon62','小斑馬條條':'zebra63','條條':'zebra63','毛毛':'fox64'};
const FR31={60:'alpaca61',61:'raccoon62',62:'zebra63',63:'fox64',64:'owl_teacher'};
const FRX31={'64:0':'owl_teacher','64:2':'','64:3':'owl_teacher'};
const SCN31={60:['music61','music61','concert61','bands61'],61:['rehearsal62','rest62','stomp62','stomp62'],62:['garden63','garden63','studio63','chalk63'],63:['theater64','backstage64','theater64','seats64'],64:['stage65','backstage64','stage65','bow65']};   // 每一頁照文字配場景（12/15 審查後對過）
const PROP31={60:['drum','bells','trumpet','drum'],61:['maracas','clap','clap','maracas'],62:['palette','palette','star','chalk'],63:['lionmask','script','script','bouquet'],64:['heart','ribbon','star','bouquet']};
function propSVG(c,j){try{const k=(PROP31[c]||[])[j];return k&&window.ART31?ART31.item(k):''}catch(e){return ''}}
function bodyOf(k){if(!k)return '';try{const A=window.ART31;if(A)return A.friend(k,k==='owl_teacher'?'conduct':'wave')}catch(e){}return ''}
function bgOf(c,j){try{const k=(SCN31[c]||[])[j];const f=k&&window.BG61&&BG61[k];return f?`<svg class="bg st31bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${f(800,450)}</svg>`:''}catch(e){return ''}}
function partner(){try{return window.HERO==='prince'?princess(Object.assign({},S.look,{dress:'dance31',head:'',prop:'',pet:''})):boySVG({dress:'b_dance31'})}catch(e){return ''}}
function scene31(c,j,P){const base=P?((P[1]&&P[1].scene)?P[1]:P.find(p=>p&&p.scene)):null;const sc=base&&base.scene?base.scene.cloneNode(true):null;if(!sc)return null;
 const a=sc.querySelector('.actors');if(!a)return sc;let h='';try{h=princess(S.look)}catch(e){}
 const fk=FRX31[c+':'+j]!=null?FRX31[c+':'+j]:FR31[c];let fb='';
 if(c===64&&j===2){const pt=partner();fb=pt?`<span class="bob st27fr">${pt}</span>`:''}else{const b=bodyOf(fk);fb=b?`<span class="bob st27fr">${b}</span>`:''}
 a.innerHTML=h+fb;sc.querySelectorAll(':scope>.st19comp,:scope>.st27prop').forEach(x=>x.remove());
 try{const bg=bgOf(c,j);if(bg){const old=sc.querySelector(':scope>svg.bg');const t=document.createElement('div');t.innerHTML=bg;const nb=t.firstElementChild;if(old){nb.setAttribute('class',old.getAttribute('class')||'bg');old.replaceWith(nb)}}}catch(e){}
 const ps=propSVG(c,j);if(ps){const p=document.createElement('span');p.className='st27prop';p.setAttribute('aria-hidden','true');p.innerHTML=ps;sc.appendChild(p)}return sc}
function fixPages(c,list,P){const TT=NEWX[c];if(!TT||!list)return list;list.forEach(p=>{if(!p||typeof p.t!=='string')return;const j=TT.indexOf(p.t);if(j<0||p.__s31)return;try{const s=scene31(c,j,P);if(s){p.scene=s;p.__s31=1}}catch(e){console.log('st31 scene',e)}});return list}
const PASS31E={c:-1};
function hook(){const ST26=window.ST26;if(!ST26||ST26.__s31)return false;ST26.__s31=1;syncHero();
 Object.assign(ST26.NEW||(ST26.NEW={}),NEWX);
 const _plan=ST26.plan,_list=ST26.list,_av=ST26.avatar;
 ST26.plan=function(r,P){syncHero();Object.assign(ST26.NEW,NEWX);const q=_plan?_plan.apply(this,arguments):r;try{if(q&&NEWX[q.c])(q.segs||[]).forEach(s=>fixPages(q.c,s.pages,P))}catch(e){console.log('st31 plan',e)}return q};
 ST26.list=function(mode,c,K,pl,P,arg){syncHero();Object.assign(ST26.NEW,NEWX);
  if(mode==='st31end'){const TT=NEWX[c];if(!TT)return null;const e={i:'st31',t:TT[3],say:[TT[3]],scene:null,scroll:null,names:null,part:'end31'};fixPages(c,[e],P);
   return {list:[e],endLabel:'看季完結',onEnd:()=>{PASS31E.c=c;go('chend')}}}
  const o=_list?_list.apply(this,arguments):null;try{if(o&&o.list&&NEWX[c])fixPages(c,o.list,P)}catch(e){console.log('st31 list',e)}return o};
 ST26.avatar=function(t){t=String(t||'');const m=/^([^，。！？：「」]{1,12}?)說：/.exec(t);const k=m&&SPK31[m[1]];
  if(k){try{if(typeof AN!=='undefined'&&Object.prototype.hasOwnProperty.call(AN,k))return {h:animal(k),n:m[1]}}catch(e){}}
  return _av?_av.apply(this,arguments):null};
 return true}
if(!hook())setTimeout(hook,0);
const ON=()=>{try{return !V2.st19off}catch(e){return true}};
setTimeout(()=>{try{const _show=show;show=function(name,arg){
 try{if(name==='chend'&&ENDCH31.includes(S.ch)&&ON()&&!S.pmode&&!(window.TH93&&TH93.TH&&TH93.TH.big)){if(PASS31E.c===S.ch){PASS31E.c=-1}else return _show.call(this,'story19',{mode:'st31end',c:S.ch})}}catch(e){console.log('st31 end',e)}
 return _show.apply(this,arguments)}}catch(e){console.log('st31 show',e)}},0);
const css=document.createElement('style');css.id='g31css';css.textContent=`.h31sq{animation:h31sq .5s ease-in-out 2;transform-box:fill-box;transform-origin:50% 100%}@keyframes h31sq{0%,100%{transform:rotate(0)}50%{transform:rotate(-8deg)}}
@media (prefers-reduced-motion:reduce){.h31sq{animation:none}}body.lite .h31sq{animation:none}
/* 故事頁文字框裡的提示（點點看發亮的朋友！）：iPhone 橫放字會貼在左邊 → 加內距、置中 */
.st19tip{box-sizing:border-box;padding:10px 18px;text-align:center;line-height:1.45}`;document.head.appendChild(css);
/* ---------- 第 33 章媽媽、第 44 章保育員阿森的帽子（B31 重畫；W29 的 ST26 包裝照舊，只換圖） ---------- */
try{const MK=window.B31MK,W=window.W29ART;if(MK&&W&&!W.__b31){W.__b31=1;
 W.keeperSVG0=W.keeperSVG;W.keeperSVG=p=>MK.kfix(W.keeperSVG0(p));W.momSVG0=W.momSVG;W.momSVG=p=>MK.mom(p);W.momHead0=W.momHead;W.momHead=()=>MK.momHead();
 if(window.G25BODY){G25BODY.keeper44=p=>W.keeperSVG(p);G25BODY.mom29=p=>MK.mom(p)}
 const swapMom=list=>{try{(list||[]).forEach(p=>{const sp=p&&p.scene&&p.scene.querySelector&&p.scene.querySelector('.w29momfr');if(sp&&!sp.dataset.b31){sp.dataset.b31=1;sp.innerHTML=MK.mom('talk').replace('viewBox="0 0 100 100"','viewBox="24 0 52 100"')}})}catch(e){}return list};
 let tr=0;const hk=()=>{const T=window.ST26;if(!T||!T.__w29){if(tr++<60)setTimeout(hk,80);return}if(T.__b31m)return;T.__b31m=1;
  const _p=T.plan,_l=T.list,_a=T.avatar;
  if(_p)T.plan=function(){const q=_p.apply(this,arguments);try{if(q&&q.c===32)(q.segs||[]).forEach(s=>swapMom(s.pages))}catch(e){}return q};
  if(_l)T.list=function(m,c){const o=_l.apply(this,arguments);try{if(o&&o.list&&c===32)swapMom(o.list)}catch(e){}return o};
  if(_a)T.avatar=function(t){const r=_a.apply(this,arguments);try{if(r&&r.n==='媽媽')r.h=MK.momHead();else if(/^保育員阿森/.test(String(t||''))&&r&&r.h&&/<svg/.test(r.h))r.h=MK.kfix(r.h)}catch(e){}return r}};
 setTimeout(hk,0)}}catch(e){console.log('b31 mom/keeper',e)}
}catch(e){console.log('n31f_guests',e)}}).toString()+')()')})();
