/* ================= 2.8 寵物部位定義：九隻（n28b_pets9.js）—— 2026-12-05 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * puppy kitty unicorn fox moonrabbit owlet penguin swan dolphin。格式見 dev/pet28api.txt。正面那一格（front）是新畫的 SVG，漸層 id 用 u 前綴（唯一）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const P=window.PET28;if(!P)return;const PB=P.PB;
const sc=(f,k,x,y)=>u=>`<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${f(u)}</g>`;
// ---- 小狗（坐姿正面，原地踏步） ----
P.def('puppy',{view:'front',gait:'step',cx:50,ground:97,look:6,pre:PB.pre,walk:P.quad({c:'#F0D2A8',c2:'#f9eede',sh:'#DDB98C',tail:'curl'}),wrap:PB.legs.concat([['sit','.pbbody'],
 ['tail','.pbwag'],['head','.g7hd'],
 ['face','<ellipse cx="50" cy="70" rx="13"',2,50,66],['face','.blink'],['face','<ellipse cx="31" cy="64"',2,50,64],['face','<path d="M46 73 Q50 77',2,50,75]])});
// ---- 小貓 ----
P.def('kitty',{view:'front',gait:'step',cx:50,ground:97,look:6,pre:PB.pre,walk:P.quad({c:'#FFC98A',c2:'#ffead3',sh:'#EDAA62',tail:'long',deco:'<path d="M42 64 l2 6 M50 62.5 v7 M58 64 l-2 6" stroke="#EE9A52" stroke-width="2.6" stroke-linecap="round"/>'}),wrap:PB.legs.concat([['sit','.pbbody'],
 ['tail','.g7tl'],['head','.g7hd'],
 ['face','.blink'],['face','<ellipse cx="31" cy="68"',2,50,68],['face','<path d="M46 66 Q50 70',2,50,66]])});
// ---- 獨角獸（側面，四腳對角） ----
const uniFront=u=>`<g transform="translate(58 104) scale(1.22) translate(-58 -104)"><defs><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#F1ECFF"/><stop offset="1" stop-color="#D9CDFA"/></linearGradient>
<linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".5" stop-color="#FFD15A"/><stop offset="1" stop-color="#F2A93B"/></linearGradient></defs>
<path d="M72 66 Q84 74 82 90 Q80 98 74 100 Q78 88 72 80Z" fill="#B99CFF"/><path d="M71 64 Q80 68 79 80 Q76 72 70 70Z" fill="#FF9FD0"/>
<ellipse cx="58" cy="78" rx="18" ry="16" fill="url(#${u}b)"/><ellipse cx="58" cy="82" rx="10" ry="9" fill="#FBF8FF"/>
<path d="M45 84 Q44 94 46 99 L53 99 Q54 92 54 86Z" fill="#EEE8FF"/><path d="M71 84 Q72 94 70 99 L63 99 Q62 92 62 86Z" fill="#EEE8FF"/>
<rect x="44.8" y="97" width="8.6" height="7" rx="2.5" fill="url(#${u}g)"/><rect x="62.6" y="97" width="8.6" height="7" rx="2.5" fill="url(#${u}g)"/>
<path d="M58 64 Q56 72 58 80" stroke="#E6DEFF" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M44 34 L40 18 L51 28Z" fill="#FFFFFF"/><path d="M44.5 30 L42.5 22 L48.5 28Z" fill="#FFC9DE"/><path d="M72 34 L76 18 L65 28Z" fill="#FFFFFF"/><path d="M71.5 30 L73.5 22 L67.5 28Z" fill="#FFC9DE"/>
<path d="M42 40 Q36 52 40 64 Q42 54 46 48Z" fill="#B99CFF"/><path d="M74 40 Q80 52 76 64 Q74 54 70 48Z" fill="#7FE3F0"/>
<ellipse cx="58" cy="46" rx="17" ry="16" fill="#FFFFFF"/>
<ellipse cx="58" cy="55" rx="10" ry="7" fill="#FFE3EE"/><ellipse cx="54.5" cy="54" rx="1.3" ry="1" fill="#C27A9A"/><ellipse cx="61.5" cy="54" rx="1.3" ry="1" fill="#C27A9A"/>
<path d="M55 58 Q58 60.5 61 58" stroke="#C27A9A" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<path d="M53.5 31 L58 9 L62.5 31Z" fill="url(#${u}g)"/><path d="M55 25 L61 23.5 M55.8 19.5 L60.4 18.3 M56.6 14.5 L59.6 13.6" stroke="#E0962A" stroke-width="1.2" stroke-linecap="round"/>
<path d="M50 32 Q47 40 51 44 Q53 37 57 34Z" fill="#FF9FD0"/><path d="M66 32 Q69 40 65 44 Q63 37 59 34Z" fill="#B99CFF"/><path d="M55 31 Q58 37 61 31 Q58 34 55 31Z" fill="#FFE07A"/>
<ellipse cx="51" cy="45" rx="3.2" ry="4.2" fill="#3A2A5C"/><circle cx="52.2" cy="43.4" r="1.3" fill="#fff"/><ellipse cx="65" cy="45" rx="3.2" ry="4.2" fill="#3A2A5C"/><circle cx="66.2" cy="43.4" r="1.3" fill="#fff"/>
<ellipse cx="46" cy="51" rx="3.6" ry="2.3" fill="#FF8FAB" opacity=".5"/><ellipse cx="70" cy="51" rx="3.6" ry="2.3" fill="#FF8FAB" opacity=".5"/></g>`;
P.def('unicorn',{view:'side',face:'R',gait:'walk4',cx:58,ground:104,lift:4.5,front:uniFront,
 pre:s=>s.replace(/<path d="M61 99 H68 M72 99 H79"([^>]*?)\/>/,'<path d="M61 99 H68"$1/><path d="M72 99 H79"$1/>'),
 wrap:[['legA',['<path d="M34 76 Q31 90','<rect x="32.5" y="97"'],38,78],['legB',['<path d="M47 80 Q45 90','<rect x="46.5" y="97"'],51,81],
  ['legB',['<path d="M60 80 Q59 91','<rect x="60" y="97"','<path d="M61 99 H68"'],65,81],['legA',['<path d="M71 78 Q71 90','<rect x="71" y="97"','<path d="M72 99 H79"'],75,78],
  ['tail','.tail'],['head','.p19hd',76,66]]});
// ---- 狐狸（側面，四腳對角） ----
const foxFront=u=>`<defs><linearGradient id="${u}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFA552"/><stop offset="1" stop-color="#E8762E"/></linearGradient></defs>
<path d="M76 92 Q98 92 100 70 Q101 58 94 52 Q92 66 84 74 Q78 80 74 84Z" fill="url(#${u}o)"/><path d="M94 52 Q102 58 100 70 Q96 66 95 60Z" fill="#FFF6EC"/>
<ellipse cx="64" cy="84" rx="16" ry="15" fill="url(#${u}o)"/><ellipse cx="64" cy="85" rx="9" ry="11" fill="#FFF3E6"/>
<path d="M55 88 Q54 96 55 102 L62 102 Q62 95 62 89Z" fill="#F58A3C"/><path d="M73 88 Q74 96 73 102 L66 102 Q66 95 66 89Z" fill="#F58A3C"/>
<path d="M54.6 96 Q54.4 99 55 102.4 L62.2 102.4 Q62.2 99 62 96Z" fill="#4A2A22"/><path d="M73.4 96 Q73.6 99 73 102.4 L65.8 102.4 Q65.8 99 66 96Z" fill="#4A2A22"/>
<path d="M47 42 L44 16 L61 32Z" fill="#F58A3C"/><path d="M81 42 L84 16 L67 32Z" fill="#F58A3C"/><path d="M49 36 L47.5 22 L57 31Z" fill="#4A2A22"/><path d="M79 36 L80.5 22 L71 31Z" fill="#4A2A22"/>
<path d="M44 50 Q44 30 64 29 Q84 30 84 50 Q91 56 85 61 Q76 69 64 69 Q52 69 43 61 Q37 56 44 50Z" fill="url(#${u}o)"/>
<path d="M45 58 Q52 70 64 70 Q76 70 83 58 Q74 62 69 59 Q66 63 64 63 Q62 63 59 59 Q54 62 45 58Z" fill="#FFF6EC"/>
<ellipse cx="64" cy="59" rx="3.4" ry="2.6" fill="#3A2A3A"/><circle cx="63.2" cy="58.2" r=".9" fill="#fff" opacity=".7"/>
<ellipse cx="56" cy="48" rx="3.2" ry="4.2" fill="#3A2A5C"/><circle cx="57.2" cy="46.4" r="1.3" fill="#fff"/><ellipse cx="72" cy="48" rx="3.2" ry="4.2" fill="#3A2A5C"/><circle cx="73.2" cy="46.4" r="1.3" fill="#fff"/>
<path d="M52 41 L55 40 M73 40 L76 41" stroke="#B85A1E" stroke-width="1.4" stroke-linecap="round"/>
<ellipse cx="50" cy="55" rx="3.6" ry="2.3" fill="#FF8FAB" opacity=".5"/><ellipse cx="78" cy="55" rx="3.6" ry="2.3" fill="#FF8FAB" opacity=".5"/>
<path d="M61 63 Q64 65.5 67 63" stroke="#8A4A2A" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
P.def('fox',{view:'side',face:'R',gait:'walk4',cx:64,ground:102,front:sc(foxFront,1.15,64,102),
 wrap:[['legA',['<path d="M42 78 Q40 92','<path d="M41 92 Q40 97'],46,80],['legB',['<path d="M56 80 Q55 92','<path d="M55 92 Q55 97'],60,82],
  ['legB',['<path d="M70 82 Q70 93','<path d="M70 92 Q70 97'],74,83],['legA',['<path d="M81 80 Q82 92','<path d="M82 92 Q82 97'],85,80],
  ['tail','.tail'],['head','.nod',80,62]]});
// ---- 月兔（側面，一步一跳） ----
const rabFront=u=>`<defs><linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E9E1FF"/></linearGradient>
<linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".5" stop-color="#FFD15A"/><stop offset="1" stop-color="#F2A93B"/></linearGradient></defs>
<ellipse cx="62" cy="85" rx="18" ry="15" fill="url(#${u}w)"/><ellipse cx="62" cy="88" rx="10" ry="9" fill="#FBF8FF"/>
<ellipse cx="53" cy="99.5" rx="6.5" ry="3.2" fill="#FFFFFF"/><ellipse cx="71" cy="99.5" rx="6.5" ry="3.2" fill="#FFFFFF"/>
<ellipse cx="56" cy="90" rx="4" ry="5" fill="#FFFFFF"/><ellipse cx="68" cy="90" rx="4" ry="5" fill="#FFFFFF"/>
<ellipse cx="53" cy="20" rx="6" ry="16" transform="rotate(-8 53 20)" fill="#FFFFFF"/><ellipse cx="53" cy="21" rx="3" ry="11" transform="rotate(-8 53 21)" fill="#FFC9DE"/>
<ellipse cx="71" cy="20" rx="6" ry="16" transform="rotate(8 71 20)" fill="#FFFFFF"/><ellipse cx="71" cy="21" rx="3" ry="11" transform="rotate(8 71 21)" fill="#FFC9DE"/>
<ellipse cx="62" cy="50" rx="21" ry="18" fill="url(#${u}w)"/>
<path d="M62 33 A6 6 0 1 0 62 43 A4.5 4.5 0 1 1 62 33Z" fill="url(#${u}g)"/>
<ellipse cx="54" cy="50" rx="3.4" ry="4.4" fill="#3A2A5C"/><circle cx="55.3" cy="48.3" r="1.4" fill="#fff"/><ellipse cx="70" cy="50" rx="3.4" ry="4.4" fill="#3A2A5C"/><circle cx="71.3" cy="48.3" r="1.4" fill="#fff"/>
<path d="M59.5 57 Q62 59.5 64.5 57 Q62 55.5 59.5 57Z" fill="#FF8FAB"/><path d="M62 59 V61 M59 62 Q62 64 65 62" stroke="#C27A9A" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<path d="M47 57 L38 55 M47 60 L38 61 M77 57 L86 55 M77 60 L86 61" stroke="#D8CCF5" stroke-width="1" stroke-linecap="round"/>
<ellipse cx="49" cy="58" rx="4" ry="2.6" fill="#FF8FAB" opacity=".5"/><ellipse cx="75" cy="58" rx="4" ry="2.6" fill="#FF8FAB" opacity=".5"/>`;
P.def('moonrabbit',{view:'side',face:'R',gait:'hop',cx:62,ground:101,front:sc(rabFront,1.15,62,101),
 wrap:[['legA',['<path d="M72 78 Q73 92','<path d="M85 78 Q86 90','<ellipse cx="78" cy="99"','<ellipse cx="91" cy="99"'],84,80],
  ['legB','<ellipse cx="48" cy="85" rx="18"',5,50,84],['tail','.tail'],['head','.nod',86,66]]});
// ---- 貓頭鷹（坐姿正面，拍翅飛） ----
P.def('owlet',{view:'front',gait:'fly',cx:50,ground:97,look:4,
 pre:s=>s.replace(/<path d="M42 94 l-3 4 M42 94 l0 5 M42 94 l3 4 M58 94 l-3 4 M58 94 l0 5 M58 94 l3 4"([^>]*?)\/>/,'<path d="M42 94 l-3 4 M42 94 l0 5 M42 94 l3 4"$1/><path d="M58 94 l-3 4 M58 94 l0 5 M58 94 l3 4"$1/>'),
 wrap:[['legA','<path d="M42 94 l-3 4 M42 94 l0 5 M42 94 l3 4"',42,94],['legB','<path d="M58 94 l-3 4 M58 94 l0 5 M58 94 l3 4"',58,94],
  ['wingL','.pbflap',31,68],['wingR','.pbflap2',69,68],['head','.g7hd'],['face','.blink'],['face','<path d="M45 61 H55 L50 69Z"',50,64]]});
// ---- 企鵝（正面，搖擺走） ----
P.def('penguin',{view:'front',gait:'waddle',cx:32,ground:61,look:2.2,
 wrap:[['legA','<ellipse cx="25" cy="59"',25,58],['legB','<ellipse cx="39" cy="59"',39,58],['wingL','.g7wl',16,28],['wingR','.g7wr',48,28],
  ['face','<path d="M28.5 28 L35.5 28',2,32,28],['face','.blink'],['face','<ellipse cx="23" cy="30"',2,32,30]]});
// ---- 天鵝（側面，游） ----
const swanFront=u=>`<defs><linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4DAFF"/></linearGradient>
<linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".5" stop-color="#FFD15A"/><stop offset="1" stop-color="#F2A93B"/></linearGradient></defs>
<path d="M8 98 Q30 92 58 96 Q88 100 112 94" stroke="#9FD8FF" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/><path d="M18 103 Q40 99 62 102 Q84 105 100 101" stroke="#9FD8FF" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>
<path d="M30 84 Q28 70 42 68 Q60 64 78 68 Q92 70 90 84 Q86 98 60 98 Q34 98 30 84Z" fill="url(#${u}w)"/>
<path d="M34 80 Q40 70 52 72 M86 80 Q80 70 68 72" stroke="#DCD0FA" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path d="M54 80 Q50 62 56 48 L64 48 Q70 62 66 80Z" fill="#FFFFFF"/>
<circle cx="60" cy="38" r="13" fill="#FFFFFF"/>
<path d="M56 43 L64 43 L60 50Z" fill="#FF9A3A"/><path d="M57 43 H63" stroke="#3A2A3A" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="55" cy="37" rx="2.6" ry="3.4" fill="#3A2A5C"/><circle cx="55.9" cy="35.8" r="1.1" fill="#fff"/><ellipse cx="65" cy="37" rx="2.6" ry="3.4" fill="#3A2A5C"/><circle cx="65.9" cy="35.8" r="1.1" fill="#fff"/>
<ellipse cx="51" cy="43" rx="3.2" ry="2" fill="#FF8FAB" opacity=".5"/><ellipse cx="69" cy="43" rx="3.2" ry="2" fill="#FF8FAB" opacity=".5"/>
<path d="M51 28 L53 19 L57 25 L60 17 L63 25 L67 19 L69 28Z" fill="url(#${u}g)"/><circle cx="60" cy="23" r="1.4" fill="#FF6F91"/>`;
P.def('swan',{view:'side',face:'R',gait:'swim',cx:60,ground:98,front:swanFront,wrap:[['tail','.tail'],['head','.nod',90,76]]});
// ---- 海豚（側面朝左，游） ----
const dolFront=u=>`<defs><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC4F5"/><stop offset="1" stop-color="#4A94DA"/></linearGradient></defs>
<path d="M6 54 Q16 50 26 54 Q36 58 46 54 Q54 51 60 54" stroke="#9FD8FF" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>
<path d="M28 16 L30 6 L34 16Z" fill="#3E86D0"/>
<path d="M19 38 Q10 42 8 50 Q16 48 21 44Z" fill="#3E86D0"/><path d="M41 38 Q50 42 52 50 Q44 48 39 44Z" fill="#3E86D0"/>
<ellipse cx="30" cy="32" rx="13" ry="17" fill="url(#${u}b)"/><ellipse cx="30" cy="38" rx="8" ry="10" fill="#EAF6FF"/>
<ellipse cx="30" cy="37" rx="4.5" ry="3" fill="#BFE4FF"/>
<ellipse cx="24.5" cy="29" rx="2.2" ry="2.8" fill="#1E2A50"/><circle cx="25.3" cy="28" r=".9" fill="#fff"/><ellipse cx="35.5" cy="29" rx="2.2" ry="2.8" fill="#1E2A50"/><circle cx="36.3" cy="28" r=".9" fill="#fff"/>
<path d="M27 41 Q30 43 33 41" stroke="#2A6AB0" stroke-width="1" fill="none" stroke-linecap="round"/>
<ellipse cx="21.5" cy="35" rx="2.2" ry="1.3" fill="#FF8FAB" opacity=".5"/><ellipse cx="38.5" cy="35" rx="2.2" ry="1.3" fill="#FF8FAB" opacity=".5"/>
<circle cx="30" cy="21" r="1.1" fill="#2A6AB0"/><circle cx="42" cy="12" r="1.6" fill="#DFF4FF"/><circle cx="45" cy="7" r="1.1" fill="#DFF4FF"/>`;
P.def('dolphin',{view:'side',face:'L',gait:'swim',cx:30,ground:46,front:dolFront,wrap:[['tail','.g7tl'],['fin','.g7wg']]});
}catch(e){console.log('n28b_pets9',e)}}).toString()+')()')})();
