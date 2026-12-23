/* ================= 接進遊戲 ================= */
const NEW33={
 0:['小松鼠說：「我的小燈籠不亮了，晚上看不到回家的路！」','樹洞旁邊，有好多小小的光，一閃一閃飛過來。','原來是螢火蟲！牠們飛在小松鼠前面，照亮了小路。','小松鼠平安到家了，牠說：謝謝你們，晚安！'],
 1:['小鴨子說：「我最小的弟弟不見了，剛剛還在湖邊玩！」','蘆葦後面，傳來小小的聲音：呱、呱、呱。','找到了！鴨弟弟在追一片漂在水上的葉子。','大家排成一排，慢慢游回家，吃晚餐囉！'],
 2:['小貓咪說：「糟糕！跳舞的音樂盒沒有聲音了！」','打開蓋子看一看，小齒輪上卡著一顆亮片。','輕輕拿出亮片，音樂盒又叮叮咚咚唱起歌來。','大家手牽手跳舞，小貓咪說：今天的音樂最好聽！'],
 3:['小刺蝟說：「恐龍化石少了一塊骨頭，拼不起來！」','地上有一排小腳印，一直走到窗戶下面。','原來是小狗以為骨頭是點心，把它藏在墊子下面。','骨頭放回去，大恐龍完成了！小狗說：下次我會先問。'],
 4:['小青蛙說：「天上的彩虹，少了一個顏色！」','雲後面，躲著一道藍藍的光，好像很害羞。','小青蛙輕輕唱歌，藍色慢慢滑下來，回到彩虹上。','七個顏色都到齊了，彩虹比昨天還要亮！'],
 5:['小章魚說：「我的貝殼帽子，被海水沖走了！」','大家往前游，珊瑚上面有一個亮亮的東西。','原來是小螃蟹撿到帽子，正在幫它擦乾淨。','小章魚戴好帽子，伸出八隻長長的腳，和小螃蟹擊掌！'],
 6:['小鳥說：「我要送信給雲朵女王，可是風太大，飛不上去！」','蝴蝶和蜜蜂也來了，大家排在一起，一個跟著一個飛。','風變小了，熱氣球慢慢升上來，小鳥坐在籃子裡休息一下。','信送到了！雲朵女王好開心，變成了一朵愛心雲。'],
 7:['雪人說：「我的紅圍巾不見了，脖子空空的！」','雪地上，有一條紅紅的線，彎彎曲曲往前走。','原來小企鵝撿到圍巾，拿來當小被子，蓋在小海豹身上。','小海豹睡醒了，把圍巾還給雪人，還送他一個大抱抱！'],
 8:['小老鼠說：「我做了一個大蛋糕，可是搬不動！」','小豬來了，小貓咪來了，小蜜蜂也飛來了。','大家一起數一、二、三，慢慢把蛋糕抬到桌上。','蛋糕切成一樣大，每個人都有一塊，吃完記得去刷牙！'],
 9:['獅子船長說：「合唱團要唱歌了，可是我好緊張，唱不出聲音！」','大象太空人說：「我也會緊張，我們先一起深呼吸。」','吸氣，呼氣，獅子船長張開嘴巴，大聲唱出第一句！','天上的星星聽到歌聲，一顆一顆睜開眼睛，跟著唱起來了！'],
 10:['小鳥郵差說：「有一封信沒有寫名字，不知道要送給誰！」','信封上畫著一頂高高的白帽子，聞起來香香的。','原來是麵包店的小豬！這封信是奶奶寄給他的。','小豬請大家吃剛出爐的麵包，小星星說：好香喔！'],
 11:['台灣黑熊說：「糟糕，我的環島車票找不到了！」','小石虎看一看，說：「你的背包後面，有一個小口袋。」','車票就在小口袋裡，和一顆橘子放在一起。','嘟嘟，火車載大家回家囉！黑熊把橘子分給大家吃。'],
 12:['小企鵝說：「我想寄明信片給媽媽，可是我還不會寫字。」','小貓咪說：「那就用畫的！」大家拿出彩色筆。','小企鵝畫了飛機、金字塔，還有自己開心的臉。','明信片飛回家了，企鵝媽媽看了好多遍，笑得好開心。'],
 13:['小熊說：「我不小心踩到小刺蝟的花，怎麼辦？」','小熊走到小刺蝟前面，小聲說：「對不起。」','小刺蝟說：「沒關係，我們一起把花扶起來。」','過了幾天，花又站得直直的，還開出一朵新的！'],
 14:['小星星說：「回到天空以後，我一定會好想念大家。」','小狗說：「我們做一本相簿，把照片都貼進去！」','貓頭鷹老師、小兔子、小青蛙，每個人都畫了一張卡片。','小星星抱著相簿飛上天空，變成最亮的那一顆！'],
 45:['斑斑說：「小斑點狗的消防帽太大了，一直蓋住眼睛！」','斑斑打開一個箱子，裡面有大大小小的帽子。','這頂太大，這頂太小，最後一頂剛剛好！','小斑點狗戴好帽子，學斑斑站得直直的，敬個禮！'],
 46:['黑熊警察說：「有人送來一隻迷路的玩具熊，它一定很想家。」','玩具熊的腳底，有一顆小小的黃色星星。','小松鼠跑來說：「那是我的！星星是奶奶縫上去的。」','錢包和玩具熊都找到主人了，黑熊警察說：謝謝你們幫忙！'],
 47:['小貓咪說：「水看起來好深，我有一點怕。」','浪浪教練說：「我們先坐在池邊，用腳踢踢水。」','雷停了，太陽出來了。大人牽著小貓咪，慢慢走進淺水區。','小貓咪說：明天我還要來！浪浪教練說：好，記得請大人陪你來！'],
 48:['小橘說：「我的鈴鐺怎麼了？叮鈴鈴變得好小聲！」','小橘慢慢停到旁邊，下車請大人幫忙看一看。','原來鈴鐺裡面，卡了一片小樹葉，拿出來就好了！','叮鈴叮鈴！小橘說：鈴鐺又大聲唱歌了，謝謝你！'],
 49:['浪浪說：「小偵探，廚房有奇怪的聲音：咚、咚、咚！」','大家輕輕走過去看，聲音從水龍頭那邊傳來。','原來是水龍頭沒有關緊，水一滴一滴掉進盆子裡。','把水龍頭關緊，盆子裡的水，請大人拿去澆花。小偵探，任務完成！'],
 50:['嘀嘀說：「我打電話給住得好遠好遠的朋友，可是沒有人接。」','轉一轉地球儀，朋友住的地方，現在暗暗的。','原來朋友那邊是晚上，他正在睡覺呢！','台灣天黑的時候，電話響了。朋友說：早安！嘀嘀說：晚安！'],
 51:['嘀嘀說：「大地圖少了一小塊，是哪裡不見了？」','風把那一小塊吹到海面上，海豚看見了。','海豚用嘴巴輕輕頂著，把小拼圖送回來。','拼上去，剛剛好！那一小塊，就是我們住的台灣。'],
 52:['滴滴說：「前面有一顆大石頭，我過不去！」','旁邊又來了好多小水滴，一滴、兩滴、三滴。','大家手牽手，咕嚕咕嚕，從石頭旁邊繞過去了！','滴滴游進大海，說：朋友越多，力氣越大！'],
 53:['駱駝爺爺說：「小駱駝走累了，牠想聽一個故事。」','長頸鹿說草原的故事，樹懶慢慢地說雨林的故事。','小企鵝說：「在冰原，我們會靠在一起，這樣就不冷了。」','小駱駝聽完故事，靠在爺爺身邊，甜甜地睡了。'],
 54:['大樹爺爺說：「春天，鳥媽媽在我的樹枝上做了窩，孵出一隻小鳥。」','夏天，葉子像一把大傘，幫小鳥擋太陽，小鳥學會飛了。','秋天，葉子一片一片飄下來，小鳥在葉子中間飛來飛去。','冬天，大樹爺爺休息了。小鳥說：明年春天，我再回來看你！']};
