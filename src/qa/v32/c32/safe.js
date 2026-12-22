// C32 安全擺放檢查：有設禁止區（馬路、斑馬線、步道、水…）的場景，五種畫面大小都要抓到那幾塊；畫出來的小東西腳底不能踩在禁止區（用畫好的圖重新量一次）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`(()=>{const out=[];let bad=0,n=0,items=0;const KS=Object.keys(SCN31.CFG).filter(k=>SCN31.CFG[k].ban&&SCN31.CFG[k].put);
for(const [W,H,B] of [[1088,744,179],[1088,744,0],[800,400,0],[358,771,120],[812,317,90]]){for(const k of KS){SCN31.clear();C32SCN.log={};const f=/^d27/.test(k)?RD40BG[k]:CHBG[k];SCN31.__band=B;const h=f(W,H);SCN31.__band=0;n++;const P=C32SCN.pick[k]||{};const lg=(C32SCN.log[k+'|'+W+'x'+H]||[]);
 if(!P.ban||!P.ban.length){bad++;out.push('★ '+k+' '+W+'x'+H+' 沒抓到禁止區');continue}
 const re=new RegExp(SCN31.CFG[k].ban);const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0';d.innerHTML='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+C32SCN.flat((()=>{SCN31.on=false;const s=f(W,H);SCN31.on=true;return s})())+'</svg>';document.body.appendChild(d);
 const Z=[...d.firstChild.children].filter(e=>!/^defs$/i.test(e.tagName)&&re.test(e.outerHTML.slice(0,400)));
 lg.filter(x=>x[1]==='ok'&&!(SCN31.LIB[x[0]]||{}).air).forEach(x=>{items++;const X=x[2]*W,Y=x[3]*H;if(Z.some(e=>{const r=e.getBBox();if(X<r.x||X>r.x+r.width||Y<r.y||Y>r.y+r.height)return false;try{return e.isPointInFill({x:X,y:Y})}catch(_){return true}})){bad++;out.push('★ '+k+' '+W+'x'+H+' '+x[0]+' 踩在禁止區')}});d.remove()}}
return KS.length+' 張有禁止區，'+n+' 次、'+items+' 件小東西，bad='+bad+'\\n'+out.join('\\n')})()`));
console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
