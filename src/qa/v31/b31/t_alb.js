// 塗色圖集「我的家」「我的寵物」線稿＋上色示意（離線，不開 App）
const L=require('../../s7/lib.js');global.window=global;global.document={createElement:()=>({}),head:{appendChild(){}}};require('../../../mods/n31e_art.js');
const A=window.ALB31;const line=P=>`<svg viewBox="0 0 200 200">${P.r.map(([t,a])=>`<${t} ${a} fill="#FFFFFF" stroke="#4A3A6A" stroke-width="4" stroke-linejoin="round"/>`).join('')+P.deco43}</svg>`;
const cell=(s,n)=>`<div style="text-align:center;font:16px sans-serif"><div style="width:180px;height:180px">${s}</div>${n}</div>`;
const html=`<body style="margin:8px;background:#fff"><div style="display:grid;grid-template-columns:repeat(6,184px);gap:6px">${['home','pet'].map(k=>A[k].map(P=>cell(A.thumb(P,180),P.n)).join('')+A[k].map(P=>cell(line(P),'')).join('')).join('')}</div></body>`.replace(/<svg /g,'<svg width="180" height="180" ');
(async()=>{const b=await L.chromium.launch();const p=await b.newPage({viewport:{width:1150,height:860}});await p.setContent(html);await p.waitForTimeout(300);await p.screenshot({path:__dirname+'/tmp/alb31.png',fullPage:true});await b.close()})();
