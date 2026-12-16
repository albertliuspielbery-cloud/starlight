# 3.1 A31 第二階段（2026-12-15 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 寶石雨：原本掉 7 秒、每 0.43 秒一顆、最多拿 12 顆。改成每次掉的總數隨機 12～24 顆（間隔＝7000÷總數），接幾顆拿幾顆，上限＝那次掉的總數，至少 1 顆。
def rep(o,n,c=1):
    global s
    assert s.count(o)==c,(o[:60],s.count(o));s=s.replace(o,n)
rep("function start(){let caught=0;\n   const iv=setInterval(()=>{if(!rf.isConnected)return clearInterval(iv);if(rf.clientHeight<40||document.hidden)return;const g=document.createElement('button');g.className='fgem';",
    "function start(){let caught=0;const total=12+Math.floor(Math.random()*13);let made=0;try{window.__rain31=total}catch(e){}\n   const iv=setInterval(()=>{if(!rf.isConnected)return clearInterval(iv);if(rf.clientHeight<40||document.hidden)return;if(made>=total)return clearInterval(iv);made++;const g=document.createElement('button');g.className='fgem';")
rep("g.addEventListener('animationend',()=>g.remove());rf.appendChild(g)},reduced?700:430);",
    "g.addEventListener('animationend',()=>g.remove());rf.appendChild(g)},Math.round(7000/total));")
rep("Math.max(1,Math.min(caught,12))","Math.max(1,Math.min(caught,total))",2)

