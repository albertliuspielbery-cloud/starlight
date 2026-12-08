/* ================= 3.0 整合修正（n30z_fix.js）—— 2026-12-08 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * T30 整合測試找到的問題，修在這裡（不改 A30／B30 的檔）：
 * 1. 時鐘題時段：clock9 吃 24 小時制，第 57 章第 3 關「3:30」、第 60 章第 9 關「4:30」會被當成半夜，畫面寫「晚上 3:30」。改成 15:30、16:30（下午）。
 * 2. 字太小：護照題「國旗／你好／地方／食物」小字、護照書國名 iPad 14px → 16px（兒童畫面 iPad 最小 16px）。
 * 3. 家長專區「時間」的按鈕在 iPhone（約 440 寬）會斷行（關／閉、10 分／鐘）：按鈕字不斷行，窄螢幕縮小左右留白；更窄的手機（390 以下）一顆一顆分開排、放不下就換行。
 * 4. 第 59 章第 6 關「大象和斑馬」翹翹板固定大象和斑馬。 5. 護照蓋章提示字看不清楚。 6. 注音字母小達人證書的「星光王國」和日期看不到。
 * 7. 第 60 章大結局 iPad 按鈕蓋住五位筆友的頭。 10. 左右一樣的國旗題不出西班牙。 11. 台灣的「玉山」換成山的圖（原本是大樓）。 12. 手機橫放結合韻拼字卡被切掉。 13. 注音名牌的聲調符號被下一個字蓋住。 9. iPhone：明信片圖表超出框、「我會的字」格子太小、「我的護照」按鈕太矮；SE 護照題按鈕被主角蓋住。 8. 第 59 章第 3 關「用積木量」：長頸鹿說要量牠自己，畫面卻是一座山 → 換成長頸鹿。（故事屋兩個選項的題目在 patches/9zz_t30.py） */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
/* 1. 時鐘題：只在第十季章節裡換 */
const FIX={57:{'clock9:3:30':'clock9:15:30'},60:{'clock9:4:30':'clock9:16:30'}};
try{CHAPTERS.forEach(C=>{const f=C&&C.s10&&FIX[C.s10];if(!f)return;(C.levels||[]).forEach(L=>{if(Array.isArray(L.qs))L.qs=L.qs.map(q=>f[q]||q)})})}catch(e){console.log('n30z clock',e)}
/* 4. 第 59 章第 6 關「大象和斑馬」：翹翹板一定是大象和斑馬（原本一半機會換成別的動物，跟關卡開場說的不一樣） */
const s10ch=()=>{try{return (CHAPTERS[S.ch]||{}).s10|0}catch(e){return 0}};
/* 10. 「哪一面國旗左邊和右邊一模一樣」：西班牙國旗畫的是紅黃紅橫條（沒有國徽），左右其實一樣，卻被當成「不一樣」的選項 → 選項裡出現西班牙就重抽（最多 8 次） */
const ESC='#F1BF00';
try{const _sa=BUILD.same30;if(typeof _sa==='function')BUILD.same30=function(play,sp){const code=String(S.qs[S.q]||'');if(code.indexOf('heavy')>=0||!/^same30/.test(code))return _sa.apply(this,arguments);
 let r;for(let i=0;i<8;i++){r=_sa.call(this,play,false);if(!(play.innerHTML||'').toUpperCase().includes(ESC))break}
 try{if(sp){const q=(window.__s10data&&__s10data.T10&&__s10data.T10.S10T_sm_q)||'';if(q)say([q])}}catch(e){}return r}}catch(e){console.log('n30z same auto',e)}
try{const _sm=BUILD.same30;if(typeof _sm==='function')BUILD.same30=function(play,sp){if(s10ch()===59&&String(S.qs[S.q])==='same30:heavy'&&!S.pmode){const R=Math.random;let n=0;Math.random=function(){return n++===0?0:R()};try{return _sm.apply(this,arguments)}finally{Math.random=R}}return _sm.apply(this,arguments)}}catch(e){console.log('n30z same',e)}
/* 8. 第 59 章第 3 關「用積木量」（tall9:blk）：開場是長頸鹿說「我好高好高！用積木量量看，我有幾個積木高？」，原本畫面量的是一座山。
 *    第十季第 59 章換成量長頸鹿（全身圓潤的小客人長頸鹿 G25BODY.giraffe，正方形框剛好從腳到頭），說明那句改成「疊在長頸鹿的旁邊」（新台詞 lines/T30_fix.tsv，錄音前只出字幕）。 */
