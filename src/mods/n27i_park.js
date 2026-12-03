/* ================= 2.7 遊樂園小遊戲加內容（n27i_park.js）—— 2026-12-04 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 1. 浮沉小水盆：加 9 樣，跟著季節打開（完成第 26、31、36、41、46、51 章；chDone＝完成的章數）；每樣有一句小知識。
 * 其他項目見 dev/game27.txt。不改別人的檔：包 fsRounds、SCREENS.*，資料往現有的表裡加。
 * 新台詞 lines/G27.tsv（G27_），沒錄音前只出字幕（say 不走裝置語音）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
const T27=window.__T27=window.__T27||{};
let UID=0;const uid=p=>(p||'gp')+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const sv2=()=>{try{save2()}catch(e){}};
const done=n=>{try{return (S.chDone|0)>=n}catch(e){return false}};
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b,cx=.38,cy=.32)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const hi=(x,y,rx,ry,r=-30,o=.75)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${r} ${x} ${y})"/>`;

/* ---------- 1. 浮沉小水盆 ---------- */
// [id, 名字, 會浮?, 浮的高度, 圖(64×64), 小知識, 完成第幾章(chDone)]
const FSART={
 shell:()=>{const g=uid('sh');return `<defs>${lg(g,'#FFE6EE','#F7A8BE')}</defs><path d="M32 54 L10 28 Q12 10 32 8 Q52 10 54 28Z" fill="url(#${g})"/>${[-16,-8,0,8,16].map(x=>`<path d="M32 52 L${32+x} 12" stroke="#E98AA6" stroke-width="2" stroke-linecap="round" opacity=".7"/>`).join('')}<path d="M24 52 H40 L37 58 H27Z" fill="#F4A0B8"/>${hi(22,20,5,3)}`},
 potato:()=>{const g=uid('po');return `<defs>${rg(g,'#F2D29A','#C99A5A')}</defs><path d="M10 34 Q8 18 26 14 Q44 10 54 22 Q60 36 50 46 Q38 56 22 52 Q10 48 10 34Z" fill="url(#${g})"/>${[[22,26],[38,22],[44,38],[28,42],[18,36]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#A87A40" opacity=".7"/>`).join('')}${hi(22,20,6,3)}`},
 eraser:()=>{const g=uid('er'),h=uid('eh');return `<defs>${lg(g,'#FFB8CC','#FF8AAE')}${lg(h,'#B8E4FF','#7CC4F0')}</defs><g transform="rotate(-18 32 32)"><rect x="8" y="22" width="48" height="22" rx="7" fill="url(#${g})"/><rect x="30" y="22" width="26" height="22" rx="0" fill="url(#${h})"/><path d="M49 22 H50 Q56 22 56 29 V37 Q56 44 50 44 H49Z" fill="url(#${h})"/><rect x="30" y="22" width="3" height="22" fill="#fff" opacity=".7"/>${hi(18,27,6,2.4,0)}</g>`},
 balloon:()=>{const g=uid('ba');return `<defs>${rg(g,'#FFC8E0','#FF6FA8')}</defs><path d="M32 6 Q50 6 52 26 Q52 44 34 50 L32 50 Q14 44 12 26 Q14 6 32 6Z" fill="url(#${g})"/><path d="M29 50 H35 L32 55Z" fill="#FF6FA8"/><path d="M32 55 Q28 59 32 62" stroke="#E8A0C0" stroke-width="1.6" fill="none" stroke-linecap="round"/>${hi(23,18,5,8,25)}`},
 pinecone:()=>{const g=uid('pc');let sc='';for(let r=0;r<5;r++){const y=14+r*8,n=r<1?2:r>3?2:3,w=r===0?8:r>3?9:12;for(let i=0;i<n;i++){const x=32+(i-(n-1)/2)*w;sc+=`<path d="M${x-6} ${y} Q${x} ${y+10} ${x+6} ${y} Q${x} ${y+4} ${x-6} ${y}Z" fill="url(#${g})"/><path d="M${x-4} ${y+2} Q${x} ${y+7} ${x+4} ${y+2}" stroke="#F2C894" stroke-width="1.4" fill="none" stroke-linecap="round"/>`}}
  return `<defs>${lg(g,'#C98A50','#8E5A30')}</defs><ellipse cx="32" cy="34" rx="17" ry="24" fill="#A86E3E"/>${sc}<path d="M32 8 Q34 4 38 4" stroke="#6E8E3A" stroke-width="3" fill="none" stroke-linecap="round"/>${hi(24,20,4,7,20,.35)}`},
 carrot:()=>{const g=uid('ca');return `<defs>${lg(g,'#FFB060','#F07820',1,0)}</defs><g transform="rotate(35 32 32)"><path d="M24 18 Q32 14 40 18 Q40 40 32 60 Q24 40 24 18Z" fill="url(#${g})"/><path d="M26 28 H30 M34 36 H38 M27 44 H31" stroke="#D86A18" stroke-width="1.8" stroke-linecap="round"/><path d="M32 18 Q26 6 22 4 M32 18 Q32 4 34 2 M32 18 Q38 8 44 6" stroke="#5CC070" stroke-width="4" fill="none" stroke-linecap="round"/>${hi(28,24,2.4,6,0,.6)}</g>`},
 bottle:()=>{const g=uid('bo');return `<defs>${lg(g,'#E8F8FF','#A8DDF6',1,0)}</defs><g transform="rotate(-70 32 32)"><rect x="26" y="4" width="12" height="7" rx="2" fill="#5AAEF0"/><path d="M27 11 H37 Q38 16 44 20 Q46 22 46 26 V54 Q46 60 40 60 H24 Q18 60 18 54 V26 Q18 22 20 20 Q26 16 27 11Z" fill="url(#${g})" fill-opacity=".9"/><rect x="18" y="32" width="28" height="12" fill="#7FD0A8" opacity=".8"/><path d="M23 26 V54" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`},
 board:()=>{const g=uid('kb');return `<defs>${lg(g,'#7FD8FF','#3AA8E8')}</defs><path d="M12 14 Q12 6 22 6 H42 Q52 6 52 14 V50 Q52 58 42 58 H22 Q12 58 12 50Z" fill="url(#${g})"/><path d="M20 18 Q32 12 44 18" stroke="#FFE27A" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="32" cy="40" r="7" fill="#FFF6D0" opacity=".9"/><path d="M28 40 Q32 44 36 40" stroke="#3AA8E8" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="30" cy="38" r=".9" fill="#3AA8E8"/><circle cx="34" cy="38" r=".9" fill="#3AA8E8"/>${hi(19,14,4,6,0,.5)}`},
 pumice:()=>{const g=uid('pm');return `<defs>${rg(g,'#F4F0E6','#C8BEAA')}</defs><path d="M8 38 Q6 22 22 16 Q36 10 50 18 Q60 28 54 42 Q46 54 28 52 Q10 50 8 38Z" fill="url(#${g})"/>${[[20,28,2.6],[30,22,2],[40,30,3],[26,40,2.2],[44,42,2],[16,38,1.6],[36,44,1.4],[48,26,1.6],[33,34,1.8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#A8A090" opacity=".6"/>`).join('')}${hi(20,20,6,3)}`}
};
const FS27=[
 ['g27shell','貝殼',0,0,'shell','貝殼又硬又重，會沉下去！',26],
 ['g27potato','馬鈴薯',0,0,'potato','馬鈴薯比水重一點點，會沉下去！',26],
 ['g27eraser','橡皮擦',0,0,'eraser','橡皮擦小小的，可是比水重，會沉下去！',31],
 ['g27balloon','吹好的氣球',1,-.3,'balloon','吹好的氣球裡面都是空氣，會浮起來！',31],
 ['g27pinecone','松果',1,-.12,'pinecone','乾乾的松果很輕，會浮在水上！',36],
 ['g27carrot','紅蘿蔔',0,0,'carrot','紅蘿蔔比水重一點點，會沉下去！',36],
 ['g27bottle','蓋好的空瓶子',1,-.2,'bottle','空瓶子裡面都是空氣，會浮起來！',41],
 ['g27board','游泳浮板',1,-.28,'board','浮板裡面有好多小小的空氣，會浮起來！',46],
 ['g27pumice','火山的浮石',1,-.1,'pumice','火山的浮石有好多小洞，裡面有空氣，會浮起來！',51]];
window.__g27fs={items:FS27,art:FSART};
function fsSync(){try{FS27.forEach(([id,n,f,o,a,fact,c])=>{const i=FS_ITEMS.findIndex(x=>x[0]===id);
  if(done(c)){if(i<0)FS_ITEMS.push([id,n,f,o,FSART[a]()]);else FS_ITEMS[i][4]=FSART[a]();FS_EXTRA[id]=fact}
  else if(i>=0)FS_ITEMS.splice(i,1)})}catch(e){console.log('g27 fs',e)}}
fsSync();
{const _fr=fsRounds;fsRounds=function(){fsSync();return _fr.apply(this,arguments)}}

/* ---------- 2. 挖化石：火山邊的化石場＋3 種新化石（棘龍、厚頭龍、恐龍蛋） ---------- */
const P23=()=>window.__P23||null;
const eye=(x,y,r=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3A2A2A"/><circle cx="${(x+r*.35).toFixed(1)}" cy="${(y-r*.4).toFixed(1)}" r="${(r*.38).toFixed(1)}" fill="#fff"/>`;
const blush=(x,y,r=3)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(r*.62).toFixed(1)}" fill="#FF9FB0" opacity=".6"/>`;
const shd=(cx,rx,cy)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${(rx*.14).toFixed(1)}" fill="#3A2A5A" opacity=".16"/>`;
{const B='#FFF4E0',O='#C9A878';
 const bone=(d,w)=>`<path d="${d}" fill="none" stroke="${O}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${B}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const knob=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r+2.5}" fill="${O}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${B}"/>`;
 const shp=d=>`<path d="${d}" fill="${B}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`;
 const ribs=(x0,x1,y,h,n,w=7)=>{let o='';for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/(n-1);o+=bone(`M${x} ${y-h*.1} Q${x+10} ${y+h*.5} ${x+3} ${y+h}`,w)}return o};
 const legs=(dx,h,w)=>bone(`M${-dx} ${-h*.5} Q${-dx-6} 0 ${-dx+2} ${h*.5}`,w)+bone(`M${dx} ${-h*.5} Q${dx-6} 0 ${dx+2} ${h*.5}`,w)+knob(-dx,-h*.5,w*.6)+knob(dx,-h*.5,w*.6)+`<ellipse cx="${-dx+8}" cy="${h*.5+4}" rx="${w*1.1}" ry="${w*.5}" fill="${B}" stroke="${O}" stroke-width="2.5"/><ellipse cx="${dx+8}" cy="${h*.5+4}" rx="${w*1.1}" ry="${w*.5}" fill="${B}" stroke="${O}" stroke-width="2.5"/>`;
 const egg=(rx,ry)=>`<ellipse rx="${rx}" ry="${ry}" fill="${B}" stroke="${O}" stroke-width="3"/>${[[-14,-20],[10,-34],[16,4],[-10,22],[4,40],[-22,0]].map(([x,y])=>`<circle cx="${x*rx/50}" cy="${y*ry/66}" r="4" fill="${O}" opacity=".45"/>`).join('')}<path d="M${-rx*.5} ${-ry*.1} l8 6 l6 -8 l8 6" stroke="${O}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>`;
 const D={
  spino:{body:'#FFB38A',eye:[516,122],sil:'M40 200 Q120 190 190 185 Q230 165 262 152 Q258 70 320 50 Q378 62 374 150 Q400 150 425 135 Q450 110 490 108 Q545 110 562 128 Q562 146 532 148 Q495 150 472 150 Q442 170 412 190 L398 300 H364 L368 214 Q330 222 290 220 L285 300 H252 L256 215 Q200 210 40 200Z',
   spots:[[300,190,13],[262,198,9],[340,186,9]],
   parts:[{n:'頭',v:'p_head',x:506,y:128,g:shp('M-50 -6 Q-40 -26 0 -24 Q40 -20 60 -4 Q62 8 44 10 L-30 12 Q-48 10 -50 -6Z')+'<circle cx="10" cy="-6" r="5" fill="#7E5640"/>'+[-30,-16,-2,12,26,40].map(x=>`<path d="M${x} 10 l3 6 l3 -6" fill="${B}" stroke="${O}" stroke-width="1.6"/>`).join('')},
    {n:'背上的帆',v:'p27_sail',z:-1,x:318,y:108,g:shp('M-52 48 Q-60 -30 2 -56 Q58 -36 54 48Z')+[-36,-18,0,18,36].map(x=>bone(`M${x} 44 L${x*.8} ${-44+Math.abs(x)*.5}`,5)).join('')},
    {n:'身體',v:'p_body',x:306,y:188,g:bone('M-110 0 Q0 -40 110 -14',13)+ribs(-70,70,-18,40,6)},
    {n:'尾巴',v:'p_tail',x:128,y:200,g:bone('M70 -12 Q0 -6 -80 -2',11)+knob(-82,-2,4)},
    {n:'前腳',v:'p_fleg',x:384,y:262,g:legs(10,70,12)},
    {n:'後腳',v:'p_bleg',x:270,y:262,g:legs(12,70,14)}]},
  pachy:{body:'#C8A8F0',eye:[506,112],sil:'M50 170 Q130 160 210 165 Q260 130 330 135 Q380 135 405 150 Q420 120 440 98 Q462 50 505 48 Q552 52 556 100 Q554 130 528 138 Q500 146 470 140 Q450 160 420 185 Q400 200 372 210 L362 300 H327 L332 220 Q300 226 275 220 L280 300 H245 L250 210 Q200 195 50 170Z',
   spots:[[318,170,12],[282,178,9],[352,166,8]],
   parts:[{n:'圓圓的頭頂',v:'p27_dome',x:504,y:96,g:shp('M-50 20 Q-54 -50 0 -54 Q54 -50 52 18 Q44 34 0 36 Q-44 34 -50 20Z')+'<path d="M-30 -30 Q0 -44 30 -30" stroke="#C9A878" stroke-width="2.4" fill="none" opacity=".7"/>'+[-40,-26,-12,2,16,30,42].map((x,i)=>`<circle cx="${x}" cy="${i%2?24:20}" r="4" fill="${B}" stroke="${O}" stroke-width="2"/>`).join('')+'<circle cx="2" cy="12" r="5" fill="#7E5640"/>'},
    {n:'脖子',v:'p_neck2',x:446,y:150,g:bone('M-26 30 Q0 10 22 -24',12)},
    {n:'身體',v:'p_body',x:322,y:172,g:bone('M-96 0 Q0 -40 90 -10',13)+ribs(-60,60,-18,42,5)},
    {n:'小手',v:'p_arm',x:418,y:196,g:bone('M-6 -12 Q4 0 14 4',6)+bone('M14 4 l8 2 M14 4 l6 7',3)},
    {n:'尾巴',v:'p_tail',x:140,y:174,g:bone('M70 -4 Q0 0 -80 -4',11)+knob(-82,-4,4)},
    {n:'後腳',v:'p_bleg',x:304,y:262,g:legs(40,70,13),vb:'-80 -80 160 160'}]},
  eggs:{body:'#BFE6C8',eye:null,sil:'M120 252 Q300 336 480 252 Q474 306 300 316 Q126 306 120 252Z M222 136 A50 66 0 1 0 222.1 136Z M300 106 A54 72 0 1 0 300.1 106Z M378 136 A50 66 0 1 0 378.1 136Z',
   spots:[[222,196,12],[300,170,12],[378,210,12]],
   parts:[{n:'恐龍蛋',v:'p27_egg',x:222,y:202,g:egg(50,66)},{n:'恐龍蛋',v:'p27_egg',x:300,y:178,g:egg(54,72),vb:'-80 -80 160 160'},{n:'恐龍蛋',v:'p27_egg',x:378,y:202,g:egg(50,66)},
    {n:'蛋窩',v:'p27_nest',z:-1,x:300,y:282,vb:'-190 -60 380 120',g:shp('M-180 -30 Q0 56 180 -30 Q174 24 0 34 Q-174 24 -180 -30Z')+[-140,-90,-40,10,60,110,150].map((x,i)=>bone(`M${x-18} ${i%2?6:14} Q${x} ${i%2?-2:4} ${x+18} ${i%2?10:16}`,4)).join('')}]}};
 const TPn={p27_sail:'背上的帆',p27_dome:'圓圓的頭頂',p27_egg:'恐龍蛋',p27_nest:'蛋窩',
  n_spino:'棘龍',n_pachy:'厚頭龍',n_eggs:'恐龍蛋',
  a_spino:'七塊化石都找到了！是棘龍！我們來把棘龍拼回去！',a_pachy:'七塊化石都找到了！是厚頭龍！我們來把厚頭龍拼回去！',a_eggs:'五塊化石都找到了！是恐龍蛋！我們來把恐龍蛋拼回去！',
  q_spino:'棘龍拼好了！數一數，我們找到了幾塊化石？',q_pachy:'厚頭龍拼好了！數一數，我們找到了幾塊化石？',q_eggs:'恐龍蛋拼好了！數一數，我們找到了幾塊化石？',
  x_spino:'棘龍的背上有一片高高的帆，牠很會抓魚。',x_pachy:'厚頭龍的頭頂又厚又圓，像戴了一頂安全帽。',x_eggs:'恐龍寶寶是從蛋裡孵出來的，就像小雞一樣。',
  f_site_volcano:'火山邊的化石場',f_in_volcano:'火山邊的化石場到了！黑黑的石頭裡，藏著很久很久以前的化石，是誰呢？先用小鏟子挖挖看！'};
 Object.assign(T27,{f_sail:TPn.p27_sail,f_dome:TPn.p27_dome,f_egg:TPn.p27_egg,f_nest:TPn.p27_nest});
 window.__g27fossil={D,TPn};
 function volPic(){const u=uid('vp');return `<svg viewBox="0 0 120 64" aria-hidden="true"><defs>${lg(u+'a','#FFE2C8','#FFF4E6')}${lg(u+'m','#B88870','#8A5A4A')}${lg(u+'l','#FFB060','#FF6A3A')}</defs><rect width="120" height="64" rx="12" fill="url(#${u}a)"/><path d="M28 54 L52 16 Q60 10 68 16 L92 54Z" fill="url(#${u}m)"/><path d="M52 16 Q60 10 68 16 L64 24 Q62 30 58 26 Q56 22 52 16Z" fill="url(#${u}l)"/><path d="M60 14 Q56 8 62 4 Q66 8 62 12" fill="#FFFFFF" opacity=".75"/><path d="M0 50 Q30 42 60 50 Q90 56 120 46 V52 Q120 64 108 64 H12 Q0 64 0 52Z" fill="#D8B8A0"/><circle cx="24" cy="56" r="3" fill="#8A5A4A"/><circle cx="96" cy="56" r="3" fill="#8A5A4A"/>${hi(44,30,3,6,30,.4)}</svg>`}
 window.__g27volPic=volPic;
 function fossilInit(){const p=P23();if(!p||!p.DINO||!p.x)return false;
  Object.entries(D).forEach(([k,d])=>{if(!p.DINO[k])p.DINO[k]=d;if(!p.DORD.includes(k))p.DORD.push(k)});
  Object.assign(p.TP,TPn);
  if(!p.SITES.volcano)p.SITES.volcano={pool:['spino','pachy','eggs','trex','anky'],sand:['#E2C4AA','#C29A80'],dots:['#8A5A4A','#FFE8D0','#E8905A'],deep:['#9A6A5A','#7A4A3E'],line:'#9A6A5A'};
  if(!p.x.SORD.includes('volcano'))p.x.SORD.push('volcano');return true}
 fossilInit();
 if(SCREENS.fossil26){const _f=SCREENS.fossil26;SCREENS.fossil26=function(){fossilInit();const r=_f.apply(this,arguments);try{const b=document.querySelector('#p23sites .f26opt[data-k="volcano"] .f26mp');if(b)b.innerHTML=volPic()}catch(e){}return r}}
}
/* ---------- 3. 雨林盪藤蔓：4 位新朋友＋3 樣樹屋擺飾 ---------- */
{const ANI27={
 g27tapir:u=>`<defs>${rg(u+'k','#5A5470','#2E2A40')}${rg(u+'w','#FFFFFF','#E8E4F0')}</defs>${shd(50,30,94)}
  <rect x="26" y="72" width="11" height="20" rx="5" fill="#3A3650"/><rect x="62" y="72" width="11" height="20" rx="5" fill="#3A3650"/>
  <ellipse cx="50" cy="66" rx="32" ry="20" fill="url(#${u}k)"/><path d="M34 50 Q50 44 66 50 Q72 66 66 82 Q50 88 34 82 Q28 66 34 50Z" fill="url(#${u}w)"/>
  <rect x="42" y="74" width="11" height="20" rx="5" fill="#3A3650"/>
  <circle cx="30" cy="42" r="17" fill="url(#${u}k)"/><path d="M16 46 Q8 50 6 58 Q10 60 14 56 Q18 52 20 50Z" fill="#3A3650"/>
  <ellipse cx="22" cy="27" rx="5" ry="6" fill="#2E2A40"/><ellipse cx="38" cy="26" rx="5" ry="6" fill="#2E2A40"/><ellipse cx="22" cy="27" rx="2.4" ry="3" fill="#FFB8C8"/><ellipse cx="38" cy="26" rx="2.4" ry="3" fill="#FFB8C8"/>
  <circle cx="24" cy="40" r="4.4" fill="#fff"/><circle cx="36" cy="40" r="4.4" fill="#fff"/>${eye(24,40.4,3)}${eye(36,40.4,3)}${blush(20,49,3)}${blush(40,49,3)}
  <path d="M25 52 Q30 55 34 52" stroke="#FFB8C8" stroke-width="1.6" fill="none" stroke-linecap="round"/>${hi(26,33,4,2,-20,.35)}${hi(62,56,8,3,-10,.5)}`,
 g27orang:u=>`<defs>${rg(u+'o','#FFA860','#D86A28')}${rg(u+'f','#FFE0C0','#F4B888')}</defs>${shd(50,26,95)}
  <path d="M26 56 Q8 60 10 86" stroke="#D86A28" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M74 56 Q92 60 90 86" stroke="#D86A28" stroke-width="10" fill="none" stroke-linecap="round"/>
  <ellipse cx="50" cy="70" rx="24" ry="22" fill="url(#${u}o)"/><ellipse cx="50" cy="74" rx="13" ry="12" fill="#F4B888" opacity=".8"/>
  <ellipse cx="38" cy="90" rx="9" ry="5" fill="#C85A20"/><ellipse cx="62" cy="90" rx="9" ry="5" fill="#C85A20"/>
  <circle cx="50" cy="38" r="22" fill="url(#${u}o)"/><path d="M34 26 Q42 18 50 24 Q58 18 66 26" stroke="#E87A38" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="50" cy="44" rx="16" ry="14" fill="url(#${u}f)"/>${eye(43,40,3)}${eye(57,40,3)}<ellipse cx="50" cy="47" rx="3" ry="1.8" fill="#A85A30"/>
  <path d="M44 51 Q50 55 56 51" stroke="#A85A30" stroke-width="1.8" fill="none" stroke-linecap="round"/>${blush(38,48,3)}${blush(62,48,3)}${hi(40,26,5,2.4,-20,.4)}`,
 g27humm:u=>`<defs>${lg(u+'g','#7FF0B8','#20A880')}${lg(u+'p','#FF9FD0','#E8509A',1,0)}${rg(u+'fl','#FFE0F0','#FF7FB8')}</defs>${shd(50,18,95)}
  <path d="M60 94 V70" stroke="#4FA84A" stroke-width="3" stroke-linecap="round"/>${[0,72,144,216,288].map(a=>`<ellipse cx="70" cy="58" rx="7" ry="11" transform="rotate(${a} 70 68)" fill="url(#${u}fl)"/>`).join('')}<circle cx="70" cy="68" r="5" fill="#FFE27A"/>
  <path d="M30 40 Q14 18 26 12 Q36 22 38 38Z" fill="#BFF4E0" opacity=".9"/><path d="M36 38 Q34 14 48 14 Q50 30 42 42Z" fill="#DFFFF0" opacity=".9"/>
  <ellipse cx="36" cy="50" rx="14" ry="11" fill="url(#${u}g)"/><path d="M24 54 Q12 66 14 72 Q22 66 30 58Z" fill="#20A880"/>
  <circle cx="46" cy="42" r="9" fill="url(#${u}g)"/><ellipse cx="40" cy="52" rx="7" ry="5" fill="url(#${u}p)"/><path d="M54 42 L68 50" stroke="#3A2A2A" stroke-width="2" stroke-linecap="round"/>
  ${eye(48,40,2.4)}${blush(45,46,2)}${hi(42,38,2.4,1.4,-20,.6)}`,
 g27ant:u=>`<defs>${rg(u+'a','#C8A890','#8A6A54')}</defs>${shd(50,32,94)}
  <path d="M82 60 Q100 44 92 30 Q86 40 80 46 Q76 40 70 40 Q74 52 72 62Z" fill="#8A6A54"/>
  <ellipse cx="54" cy="66" rx="28" ry="18" fill="url(#${u}a)"/><path d="M34 60 Q54 52 74 62 L70 70 Q54 64 38 70Z" fill="#4A3A40"/><path d="M38 70 Q54 64 70 70 L66 74 Q54 70 42 74Z" fill="#FFF4E6"/>
  <rect x="36" y="76" width="9" height="16" rx="4" fill="#7A5A48"/><rect x="62" y="76" width="9" height="16" rx="4" fill="#7A5A48"/>
  <path d="M30 62 Q20 54 14 66 Q8 76 4 82 Q10 84 14 80 Q22 72 30 70Z" fill="url(#${u}a)"/><circle cx="30" cy="58" r="12" fill="url(#${u}a)"/>
  <ellipse cx="34" cy="48" rx="4" ry="5" fill="#7A5A48"/>${eye(26,58,2.6)}${blush(24,64,2.6)}<circle cx="4.5" cy="82" r="2" fill="#4A3A40"/>${hi(30,52,4,2,-20,.4)}`};
 const ITM27={
  g27bell:u=>`<defs>${lg(u+'b','#BFE8FF','#6FB8F0')}</defs><path d="M32 4 V12" stroke="#B88A5A" stroke-width="2.4" stroke-linecap="round"/><path d="M14 18 Q32 8 50 18" stroke="#B88A5A" stroke-width="4" fill="none" stroke-linecap="round"/>${[18,32,46].map((x,i)=>`<path d="M${x} 18 V${30+i%2*6}" stroke="#C8B8E0" stroke-width="1.4"/><rect x="${x-3.4}" y="${30+i%2*6}" width="6.8" height="${16-i%2*4}" rx="3.4" fill="url(#${u}b)"/>`).join('')}<path d="M32 18 V48" stroke="#C8B8E0" stroke-width="1.4"/><path d="M26 48 H38 L32 60Z" fill="#FF9FC8"/>${hi(30,34,1.4,4,0,.7)}`,
  g27flag:u=>`<path d="M4 14 Q32 26 60 14" stroke="#B88A5A" stroke-width="2.4" fill="none" stroke-linecap="round"/>${[[10,'#FF7FA8'],[22,'#FFD24D'],[34,'#6FD3A8'],[46,'#7FB8FF'],[56,'#B99CFF']].map(([x,c])=>{const y=14+12*Math.sin(Math.PI*x/64);return `<path d="M${x-5} ${y.toFixed(1)} H${x+5} L${x} ${(y+14).toFixed(1)}Z" fill="${c}"/>`}).join('')}<path d="M8 40 Q32 52 56 40" stroke="#B88A5A" stroke-width="2.4" fill="none" stroke-linecap="round"/>${[[14,'#FFD24D'],[26,'#FF7FA8'],[38,'#7FB8FF'],[50,'#6FD3A8']].map(([x,c])=>{const y=40+10*Math.sin(Math.PI*(x-8)/48);return `<path d="M${x-5} ${y.toFixed(1)} H${x+5} L${x} ${(y+12).toFixed(1)}Z" fill="${c}"/>`}).join('')}`,
  g27lamp:u=>`<defs>${rg(u+'g','#FFFBD8','#FFE27A',.5,.5)}${lg(u+'j','#E8F8FF','#BFE0F0')}</defs><circle cx="32" cy="38" r="26" fill="#FFF3B0" opacity=".35"/><rect x="22" y="8" width="20" height="7" rx="3" fill="#B88A5A"/><path d="M20 15 H44 Q50 20 50 30 V50 Q50 58 42 58 H22 Q14 58 14 50 V30 Q14 20 20 15Z" fill="url(#${u}j)" opacity=".85"/>${[[26,32],[38,40],[28,48],[36,26]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="url(#${u}g)"/>`).join('')}<path d="M19 26 V50" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`};
 const TPv={nm_g27tapir:'馬來貘',nm_g27orang:'紅毛猩猩',nm_g27humm:'蜂鳥',nm_g27ant:'食蟻獸',
  a_g27tapir:'我是馬來貘，身上黑黑白白的，好像穿了一件小背心。',a_g27orang:'我是紅毛猩猩，我的手臂好長，可以在樹上爬來爬去。',
  a_g27humm:'我是蜂鳥，我的翅膀拍得好快，可以停在花旁邊喝花蜜。',a_g27ant:'我是食蟻獸，我的舌頭長長的，最喜歡吃螞蟻。',
  it_g27bell:'風鈴',it_g27flag:'彩色小旗子',it_g27lamp:'螢火蟲小燈'};
 window.__g27vine={ANI27,ITM27,TPv};
 function vineInit(){const p=P23();if(!p||!p.x||!p.x.ANI)return false;
  Object.entries(ANI27).forEach(([k,f])=>{if(!p.x.ANI[k])p.x.ANI[k]=f;if(!p.ANI.includes(k))p.ANI.push(k)});
  Object.entries(ITM27).forEach(([k,f])=>{if(!p.x.ITM[k])p.x.ITM[k]=f;if(!p.ITEMS.includes(k))p.ITEMS.push(k)});
  const Z=p.x.ZFR,add=(z,k)=>{if(Z[z]&&!Z[z].includes(k))Z[z].push(k)};
  add('trees','g27orang');add('mist','g27orang');add('flowers','g27humm');add('falls','g27humm');add('creek','g27tapir');add('ferns','g27tapir');add('trees','g27ant');add('ferns','g27ant');
  Object.assign(p.TP,TPv);return true}
 vineInit();
}

/* ---------- 4. 收銀台：糖果店、花店；每家多 2～3 樣；文具店、糖果店、花店的中間貨架換成自己的東西 ---------- */
{const W64=s=>`<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`;
 const ICO={
  'i:g27pine':u=>`<defs>${rg(u+'p','#FFE680','#F2B020')}</defs><path d="M32 22 Q22 4 18 8 Q26 14 28 22 M32 22 Q32 2 36 2 Q36 14 34 22 M32 22 Q42 6 48 10 Q40 14 36 22" stroke="#4FB060" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="42" rx="16" ry="19" fill="url(#${u}p)"/>${[[26,32],[38,32],[32,40],[24,46],[40,46],[32,52]].map(([x,y])=>`<path d="M${x-4} ${y} L${x} ${y-4} L${x+4} ${y} L${x} ${y+4}Z" fill="#E09A20" opacity=".6"/>`).join('')}${hi(25,32,3,6,20,.6)}`,
  'i:g27cup':u=>`<defs>${lg(u+'c','#FFE0F0','#FF9FC8')}${lg(u+'k','#9FD8FF','#5AB0F0')}</defs><path d="M14 34 L50 34 L44 58 H20Z" fill="url(#${u}k)"/>${[22,28,34,40].map(x=>`<path d="M${x} 36 L${x+1} 56" stroke="#fff" stroke-width="1.6" opacity=".6"/>`).join('')}<path d="M12 34 Q10 22 22 22 Q24 10 34 12 Q44 10 46 22 Q56 22 52 34Z" fill="url(#${u}c)"/><circle cx="34" cy="10" r="4.4" fill="#FF5A7A"/>${[[20,28,'#FFE27A'],[30,20,'#7FD8A8'],[42,28,'#B99CFF'],[36,30,'#7FB8FF']].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="4" height="1.8" rx=".9" fill="${c}"/>`).join('')}${hi(20,26,3,2)}`,
  'i:g27ruler':u=>`<defs>${lg(u+'r','#FFE680','#FFC83A')}</defs><g transform="rotate(-30 32 32)"><rect x="4" y="24" width="56" height="16" rx="4" fill="url(#${u}r)"/>${Array.from({length:11},(_,i)=>`<path d="M${8+i*5} 24 V${i%2?30:33}" stroke="#C88A20" stroke-width="1.4"/>`).join('')}${hi(14,36,6,1.4,0,.6)}</g>`,
  'i:g27crayon':u=>`${[['#FF6F8F',-14],['#6FB8FF',0],['#FFC24D',14]].map(([c,dx],i)=>`<g transform="rotate(${-10+i*10} 32 60)"><path d="M${26+dx} 20 L${32+dx} 8 L${38+dx} 20Z" fill="${c}"/><rect x="${26+dx}" y="20" width="12" height="36" rx="3" fill="${c}"/><rect x="${26+dx}" y="28" width="12" height="16" fill="#fff" opacity=".55"/></g>`).join('')}`,
  'i:g27rose':u=>`<defs>${rg(u+'r','#FF9FB0','#E8405A')}</defs><path d="M32 34 Q30 48 32 60" stroke="#4FA84A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M32 48 Q20 40 16 46 Q24 52 32 50Z" fill="#6FC06A"/><path d="M18 22 Q16 8 32 8 Q48 8 46 22 Q44 36 32 36 Q20 36 18 22Z" fill="url(#${u}r)"/><path d="M24 18 Q32 10 40 18 Q36 28 28 26 Q24 22 30 18" stroke="#C8304A" stroke-width="2" fill="none" stroke-linecap="round"/>${hi(23,14,2.4,4,-30,.6)}`,
  'i:g27pot':u=>`<defs>${lg(u+'p','#FFB08A','#E8784A')}${lg(u+'l','#9AE07A','#3F9A4A')}</defs><path d="M32 40 Q18 30 14 14 Q28 18 32 34 M32 40 Q46 30 50 12 Q36 18 32 34 M32 38 Q30 20 32 6 Q36 20 32 38" fill="url(#${u}l)"/><path d="M16 38 H48 L44 58 Q32 61 20 58Z" fill="url(#${u}p)"/><rect x="14" y="36" width="36" height="7" rx="3" fill="#FFC8A8"/>${hi(22,46,2,5,0,.5)}`,
  'i:g27bouq':u=>`<defs>${lg(u+'w','#FFF4FA','#F4C6E0')}</defs>${[[22,16,'#FF8FB8'],[34,10,'#FFD24D'],[44,18,'#B99CFF'],[28,26,'#FF6F8F'],[40,28,'#7FD8FF']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="8" fill="${c}"/><circle cx="${x}" cy="${y}" r="3" fill="#FFF6C8"/>`).join('')}<path d="M18 30 L46 30 L36 60 H28Z" fill="url(#${u}w)"/><path d="M26 44 Q32 40 38 44 Q32 50 26 44Z" fill="#FF8FB8"/>${hi(24,36,2,5,-10,.6)}`,
  'i:g27jar':u=>`<defs>${lg(u+'j','#F4FBFF','#C8E8F8')}</defs><rect x="20" y="6" width="24" height="8" rx="3" fill="#FF8FB8"/><path d="M18 14 H46 Q54 20 54 34 V50 Q54 60 44 60 H20 Q10 60 10 50 V34 Q10 20 18 14Z" fill="url(#${u}j)" opacity=".9"/>${[[20,30,'#FF6F8F'],[32,26,'#FFD24D'],[44,32,'#6FD3A8'],[24,44,'#7FB8FF'],[38,42,'#B99CFF'],[30,54,'#FF9A5A'],[44,52,'#FF6F8F'],[18,54,'#FFD24D']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join('')}<path d="M15 24 V50" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`};
 Object.entries(ICO).forEach(([k,f])=>{try{Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get:()=>W64(f(uid('ci')))})}catch(e){}});
 // 貨架（800×400 的背景座標：中間貨架 x 256～496，四層）
 const row=(k,y,f)=>{let d='';for(let i=0;i<6;i++){const bx=256+9.6+i*38.7;d+=f(bx,y,i)}return d};
 const C6=['#FF6F8F','#6FB8FF','#FFC24D','#7FD08A','#B99CFF','#FF8A5A'];
 const SHELF={
  book:{t:'文具用品',c:'#7FA8E8',r:[(x,y,i)=>`<rect x="${x+2}" y="${y+14}" width="26" height="32" rx="3" fill="${C6[i%6]}"/><rect x="${x+6}" y="${y+20}" width="18" height="8" rx="2" fill="#fff" opacity=".85"/><rect x="${x+2}" y="${y+14}" width="4" height="32" fill="#000" opacity=".08"/>`,
   (x,y,i)=>`<rect x="${x+4}" y="${y+28}" width="22" height="18" rx="4" fill="#E8F2FA" stroke="#B9CCE0" stroke-width="1.5"/>${[0,1,2].map(j=>`<rect x="${x+7+j*6}" y="${y+8+(j%2)*4}" width="4" height="22" rx="1.5" fill="${C6[(i+j)%6]}"/><path d="M${x+7+j*6} ${y+8+(j%2)*4} l2 -5 l2 5Z" fill="#F2D6A4"/>`).join('')}`,
   (x,y,i)=>`<rect x="${x+2}" y="${y+20}" width="28" height="26" rx="3" fill="${C6[(i+2)%6]}"/>${[0,1,2,3].map(j=>`<path d="M${x+5+j*6.5} ${y+20} V${y+12} l2 -4 l2 4 V${y+20}Z" fill="${C6[(i+j+3)%6]}"/>`).join('')}<rect x="${x+6}" y="${y+28}" width="20" height="8" rx="2" fill="#fff" opacity=".8"/>`,
   (x,y,i)=>`<rect x="${x+4}" y="${y+16}" width="10" height="30" rx="5" fill="${C6[i%6]}"/><rect x="${x+16}" y="${y+22}" width="12" height="24" rx="3" fill="#FFFFFF" stroke="${C6[(i+1)%6]}" stroke-width="2"/><rect x="${x+19}" y="${y+16}" width="6" height="6" rx="1" fill="${C6[(i+1)%6]}"/>`]},
  g27candy:{t:'甜甜糖果',c:'#FF8FB8',r:[(x,y,i)=>`<rect x="${x+8}" y="${y+10}" width="14" height="5" rx="2" fill="${C6[i%6]}"/><path d="M${x+5} ${y+15} H${x+25} Q${x+30} ${y+20} ${x+30} ${y+28} V${y+40} Q${x+30} ${y+46} ${x+24} ${y+46} H${x+6} Q${x} ${y+46} ${x} ${y+40} V${y+28} Q${x} ${y+20} ${x+5} ${y+15}Z" fill="#EAF6FF" opacity=".9"/>${[[8,26],[18,24],[13,34],[22,36],[7,40]].map(([a,b2],j)=>`<circle cx="${x+a}" cy="${y+b2}" r="3.6" fill="${C6[(i+j)%6]}"/>`).join('')}`,
   (x,y,i)=>`${[0,1].map(j=>`<path d="M${x+9+j*13} ${y+46} V${y+24}" stroke="#fff" stroke-width="2.4"/><circle cx="${x+9+j*13}" cy="${y+18}" r="8" fill="${C6[(i+j*2)%6]}"/><path d="M${x+5+j*13} ${y+16} Q${x+9+j*13} ${y+12} ${x+13+j*13} ${y+18}" stroke="#fff" stroke-width="2" fill="none"/>`).join('')}`,
   (x,y,i)=>`${[0,1].map(j=>`<g transform="translate(${x+15} ${y+26+j*12})"><ellipse rx="7" ry="5" fill="${C6[(i+j)%6]}"/><path d="M-7 0 L-13 -5 V5Z M7 0 L13 -5 V5Z" fill="${C6[(i+j)%6]}" opacity=".8"/><ellipse cx="-2" cy="-2" rx="2.4" ry="1.2" fill="#fff" opacity=".7"/></g>`).join('')}`,
   (x,y,i)=>`<rect x="${x+3}" y="${y+18}" width="26" height="28" rx="3" fill="#8A5238"/>${[0,1].map(a=>[0,1,2].map(b2=>`<rect x="${x+5+a*12}" y="${y+20+b2*8.6}" width="10" height="7" rx="1.5" fill="#A8683E"/>`).join('')).join('')}<rect x="${x+3}" y="${y+32}" width="26" height="14" rx="2" fill="${C6[i%6]}"/>`]},
  g27flower:{t:'美麗花朵',c:'#6FC06A',r:[(x,y,i)=>`<path d="M${x+6} ${y+32} H${x+26} L${x+23} ${y+46} H${x+9}Z" fill="#E8905A"/><circle cx="${x+16}" cy="${y+22}" r="10" fill="#6FC06A"/><circle cx="${x+11}" cy="${y+18}" r="3.4" fill="${C6[i%6]}"/><circle cx="${x+21}" cy="${y+20}" r="3.4" fill="${C6[(i+2)%6]}"/>`,
   (x,y,i)=>`<path d="M${x+8} ${y+30} H${x+24} V${y+46} H${x+8}Z" fill="#BFE6FF" opacity=".85"/>${[0,1].map(j=>`<path d="M${x+12+j*8} ${y+32} V${y+18}" stroke="#4FA84A" stroke-width="2"/><path d="M${x+8+j*8} ${y+16} Q${x+12+j*8} ${y+4} ${x+16+j*8} ${y+16} Q${x+12+j*8} ${y+22} ${x+8+j*8} ${y+16}Z" fill="${C6[(i+j*3)%6]}"/>`).join('')}`,
   (x,y,i)=>`${[[8,18],[16,12],[24,18],[12,24],[20,24]].map(([a,b2],j)=>`<circle cx="${x+a}" cy="${y+b2}" r="5" fill="${C6[(i+j)%6]}"/>`).join('')}<path d="M${x+6} ${y+26} H${x+26} L${x+19} ${y+46} H${x+13}Z" fill="#FFF4FA"/>`,
   (x,y,i)=>`<path d="M${x+6} ${y+34} H${x+26} L${x+23} ${y+46} H${x+9}Z" fill="#C99A6A"/><path d="M${x+16} ${y+34} V${y+20}" stroke="#4FA84A" stroke-width="2.4"/>${Array.from({length:8},(_,j)=>`<ellipse cx="${x+16}" cy="${y+10}" rx="2.6" ry="5" transform="rotate(${j*45} ${x+16} ${y+16})" fill="#FFD24D"/>`).join('')}<circle cx="${x+16}" cy="${y+16}" r="4" fill="#A8683E"/>`]}};
 function shelfSVG(k){const S0=SHELF[k];if(!S0)return '';let d=`<rect x="256" y="88" width="240" height="230" rx="6" fill="#F7D9B8" stroke="#E2BE96" stroke-width="2"/>`;
  [0,1,2,3].forEach(r=>{const y=88+r*52;d+=`<rect x="256" y="${y+46}" width="240" height="7" fill="#C98A5A"/>`+row(r,y,S0.r[r])+`<rect x="${256+240*.42}" y="${y+47}" width="32" height="5.6" rx="2" fill="#FFF6A0"/>`});
  d+=`<rect x="324" y="40" width="104" height="24" rx="10" fill="${S0.c}"/><text x="376" y="57.2" text-anchor="middle" font-size="14.4" font-weight="700" fill="#fff">${S0.t}</text>`;return d}
 window.__g27shelf=shelfSVG;
 Object.assign(T27,{ca_candy:'今天是糖果店！',ca_flower:'今天是花店！'});
 function caInit(){const P=window.__P24;if(!P||!P.CA24)return false;const C=P.CA24;
  const more={fruit:[['i:g27pine','鳳梨'],['🧃','果汁']],bakery:[['i:g27cup','杯子蛋糕'],['🧃','果汁']],book:[['i:g27ruler','尺'],['i:g27crayon','蠟筆'],['✂️','剪刀']],toy:[['🪀','溜溜球'],['🪁','風箏']]};
  Object.entries(more).forEach(([k,a])=>{const it=C.shop[k]&&C.shop[k].it;if(!it)return;a.forEach(x=>{if(!it.some(y=>y[1]===x[1]))it.push(x)})});
  if(!C.shop.g27candy){C.shop.g27candy={n:'糖果店',it:[['🍬','糖果'],['🍭','棒棒糖'],['🍫','巧克力'],['🍪','餅乾'],['i:g27cup','杯子蛋糕'],['🍦','冰淇淋']]};C.big.g27candy=[['i:g27jar','一大罐糖果']]}
  if(!C.shop.g27flower){C.shop.g27flower={n:'花店',it:[['🌷','鬱金香'],['i:g27rose','玫瑰花'],['🌻','向日葵'],['🌸','櫻花'],['i:g27pot','小盆栽'],['i:g27bouq','花束']]};C.big.g27flower=[['i:g27bouq','大花束']]}
  return true}
 caInit();
 if(SCREENS.cashier){const _c=SCREENS.cashier;SCREENS.cashier=function(){caInit();const r=_c.apply(this,arguments);
  try{const root=document.querySelector('#screen .cashier');const k=root&&root.dataset.p24;const f=root&&root.querySelector('.cfloor');
   const bg=f&&f.querySelector('svg.bg');
   if(bg&&SHELF[k]&&!bg.querySelector('.g27shelf')){const t=[...bg.querySelectorAll('text')].find(x=>['牛奶餅乾','文具用品','好玩玩具'].includes(x.textContent));
    let el=t;while(el&&el.parentNode!==bg)el=el.parentNode;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','g27shelf');g.innerHTML=shelfSVG(k);
    if(el)el.after(g)}}catch(e){console.log('g27 shelf',e)}return r}}
 {const st=document.createElement('style');st.textContent='.cashier .cfloor svg.g27shelf{pointer-events:none}';document.head.appendChild(st)}
}

/* ---------- 5. 小小郵差：中等以上，門牌是學過的數字或注音；住戶是章節裡認識的朋友 ---------- */
{const ZY=['ㄅ','ㄆ','ㄇ','ㄈ','ㄉ','ㄊ','ㄋ','ㄌ','ㄍ','ㄎ','ㄏ','ㄐ','ㄑ','ㄒ','ㄓ','ㄔ','ㄕ','ㄖ','ㄗ','ㄘ','ㄙ','ㄧ','ㄨ','ㄩ','ㄚ','ㄛ','ㄜ','ㄝ','ㄞ','ㄟ','ㄠ','ㄡ','ㄢ','ㄣ','ㄤ','ㄥ','ㄦ'];
 // 學到第幾章會哪些注音（第 1～20 章 ㄅ～ㄒ 14 個、第 21～40 章 ㄓ～ㄘ、41～44 ㄙㄧㄨㄩ、46～49 ㄚㄛㄜㄝ、51～55 其他）
 const zyLearned=()=>{const c=S.chDone|0;let n=c>20?14:Math.min(14,8+Math.max(0,c-10));if(c>40)n=20;[[42,21],[43,22],[44,23],[45,24],[47,25],[48,26],[49,27],[50,28]].forEach(([k,m])=>{if(c>=k)n=m});if(c>=52)n=37;return ZY.slice(0,Math.max(8,n))};
 const numMax=()=>(S.chDone|0)>=42?99:(S.chDone|0)>=31?50:20;
 const PP={kind:null,use(r,mode){return mode==='hard'?r%3!==0:r%2===1},
  q(h){return h.zy?T27.pp_zyq:`要送到${h.n}號的家！`},again(h){return h.zy?T27.pp_zyagain:'再看一看，信上是幾號？'}};
 Object.assign(T27,{pp_zyq:'找一找，門牌上的注音跟信上一樣的家！',pp_zyagain:'再看一看，信上是哪一個注音？',pp_go:'要送到',pp_hao:'號的家！'});
 window.__g27pp=PP;
 const _pn=ppNums;ppNums=function(H){const r=_pn.apply(this,arguments);try{if(S.screen!=='postgame'&&S.screen!=='park')return r;const mode=S.diff==='easy'?'easy':S.diff==='hard'?'hard':'mid';if(mode==='easy'){PP.kind=null;return r}
  PP.kind=window.__g27ppForce||(Math.random()<.5?'zy':'num');
  if(PP.kind==='zy'){const L=zyLearned();const pick=[];const pool=L.slice();while(pick.length<H.length&&pool.length){pick.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])}pick.sort((a,b)=>ZY.indexOf(a)-ZY.indexOf(b));H.forEach((h,k)=>{h.n=pick[k];h.zy=1})}
  else{const mx=numMax(),lo=6;const set=new Set();while(set.size<H.length)set.add(lo+Math.floor(Math.random()*(mx-lo+1)));const ns=[...set].sort((a,b)=>a-b);H.forEach((h,k)=>{h.n=ns[k];h.zy=0})}}catch(e){console.log('g27 ppNums',e)}return r};
 const zyFont=s=>String(s).replace(/(<text[^>]*style="font:800 )([\d.]+px) var\(--latin\)("[^>]*>)(ㄅ|ㄆ|ㄇ|ㄈ|ㄉ|ㄊ|ㄋ|ㄌ|ㄍ|ㄎ|ㄏ|ㄐ|ㄑ|ㄒ|ㄓ|ㄔ|ㄕ|ㄖ|ㄗ|ㄘ|ㄙ|ㄧ|ㄨ|ㄩ|ㄚ|ㄛ|ㄜ|ㄝ|ㄞ|ㄟ|ㄠ|ㄡ|ㄢ|ㄣ|ㄤ|ㄥ|ㄦ)(<\/text>)/g,(m,a,px,b,z,e)=>a+px+' var(--cjk)'+b+z+e);
 const numFit=s=>String(s).replace(/(<text x="96" y="63"[^>]*style="font:800 )34px( var\(--latin\)">)(\d\d)(<\/text>)/,'$128px$2$3$4');
 function ppInit(){const P=window.__PP24;if(!P||P.__g27)return;P.__g27=1;
  const _h=P.house,_l=P.letter,_r=P.res;
  P.house=function(h){return zyFont(_h.apply(this,arguments))};
  P.letter=function(h,lm,r){return numFit(zyFont(_l.apply(this,arguments)))};
  P.res=function(n){try{const c=S.chDone|0;const seen=new Set(),L=[];CHAPTERS.slice(0,c).forEach(C=>(C.levels||[]).forEach(l=>{const k=l&&l.helper;if(k&&k!=='star'&&!seen.has(k)&&AN[k]){seen.add(k);L.push(k)}}));
    if(L.length>=8){for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L.slice(0,n)}}catch(e){console.log('g27 res',e)}return _r.apply(this,arguments)}}
 ppInit();
 try{if(window.PK96){const _q=PK96.ppNumQ,_a=PK96.ppNumAgain;PK96.ppNumQ=function(n){if(PP.kind){const h={n,zy:PP.kind==='zy'};return PP.q(h)}return _q.apply(this,arguments)};
  PK96.ppNumAgain=function(){if(PP.kind)return PP.again({zy:PP.kind==='zy'});return _a.apply(this,arguments)}}}catch(e){console.log('g27 pk96',e)}
 if(SCREENS.postgame){const _p=SCREENS.postgame;SCREENS.postgame=function(){ppInit();return _p.apply(this,arguments)}}
}

/* __G27_PARK_MORE__ */
}catch(e){console.log('n27i_park',e)}}).toString()+')()')})();