// 每一頁說話的朋友（頭像）；''＝旁白
const SPK33={0:['squirrel','','','squirrel'],1:['duck','','',''],2:['kitten','','','kitten'],3:['hedgehog','','','dog'],4:['frog','','',''],5:['an:octopus','','',''],6:['bird','','',''],7:['#snowman','','',''],8:['mouse','','',''],9:['@lioncap','elephant','',''],
 10:['bird','','','star'],11:['blackbear','leopardcat','',''],12:['penguin','kitten','',''],13:['bear','bear','hedgehog',''],14:['star','dog','',''],45:['firedog46','','',''],46:['bearcop47','','squirrel','bearcop47'],47:['@kitswim','otter48','','@kitswim'],
 48:['cat49','','','cat49'],49:['otter48','','',''],50:['an:didi51','','','an:didi51'],51:['an:didi51','','',''],52:['drop53','','','drop53'],53:['camel54','','penguin',''],54:['tree55','','','bird']};
const NM33={squirrel:'小松鼠',duck:'小鴨子',kitten:'小貓咪',hedgehog:'小刺蝟',dog:'小狗',frog:'小青蛙','an:octopus':'小章魚',bird:'小鳥','#snowman':'雪人',mouse:'小老鼠',lion:'獅子船長','@lioncap':'獅子船長',elephant:'大象太空人',star:'小星星',blackbear:'台灣黑熊',leopardcat:'小石虎',penguin:'小企鵝',bear:'小熊',
 firedog46:'斑斑',bearcop47:'黑熊警察','@kitswim':'小貓咪',otter48:'浪浪',cat49:'小橘','an:didi51':'嘀嘀',drop53:'滴滴',camel54:'駱駝爺爺',tree55:'大樹爺爺'};
