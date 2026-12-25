# 3.3 A33（第十三季「好朋友的心」第 71～75 章）—— 2026-12-24 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
#  做法同 9zzf_a32：在 window.__ev 包一層，只在看到自己以前寫的那幾段程式時換字；找不到就不動，照原本跑（不改原本的檔）。
#  1. 第十一、十二季題型的章節上限 70 → 75（第 71～75 章才會抽到新教的注音詞、字母、單字）；第十三季沒接上（window.__s13on）照舊 70。
#  2. 寶物盒徽章上限 70 → 75。
#  3. 第 10 關大冒險結尾的朋友：第 71～75 章改成這一季認識的朋友。
#  （qu 的音跟 c、k、w 很像；x 跟 s、k、c；u 跟 o、a：聽音找字母時不放在同一題當選項，第 10 關大冒險也一樣）
#  7. 排順序 calm72、hello71、rest73：第二步和第三步先點哪一個都對；第十三季的每一步會念出來。
#  4. 彩虹身高尺「完成幾季」多算一季（第 75 章）。
#  6. 寶石袋多一排「第十三季」；用大寶石換的衣服，換主角時公主版、王子版對得起來（雨衣、小書蟲）。
#  8. 遊樂園禮物的「放進○○了！」：這句還沒有錄音就不念（跳格子、小牙醫、積木塔），畫面照樣有字；以後錄好會自動念。
#  9. 章節地圖手機橫放：關卡往左右拉開、圓章放大（原本縮在中間、名牌互相蓋住）。
# 10. 章節地圖的背景有些只畫到框（第 31 章的客廳…），外框比較寬的時候兩邊會空：用寬一點的背景。
#  5. 收藏櫃加一格「積木模型」（KEEP29 的 model33，照藍圖蓋好的 12 個模型）。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zzm_a33 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
HOOK = r"""window.__ev=x=>eval(x);
window.__phx33=(a,b)=>{const p=[['qu','ckw'],['x','skc'],['u','oa']];return p.some(([q,l])=>a===q&&b.length===1&&l.includes(b)||b===q&&a.length===1&&l.includes(a))};
(function(){const _e=window.__ev;const R=[
 ["const CUR=()=>{const c=CHN();if(c>=61&&c<=70)return c;return Math.min(70,Math.max(61,S.chDone|0))};","const M13=()=>window.__s13on?75:70;const CUR=()=>{const c=CHN();if(c>=61&&c<=M13())return c;return Math.min(M13(),Math.max(61,S.chDone|0))};"],
 ["const CUR=()=>{const c=CHN();if(c>=66&&c<=70)return c;return Math.min(70,Math.max(66,S.chDone|0))};","const M13=()=>window.__s13on?75:70;const CUR=()=>{const c=CHN();if(c>=66&&c<=M13())return c;return Math.min(M13(),Math.max(66,S.chDone|0))};"],
 ["const TMAX=()=>window.__s12on?70:65;","const TMAX=()=>window.__s13on?75:window.__s12on?70:65;"],
 ["const fr=['owl_teacher','alpaca61','raccoon62','zebra63','fox64'].slice(0,ch===65?5:ch-59);","const fr=ch>=71?['donkey71','rhino72','cheetah73','parrot74','goat75'].slice(0,ch-70).concat(ch<75?['owl_teacher']:[]):['owl_teacher','alpaca61','raccoon62','zebra63','fox64'].slice(0,ch===65?5:ch-59);"],
 ["const SEASON_END=[10,20,25,30,35,40,45,50,55,60,65,70];","const SEASON_END=[10,20,25,30,35,40,45,50,55,60,65,70].concat([75]);"],
 ["const pool=L0.filter(x=>x!==L&&!(/[ck]/.test(x)&&/[ck]/.test(L)));","const pool=L0.filter(x=>x!==L&&!window.__phx33(x,L)&&!(/[ck]/.test(x)&&/[ck]/.test(L)));"],
 ["const put=b=>{if(S.lock||b.disabled)return;if(+b.dataset.i!==k){bump(b);W(b);return}b.disabled=true;b.classList.add('gone');sl[k].innerHTML=","const put=b=>{if(S.lock||b.disabled)return;if(+b.dataset.i!==k&&k===1&&+b.dataset.i===2&&/^(calm72|hello71|rest73)$/.test(key)){const o=cs.find(z=>+z.dataset.i===1);[L[1],L[2]]=[L[2],L[1]];b.dataset.i=1;if(o)o.dataset.i=2}if(+b.dataset.i!==k){bump(b);W(b);return}b.disabled=true;b.classList.add('gone');sl[k].innerHTML="],
 ["SAY([T(`S11T_or_${key}_${k}`)]);","SAY([T(`S11T_or_${key}_${L[k][2]}`)||(((window.__s13data||{}).ORDER33||{})[key]?L[k][0]:'')]);"],
 ["const GRP=[['s12','第十二季'],","const GRP=[['s13','第十三季'],['s12','第十二季'],"],
 ["const PR={dcoat32:'b_dcoat32',run32:'b_run32'}","const PR={dcoat32:'b_dcoat32',run32:'b_run32',raincoat33:'b_raincoat33',bookworm33:'b_bookworm33'}"],
 ["{id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},","{id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},\n {id:'model33',n:'積木模型',cats:['model33'],c:'#8FA8F5'},"],
 [' stamp:`<rect x="-20" y="-22"',' model33:`<rect x="-21" y="7" width="42" height="14" rx="3.5" fill="#FFF"/><rect x="-15" y="-7" width="30" height="13" rx="3.5" fill="#FFE07A"/><path d="M-13 -9 L0 -25 L13 -9Z" fill="#FF8FA8" stroke="#FF8FA8" stroke-width="2" stroke-linejoin="round"/><path d="M-7 21 V15 a7 5 0 0 1 14 0 V21Z" fill="#8FA8F5"/>`,\n stamp:`<rect x="-20" y="-22"'],
 ["PHL[x]<=ch&&!(/[ck]/.test(x)&&/[ck]/.test(L0))","PHL[x]<=ch&&!window.__phx33(x,L0)&&!(/[ck]/.test(x)&&/[ck]/.test(L0))"],
 ["sayP([T.got,T.name(it),T.into(it.game)].concat(","sayP([T.got,T.name(it)].concat((()=>{const t=T.into(it.game);try{return !VO.idx||VO.idx['z|'+t]?[t]:[]}catch(e){return [t]}})(),"]];
 window.__bg9=(f,W,H,b)=>{const s=f(W,H);try{const r=b.width/Math.max(200,b.height-(b.width>b.height?58:72)),X=Math.ceil((r*H-W)/2)+8;if(X<10||/ (x|cx)="-\d|M-\d/.test(s.slice(0,4000)))return X<10?s:s.replace(new RegExp('<rect x="0" y="0" width="'+W+'" height="'+H+'"( fill="url[^>]*pointer-events="none")','g'),(m,q)=>`<rect x="${-X}" y="0" width="${W+2*X}" height="${H}"${q}`);return `<g transform="translate(${-X} 0)">${f(W+2*X,H)}</g>`}catch(e){return s}};
 window.__a33hook=[];
 window.__ev=function(code){try{if(typeof code==='string')R.forEach((r,i)=>{if(r&&code.indexOf(r[0])>=0&&code.length<4e6){code=code.replace(r[0],()=>r[1]);window.__a33hook.push(i)}})}catch(e){try{console.log('a33 hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", HOOK)
rep("const W=port?600:1000,H=port?1000:600,NR=port?50:50;","const low9=!port&&box.height<360&&!window.__a34oldmap,W=low9?Math.max(1000,Math.round(450*box.width/Math.max(150,box.height-56))):port?600:1000,H=low9?450:port?1000:600,NR=50;")
rep("const P=port?[[150,920]","const P=low9?[0,1,2,3,4].map(i=>[Math.round(264+(W-374)*i/4),i===4?302:322]).concat([4,3,2,1,0].map(i=>[Math.round(264+(W-374)*i/4),i===4?148:128])):port?[[150,920]")
rep('<g transform="translate(${W/2} ${port?60:52})">','<g transform="translate(${W/2} ${port?60:low9?32:52})">')
rep("${CHBG[CHAPTERS[S.ch].bg]?CHBG[CHAPTERS[S.ch].bg](W,H):CHAPTERS[S.ch].bg==='museum'","${CHBG[CHAPTERS[S.ch].bg]?window.__bg9(CHBG[CHAPTERS[S.ch].bg],W,H,box):CHAPTERS[S.ch].bg==='museum'")
