/* ================= 3.4 認識新朋友（n36a3_meet.js）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 破完第 2、3、4 章以後第一次進遊樂園：貓頭鷹老師在大門口介紹露比、米亞、里歐（舊玩家更新後一天一位；新玩家破到那一章就來）。說一句自我介紹、送一個可以戴的小禮物。
 *   不用按門鈴：第 47 章教「有人按門鈴，小朋友不自己開門」。點他們會輪流用英文、中文打招呼。
 * 存檔 V2.cast36={m:{ruby:'月/日'…}, d:今天日期}。要有 CAST36 才會出現。禮物：ITEMS 有 gog36（護目鏡）、gls36（圓眼鏡）、band36（髮帶）才送（B34）。
 * window.MEET36={met(id),need,open(id)}。台詞 lines/C36_cast.tsv。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(window.__c36off)return;
const T={owl:'貓頭鷹老師說：「今天有一位新朋友，想認識你。」',ruby:'嗨，我是露比！我最喜歡跑步。你慢慢來也沒關係，我陪你！',mia:'嗨，我是米亞！我最喜歡做東西。做壞了也沒關係，再試一次！',leo:'嗨，我是里歐。我喜歡看星星，也喜歡找小蟲。噓，你看！',gift:'送你一個小禮物，戴戴看！'};
const EN={ruby:"Hi! I'm Ruby.",mia:"Hi! I'm Mia.",leo:"Hi! I'm Leo."},NM={ruby:'露比',mia:'米亞',leo:'里歐'},NEED={ruby:2,mia:3,leo:4},GIFT={ruby:'band36',mia:'gog36',leo:'gls36'},ORD=['ruby','mia','leo'];
const day=()=>new Date(Date.now()+8*3600e3).toISOString().slice(0,10);const md=()=>{const d=new Date();return `${d.getMonth()+1}/${d.getDate()}`};
const st=()=>{let o=V2.cast36;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.cast36={m:{},d:''};if(!o.m||typeof o.m!=='object')o.m={};return o};
const sayR=p=>{try{hush()}catch(e){}try{return Promise.resolve(say(p.filter(Boolean)))}catch(e){return Promise.resolve()}};
const cast=(id,pose)=>{try{return window.CAST36&&CAST36.svg?CAST36.svg(id,{pose})||'':''}catch(e){return ''}};
const next=()=>{const o=st();if(o.d===day())return null;return ORD.find(id=>!o.m[id]&&(S.chDone|0)>=NEED[id]&&cast(id,'wave'))||null};
function open(id,opt){const bod=cast(id,'wave')||cast(id,'stand');if(!bod)return null;const it=(()=>{try{return ITEM[GIFT[id]]}catch(e){return null}})();let owl='';try{owl=typeof roundBody==='function'?roundBody('owl_teacher','wave')||'':''}catch(e){}if(!owl)try{owl=animal('owl_teacher')||animal('owl')}catch(e){}
 const ov=overlay(screen,`<div class="card m36c" role="dialog" aria-label="認識新朋友"><h2>認識新朋友</h2><div class="m36s"><span class="m36o">${owl}</span><button class="m36k" type="button" aria-label="${NM[id]}">${bod}</button></div><b class="m36n">${NM[id]}<small>${EN[id].replace(/.*I'm |\./g,'')}</small></b><button class="btn m36go" type="button">你好！</button></div>`);
 let k=0;const go=$('.m36go',ov);sayR([opt&&opt.again?null:T.owl,{pause:250},T[id]]);
 $('.m36k',ov).onclick=()=>{try{sfx('pop')}catch(e){}k++;sayR([k%2?{en:EN[id]}:T[id]])};
 go.onclick=()=>{try{sfx('pop')}catch(e){}if(!opt||!opt.again){const o=st();o.m[id]=md();o.d=day();try{save2()}catch(e){}}
  if(it&&!(S.owned||[]).includes(it.id)&&!(opt&&opt.again)){try{S.owned.push(it.id);S.newSeen=[...new Set([...(S.newSeen||[]),it.id])];save()}catch(e){}let pic='';try{pic=itemPic(it.id)}catch(e){}$('.m36c',ov).innerHTML=`<h2>${it.name}</h2><div class="m36g">${pic}</div><button class="btn m36ok" type="button">好棒！</button>`;sayR([T.gift]);try{sfx('gem');if(!document.body.classList.contains('lite'))confetti()}catch(e){}$('.m36ok',ov).onclick=()=>{hush();ov.remove()}}else{hush();ov.remove()}};
 return ov}
const itemPic=id=>{try{if(window.CASTART36&&CASTART36.item)return CASTART36.item(id)||''}catch(e){}try{return typeof thumb==='function'?thumb(id):''}catch(e){return ''}};
window.MEET36={T,EN,NM,NEED,met:id=>!!st().m[id],next,open};
/* 換主角（公主、王子各有自己的衣櫃）：認識過的朋友送的配件，另一位主角也要有 */
const fill=()=>{try{let n=0;ORD.forEach(id=>{const k=GIFT[id];if(st().m[id]&&typeof ITEM!=='undefined'&&ITEM[k]&&Array.isArray(S.owned)&&!S.owned.includes(k)){S.owned.push(k);S.newSeen=[...new Set([...(S.newSeen||[]),k])];n++}});if(n)save()}catch(e){console.log('m36 fill',e)}};
setTimeout(fill,1200);
{const _p=SCREENS.park;if(typeof _p==='function'){const f=function(){const r=_p.apply(this,arguments);const go=t=>setTimeout(()=>{try{if(S.screen!=='park')return;if(!t)fill();if(document.querySelector('#screen .overlay,.coach,.g8guide')){if(t<8)go(t+1);return}const id=next();if(id)open(id)}catch(e){console.log('m36',e)}},t?1500:1100);go(0);return r};Object.assign(f,_p);SCREENS.park=f}}
const css=document.createElement('style');css.id='m36css';css.textContent=`
.m36c{width:min(calc(100vw - 28px),520px);text-align:center}.m36s{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:6px;height:min(46vh,340px);margin:4px 0;border-radius:20px;background:radial-gradient(120% 60% at 50% 118%,#AEDF95 0 65%,#C6EBB0 65.6% 70%,#0000 70.6%),linear-gradient(#CFEBFF,#F6FBE8 82%)}
.m36o{height:44%;align-self:flex-end;margin-bottom:6%}.m36o svg,.m36k svg{height:100%;width:auto;display:block}.m36k{height:92%;margin-bottom:3%;border:0;background:none;padding:0;cursor:pointer}.m36n{display:block;font-size:24px;margin:4px 0 8px}.m36n small{font-size:16px;margin-left:8px;opacity:.75}.m36g{width:min(46vw,200px);height:min(46vw,200px);margin:6px auto}.m36g svg{width:100%;height:100%}`;document.head.appendChild(css);
}catch(e){console.log('n36a3',e)}}).toString()+')()')})();
