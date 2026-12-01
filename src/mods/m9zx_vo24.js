/* ================= 2.4 語音全面檢查（m9zx_vo24.js）—— 2026-11-28 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 家長規定：絕不用裝置內建語音、不可以有缺錄音。這個檔修「程式造成」的缺錄音（拆句、字串組合、王子版換字、數字念法）。
 * 真的沒錄過的句子列在 lines/vo24_fix.tsv（家長電腦補錄），錄好之前只顯示字幕（say 本來就會這樣做）。
 * 檢查方法、每個畫面的結果寫在 dev/vo24.md。
 *
 * 修正 1（12/01）：say([名字,'要用4顆寶石換嗎？']) 這種「兩段字串相連」會被 say 併成「星星眼要用4顆寶石換嗎？」，
 *   併起來的整句沒有錄音（換裝間表情、腮紅、貼紙…的「要用幾顆寶石換嗎」「還差幾顆」「完成第幾章就能得到」）。
 *   做法：相連的兩段字串，前一段沒有標點結尾、併起來沒有錄音、可是中間加一個「，」以後每一塊都有錄音 → 就加「，」。
 *   （逗號會讓 voResolve 分成「星星眼」＋「要用4顆寶石換嗎？」兩塊，兩塊都是錄好的。）其他情況完全不動。
 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
 if(window.__vo24)return;const W=window.__vo24={n:{}};const cnt=k=>{W.n[k]=(W.n[k]||0)+1};
 const vt=t=>{try{return typeof voiceT==='function'?voiceT(typeof heroT==='function'?heroT(t):t):t}catch(e){return t}};
 const key=c=>voHas('z|'+c)||voHas('z|'+voCk(c));
 const one=c=>{try{const r=voResolve(c);return r.length>0&&r.every(g=>typeof g==='string')}catch(e){return false}};
 const okText=t=>{t=String(vt(t)).replace(/<br>/g,'').replace(/⁠/g,'').trim();if(!t)return true;if(key(t))return true;
  const ss=voSents(t);return ss.length>0&&ss.every(s=>key(s)||one(s))};
 W.okText=okText;
 const _say=say;
 say=function(parts,opt){
  try{if(Array.isArray(parts)&&parts.length>1&&S.vo&&VO.idx){let res=null;
    for(let i=0;i<parts.length;i++){const p=parts[i];
     if(res===null&&i>0){const a=parts[i-1];
      if(typeof p==='string'&&p&&typeof a==='string'&&a&&!/[，。！？、,.!?：:…～」』）)]$/.test(a.trim())&&!okText(a+p)&&okText(a+'，'+p)){res=parts.slice(0,i);res[i-1]=a+'，';cnt('comma')}}
     else if(res!==null){const a=res[res.length-1];
      if(typeof p==='string'&&p&&typeof a==='string'&&a&&!/[，。！？、,.!?：:…～」』）)]$/.test(a.trim())&&!okText(a+p)&&okText(a+'，'+p)){res[res.length-1]=a+'，';cnt('comma')}}
     if(res!==null)res.push(p)}
    if(res)parts=res}
  }catch(e){console.log('m9zx_vo24 say',e)}
  return _say.call(this,parts,opt)};
}catch(e){console.log('m9zx_vo24',e)}}).toString()+')()')})();
