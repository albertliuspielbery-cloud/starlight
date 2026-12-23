// 離線預覽：raw/<k>_800.svg ＋ 換色 ＋ 我的圖層（沒有工具的光、陰影、質感）。node prev.js k1 k2 … ；SFX=1088
const E=require('./env.js');const fs=require('fs');E.load('n33c_scene.js');if(window.__c33err)console.log(window.__c33err);
const sf=process.env.SFX||'800';const [W,H]={800:[800,400],1088:[1088,744],358:[358,771]}[sf];const LY=JSON.parse(fs.readFileSync(__dirname+'/layers.json'));
const KS=process.argv.slice(2).length?process.argv.slice(2):Object.keys(C33SCN.D);fs.mkdirSync(__dirname+'/pv',{recursive:true});
for(const k of KS){const raw=fs.readFileSync(__dirname+`/raw/${k}_${sf}.svg`,'utf8');const i0=raw.indexOf('>')+1,body=raw.slice(i0,raw.lastIndexOf('</svg>'));
 // 拆最上層
 const re=/<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;let m,dep=0,s0=0;const L=[];while((m=re.exec(body))){if(m[1]){dep--;if(dep===0)L.push(body.slice(s0,re.lastIndex));continue}if(dep===0)s0=m.index;if(m[4]){if(dep===0)L.push(body.slice(s0,re.lastIndex))}else dep++}
 const ly=LY[k+'_'+sf];if(L.length!==ly.length)console.log(k,'層數',L.length,ly.length);
 let defs='';const has={};const D=C33SCN.D[k];const lay=C33SCN.draw(k,W,H,{id:q=>q+k,defs:x=>{defs+=x},has});if(!lay){console.log('none',k);continue}
 const list=ly.map(r=>({i:r[0],def:r[1]==='defs',tag:r[1].toLowerCase(),fill:r[2],act:!!r[3],x0:r[4],y0:r[5],x1:r[6],y1:r[7]}));C33SCN.miss=null;const pl=C33SCN.plan(list,W,H,lay);if(C33SCN.miss)console.log(k,'找不到',C33SCN.miss.join(' '));
 SCN31.CFG[k]=SCN31.CFG[k]||{vivid:D.v||{s:1.12,g:1.28,b:1.2}};if(!SCN31.CFG[k].vivid)SCN31.CFG[k].vivid={s:1.12,g:1.28,b:1.2};const V=C32SCN.vivid(k,L.map((s,i)=>s+`<!--${i}-->`).join(''));const parts=V.split(/<!--\d+-->/);
 const pr=parts.map(()=>['','']);let end='';pl.forEach(([i,how,s])=>{if(i==null||how==='end')end+=s;else if(how==='before')pr[i][0]+=s;else pr[i][1]+=s});
 fs.writeFileSync(__dirname+`/pv/${k}_${sf}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}"><defs>${defs}</defs>${parts.map((s,i)=>pr[i][0]+s+pr[i][1]).join('')}${end}</svg>`)}
