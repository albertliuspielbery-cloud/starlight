// 由 src/art.js 產生：線稿 svg、示範上色 svg、區塊分析用的標籤 svg（不開遊戲）
const fs=require('fs'),vm=require('vm');const W={};vm.runInNewContext(fs.readFileSync(__dirname+'/src/art.js','utf8'),{window:W,Math});
const C=W.COL25,INK='#3A2A5C',T=__dirname+'/tmp/';
const strip=a=>a.replace(/\s(fill|stroke|stroke-width|class|style|opacity)="[^"]*"/g,'');
const info=[];
C.PICS.forEach(P=>{const cols=C.DEMO[P.id]||[];
 const draw=(colf)=>P.r.map(([t,a],k)=>{const none=/fill="none"/.test(a);return `<${t} ${strip(a)} fill="${none?'none':colf(k)}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`}).join('')+P.deco43;
 const svg=b=>`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff"/>${b}</svg>`;
 fs.writeFileSync(T+P.id+'_line.svg',svg(draw(()=>'#FFFFFF')));
 fs.writeFileSync(T+P.id+'_demo.svg',svg(draw(k=>cols[k]||'#FFFFFF')));
 const lab=P.r.map(([t,a],k)=>{const none=/fill="none"/.test(a);return `<${t} ${strip(a)} fill="${none?'none':`rgb(${k+1},0,10)`}" stroke="rgb(0,0,255)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`}).join('');
 fs.writeFileSync(T+P.id+'_lab.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 200 200" shape-rendering="crispEdges"><rect width="200" height="200" fill="rgb(255,255,255)"/>${lab}</svg>`);
 fs.writeFileSync(T+P.id+'_gift.svg',W.G25ART[P.id](256).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
 info.push([P.id,P.n,P.r.length,P.r.filter(([t,a])=>!/fill="none"/.test(a)).length])});
fs.writeFileSync(T+'info.json',JSON.stringify(info));console.log(info.map(x=>x.join(' ')).join('\n'));
