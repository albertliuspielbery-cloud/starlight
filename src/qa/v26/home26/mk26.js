// 由 src/art26.js 產生：手作作品 svg、塗色線稿／示範／區塊標籤 svg（不開遊戲）
const fs=require('fs'),vm=require('vm');const W={};vm.runInNewContext(fs.readFileSync(__dirname+'/src/art26.js','utf8'),{window:W,Math,console});
const A=W.H26ART,T=__dirname+'/tmp/',INKC='#3A2A5C';
// m9zj 的色紙、貼紙、畫筆（照抄原始碼那一段）
const z=fs.readFileSync(__dirname+'/../../../mods/m9zj_home23.js','utf8');
const seg=z.slice(z.indexOf('const PAPER=['),z.indexOf('/* ---------- 手作'));
const pd=z.slice(z.indexOf('const partDefs='),z.indexOf('\nconst ',z.indexOf('const partDefs=')+5));
const M={};vm.runInNewContext('const n1=v=>Math.round(v*10)/10;'+seg+pd+';M.PAPER=PAPER;M.INK=INK;M.BRUSH=BRUSH;M.STK=STK;M.stkDefs=stkDefs;M.partDefs=partDefs;',{M,Math});
const dec=s=>{const a=[];for(let i=0;i+3<s.length;i+=4)a.push([parseInt(s.substr(i,2),36),parseInt(s.substr(i+2,2),36)]);return a};
const strokeSVG=s=>{const c=M.INK[s[0]]||M.INK[0],B=M.BRUSH[s[1]]||M.BRUSH[0],p=dec(s[2]);if(B.dot)return p.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${B.dot}" fill="${c}"/>`).join('');return `<path d="M${p.map(q=>q.join(' ')).join(' L')}" stroke="${c}" stroke-width="${B.w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`};
function work(k,parts){const c=A.NEWCR[k],w=A.NEWSAMPLE[k],u='w'+k,pc=M.PAPER[w.c];const glued=parts||Object.keys(c.parts);
 const P=zz=>Object.entries(c.parts).filter(([id,p])=>p.z===zz&&glued.includes(id)).map(([id,p])=>p.d(u)).join('');
 const body=`<path d="${c.piece}" fill="url(#${u}pp)" fill-rule="evenodd"/>${(w.s||[]).map(strokeSVG).join('')}${c.over(u,pc,true)}`;
 const stk=(w.t||[]).map(t=>`<g transform="translate(${t[1]} ${t[2]})">${M.STK[t[0]].d(u,t[1]+t[2])}</g>`).join('');
 return `<defs><linearGradient id="${u}pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pc[0]}"/><stop offset="1" stop-color="${pc[1]}"/></linearGradient><linearGradient id="${u}hl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".35"/><stop offset=".45" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient><clipPath id="${u}cp"><path d="${c.piece}"/></clipPath>${M.partDefs(u)}${M.stkDefs(u)}</defs>${P('back')}<g clip-path="url(#${u}cp)">${body}${stk}<path d="${c.piece}" fill="url(#${u}hl)"/></g>${P('mid')}${P('front')}`}
const X='xmlns="http://www.w3.org/2000/svg"';
Object.keys(A.NEWCR).forEach(k=>{const c=A.NEWCR[k];
 fs.writeFileSync(T+k+'_work.svg',`<svg ${X} width="400" height="400" viewBox="${c.vb.join(' ')}">${work(k)}</svg>`);
 // 剪紙步驟：只有色紙＋虛線
 fs.writeFileSync(T+k+'_cut.svg',`<svg ${X} width="400" height="400" viewBox="0 0 200 200"><rect width="200" height="200" fill="#FFF8EE"/><path d="M14 14 H186 V186 H14Z" fill="${M.PAPER[A.NEWSAMPLE[k].c][0]}"/>${c.cut.map(d=>`<path d="${d}" fill="none" stroke="#6A4AB0" stroke-width="2.4" stroke-dasharray="6 5" stroke-linecap="round"/>`).join('')}</svg>`)});
const strip=a=>a.replace(/\s(fill|stroke|stroke-width|class|style|opacity)="[^"]*"/g,'');const info=[];
A.PICS.forEach(P=>{const cols=A.DEMO[P.id]||[];
 const draw=colf=>P.r.map(([t,a],k)=>`<${t} ${strip(a)} fill="${colf(k)}" stroke="${INKC}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`).join('')+P.deco43;
 const svg=b=>`<svg ${X} width="400" height="400" viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff"/>${b}</svg>`;
 fs.writeFileSync(T+P.id+'_line.svg',svg(draw(()=>'#FFFFFF')));fs.writeFileSync(T+P.id+'_demo.svg',svg(draw(k=>cols[k]||'#FFFFFF')));
 fs.writeFileSync(T+P.id+'_lab.svg',`<svg ${X} width="400" height="400" viewBox="0 0 200 200" shape-rendering="crispEdges"><rect width="200" height="200" fill="rgb(255,255,255)"/>${P.r.map(([t,a],k)=>`<${t} ${strip(a)} fill="rgb(${k+1},0,10)" stroke="rgb(0,0,255)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}</svg>`);
 fs.writeFileSync(T+P.id+'_gift.svg',A.colGift(P,256).replace('<svg ','<svg '+X+' '));info.push([P.id,P.n,P.r.length,P.r.length])});
fs.writeFileSync(T+'info.json',JSON.stringify(info));console.log(info.map(x=>x.join(' ')).join('\n'));