const GIR_IB='用積木量量看！把積木一個一個疊在長頸鹿的旁邊，疊到一樣高。';
try{const _tl=BUILD.tall9;if(typeof _tl==='function')BUILD.tall9=function(play,sp){
 if(!(s10ch()===59&&String(S.qs[S.q])==='tall9:blk'&&!S.pmode))return _tl.apply(this,arguments);
 const TT=window.__s9t&&__s9t.T;const o=TT&&TT.TL_IB;if(TT)TT.TL_IB=GIR_IB;let r;try{r=_tl.apply(this,arguments)}finally{if(TT)TT.TL_IB=o}
 try{const box=play.querySelector('.s9bmt');let g='';try{if(window.G25BODY&&G25BODY.giraffe)g=G25BODY.giraffe('stand')}catch(e){}
  if(box&&g&&/<svg/.test(g)){box.innerHTML=g;box.classList.add('t30gir');
   const fit=()=>{try{const sv=box.querySelector('svg');const bb=sv.getBBox();if(!bb||bb.height<10)return;const h=bb.height+1;sv.setAttribute('viewBox',`${(bb.x+bb.width/2-h/2).toFixed(1)} ${(bb.y-.5).toFixed(1)} ${h.toFixed(1)} ${h.toFixed(1)}`)}catch(e){}};fit();requestAnimationFrame(fit)}}catch(e){console.log('n30z gir',e)}
 return r}}catch(e){console.log('n30z tall',e)}
/* 11. 台灣有名的地方：題目和答對的話都說「玉山」（「台灣有名的玉山，是哪一個？」），美術 ART30.land('tw') 卻是一棟高高的大樓。
 *     換成一張玉山的小風景卡（T30 原創：天空、太陽、雲、遠山、最高的山頂有一點白、前面綠綠的山坡和小樹；沒有黑描邊、沒有字）。 */
