/* 3.0 修正（2026-12-08 星光工作室 Starlight Studio）：今天的小客人「陪我玩一下」後章節被換掉
 * 家長回報：女兒玩到後面，遊戲會自己跳回第 42 章（已經破過的章），發生四次。
 * 原因：小客人陪玩時會先把目前章節換成小客人那一章（n25g startPlay：S.ch→客人章，V2.qret 記原本的章），
 *   只有「兩題做完回到小客人畫面」才換回來。中途按返回、回首頁、回大地圖或關掉 App，章節就一直停在客人那章，而且被存起來。
 *   V2.qret 有記原本的章，但從來沒有人讀它。
 *   「今天的小任務」也一樣：回舊章節玩一關，只有在原本那章玩到一半時才記原本的章，回首頁時又用「舊章節有沒有玩到一半」判斷要不要換回，
 *   舊章節沒玩完（例如第 42 章 5/10）就永遠不換回，大地圖一直停在舊章節。
 * 修正：1. 打開 App 時，V2.qret 還在＝上次沒正常結束 → 換回原本的章。
 *       2. 要回大地圖、章節地圖、首頁、遊樂園、我的家時 → 先換回原本的章、清掉陪玩模式（關卡進行中不動）。
 *       3. patches/9zx_pals30.py：小任務出發時一定記住原本的章。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
function back(){try{const c=V2.qret;if(typeof c!=='number'||c<0||c>=CHAPTERS.length){if(V2.qret!=null){V2.qret=null;save2()}return}
 if(S.pmode&&S.pmode.k==='v25')S.pmode=null;
 if(S.ch!==c)setCh(c);else{LEVELS=CHAPTERS[S.ch].levels;NL=LEVELS.length}
 V2.qret=null;try{save2()}catch(e){}try{save()}catch(e){}}catch(e){console.log('qret back',e)}}
// 1. 打開 App（或換小朋友後）就檢查一次
back();
// 2. 陪玩中離開
const EXIT=['map','world','title','park','home29','room','chapters','pethouse','wardrobe','bath24','storyhouse'];
{const _go=go;go=function(n){try{if(V2.qret!=null&&EXIT.includes(n))back()}catch(e){}return _go.apply(this,arguments)}}
// 換小朋友（多人）時也檢查
try{window.addEventListener('pageshow',()=>{try{if(V2.qret!=null&&EXIT.includes(S.screen))back()}catch(e){}})}catch(e){}
}catch(e){console.log('n30x_qret',e)}}).toString()+')()')})();