const IDX33={};Object.keys(NEW33).forEach(c=>NEW33[c].forEach((t,j)=>{IDX33[t]=[+c,j]}));
/* 遊戲現有的圓潤全身；an:xxx＝animal() 的圖（拿掉 data-an，不讓故事頁的「頭變全身」再換一次） */
function B(k,pose){try{if(k.slice(0,3)==='an:')return String(animal(k.slice(3))||'').replace(/ data-an="[^"]*"/g,'');
 if(R26K.includes(k)&&pose){const s=ROUND26(k,pose);if(s)return String(s).replace(/ data-an="[^"]*"/g,'')}
 return String(roundBody(k,pose==='wave'?'wave':'stand')||'').replace(/ data-an="[^"]*"/g,'')}catch(e){console.log('st33 body',k,e);return ''}}
const heroSVG33=()=>{let h='';try{h=princess(S.look)}catch(e){}return h.replace(/viewBox="0 0 120 172"/,'viewBox="6 0 106 172" overflow="visible"')};
const inX=(html,cls)=>{const t=document.createElement('div');t.innerHTML=html;const e=t.firstElementChild;if(e&&cls)e.setAttribute('class',cls);return e};
/* 場景裡本來就有的小動物：先全部收起來，排好角色以後，跟角色沒有疊到、也不是同一種朋友的才出來 */
const KIC={'🐿️':'squirrel','🐰':'bunny','🦔':'hedgehog','🦆':'duck','🐸':'frog','🐱':'kitten','🦋':'an:butterfly','🐬':'an:dolphin','🦀':'an:crab','🐙':'an:octopus','🐦':'bird','🐧':'penguin','🐻':'bear','🐶':'dog'};'🐭🐹🐮🐄🐷🐔🐓🐤🐥🐣🐼🐨🦊🦁🐯🐵🐒🐘🦒🐢🐑🐏🐴🦄🦉🐝🐞🐟🐠🐡🦕🦖🐳🐋🐌🦓🐫🐪🦌🦩🦜🦛🦥🦘🦦🐇🐕🐈🐿'.match(/./gu).forEach(e=>{if(!KIC[e])KIC[e]='x:'+e});
let KSG=null;const ksig=()=>{if(KSG)return KSG;KSG=[];Object.keys(KIC).forEach(e=>{const m=(IC0(e).match(/ d="[^"]{24,}"/g)||[]).sort((a,b)=>b.length-a.length)[0];if(m)KSG.push([m.slice(4,60),KIC[e]])});return KSG};
const IC0=e=>{try{return String(ICONART[e]||'')}catch(_){return ''}};
function tagKids(bg,row,ex,c){try{const same=new Set(ex?[ex]:[]);row.forEach(it=>{if(it===hero||it[0]===hero)return;if(/^@(pair|poolsit)/.test(it[0])){same.add('kitten');return}if(it[0]==='@octofive'){same.add('an:octopus');same.add('an:crab');return}const k=it[0].replace(/^@lioncap/,'lion').replace(/^@dolpush/,'an:dolphin').replace(/^@octohat/,'an:octopus').replace(/^@kitswim|^@mamacat/,'kitten').replace(/^@penmom|^@huddle|^#sealnap/,'penguin').replace(/^#ducks\w+|^#duckLeaf/,'duck').replace(/^#scarf|^@pigchef/,'pig');same.add(k)});
 const mark=(e,k)=>{e.classList.add('st33bk');if(k&&(same.has(k)||same.has(k.replace('an:',''))))e.classList.add('no')};
 bg.querySelectorAll('.c33k').forEach(e=>mark(e,''));
 bg.querySelectorAll('path[d^="M-2.6 -29"]').forEach(e=>{const g=e.closest('g');if(g&&g!==bg)mark(g,'penguin')});
 // 沙漠遠遠的小駱駝：跟故事的小駱駝疊在一起，一定收起來
 if(c===53)bg.querySelectorAll('ellipse[rx="26.0"][ry="3.0"]').forEach(e=>{const g=e.parentNode;if(g&&g!==bg&&g.tagName==='g'){mark(g,'');g.classList.add('no')}});
 // 場景裡的小東西（海馬、火箭、盆栽…）：先記起來，小寵物站到前面就收起來，才不會從牠頭上冒出來
 bg.querySelectorAll('g[transform]').forEach(e=>{const n=e.outerHTML.length;if(n>380&&n<9000&&!e.closest('.st33bk,.st33ob')&&!/rd4/.test(e.getAttribute('class')||''))e.classList.add('st33ob');if(c===5&&/^<g[^>]*>\s*(<[^>]*>\s*){0,3}<path[^>]*d="M2 -2Q14 6 6 14/.test(e.outerHTML))e.classList.add('sh')});   // 南極場景的企鵝（n33c 的 peng）
 bg.querySelectorAll('.a24f>*,.a24b>*').forEach(e=>{const h=e.innerHTML;const q=ksig().find(x=>h.indexOf(x[0])>=0);if(q)mark(e,q[1])})}catch(e){console.log('st33 kids',e)}}
/* 其他章、原本的故事頁：場景裡的小動物也一樣——跟主角、朋友、寵物、小道具疊到的不出現，沒疊到的留著 */
function facesOf(bg){const o=new Set();bg.querySelectorAll('.c33k').forEach(e=>o.add(e));
 bg.querySelectorAll('.blink').forEach(b=>{if(b.closest('.c33k,defs'))return;let t=b.closest('.a30xwk');if(!t){let e=b.parentNode;while(e&&e!==bg&&e.nodeType===1&&e.tagName.toLowerCase()==='g'){if(/scale\(/.test(e.getAttribute('transform')||'')&&e.childElementCount>=6){if(e.querySelectorAll('.blink').length>2)break;t=e}e=e.parentNode}}if(t)o.add(t)});
 bg.querySelectorAll('.a24f>*,.a24b>*').forEach(e=>{const h=e.innerHTML;if(ksig().some(x=>h.indexOf(x[0])>=0))o.add(e)});
 // 企鵝、海馬、兔子燈、遠遠的小駱駝：從認得的那一筆往外找到整隻
 bg.querySelectorAll('path[d^="M-2.6 -29"],path[d^="M2 -2Q14 6 6 14"],path[d^="M-10 -40 Q0 -30 14 -40"],ellipse[rx="26.0"][ry="3.0"]').forEach(e=>{let g=e.closest('g');if(!g||g===bg)return;const w=g.getBoundingClientRect().width;let q=g.parentNode;while(q&&q!==bg&&q.tagName==='g'){const r=q.getBoundingClientRect().width;if(!w||r>w*1.35)break;g=q;q=q.parentNode}o.add(g)});
 // 其他畫法的（水母、小魚、鯨魚、海豹、蝸牛、雪人…）：從小小深色的眼睛往外找，找到還不超過畫框四分之一的那一整隻；有方塊或字的（汽車、櫃子、收銀機）不算
 const F=(bg.closest('.scene')||bg).getBoundingClientRect(),mw=F.width*.25,mh=F.height*.25;bg.querySelectorAll('.a30xwk,.a30xswim').forEach(e=>{const q=e.getBoundingClientRect();if(q.width<=mw&&q.height<=mh&&!e.parentNode.closest('.a30xwk,.a30xswim')&&![...o].some(x=>x.contains(e)||e.contains(x)))o.add(e)});   // 會走動、游動的（小船上的小動物、牛羚、小魚）
  bg.querySelectorAll('ellipse[cy="-14"][rx="12"][ry="8"],ellipse[cy="-22"][rx="12"][ry="7"]').forEach(e=>{const g=e.closest('g');if(g&&g!==bg&&!g.closest('.st33bk'))o.add(g)});   // 斑馬、長頸鹿
  bg.querySelectorAll('circle,ellipse').forEach(e=>{const m=/^#([0-9a-f]{6})$/i.exec(e.getAttribute('fill')||'');if(!m)return;const v=parseInt(m[1],16);if((v>>16)+(v>>8&255)+(v&255)>250||+(e.getAttribute('opacity')||1)<.5||e.closest('defs'))return;const r=e.getBoundingClientRect();if(r.width<1||r.width>14||r.height>14)return;
  let g=e.parentNode,t=null;while(g&&g!==bg&&g.tagName==='g'){if(o.has(g))return;const q=g.getBoundingClientRect();if(q.width>mw||q.height>mh)break;t=g;g=g.parentNode}if(!t||t.closest('.fl1221')||/^<g[^>]*><path d="M0 0V/.test(t.outerHTML))return;   // 故事要用的表情臉、掛在繩子上的小魚燈不算
  if(t.querySelector('rect,text,image,use')&&!(t.childElementCount<20&&t.querySelector('ellipse[rx="13.8"][ry="2.6"],ellipse[rx="15"][ry="2.4"]')))return;   // 雪人的帽子是方塊，要算
 const q=t.getBoundingClientRect();if(q.width<9||q.width<r.width*3||/rd4/.test(t.getAttribute('class')||''))return;o.add(t)});return o}
function tagGen(sc){if(sc.__k33)return;sc.__k33=1;const bg=sc.querySelector(':scope>svg.bg')||sc.querySelector(':scope>svg');if(!bg)return;try{facesOf(bg).forEach(e=>{if(!e.closest('.st33bk')&&!e.querySelector('.st33bk')){e.classList.add('st33bk');e.classList.remove('st33ob','hid')}})}catch(e){console.log('st33 faces',e)}}
const boxG=a=>[...a.children,...a.parentNode.querySelectorAll(':scope>.st27prop')].map(x=>{if(x.classList.contains('fbempty')||x.classList.contains('st19comp'))return null;const i=x.tagName.toLowerCase()==='svg'?x:x.querySelector('svg');if(!i)return null;const v=i.getBoundingClientRect();if(v.width<4)return null;let t=0;try{t=parseFloat((getComputedStyle(x).translate||'0').split(' ')[0])||0}catch(e){}return {l:v.left-t,r:v.right-t,t:v.top,b:v.bottom}}).filter(Boolean);
function settle33(sc){try{if(!sc||!sc.isConnected||!sc.__k33)return;const a=sc.querySelector('.actors');if(!a)return;const F=sc.getBoundingClientRect();
 const off=el=>{let t=0;try{t=parseFloat((getComputedStyle(el).translate||'0').split(' ')[0])||0}catch(e){}return el.classList.contains('actors')?0:t};
 const bx=!sc.classList.contains('s33')?boxG(a):[...a.querySelectorAll('.st33i')].map(x=>{const v=x.firstElementChild.getBoundingClientRect(),t=off(x);return {l:v.left-t,r:v.right-t,t:v.top,b:v.bottom}});const pc=sc.querySelector(':scope>.st19comp');let pb=null;if(pc){const v=pc.getBoundingClientRect(),t=off(pc);pb={l:v.left-t,r:v.right-t,t:v.top,b:v.bottom};bx.push(pb)}
 placePt(sc);sc.querySelectorAll('.st33ob').forEach(e=>{e.classList.remove('hid');const near=e.classList.contains('sh')?bx:pb?[pb]:[];if(!near.length)return;const r=e.getBoundingClientRect();if(r.width<20||r.height<20||r.width>F.width*.3||r.height>F.height*.32)return;if(near.some(q=>{const ix=Math.min(r.right,q.r)-Math.max(r.left,q.l),iy=Math.min(r.bottom,q.b)-Math.max(r.top,q.t);return ix>0&&iy>0&&ix*iy>r.width*r.height*.16}))e.classList.add('hid')});
 sc.querySelectorAll('.st33bk:not(.no)').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;const m=r.width*.12;const cut=r.left<F.left-r.width*.1||r.right>F.right+r.width*.1||r.bottom>F.bottom+r.height*.02;   // 被畫框切掉一半的也不要
  const hit=cut||bx.some(q=>r.left+m<q.r&&r.right-m>q.l&&r.top<q.b&&r.bottom>q.t);e.classList.toggle('ok',!hit)})}catch(e){console.log('st33 settle',e)}}
window.__s33fit=sc=>{if(!sc||!sc.classList)return;tagGen(sc);[150,420,1000,2200].forEach(t=>setTimeout(()=>settle33(sc),t))};window.__s33faces=facesOf;
// 一頁的畫面：場景＋天空＋地面＋一排角色和小道具＋前面（水花）
function scene33(c,j,P0){const p=(PG33[c]||[])[j];if(!p)return null;const m=/^P(\d)$/.exec(p[0]);const has=q=>q&&q.scene&&q.scene.querySelector('.actors');
 const base=(m&&has(P0[+m[1]])&&P0[+m[1]])||(P0||[]).find(has);if(!base)return null;
 const sc=base.scene.cloneNode(false);sc.classList.add('s33');const ob=base.scene.querySelector('svg.bg')||base.scene.querySelector(':scope>svg');
 let bg=ob?ob.cloneNode(!!m):null;
 if(!m){let inner='';try{inner=CHBG[p[0]](800,400)}catch(e){console.log('st33 bg',p[0],e)}if(bg)bg.innerHTML=inner||ob.innerHTML;if(bg&&inner){bg.setAttribute('viewBox','0 0 800 400')}}
 if(bg){bg.setAttribute('preserveAspectRatio','xMidYMax slice');sc.appendChild(bg)}
 if(bg)tagKids(bg,p[1],c===6?'bird':'',c);
 [sky33(p),gnd33(p)].forEach(s=>{if(s){const e=inX(s);if(e)sc.appendChild(e)}});
 const a=document.createElement('div');a.className='actors';a.dataset.rmin=rowMin33(p);
 if((p[3]||[]).includes('lane'))sc.classList.add('s33l');
 const UPS=it=>it[3]?`;position:relative;bottom:${it[3]}%`:'';   // 第 4 個數字：往上抬（站在車道後面的草地上）
 a.innerHTML=p[1].map(it=>it===hero||it[0]===hero?`<span class="st33i" style="height:${it===hero?100:it[2]}%${it===hero?'':UPS(it)}">${heroSVG33()}</span>`:`<span class="st33i" style="height:${it[2]}%${UPS(it)}">${itemSVG33(it)}</span>`).join('');
 // 角色和道具已經很多的頁，寵物不擠進來（不然整排要縮小）；很寬的畫面（手機橫放）放得下就留著
 let rw=0;a.querySelectorAll('.st33i').forEach(x=>{const v=/viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/.exec(x.innerHTML);if(v)rw+=v[1]/v[2]*parseFloat(x.style.height)/100});
 if(p[5]||rw>(WIDE33()?2.9:1.62))a.insertAdjacentHTML('beforeend','<i class="small" hidden></i>');
 sc.appendChild(a);const f=front33(p);if(f){const e=inX(f);if(e)sc.appendChild(e)}addPt(sc,c,j);return sc}
function fix33(c,list,P0){if(!NEW33[c]||!list)return list;
 list.forEach(p=>{if(!p||typeof p.t!=='string'||p.__s33)return;const q=IDX33[p.t];if(!q||q[0]!==c)return;p.__s33=1;let v=null,done=0;const old=p.scene;
  Object.defineProperty(p,'scene',{configurable:true,enumerable:true,get(){if(!done){done=1;try{v=scene33(c,q[1],P0)||old}catch(e){console.log('st33 scene',c,q[1],e);v=old}}return v},set(x){done=1;v=x}})});return list}
const ENDCH33=[4,9,14,49,54],PASS33={c:-1};
function hook33(){const ST26=window.ST26;if(!ST26||ST26.__s33)return false;ST26.__s33=1;Object.assign(ST26.NEW||(ST26.NEW={}),NEW33);
 const _plan=ST26.plan,_list=ST26.list,_av=ST26.avatar;
 ST26.plan=function(r,P0){const q=_plan?_plan.apply(this,arguments):r;try{if(q&&NEW33[q.c])(q.segs||[]).forEach(s=>fix33(q.c,s.pages,P0))}catch(e){console.log('st33 plan',e)}return q};
 ST26.list=function(mode,c,K,pl,P0,arg){
  if(mode==='st33end'){if(!NEW33[c])return null;const e={i:'st33',t:NEW33[c][3],say:[NEW33[c][3]],scene:null,scroll:null,names:null,part:'end33'};fix33(c,[e],P0);
   return {list:[e],endLabel:'看大結局',onEnd:()=>{PASS33.c=c;go(arg&&arg.to||'chend')}}}
  const o=_list?_list.apply(this,arguments):null;try{if(o&&o.list&&NEW33[c])fix33(c,o.list,P0)}catch(e){console.log('st33 list',e)}return o};
 ST26.avatar=function(t){const q=IDX33[String(t||'')];if(q){const k=(SPK33[q[0]]||[])[q[1]];if(!k)return null;try{const s=/^[#@]/.test(k)?itemSVG33([k,[],100]):B(k,'stand');if(s)return {h:s,n:NM33[k]||''}}catch(e){}return null}return _av?_av.apply(this,arguments):null};
 return true}
if(!hook33())setTimeout(hook33,0);
/* 破關小劇場（季末以外）：字幕換成這章的結局，旁邊的角色也換成這個故事的朋友 */
const SV=(w,h,s)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" overflow="visible">${s}</svg>`;
const I33=(k,a)=>()=>itemSVG33([k,a||[],100]),B33=(k,p)=>()=>B(k,p),K33=(vb,f)=>()=>{const [x,y,w,h]=vb;return `<svg viewBox="${x} ${y} ${w} ${h}" aria-hidden="true" overflow="visible">${f()}</svg>`},IC=e=>()=>{try{return ICONART[e]||''}catch(_){return ''}};
const FF1=()=>SV(60,60,FF(30,32,1.200));
const DECO33={
 0:[[I33('#treehome'),'pop',9,60,24],[B33('squirrel','up'),'bob',88,62,14],[FF1,'fly',22,20,9],[FF1,'fly',74,14,8],[FF1,'fly',56,26,7]],
 1:[[I33('#ducksRow'),'cross',0,64,24],[B33('duck','up'),'bob',88,62,14]],
 2:[[B33('kitten','up'),'bob',9,60,14],[B33('bunny','up'),'bob',89,60,14],[I33('#mbox',[1,1]),'pop',76,70,13],[IC('🎈'),'rise',22,0,9]],
 3:[[I33('#bones',[0]),'pop',87,58,24],[B33('dog','wave'),'bob',8,62,14],[B33('hedgehog','up'),'bob',20,68,12]],
 5:[[()=>B('an:fish')||'','cross',0,30,8],[I33('@octohat'),'bob',88,60,15],[B33('an:crab'),'bob',10,66,13]],
 6:[[K33([100,0,200,180],()=>SKY.heartcloud()),'pop',50,6,26],[B33('bird','wave'),'bob',10,58,13],[B33('an:butterfly'),'fly',84,26,8],[B33('an:bee'),'fly',72,16,7]],
 7:[[I33('@snowhug'),'pop',10,56,22],[B33('penguin','wave'),'hop',89,64,12],[IC('❄️'),'fall',30,0,5],[IC('❄️'),'fall',66,0,5]],
 8:[[B33('mouse','up'),'bob',9,64,13],[B33('pig','up'),'bob',90,62,14],[I33('#cakeCut'),'pop',77,70,14],[IC('🍪'),'fall',34,0,7],[IC('🍭'),'fall',62,0,7]],
 10:[[I33('#bread'),'pop',9,68,15],[I33('@pigchef',['wave']),'bob',89,60,15],[B33('star','wave'),'fly',76,20,10]],
 11:[[B33('blackbear','wave'),'bob',89,58,16],[B33('leopardcat','wave'),'bob',9,64,14],[I33('#oranges'),'pop',76,72,12]],
 12:[[B33('penguin','wave'),'bob',9,62,14],[I33('@penmom'),'bob',89,56,19],[I33('#pcard',[1]),'pop',76,14,17]],
 13:[[B33('bear','up'),'bob',9,58,16],[B33('hedgehog','up'),'bob',90,64,13],[I33('#flower',['two']),'pop',77,64,15],[IC('🦋'),'fly',50,18,8]],
 45:[[B33('firedog46','wave'),'bob',9,60,15],[I33('@puppy',['ok',1]),'bob',90,64,13]],
 46:[[B33('bearcop47','wave'),'bob',9,58,16],[B33('squirrel','up'),'bob',90,62,14],[I33('#toy',[1]),'pop',78,70,12]],
 47:[[I33('@kitswim',['wave']),'bob',9,62,14],[B33('otter48','wave'),'bob',90,60,15],[I33('@mamacat',[0]),'bob',78,59,20]],
 48:[[B33('an:cat49bike'),'cross',0,62,18],[I33('#bell',['ring']),'pop',86,16,13]],
 50:[[B33('an:didi51'),'bob',9,58,16],[B33('bear','wave'),'bob',90,60,15],[I33('#phone',[1]),'pop',78,72,11]],
 51:[[B33('an:didi51'),'bob',9,58,16],[I33('#map',['ok']),'pop',86,58,24]],
 52:[[B33('drop53','wave'),'bob',9,62,14],[I33('#drops',[5]),'cross',0,68,26]],
 53:[[I33('#bcamel',[1]),'pop',9,74,15],[B33('camel54','wave'),'bob',17,50,21]]};
setTimeout(()=>{try{const TT=window.TH93&&TH93.T93;if(TT)Object.keys(NEW33).forEach(k=>{const c=+k;if(ENDCH33.includes(c)||!TT[c])return;TT[c].line=NEW33[c][3];delete TT[c].b;if(DECO33[c])TT[c].deco=DECO33[c]})}catch(e){console.log('st33 t93',e)}
 /* 第 5、10、15、50、55 章：大結局前先播這章的結局頁（第 5、10 章的大結局是 finale 那個畫面） */
 try{const ON=()=>{try{return !V2.st19off}catch(e){return true}};const _show=show;show=function(name,arg){
  try{if((name==='chend'||name==='finale')&&ENDCH33.includes(S.ch)&&name===(S.ch<10?'finale':'chend')&&ON()&&!S.pmode&&!(window.TH93&&TH93.TH&&(TH93.TH.big||TH93.TH.pass))){if(PASS33.c===S.ch){PASS33.c=-1}else return _show.call(this,'story19',{mode:'st33end',c:S.ch,to:name})}}catch(e){console.log('st33 end',e)}
  return _show.apply(this,arguments)}}catch(e){console.log('st33 show',e)}},0);
window.ST33={NEW:NEW33,PG:PG33,scene:scene33,item:itemSVG33,body:B,PROP,CH,K:{n1,uid,lg,rg,glow,D,E,C,R,P,L,T,SHD,HI,EYE,BL,SM,STARD,TWK,HEART,CLD,FLOW,NOTE,FF,DK,INN}};   // K：畫圖小工具，n33a1／n33a2 也用
const css=document.createElement('style');css.id='st33css';css.textContent=`.scene.s33 .actors>.st33i{display:inline-flex;align-items:flex-end;align-self:flex-end;flex:none}.scene.s33 .actors>.st33i>svg{height:100%;width:auto;overflow:visible;display:block}
.scene.s33l>.st19comp{bottom:20%}
.st33bk{opacity:0;transition:opacity .4s}.st33bk.ok{opacity:1}
.scene.s33>.st33sky,.scene.s33>.st33gnd{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.st33tw{animation:st33tw 2.4s ease-in-out infinite}.st33tw2{animation:st33tw 1.8s ease-in-out infinite}@keyframes st33tw{0%,100%{opacity:1}50%{opacity:.68}}
.st33ff{animation:st33ff 3.2s ease-in-out infinite}@keyframes st33ff{0%,100%{translate:0 0}50%{translate:0 -7px}}
.st33up{animation:st33ff 4s ease-in-out infinite}
.st33nt{animation:st33nt 2s ease-in-out infinite}@keyframes st33nt{0%,100%{translate:0 0;opacity:1}50%{translate:0 -6px;opacity:.94}}
.st33sw{animation:st33sw 3s ease-in-out infinite}@keyframes st33sw{0%,100%{rotate:-2deg}50%{rotate:2.5deg}}
.st33rot{animation:st33rot 9s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes st33rot{to{rotate:360deg}}
.st33z{animation:st33z 2.6s ease-in-out infinite}@keyframes st33z{0%{translate:0 3px;opacity:0}40%{opacity:1}100%{translate:3px -7px;opacity:0}}
.st33dr{animation:st33dr 1.5s ease-in infinite}@keyframes st33dr{0%{translate:0 -4px;opacity:0}25%{opacity:1}100%{translate:0 9px;opacity:.2}}
.lite :is(.st33tw,.st33tw2,.st33ff,.st33up,.st33nt,.st33sw,.st33rot,.st33z,.st33dr){animation:none}
@media (prefers-reduced-motion:reduce){.st33tw,.st33tw2,.st33ff,.st33up,.st33nt,.st33sw,.st33rot,.st33z,.st33dr{animation:none}}`;document.head.appendChild(css);