let ysK=0;
function yushan(){const u='t30ys'+(++ysK).toString(36);
 return `<svg viewBox="0 0 120 100" class="a30xland" aria-hidden="true"><defs>
<linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD6F6"/><stop offset="1" stop-color="#E8F6FF"/></linearGradient>
<linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8C8E8"/><stop offset="1" stop-color="#C8DDF0"/></linearGradient>
<linearGradient id="${u}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E8FB8"/><stop offset=".55" stop-color="#5A9A86"/><stop offset="1" stop-color="#4E9A62"/></linearGradient>
<linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD47A"/><stop offset="1" stop-color="#5DB65A"/></linearGradient>
<clipPath id="${u}c"><rect x="4" y="4" width="112" height="92" rx="14"/></clipPath></defs>
<ellipse cx="60" cy="97" rx="44" ry="2.6" fill="#3A2A5A" opacity=".12"/>
<g clip-path="url(#${u}c)"><rect x="4" y="4" width="112" height="92" fill="url(#${u}s)"/>
<circle cx="96" cy="20" r="14" fill="#FFF2C8" opacity=".5"/><circle cx="96" cy="20" r="9" fill="#FFE8A0"/>
<g fill="#FFFFFF" opacity=".88"><ellipse cx="26" cy="22" rx="10" ry="4.6"/><ellipse cx="32" cy="19" rx="7" ry="5"/><ellipse cx="72" cy="30" rx="8" ry="3.6"/><ellipse cx="77" cy="28" rx="5.4" ry="3.8"/></g>
<path d="M0 66 L18 48 L30 56 L44 40 L56 52 L68 44 L84 58 L100 46 L120 60 V100 H0Z" fill="url(#${u}b)"/>
<path d="M10 80 Q30 62 44 46 Q52 34 58 24 Q61 20 64 24 Q70 34 78 46 Q92 64 112 80 V100 H10Z" fill="url(#${u}m)"/>
<path d="M58 24 Q61 20 64 24 L68 31 Q64 29 61.5 32 Q59 29 54.6 30.6Z" fill="#F4FAFF"/>
<path d="M50 40 Q55 44 52 54 M70 42 Q66 48 69 56 M40 58 Q46 60 44 68" stroke="#FFFFFF" stroke-opacity=".28" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M0 84 Q20 74 44 80 Q70 86 92 76 Q108 72 120 76 V100 H0Z" fill="url(#${u}g)"/>
<path d="M12 82 Q28 78 40 81" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>
<g><rect x="21" y="76" width="2.4" height="7" rx="1" fill="#9A6A3A"/><ellipse cx="22.2" cy="73" rx="5.4" ry="6.4" fill="#3E9A52"/><ellipse cx="20.6" cy="71" rx="2" ry="2.4" fill="#FFFFFF" opacity=".3"/></g>
<g><rect x="99" y="72" width="2.4" height="7" rx="1" fill="#9A6A3A"/><ellipse cx="100.2" cy="69" rx="5" ry="6" fill="#43A35A"/><ellipse cx="98.8" cy="67" rx="1.8" ry="2.2" fill="#FFFFFF" opacity=".3"/></g>
</g><rect x="4.6" y="4.6" width="110.8" height="90.8" rx="13.6" fill="none" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="1.2"/></svg>`}
try{if(window.ART30&&typeof ART30.land==='function'){const _ld=ART30.land;ART30.land=function(k){if(k==='tw')return yushan();return _ld.apply(this,arguments)};if(ART30.LAND_NAME)ART30.LAND_NAME.tw='玉山'}}catch(e){console.log('n30z yushan',e)}
window.__t30yushan=yushan;
/* 2、3. 樣式 */
const st=document.createElement('style');st.id='n30z-css';st.textContent=`
/* 護照蓋章那一步的提示「把章拖到護照上，蓋一個章！」原本白字配淺色底看不到：改成奶油白泡泡深紫字（關卡護照題、遊樂園護照遊戲共用 .ps30hint） */
.ps30sttask .ps30hint,.ps30hint{color:#3A2A7A!important;text-shadow:none!important;background:#FFF8E6;border:2px solid #E8D2A0;border-radius:18px;padding:8px 16px;font-weight:700;box-shadow:0 3px 10px rgba(40,20,90,.18);line-height:1.4}
/* 第 60 章大結局（iPad 橫放）：五位筆友畫在背景下方，按鈕一排剛好蓋住牠們的頭 → 按鈕移到畫面最下面；淺色字加深色陰影，沙灘上看得清楚 */
@media (min-width:900px) and (min-height:640px){.fin10.hasfr .endbtns{position:absolute;left:0;right:0;bottom:14px;margin:0;z-index:5;justify-content:center}.fin10.hasfr .s10{position:absolute;left:0;right:0;bottom:80px;margin:0;z-index:5;text-align:center}}
.fin10 .endp,.fin10 .s10{text-shadow:0 1px 2px rgba(30,20,80,.9),0 0 8px rgba(30,20,80,.55)}
/* 8. 長頸鹿量身高：腳踩在框底 */
.s9bmt.t30gir{display:flex;align-items:flex-end;justify-content:center}.s9bmt.t30gir svg{width:100%;height:100%}
/* iPhone：明信片圖表一排一排超出題目框右邊；「我會的字」表格一格只有 36 寬（可以點的東西至少 44）；「我的護照」按鈕只有 30 高 */
.s10chart{width:100%!important;max-width:760px}.s10chart .s10row{width:100%}
@media (max-width:500px){.s10zy,.s10ab{grid-template-columns:repeat(6,minmax(0,1fr))!important}#ps30book{min-height:44px}}
/* iPhone SE（矮的直放）：護照題的「我說好了」被主角和獨角獸蓋住 → 矮螢幕把護照頁縮小（不放朋友小圖、章的圈圈小一點） */
@media (max-width:600px) and (max-height:720px){.ps30L .ps30fr{display:none}.ps30slot{width:64px;height:64px}.ps30cell{min-height:52px}.ps30book{padding:6px}}
/* 手機橫放（矮）：結合韻「挑對的符號拼出來」的符號卡被切在畫面下面 → 改成左右排、卡片矮一點 */
@media (max-height:500px){.s10sp{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:10px}.s10sp .s10zc2{height:60px;width:58px;font-size:34px}}
/* 注音名牌：聲調符號（例 時 ㄕˊ）擠到下一個字旁邊、被字蓋住看不到 → 注音直行右邊留空間，聲調貼在最後一個符號右上 */
.zn30zy{padding-right:.5em}.zn30zy em{right:-.6em!important;top:-.1em}
/* 注音字母小達人證書：「星光王國」和日期原本是白字疊在淺粉紅底上，看不到 */
.s10zc .certfoot{display:flex;align-items:center;justify-content:center;gap:12px}.s10zc .certsig{color:#5A3A8A;font-weight:800;font-size:18px}.s10zc .certdt{color:#6A5A8A;font-size:16px}
@media (min-width:700px){.ps30cell small,.ps30slot small,.ps30b1 small{font-size:16px}.ps30e1 i{font-size:15px}}
.s8card .seg button,.s8ov .seg button{white-space:nowrap;word-break:keep-all}
@media (max-width:500px){.s8card .seg,.s8ov .seg{max-width:100%}.s8card .seg button,.s8ov .seg button{padding:8px 9px;flex:0 1 auto}}
@media (max-width:420px){.s8card .seg,.s8ov .seg{flex-wrap:wrap;gap:6px;border:none;background:none;overflow:visible;border-radius:0}.s8card .seg button,.s8ov .seg button{border:2px solid var(--goldline);border-radius:999px;padding:8px 12px}}
`;document.head.appendChild(st);
}catch(e){console.log('n30z_fix',e)}}).toString()+')()')})();
