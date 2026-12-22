/* ---- y_export32：掛到 window（ART32、BG66、PET66、S66） ---- */
const _h32=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
const FR32=(typeof FRS32!=='undefined')?FRS32:{};const FR32_NAME=(typeof FRS32_NAME!=='undefined')?FRS32_NAME:{};
const BGS32=(typeof SCN32!=='undefined')?SCN32:{};const SCENE32_NAME=(typeof SCN32_NAME!=='undefined')?SCN32_NAME:{};
const ITEM32=Object.assign({koala32:()=>PET66.koala32()},(typeof ITEMS32!=='undefined')?ITEMS32:{});
const POSE32=['stand','wave','happy','talk'];
const fpose32=(k,p)=>{p=p||'stand';if(POSE32.includes(p))return p;if(k==='kala'&&(p==='bend'||p==='sit'||p==='card'))return p;if(k==='sheep_nurse'&&p==='stamp')return p;return 'stand'};
const ART32={
 scene:(k,W,H)=>{W=W||800;H=H||450;if(!_h32(BGS32,k))return '';let d;SHR31={};try{d=BGS32[k](W,H)}finally{SHR31=null}return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="a32xscene" aria-hidden="true">${d}</svg>`},
 friend:(id,pose)=>_h32(FR32,id)?svgW('0 0 100 100',FR32[id](fpose32(id,pose)),'a32xfr a32x-'+id):'',
 friendIn:(id,pose)=>_h32(FR32,id)?FR32[id](fpose32(id,pose)):'',
 item:id=>_h32(ITEM32,id)?ITEM32[id]():(id==='ruler32'||id==='lamp32')?G.S66.roomThumb(id):'',
 card:w=>card32(String(w||'').toLowerCase()),      // phonics 圖卡（levels12.md 的 25 個字）；沒有的回傳 ''（A32 用 ART31.card／ICONART 退路）
 piece:id=>_h32(PIECE32,id)?PIECE32[id]():'',    // 身體拼圖零件（名字照 a32.txt；滑水道 st_ 開頭）
 kalaPos:pose=>KALAPOS32[pose==='bend'?'bend':'stand'],   // 喀啦先生手肘、膝蓋的位置（％）
 dental:(animal,state)=>DENT.dental(animal,state),germ:k=>DENT.germ(k),dentBG:(kind,W,H)=>DENT.dentBG(kind,W,H),dentChair:k=>DENT.dentChair(k),teeth:(nn,b)=>DENT.teeth(nn,b),   // 小牙醫的圖
 farm:(id,stage)=>FARM32[id]?svgW('0 0 100 100',FARM32[id](Math.max(0,Math.min(3,stage|0))),'a32xfarm'):'',
 list:()=>({scenes:Object.keys(BGS32),friends:Object.keys(FR32),poses:POSE32.concat(['bend','sit','card','stamp']),items:Object.keys(ITEM32),cards:Object.keys(CARD32),pieces:Object.keys(PIECE32),pets:['koala32'],dental:Object.keys(DTA),room:Object.keys(ROOM32),album:ALB32.body.map(P=>P.id),crafts:Object.keys(NEWCR32)}),
 ALIAS:{},
 FRIEND_NAME:FR32_NAME,SCENE_NAME:SCENE32_NAME
};
G.ART32=ART32;
G.BG66=Object.assign(G.BG66||{});Object.keys(BGS32).forEach(k=>{G.BG66[k]=function(W,H){let d;SHR31={};try{d=BGS32[k](W,H)}finally{SHR31=null}try{if(typeof G.__b32scan==='function'){const r=G.__b32scan(k,d,W,H);if(typeof r==='string')d=r}}catch(e){}return d}});   // 場景升級（n32e5）在這裡記下每一層的位置
G.BG66_CH={66:'check66',67:'gym67',68:'snack68',69:'bath69',70:'night70'};
// 故事頁（A32 的 pgBg）：第 1 頁 BG66_OPEN，第 2～4 頁輪流 BG66_STORY，最後一頁主場景；季完結 BG66_FIN。每一關輪流的場景建議 BG66_LV（最後一個在後半段才出現，不劇透）
G.BG66_OPEN={66:'check66',67:'gym67',68:'snack68',69:'bath69',70:'night70'};
G.BG66_STORY={66:['gate66','check66','sense66'],67:['gym67','gym67','field67'],68:['snack68','slide68','wash68'],69:['bath69','class69','bathN69'],70:['night70','night70','morning70']};G.BG66_FIN='cert70';
G.BG66_LV={66:['check66','sense66','gate66'],67:['gym67','field67','sunny67'],68:['snack68','slide68','wash68','gate68'],69:['bath69','class69','bathN69'],70:['night70','morning70','cert70']};
G.PET66=PET66;G.PET66_NAME={koala32:'小無尾熊呼呼'};
const S66=G.S66||{};S66.LIVE=true;if(typeof S66X!=='undefined')Object.assign(S66,S66X);G.S66=S66;
// 房間佈置（S66.ROOM／roomPlace／roomThumb／ROOMPOS；房間座標 800×400（SCREENS.room 的 svg.bg），同 3.1 的 S61）。格子 id 見 dev/art32_api.txt
const ROOMPOS32={ruler32:[712,40,120],lamp32:[592,258,84],pillow32:[119,159,84],guess32:[446,322,72]};
S66.ROOM=ROOM32;S66.ROOM_NAME=ROOM32_NAME;S66.ROOMPOS=ROOMPOS32;
S66.roomPlace=(id,x,y,w)=>{const f=ROOM32[id];if(!f)return '';const p=ROOMPOS32[id]||[0,0,100];x=x!=null?x:p[0];y=y!=null?y:p[1];w=w!=null?w:p[2];
 return `<svg class="s66rm s11rm s11rm-${id} h32rm" data-id="${id}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(w)}" viewBox="0 0 100 100" overflow="visible">${f()}</svg>`};
S66.roomThumb=id=>{const f=ROOM32[id];return f?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#FFF4E8"/>${id==='ruler32'?ruler32(6,{still:1}):f()}</svg>`:''};
// A32 讀 ART32 上的房間介面（n32a1 健康角落 body32、n32c3 商店 ready()）；商店的小綿羊抱枕、五感猜猜箱放在 B32 的房間格子 h32「小博士玩具」
ART32.roomPlace=(id,x,y,w)=>S66.roomPlace(id,x,y,w);ART32.roomThumb=id=>S66.roomThumb(id);ART32.ROOMPOS=ROOMPOS32;ART32.ROOMSLOT32={pillow32:'h32',guess32:'h32'};
ART32.hook=()=>{try{S66.hook()}catch(e){console.log('art32 hook',e)}return true};
S66.ruler=(lit,a)=>svgW('0 0 100 100',ruler32(lit),'h32ruler',a?' '+a:'');S66.lamp=(on,a)=>svgW('0 0 100 100',lamp32(on),'h32lamp',a?' '+a:'');
S66.GUESS=GUESS32;S66.FARM=FARM32;
G.G32ART=G32ART;G.COL32={P:COL32,DEMO:COL32DEMO};G.CR32={NEWCR:NEWCR32,NEWSAMPLE:NEWSAMPLE32,GIFTK:{cr32_cupphone:'cupphone32',mk32_teeth:'teeth32',mk32_scope:'scope32'}};
G.ALB32={body:ALB32.body,DEMO:ALBDEMO32,NAME:{body32:'身體小博士'},thumb:albThumb32};
PET66.toy={euca32:()=>svgW('0 0 100 100',eucaFrame(),'p32toy')};
if(typeof document!=='undefined'){try{if(!document.getElementById('a32xcss')){const st=document.createElement('style');st.id='a32xcss';st.textContent=CSS32;(document.head||document.documentElement).appendChild(st)}}catch(e){}}