# 小客人每天換一位（家長 12/15 決定：沒做完也每天換；沒做完的那位排到下一輪）＋第 61～65 章排進去＋第二輪送大寶石。
# 跟 9p、9zb 同一招：在 window.__ev 包一層，n25g_visit.js 的程式交給 eval 之前換幾個字（找不到就不動，照原本跑）。
# 這層包在最裡面：9p（20→55）、9zb（55→60）先換，最後才輪到這裡（LAST→65、排隊交給 mods/n31d_visit.js 的 window.__v31q）。
HOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;const done={};const R=(c,a,b)=>c.indexOf(a)>=0?c.split(a).join(b):c;
 window.__ev=function(code){try{if(typeof code==='string'&&!done.v&&code.indexOf('function guestToday(){')>=0&&code.indexOf('function setStep(n){')>=0&&code.indexOf('const lines=g.round>=2?gd.back:gd.card;')>=0){done.v=1;
  code=code.replace(/const LAST=\d+;/,'const LAST=65;');
  const i0=code.indexOf('function guestToday(){'),k0=code.indexOf('done:(+v.cur.step||0)>=3};',i0);
  if(k0>0){const k=k0+'done:(+v.cur.step||0)>=3};'.length;code=code.slice(0,k)+"\n {const Q=window.__v31q;if(Q&&typeof Q.next==='function'){const mx=Math.min(+S.chDone||0,LAST,(CHAPTERS||[]).length);const t=Q.next(v,mx,d);return t?{ch:t[0],round:t[1],step:0,done:false}:null}}"+code.slice(k)}
  code=R(code,'function setStep(n){const c=cur();if(!c)return;if((+c.step||0)<n)c.step=n;','function setStep(n){const c=cur();if(!c)return;if((+c.step||0)<n)c.step=n;if(n>=3&&!c.g31){c.g31=1;try{window.V31&&V31.done&&V31.done(c)}catch(e){}}');
  code=R(code,'const lines=g.round>=2?gd.back:gd.card;','const lines=g.round>=2?((window.__v31r2&&__v31r2.ch&&(__v31r2.ch[g.ch]||__v31r2.ch[String(g.ch)]))||gd.back):gd.card;');
  code=R(code,'const read=()=>sayL([g.round>=2?null:L.card,...lines,L.play].filter(Boolean));','const read=()=>sayL([g.round>=2?((window.__v31r2&&__v31r2.again)||null):L.card,...lines,L.play].filter(Boolean));');
  code=R(code,'if(g.round>=2){setStep(3);doneView(g,gd)}else giftView(g,gd)','giftView(g,gd)');
  code=R(code,'if(!id||g.round>=2){setStep(3);doneView(g,gd);return}','if(g.round>=2&&window.V31&&typeof V31.gem2==="function"){V31.gem2(p,g,()=>{setStep(3);if(S.screen==="visit25")doneView(g,gd)});return}if(!id||g.round>=2){setStep(3);doneView(g,gd);return}');
  code=R(code," if(!(typeof AN!=='undefined'&&AN[o.who])&&!(typeof ICONART!=='undefined'&&ICONART[o.who]))o.who=PHW[ch]||'bunny';"," if(!(typeof AN!=='undefined'&&AN[o.who])&&!(typeof ICONART!=='undefined'&&ICONART[o.who]))o.who=PHW[ch]||'bunny';\n try{const t=guestToday();if(t&&t.ch===ch&&t.round>=2&&window.__v31r2&&__v31r2.again)o.come=__v31r2.again}catch(e){}");
 }}catch(e){try{console.log('a31 visit hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", HOOK)
# 寶石雨：最後一顆也來得及掉（停的時間多等一格）
rep(",900)},7000)}",",900)},7000+Math.round(7000/total))}")

# ---- 3.1 第二階段 b：小遊戲調整（家長 12/15 定案，contract2 第 6 點）——跟上面同一招，別人的 mod 交給 eval 之前換字（找不到就不動） ----
rep("const DANCE_N=8;","const DANCE_N=6;")                       # 王子舞會 8 題 → 6 題
rep("t:0,T:60,y:300","t:0,T:42,y:300")                            # 火箭飛行 60 秒 → 42 秒（短約 3 成）
MGHOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;const done={};const R=(c,a,b)=>c.indexOf(a)>=0?c.split(a).join(b):c;
 window.__ev=function(code){try{if(typeof code==='string'){
  // 雨林盪藤蔓：10 根 → 6 根（第 3 根後選路）、點對馬上盪；玩完把水果帶回客廳（mods/n31d1_minigames.js 的 __vine31done）
  if(!done.vine&&code.indexOf("SCREENS.vine6=function(){")>=0&&code.indexOf('const wait=nextBeatIn();')>=0){done.vine=1;
   code=R(code,'G={diff:VS.diff,step:sq.step,next:sq.start,n:0,total:10,miss:0','G={diff:VS.diff,step:sq.step,next:sq.start,n:0,total:6,miss:0');
   code=R(code,'if(G.n===5&&!G.forked)return fork();','if(G.n===3&&!G.forked)return fork();');
   code=R(code,'const wait=nextBeatIn();','const wait=0;');
   code=R(code,"async function finish(){if(!live())return;const n=gems('vine6Day');","async function finish(){if(!live())return;const n=gems('vine6Day');try{window.__vine31done&&__vine31done(G)}catch(e){}")
   // 3.1 點對馬上盪：選單說明和開始時那句，不再說「跟著鼓聲」（新句子 MG31_v_go，在 dev/s11_data.py）
   code=R(code,"<small>跟著鼓聲，照順序接香蕉！</small>","<small>${(((window.__s11data||{}).MG31||{}).MG31_v_go)||'跟著鼓聲，照順序接香蕉！'}</small>");
   code=R(code,"sayR([T29.v_beat])","sayR([(((window.__s11data||{}).MG31||{}).MG31_v_go)||T29.v_beat])")}
  // 挖化石：刷子大一點、刷 3～4 下就露出；簡單級不問「數一數」
  if(!done.fos&&code.indexOf('const FLV={easy:{brush:44')>=0&&code.indexOf('if(tot&&clr/tot>.58)found(i)')>=0){done.fos=1;
   code=R(code,'const FLV={easy:{brush:44,tol:90,outline:1,shovel:68},mid:{brush:36,tol:68,outline:1,shovel:60},hard:{brush:28,tol:50,outline:0,shovel:52}};','const FLV={easy:{brush:64,tol:90,outline:1,shovel:68},mid:{brush:56,tol:68,outline:1,shovel:60},hard:{brush:48,tol:50,outline:0,shovel:52}};');
   code=R(code,'if(tot&&clr/tot>.58)found(i)','if(tot&&clr/tot>.42)found(i)');
   code=R(code,'const r=L().brush,stg=fast?.18:.9;','const r=L().brush,stg=fast?.4:.95;');
   code=R(code,"  $('#p23paint',ov).onclick=()=>{sfx('pop');hush();ov.remove();openPaint(k,{},e=>toMus(e))};","  if(FX.diff==='easy'){paid=1;first=false;nums.style.display='none';$('#f26row',ov).style.display='none';$('#f26q',ov).textContent='';const g=gems('f26Day');try{confetti()}catch(_){}$('#f26got',ov).textContent=`得到 ${g} 顆寶石！`;$('#p23cgo',ov).style.display='';setTimeout(()=>{try{hush()}catch(_){}sayR([g===3?T26.gem3:T26.gem1])},60)}\n  $('#p23paint',ov).onclick=()=>{sfx('pop');hush();ov.remove();openPaint(k,{},e=>toMus(e))};")}
  // 世界大拼圖：簡單級每次換一組大洲
  if(!done.pz&&code.indexOf("const todo=diff==='easy'?['as','af','na','sa']:shuffle(KS.slice());")>=0){done.pz=1;
   code=R(code,"const todo=diff==='easy'?['as','af','na','sa']:shuffle(KS.slice());","const todo=diff==='easy'?(window.__pz31set?__pz31set():['as','af','na','sa']):shuffle(KS.slice());");
   code=R(code,"sEasy:'拼 4 塊大的，有輪廓線'","sEasy:'拼 4 塊，每次換一組'")}
  // 小小農場：1 盆 → 3 盆（用 2.2 的兩盆版面再加一盆）
  if(!done.farm&&code.indexOf("const PK=two?['cur','cur2']:['cur'];")>=0){done.farm=1;
   code=R(code,"const fmUse=()=>{fmSync();return has('tulip')","const fmUse=()=>{fmSync();return true||has('tulip')");
   code=R(code,"const used=[...(F.sill||[]),F.cur&&F.cur.s,F.cur2&&F.cur2.s];","const used=[...(F.sill||[]),F.cur&&F.cur.s,F.cur2&&F.cur2.s,F.cur3&&F.cur3.s];");
   code=R(code,"const two=has('tulip')||!!F.cur2;","const two=true;");
   code=R(code,"const PK=two?['cur','cur2']:['cur'];","const PK=['cur','cur2','cur3'];");
   code=R(code,'<div class="dball farm g22farm${two?\' g22f2\':\'\'}','<div class="dball farm g22farm g31f3${two?\' g22f2\':\'\'}');
   code=R(code,'id="${i?\'fmpot2\':\'fmpot\'}" data-p="${i}" aria-label="${i?\'第二盆\':\'小植物\'}"','id="${i?\'fmpot\'+(i+1):\'fmpot\'}" data-p="${i}" aria-label="${[\'小植物\',\'第二盆\',\'第三盆\'][i]}"');
   code=R(code,"const pots=PK.map((k,i)=>$(i?'#fmpot2':'#fmpot'));","const pots=PK.map((k,i)=>$(i?'#fmpot'+(i+1):'#fmpot'));");
   code=R(code,"P.length>1?'點澆水壺，兩盆一起澆水吧！'","P.length>2?'點澆水壺，三盆一起澆水吧！':P.length>1?'點澆水壺，兩盆一起澆水吧！'")}
  // 地球儀：蓋過章的國家插小國旗（window.__gl31pins）
  if(!done.gl&&code.indexOf('ctx.drawImage(sp.cv,sx-sp.ox,sy-sp.oy,sp.w,sp.h);ctx.restore()}\n  return live2}')>=0){done.gl=1;
   code=R(code,'ctx.drawImage(sp.cv,sx-sp.ox,sy-sp.oy,sp.w,sp.h);ctx.restore()}\n  return live2}','ctx.drawImage(sp.cv,sx-sp.ox,sy-sp.oy,sp.w,sp.h);ctx.restore()}\n  try{if(window.__gl31pins)window.__gl31pins(ctx,projLL,MAP,VW)}catch(e){}\n  return live2}')}
 }}catch(e){try{console.log('a31 mg hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", MGHOOK)

# ---- 3.1 第二階段 b：只有頭／方塊身體 → 圓潤全身（contract2 第 7 點；mods/n31d2_round.js 的 window.roundBody） ----
# base 的「自動把頭換成全身」：先用 roundBody；原本那些位置沒有圓潤全身就照舊（保持原樣）；新加的位置沒有圓潤全身就保持原本的頭（不用 fullBody）。
rep("if(svg.dataset.fb)return;const k=svg.getAttribute('data-an');if(!HAS(k))return;",
    "if(svg.dataset.fb)return;const k=svg.getAttribute('data-an');const RBok=typeof window.roundBody==='function'&&window.roundBody.has(k);if(!HAS(k)&&!RBok)return;")
rep("const ctx=ctxOf(svg.parentElement);const html=fullBody(k,roleFor(k,ctx));if(!html)return;",
    "const ctx=ctxOf(svg.parentElement);const NEW31=['fan','walk','guest29','push'].includes(ctx);let html='';if(RBok){const ro=roleFor(k,ctx)||{};html=window.roundBody(k,ctx==='push'&&window.roundBody.has(k,'push')?'push':ro.pose==='wave'?'wave':'stand')}if(!html&&!NEW31&&HAS(k))html=fullBody(k,roleFor(k,ctx));if(!html)return;")
rep("['.th93deco .th93d','theater'],['.gparade .gfr','parade'],['.fhelp','scene'],['.fmhelp','scene'],['.rchelp','scene'],['.cguest .cin','guest'],['.ch5guest','guest']];",
    "['.th93deco .th93d','theater'],['.gparade .gfr','parade'],['.fhelp','scene'],['.fmhelp','scene'],['.rchelp','scene'],['.cguest .cin','guest'],['.ch5guest','guest'],['.ifan','fan'],['.ipal','fan'],['.gc9walk','walk'],['.gc9gb','guest29'],['.gb9wb','push']];")
rep("if(ctx==='scene'||ctx==='guest'||(ctx==='card'&&svg.parentElement&&svg.parentElement.closest('.qrow'))){nw.setAttribute('viewBox','12.5 25 75 75');nw.setAttribute('overflow','visible')}",
    "if(ctx==='scene'||ctx==='guest'||ctx==='fan'||ctx==='guest29'||ctx==='push'||ctx==='walk'||(ctx==='card'&&svg.parentElement&&svg.parentElement.closest('.qrow'))){nw.setAttribute('viewBox','12.5 25 75 75');nw.setAttribute('overflow','visible')}")
# fbAt：9q_story26 已經在前面加了 ST26FB，這裡換後半段（ST26FB 沒畫才輪到這裡）
rep("let b='';try{b=typeof window.fullBody==='function'?window.fullBody(k,o||{}):''}catch(e){}return b?place(b,cx-h*.5,fy-h*.96,h,h):head()};",
    "let b='';try{b=(typeof window.roundBody==='function'&&window.roundBody(k,o&&o.pose==='wave'?'wave':'stand'))||(typeof window.fullBody==='function'?window.fullBody(k,o||{}):'')}catch(e){}return b?place(b,cx-h*.5,fy-h*.96,h,h):head()};")
RBHOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;const done={};const R=(c,a,b)=>c.indexOf(a)>=0?c.split(a).join(b):c;
 window.__ev=function(code){try{if(typeof code==='string'&&!done.ca&&code.indexOf("function caDecor(){")>=0&&code.indexOf("const ks=shuf(['pig','bunny','bear','duck','kitten','mouse','dog','squirrel','panda','fox','koala','penguin']")>=0){done.ca=1;
  // 收銀台推車的客人：有 ROUND31（會推推車）就換成狗狗、獅子，站在推車後面推
  code=R(code,"const ks=shuf(['pig','bunny','bear','duck','kitten','mouse','dog','squirrel','panda','fox','koala','penguin']","const P31=(window.roundBody&&roundBody.pushers?roundBody.pushers():[]);const ks=P31.length>=3?shuf(P31).slice(0,3):shuf(['pig','bunny','bear','duck','kitten','mouse','dog','squirrel','panda','fox','koala','penguin']");
  code=R(code,'return `<span class="gb9wk${i%2?\' rev\':\'\'}"','return `<span class="gb9wk${i%2?\' rev\':\'\'}${P31.length>=3?\' g31push\':\'\'}"')}
 }catch(e){try{console.log('a31 round hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", RBHOOK)

# 3.1 審查 R1：組出來的數字句（「第2排、第3個！」「現在是11點。」…）最後一段會變成 p|個！、p|點。，找不到錄音片段。
# 片段後面黏著的標點（。！？：～…）找不到時拿掉再找一次（p|個！ → p|個）；原本有的 key 照舊優先。
rep("else{if(!voHas('p|'+t))return null;out.push('p|'+t)}}",
    "else{let u=t;if(!voHas('p|'+u))u=t.replace(/[。！？!?：:～…]+$/,'');if(!u||!voHas('p|'+u))return null;out.push('p|'+u)}}")
