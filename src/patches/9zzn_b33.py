# 3.3 B33（寵物遊戲室的門）—— 2026-12-24 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
#  我的家（n29e）後院最右邊原本的「遊戲區空地」，完成第 20 章以後蓋好一間小木屋「寵物遊戲室」（圖和規則在 mods/n34b5_playroom.js：__pr33pl、__pr33hut）。
#  直放的我的家（兩層小房子、後院三塊地）和客廳的「挪一挪」：接 mods/n34b7_livhome.js（沒有那個檔就照原本跑）。
#  做法同 9zzd_b31：在 window.__ev 包一層，只在看到我的家那段程式時換字；找不到就不動，照原本跑。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zzn_b33 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
HOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;let done=0,done2=0;
 window.__ev=function(code){try{if(typeof code==='string'&&!done&&code.indexOf('SCREENS.home29=function(){const my=++tok;')>=0&&code.indexOf('function placeArt(p,u){')>=0){done=1;
   const R=(a,b)=>{const i=code.indexOf(a);if(i<0||code.indexOf(a,i+1)>=0){console.log('b33 h29 miss',a.slice(0,50));return}code=code.slice(0,i)+b+code.slice(i+a.length)};
   R('SCREENS.home29=function(){const my=++tok;','PLACES.push("play33");SCREENS.home29=function(){try{window.__pr33pl&&window.__pr33pl(PL)}catch(e){}const my=++tok;');
   R('function placeArt(p,u){','function placeArt(p,u){if(p.kind==="play33")return window.__pr33hut?window.__pr33hut(u):"";');
   R("const LN={","const LN={play33:'去寵物遊戲室玩！',");
   R("const pos=p=>TALL&&p.k==='pethouse'?","const pos=p=>(TALL&&window.__b33hp)?window.__b33hp(p):p.k==='play33'?(TALL?{x:2412,y:FY-18,s:.84}:{x:p.x,y:FY,s:1}):TALL&&p.k==='pethouse'?");
   // 直放：兩層小房子、後院三塊地（mods/n34b7_livhome.js）
   R("walkTo(pos(p).x+(TALL&&p.k==='farm'?150:TALL&&p.k==='pethouse'?-90:0),()=>enter(p))","walkTo(TALL&&window.__b33hp?pos(p).wx:pos(p).x+(p.k==='play33'?-150:TALL&&p.k==='farm'?150:TALL&&p.k==='pethouse'?-90:0),()=>enter(p),TALL&&window.__b33hp?{hy:pos(p).wy}:0)");
   R("function plSVG(u){return (TALL?","function plSVG(u){return (TALL&&!window.__b33hp?");
   R("const EX=Math.max(0,H/k-600);","if(window.__b33hk)k=window.__b33hk(W,H,k);const EX=Math.max(0,H/k-600);");
   R("TALL=W/k<900;","TALL=window.__b33hk?H>W:W/k<900;");
   R("if(mode!==TALL){mode=TALL;","const md=window.__b33hk?(TALL?'t'+Math.round(W/k)+'_'+Math.round(H/k):'w'):TALL;if(mode!==md){const was=mode;mode=md;if(window.__b33draw)window.__b33draw(w,TALL,u);if(was!=null&&window.__b33in&&(was==='w')===TALL&&hx!=null){if(TALL)[hx,hy,px,py]=window.__b33in(null,hx);else{hx=hx>HOUSE?HOUSE+220:300;px=hx-120;hy=py=0}}else if(was!=null&&TALL&&window.__b33in&&hx!=null)[hx,hy,px,py]=window.__b33in(null,hx);");
   R("px=hx-120}","px=hx-120;if(TALL&&window.__b33in)[hx,hy,px,py]=window.__b33in(last&&PLK(last)?PLK(last):null,last?null:H29.x)}");
   R("let k=1,cam=0,px=0,busy=false,wt=0,mode=null;","let k=1,cam=0,px=0,busy=false,wt=0,mode=null,hy=0,py=0;");
   R("hero.style.transform=`translateX(${hx*k}px)`;pet.style.transform=`translateX(${px*k}px)`;","hero.style.transform=`translate(${hx*k}px,${TALL?hy*k:0}px)`;pet.style.transform=`translate(${px*k}px,${TALL?py*k:0}px)`;");
   R("const camFor=x=>{","const camFor=x=>{if(TALL&&window.__b33cam)return window.__b33cam(x,k);");
   R("function walkTo(x,cb){","function walkTo(x,cb,y){if(TALL&&window.__b33walk){window.__b33walk({x,y,cb,hx,hy,px,py,live,rm:RM,hero,w,step(a,b,c,d,dur){hx=a;hy=b;px=c;py=d;place(dur)},done(){H29.x=hx},timer(f,ms){clearTimeout(wt);wt=setTimeout(f,ms)}});return}");
   R("walkTo((e.clientX-r.left)/k);SX('pop')});","walkTo((e.clientX-r.left)/k,null,(e.clientY-r.top)/k-((vp.clientHeight||500)/k-600));SX('pop')});");
   R("walkTo(TALL?YC-60:HOUSE+220)","walkTo(TALL?(window.__b33hp?HOUSE+W3()*.5:YC-60):HOUSE+220)");
   R("function layout(){","const W3=()=>(vp.clientWidth||400)/k;function layout(){");
   R("sayL('house');walkTo(HOUSE-260)","sayL('house');walkTo(TALL&&window.__b33hp?HOUSE-W3()*.72:HOUSE-260)");
   R("const wd=p.kind==='farm'?540:","const wd=p.kind==='play33'?270:p.kind==='farm'?540:");
   R("const ht=p.kind==='farm'?250:","const ht=p.kind==='play33'?262:p.kind==='farm'?250:");
 }
 // 寵物圖裡平常看不到的「正面」和「走路身體」（n28a）：直接寫成不顯示，離開頁面樣式（存成圖片、放進別的圖）也不會跑出來；轉身、走路時的樣式照樣會打開
 if(typeof code==='string'&&code.indexOf('<g class="p8front">')>=0&&code.indexOf('<g class="p8wb">')>=0)code=code.replace('<g class="p8front">','<g class="p8front" display="none">').replace('<g class="p8wb">','<g class="p8wb" display="none">').replace('const s=_ps.apply(this,arguments);try{return rig(kind,s)}',"let s=_ps.apply(this,arguments);if(typeof s==='string'&&s.indexOf(' xmlns=\"\"')>=0)s=s.split(' xmlns=\"\"').join('');try{return rig(kind,s)}");  // 空的 xmlns：存成圖片時整個頭不會畫出來
 // 「選一件禮物」的耳環小圖（n34a6）：用 n34b8 畫的一對耳環（有耳勾）；沒有那個檔就照原本畫
 if(typeof code==='string'&&code.indexOf("it.slot==='ear'&&ear34(it)||head34(it)")>=0)code=code.replace("it.slot==='ear'&&ear34(it)||head34(it)","it.slot==='ear'&&(window.__b33ear&&window.__b33ear(it)||ear34(it))||head34(it)");
 // 寵物小屋走來走去（n29e）：小寵物在自己那一邊、大寵物在中間，隨時看對方現在站哪裡，不擠在一起；一起玩的時候先停
 if(typeof code==='string'&&code.indexOf("hookS('pethouse',pethouse);hookS('title',title);")>=0){
  const R=(a,b)=>{const i=code.indexOf(a);if(i<0||code.indexOf(a,i+1)>=0){console.log('b33 roam miss',a.slice(0,50));return}code=code.slice(0,i)+b+code.slice(i+a.length)};
  R("roam(m,sc,{speed:85,play:1,max:sc.clientWidth*.38,","roam(m,sc,{speed:85,play:1,max:sc.clientWidth*.38,lim:(lo,hi,b,r,home)=>{try{const big=document.getElementById('pbig');if(!big)return [lo,hi];const me=m,cx=home+b.width/2,gap=big.getBoundingClientRect().width*.42;const at=e=>{const q=e.getBoundingClientRect(),c=q.left+q.width/2,o=window.H29ROAM.list.find(o=>o.el===e),t=parseFloat(getComputedStyle(e).translate)||0;return o?[Math.min(c,c-t+o.x),Math.max(c,c-t+o.x)]:[c,c]};const L=sc.querySelector('.p19pal.l'),G=sc.querySelector('.p19pal.r');if(me===big){if(L)lo=Math.max(lo,at(L)[1]+gap-cx);if(G)hi=Math.min(hi,at(G)[0]-gap-cx)}else if(me===L)hi=Math.min(hi,at(big)[0]-gap-cx);else if(me===G)lo=Math.max(lo,at(big)[1]+gap-cx);const tb=sc.querySelector('.p33tubb');if(tb&&(me===L||me===big&&!L))lo=Math.max(lo,tb.getBoundingClientRect().right+b.width*(me===L?.3:.24)-cx);if(hi<lo){const w=window.H29ROAM.list.find(o=>o.el===me),x=w?w.x:0;return [x,x]}}catch(e){}return [lo,hi]},");
  R("function act(){if(!alive())return;","st.next=next;function act(){if(!alive())return;if(R.hold)return next();");
  R("if(!alive()||!o.tap)return;","if(!alive()||!o.tap||R.hold)return;");
 }
 // 睡前準備（n26g）：玩的畫面交給 mods/n34be_bed.js；沒有那個檔就照原本
 {const q="function bedGame(){const L=heroLook();const A=ART();let pj=";if(typeof code==='string'&&code.indexOf(q)>=0)code=code.replace(q,"function bedGame(){if(window.__b34bed){try{if(window.__b34bed({G,live,later,tip,say26,dots,next,finish,tools,btn,MODE26,ART,snd,calm,shuffle2}))return}catch(e){console.log('be34',e)}}const L=heroLook();const A=ART();let pj=")}
 // 挪一挪（n32j4）的客廳：場景大小照畫面、直放位置另外記（V2.hm32.livp），橫放照舊
 if(typeof code==='string'&&!done2&&code.indexOf("const LIV={kind:'liv',W:800,H:450")>=0){done2=1;
   const R=(a,b)=>{const i=code.indexOf(a);if(i<0||code.indexOf(a,i+1)>=0){console.log('b33 hm32 miss',a.slice(0,60));return}code=code.slice(0,i)+b+code.slice(i+a.length)};
   R("const LIV={kind:'liv',W:800,H:450,wallMax:292,floorMin:310,floorMax:448,blocks:[[718,96,80,196]]};","const LG=()=>{const g=window.__b33lg&&window.__b33lg();return g||{W:800,H:450,wallMax:292,floorMin:310,floorMax:448,blocks:[[718,96,80,196]],store:'liv',load:(it,p)=>p,save:(it,x,y)=>[x,y]}};const SK=k=>k==='liv'?LG().store:k;");
   R("['room','liv'].forEach(k=>{if(!o[k]","['room','liv','livp'].forEach(k=>{if(!o[k]");
   R("return [pc(el.style.left)*8,pc(el.style.top)*4.5,pc(el.style.width)*8,pc(el.style.height)*4.5]}","const g=LG();return [pc(el.style.left)*g.W/100,pc(el.style.top)*g.H/100,pc(el.style.width)*g.W/100,pc(el.style.height)*g.H/100]}");
   R("el.style.left=(x/8).toFixed(3)+'%';el.style.top=(y/4.5).toFixed(3)+'%'}","const g=LG();el.style.left=(x/g.W*100).toFixed(3)+'%';el.style.top=(y/g.H*100).toFixed(3)+'%'}");
   R("el.querySelector('.l31dash'))return;","el.querySelector('.l31dash,.b33pt'))return;");
   R("liv:{...LIV,stage:livStage,","liv:{kind:'liv',get W(){return LG().W},get H(){return LG().H},get wallMax(){return LG().wallMax},get floorMin(){return LG().floorMin},get floorMax(){return LG().floorMax},get blocks(){return LG().blocks},stage:livStage,");
   R("return [x/800*R.width,y/450*R.height]},s:()=>{const R=livStage().getBoundingClientRect();return R.width/800}","const g=LG();return [x/g.W*R.width,y/g.H*R.height]},s:()=>{const R=livStage().getBoundingClientRect();return R.width/LG().W}");
   R("const P=st()[kind];const its=C.items();","const P=st()[SK(kind)];const its=C.items();");
   R("its.forEach(it=>{const p=P[it.key];if(!Array.isArray(p))return;","its.forEach(it=>{let p=P[it.key];if(!Array.isArray(p))return;if(kind==='liv')p=LG().load(it,p);");
   R("st()[kind]={};sv();","st()[SK(kind)]={};sv();");
   R("const P=st()[C.kind];P[it.key]=[Math.round(x*10)/10,Math.round(y*10)/10];","const P=st()[SK(C.kind)],q=C.kind==='liv'?LG().save(it,x,y):[x,y];P[it.key]=[Math.round(q[0]*10)/10,Math.round(q[1]*10)/10];");
   R("const on=Object.keys(st().liv).length>0||(MV&&MV.kind==='liv');","const LP=LG().store==='livp',on=LP||Object.keys(st().liv).length>0||(MV&&MV.kind==='liv');");
   R("const b=i.get();return {el:i.el,y:b[1]+b[3]}}).sort(","const b=i.get();return {el:i.el,y:b[1]+b[3]+(LP&&/^(vase|fruit)$/.test(i.key)?60:0)}}).sort(");
 }}catch(e){try{console.log('b33 hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", HOOK)

# 換裝間的小圖只畫衣服（m90 縮圖；規則在 mods/n34b8_ward.js：__b33cl，沒有那個檔就照原本畫）
rep("function svg90(it){return fade90(still(_pr90(look90(it),'',vb90(it.slot))),it).replace(","function b33raw(it){try{if(window.__b33cl){const q=window.__b33cl(it,look90,L=>still(_pr90(L,'',vb90(it.slot))));if(q)return q}}catch(e){console.log('b33 thumb',e)}return fade90(still(_pr90(look90(it),'',vb90(it.slot))),it)}\nwindow.__b33raw=b33raw;\nfunction svg90(it){return b33raw(it).replace(")
rep("try{let sv=fade90(still(_pr90(look90(j.it),'',vb90(j.it.slot))),j.it).trim();","try{let sv=b33raw(j.it).trim();")
# 房間直放：高度填滿到最下面（手機、平板一樣左右滑；佈置房間的時候平板還是整間都看得到）
rep("h=Math.min(h,Math.round(innerHeight*.6),Math.round(cw*1.7));","h=Math.min(h,Math.round(innerHeight*(window.__b33rm?.88:.6)),Math.round(cw*(window.__b33rm?2:1.7)));")
rep("const tablet=Math.min(innerWidth,innerHeight)>=600;","const tablet=Math.min(innerWidth,innerHeight)>=600&&!(window.__b33rm&&!wrap.classList.contains('deco'));")
rep("function fit(){try{if(S.screen!=='room')return;const wrap=$('.rwrap.room2'),scr=$('.rmscroll'),sc=$('.rscene2'),park=$('.park');if(!wrap||!scr||!sc||!park)return;","function fit(){try{if(S.screen!=='room')return;const wrap=$('.rwrap.room2'),scr=$('.rmscroll'),sc=$('.rscene2'),park=$('.park');if(!wrap||!scr||!sc||!park)return;window.__b33deco&&window.__b33deco(wrap,park);")
# 佈置房間的小圖：看得到的東西先畫（原本先畫 18 個分類，床要等很久才出來）；進房間閒下來就先畫好
rep("function pump(){if(qBusy)return;const j=Q.shift();if(!j)return;qBusy=true;","window.__b33rt=thumb;function pump(){if(qBusy)return;const j=Q.length?Q.splice(window.__b33pick?window.__b33pick(Q):0,1)[0]:null;if(!j)return;qBusy=true;")
# 收集冊「衣服飾品」的小圖：畫那一件本身（mods/n34b8_ward.js：__b33cb；沒有那個檔就照原本畫）
rep("const draw=big=>{try{if(it.slot==='pet')return still(petSVG(it.id,''));","const draw=big=>{try{if(!big&&!pet&&window.__b33cb)return window.__b33cb(it);if(it.slot==='pet')return still(petSVG(it.id,''));")
# 獎狀牆：平板、小手機直放一頁排兩排，下半頁不會空著
rep("let chh=Math.min(cw*(big?1.02:1.22),big?230:170);","let chh=Math.min(cw*(big?1.02:1.22),big?(h>=250?Math.min(230,(h-gap)/2-1):230):170);")
# ---- H1 晚上的房間和寵物小屋：整間連人不蓋灰紗；窗外亮亮的藍夜、檯燈和小燈串亮著、牆和地板用溫暖的夜燈色（跟農場晚上一樣）----
rep("night:['#141E66','#24318A','#3A4AA8'],late:['#080C34','#111A52','#1E2A6A']","night:['#3450B4','#6C8CE4','#F2C2E2'],late:['#2A4098','#5470CC','#BCAEF0']",2)
rep("dark?'#4A5AA8':dusk?'#FFC0B0':'#FFFFFF'","dark?'#90A2EE':dusk?'#FFC0B0':'#FFFFFF'",2)
rep("const H1=dark?'#26306E'","const H1=dark?'#6C84D8'",2)
rep("H2=dark?'#1A2258'","H2=dark?'#4C66C0'",2)
rep("const cw=dark?'#3A3A88'","const cw=dark?'#8A84DC'")
rep("cr=dark?'#5A3A88'","cr=dark?'#C07CC8'")
rep("dark?'#141A48':'#5A4A3A'","dark?'#2C3E8A':'#5A4A3A'")
rep("dark?'#18205A':dusk","dark?'#35509E':dusk")
rep("const lv=dark?'#1E4A4A'","const lv=dark?'#2F7A78'")
rep("lv2=dark?'#2A5A58'","lv2=dark?'#43948A'")
rep("const WALLS={pink:","""// 晚上的牆（燈光照著的暖色）
const WALLN={pink:['#FFD6C2','#FFC2BE','#FF9FB2','#EA8FA8'],blue:['#CFDFFF','#B7CFFC','#FFF0A8','#93B2EE'],mint:['#D6F4DE','#BCEACF','#92DEBC','#86CDA8'],purple:['#E4D2FF','#D0BAFC','#B294FA','#A98EE8'],rainbow:['#FFF0E6','#FFE2DE','#fff','#F2B8CC'],b81navy:['#C6DAFC','#AAC6F6','#FFFFFF','#2F4C8E']};
// 牆上的小燈串：x0～x1 分 n 段垂下來，每段 m 顆；g＋'bg' 是燈的光
const nightStr=(g,x0,x1,n,m,y,sag)=>{const C=['#FFE27A','#FFB6D8','#BFE4FF','#C8F2C4','#FFD0A0'];let w='',b='',k=0;const L=(x1-x0)/n;for(let i=0;i<n;i++){const a=x0+i*L;w+=(i?'':'M'+f(a)+' '+y)+'Q'+f(a+L/2)+' '+f(y+sag*2)+' '+f(a+L)+' '+y;for(let j=0;j<m;j++,k++){const t=(j+.5)/m,x=a+L*t,yy=y+4*sag*t*(1-t),c=C[k%5];b+='<circle cx="'+f(x)+'" cy="'+f(yy+9)+'" r="19" fill="url(#'+g+'bg)"/><path d="M'+f(x-2.6)+' '+f(yy)+'h5.2v4h-5.2Z" fill="#B9834F"/><ellipse cx="'+f(x)+'" cy="'+f(yy+9)+'" rx="4.4" ry="6" fill="'+c+'"/><ellipse cx="'+f(x-1.3)+'" cy="'+f(yy+7.4)+'" rx="1.3" ry="2" fill="#fff" opacity=".85"/>'}}return '<path d="'+w+'" stroke="#C99A6A" stroke-width="1.8" fill="none"/>'+b};
G.B33NSTR=nightStr;
const WALLS={pink:""")
rep("const P=WALLS[wl]||WALLS.pink;","const P=(slot==='night'||slot==='late')&&(WALLN[wl]||WALLN.pink)||WALLS[wl]||WALLS.pink;")
rep("lg(g+'wn',[[0,'#5A7EC6'],[1,'#3F5FA6']]","lg(g+'wn',[[0,dark?'#5F86D2':'#5A7EC6'],[1,dark?'#4A6EBC':'#3F5FA6']]")
rep("glowG(g+'lt','#FFF6D8',dark?.25:.55)+glowG(g+'lg','#FFE9A0',dark?.75:.45)","glowG(g+'lt',dark?'#C4D6FF':'#FFF6D8',dark?.5:.55)+(dark?rg(g+'lg',[[0,'#FFF0B0',.95],[.3,'#FFE79C',.55],[1,'#FFDF90',0]])+rg(g+'bg',[[0,'#FFF2B4',.9],[.35,'#FFEBA0',.4],[1,'#FFE490',0]])+rg(g+'fp',[[0,'#FFF0B8',.8],[.6,'#FFE6A0',.4],[1,'#FFDE90',0]])+rg(g+'ve',[[.55,BOYR||wl==='blue'||NV?'#4A70C8':P[3],0],[1,BOYR||wl==='blue'||NV?'#4A70C8':P[3],.5]],.5,.6,.72)+rg(g+'vf',[[.5,'#9A4E22',0],[1,'#9A4E22',.34]],.5,.3,.8):glowG(g+'lg','#FFE9A0',.45))")
rep('<circle cx="292" cy="196" r="${dark?66:50}"','<circle cx="292" cy="192" r="${dark?44:50}"')
rep('o+=`<rect width="800" height="400" fill="url(#${g}vg)"/>`;','''if(!dark)o+=`<rect width="800" height="400" fill="url(#${g}vg)"/>`;''')
rep(" // 牆上的畫（城堡）"," // 傍晚、清晨：只有牆染一點天色；晚上：小燈串\n if(slot==='dusk'||slot==='dawn')o+=`<rect y=\"15\" width=\"800\" height=\"187\" fill=\"${slot==='dusk'?'#FF9A4A':'#FFAABE'}\" opacity=\".13\"/>`;\n if(dark)o+=`<rect y=\"15\" width=\"800\" height=\"267\" fill=\"url(#${g}ve)\"/><circle cx=\"292\" cy=\"186\" r=\"168\" fill=\"url(#${g}lg)\"/>`+nightStr(g,-8,504,4,5,15,8)+nightStr(g,756,808,1,2,15,5);\n // 牆上的畫（城堡）")
rep('L760 400L520 400Z" fill="#FFF6D8" opacity="${dark?.05:.16}"/>','L760 400L520 400Z" fill="${dark?\'#F2E6FF\':\'#FFF6D8\'}" opacity="${dark?.14:.16}"/>')
rep('.rscene2[data-rt="dusk"] .rttint{background:rgba(255,140,60,.12)}\n.rscene2[data-rt="night"] .rttint{background:rgba(30,30,110,.16)}\n.rscene2[data-rt="late"] .rttint{background:rgba(20,16,70,.28)}\n.rscene2[data-rt="dawn"] .rttint{background:rgba(255,170,190,.1)}\n','')
# 寵物小屋
rep("let d=lgu(g+'wa',[[0,P.w0],[1,P.w1]],0,0,0,290)+lgu(g+'wn',[[0,P.wn0],[1,P.wn1]],0,206,0,286)","if(dark)Object.assign(P,prince?{w0:'#D3E8FC',w1:'#B9D8F8',pat:'#93BFEE',wn0:'#A2CCF0',wn1:'#7CB0E0'}:{w0:'#FFDCC0',w1:'#FFC6BA',pat:'#FFA3AE',wn0:'#FFBAB4',wn1:'#EC94A8'});\n let d=lgu(g+'wa',[[0,P.w0],[1,P.w1]],0,0,0,290)+lgu(g+'wn',[[0,P.wn0],[1,P.wn1]],0,206,0,286)")
rep("+glowG(g+'lt','#FFF6D8',dark?.2:.55)+","+glowG(g+'lt',dark?'#C4D6FF':'#FFF6D8',dark?.5:.55)+(dark?rg(g+'bg',[[0,'#FFF2B4',.9],[.35,'#FFEBA0',.4],[1,'#FFE490',0]])+rg(g+'fp',[[0,'#FFF0B8',.8],[.6,'#FFE6A0',.4],[1,'#FFDE90',0]])+rg(g+'ve',[[.55,prince?'#4A70C8':P.wn1,0],[1,prince?'#4A70C8':P.wn1,.5]],.5,.6,.72)+rg(g+'vf',[[.5,'#9A4E22',0],[1,'#9A4E22',.34]],.5,.3,.8):'')+")
rep("glowG(g+'nl','#FFE9A0',.8)","(dark?rg(g+'nl',[[0,'#FFF0B0',.95],[.3,'#FFE79C',.5],[1,'#FFDF90',0]]):glowG(g+'nl','#FFE9A0',.8))")
rep('r="${dark?40:18}"','r="${dark?92:18}"')
rep("L${f(wx-30)} 400Z\" fill=\"#FFF6D8\" opacity=\"${dark?.05:.16}\"/>","L${f(wx-30)} 400Z\" fill=\"${dark?'#F2E6FF':'#FFF6D8'}\" opacity=\"${dark?.14:.16}\"/>")
rep("if(dark)o+=`<rect width=\"${f(W)}\" height=\"400\" fill=\"#1E1650\" opacity=\"${slot==='late'?.26:.18}\"/>`;\n o+=`<rect width=\"${f(W)}\" height=\"400\" fill=\"url(#${g}vg)\"/>`;","if(dark){const n=Math.max(2,Math.round(W/190));o+=G.B33NSTR(g,-6,W+6,n,4,13,9)}\n else o+=`<rect width=\"${f(W)}\" height=\"400\" fill=\"url(#${g}vg)\"/>`;")
rep(" const rugY=345;"," const rugY=345;if(dark)o+=`<rect y=\"294\" width=\"800\" height=\"106\" fill=\"url(#${g}vf)\"/><ellipse cx=\"400\" cy=\"352\" rx=\"350\" ry=\"62\" fill=\"url(#${g}fp)\"/>`;")
rep(" {const rx=Math.min(W*.36,196),ry=33,y=352,R=P.rug;"," {const rx=Math.min(W*.36,196),ry=33,y=352,R=P.rug;if(dark)o+=`<rect y=\"293\" width=\"${f(W)}\" height=\"107\" fill=\"url(#${g}vf)\"/><ellipse cx=\"${f(cx)}\" cy=\"352\" rx=\"${f(rx*1.5)}\" ry=\"60\" fill=\"url(#${g}fp)\"/>`;")
rep(" // ---- 窗（左上）----"," if(dark)o+=`<rect y=\"13\" width=\"${f(W)}\" height=\"269\" fill=\"url(#${g}ve)\"/>`;\n // ---- 窗（左上）----")
# ---- H2 寵物小屋：小寵物不跑到大寵物肚子下面。各走各的範圍（下面 HOOK 裡的 n29e 走來走去），一起玩（追、球、睡）從現在站的地方開始、停在大寵物旁邊 ----
rep("const c=el=>{if(!el)return null;const r=el.getBoundingClientRect();return {x:r.left+r.width/2-R.left,w:r.width,el}};return {R,m:c(pb)","const c=el=>{if(!el)return null;const r=el.getBoundingClientRect();return {x:r.left+r.width/2-R.left,w:r.width,el,t:txP(el)}};return {R,m:c(pb)")
rep("function rects(sc){const R=sc.getBoundingClientRect();","const txP=el=>{try{return parseFloat(getComputedStyle(el).translate)||0}catch(e){return 0}};\nconst holdP=on=>{const H=window.H29ROAM;if(!H)return;H.hold=on;H.list.forEach(o=>{try{if(on){const c=txP(o.el);clearTimeout(o.t);o.x=c;o.el.style.transition='none';o.el.style.translate=c.toFixed(1)+'px 0'}else if(o.next)o.next()}catch(e){}})};\nfunction rects(sc){const R=sc.getBoundingClientRect();")
rep("try{await PLAY[PLAYS[i%3]](sc,g)}catch(e){console.log('p19 play',e)}i++}","holdP(1);try{await PLAY[PLAYS[i%3]](sc,g)}catch(e){console.log('p19 play',e);sc.querySelectorAll('.p19pal,#pbig').forEach(el=>{el.classList.remove('p19sleep');el.getAnimations().forEach(x=>{try{x.cancel()}catch(_){}})})}if(g===palGen)holdP(0);i++}")
rep("function phouse(){clearTimeout(palT);palGen++;","function phouse(){clearTimeout(palT);palGen++;try{if(window.H29ROAM)H29ROAM.hold=0}catch(e){}")
rep("el.animate([{translate:'0 0'},{translate:'0 -18%'},{translate:'0 0'}],{duration:520,easing:'ease-out'})","const c=txP(el)+'px ';el.animate([{translate:c+'0'},{translate:c+'-18%'},{translate:c+'0'}],{duration:520,easing:'ease-out'})")
# 追：追到大寵物旁邊；大寵物往前跑開，不撞到另一隻
rep("const away=dir*Math.min(R.width*.1,70);const d=(m.x+away)-run.x+dir*m.w*.5;","const oth=run===a?b:a;let aw=Math.min(R.width*.15,110);if(oth)aw=Math.max(0,Math.min(aw,Math.abs(oth.x-m.x)-m.w*.42));const away=dir*aw;const d=(m.x+away)-run.x-dir*m.w*.44;")
rep("({translate:`${(x0+(x1-x0)*i/(n*2)).toFixed(1)}px ${i%2?'-12%':'0%'}`,rotate:face})","({translate:`${(run.t+x0+(x1-x0)*i/(n*2)).toFixed(1)}px ${i%2?'-12%':'0%'}`,rotate:face})")
rep("A(m.el,[{translate:'0 0'},{translate:`${away*.5}px -8%`},{translate:`${away}px 0`}]","A(m.el,[{translate:`${m.t}px 0`},{translate:`${m.t+away*.5}px -8%`},{translate:`${m.t+away}px 0`}]")
rep("A(m.el,[{translate:`${away}px 0`},{translate:`${away*.5}px -8%`},{translate:'0 0'}]","A(m.el,[{translate:`${m.t+away}px 0`},{translate:`${m.t+away*.5}px -8%`},{translate:`${m.t}px 0`}]")
rep("await A(run.el,[{translate:'0 0',rotate:fb},{translate:'0 0',rotate:'y 0deg'}]","await A(run.el,[{translate:`${run.t}px 0`,rotate:fb},{translate:`${run.t}px 0`,rotate:'y 0deg'}]")
rep("A(hit,[{translate:'0 0'},{translate:'0 -12%'},{translate:'0 0'}]","A(hit,[{translate:`${p[nx].t}px 0`},{translate:`${p[nx].t}px -12%`},{translate:`${p[nx].t}px 0`}]")
rep("const d=(m.x-q.x)-dir*(m.w*.36+q.w*.3);","const d=(m.x-q.x)-dir*m.w*.44;")
rep("A(q.el,[{translate:'0 0',rotate:'0deg'},{translate:`${d}px 0`,rotate:`${dir*7}deg`}]","A(q.el,[{translate:`${q.t}px 0`,rotate:'0deg'},{translate:`${q.t+d}px 0`,rotate:`${dir*7}deg`}]")
rep("A(q.el,[{translate:`${d}px 0`,rotate:`${dir*7}deg`},{translate:'0 0',rotate:'0deg'}]","A(q.el,[{translate:`${q.t+d}px 0`,rotate:`${dir*7}deg`},{translate:`${q.t}px 0`,rotate:'0deg'}]")
# 「靠在一起睡覺」原本讀錯欄位（x.q.el），每次都出錯，小寵物就歪著停在大寵物身上不回去：改對，萬一出錯也把動作收乾淨
rep("const els=[m.el,...ps.map(x=>x.q.el)]","const els=[m.el,...ps.map(x=>x.el)]")
# 小水豚溫溫頭上本來就有一顆橘子：寶寶階段的捲毛不疊在橘子上
rep("if(st===0){if(!isHeadAcc(acc))add('p19tuft')","if(st===0){if(!isHeadAcc(acc)&&kind!=='capy33')add('p19tuft')")
