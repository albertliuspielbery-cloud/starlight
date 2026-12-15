const fs=require('fs'),{execFileSync}=require('child_process');const J=require('./src/dump.json');
const fix=x=>String(x||'').replace(/<([a-zA-Z]+)((?:\s+[\w:-]+="[^"]*")+)\s*(\/?)>/g,(m,t,a,c)=>{const seen=new Set();a=a.replace(/\s+([\w:-]+)="[^"]*"/g,(mm,n)=>seen.has(n)?'':(seen.add(n),mm));return '<'+t+a+c+'>'});
const inner=s=>String(s).replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const mode=process.argv[2];
if(mode==='an'){const ks=Object.keys(J.an);let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${6*170}" height="${Math.ceil(ks.length/6)*190}"><rect width="100%" height="100%" fill="#eee"/>`;
 ks.forEach((k,i)=>{const x=(i%6)*170,y=Math.floor(i/6)*190;s+=`<g transform="translate(${x+10} ${y+5}) scale(1.5)">${inner(J.an[k]).replace(/id="/g,'id="a'+i).replace(/url\(#/g,'url(#a'+i).replace(/href="#/g,'href="#a'+i)}</g><text x="${x+85}" y="${y+180}" text-anchor="middle" font-size="16">${k}</text>`});
 fs.writeFileSync('/tmp/p.svg',fix(s+'</svg>'));execFileSync('rsvg-convert',['-o','peek_an.png','/tmp/p.svg'])}
if(mode==='bg'){const ks=Object.keys(J.bg);let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${3*410}" height="${Math.ceil(ks.length/3)*220}"><rect width="100%" height="100%" fill="#eee"/>`;
 ks.forEach((k,i)=>{const x=(i%3)*410,y=Math.floor(i/3)*220;s+=`<svg x="${x+5}" y="${y+5}" width="400" height="200" viewBox="0 0 800 400">${inner(J.bg[k]).replace(/id="/g,'id="b'+i).replace(/url\(#/g,'url(#b'+i).replace(/href="#/g,'href="#b'+i)}</svg><text x="${x+10}" y="${y+218}" font-size="15">${k}</text>`});
 fs.writeFileSync('/tmp/p.svg',fix(s+'</svg>'));execFileSync('rsvg-convert',['-o','/tmp/peek_bg.png','/tmp/p.svg']);execFileSync('convert',['/tmp/peek_bg.png','-quality','70','peek_bg.jpg'])}
if(mode==='z'){const ks=process.argv[3].split(',');let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${ks.length*300}" height="300"><rect width="100%" height="100%" fill="#eee"/>`;
 ks.forEach((k,i)=>{s+=`<g transform="translate(${i*300} 0) scale(3)">${inner(J.an[k]).replace(/id="/g,'id="a'+i).replace(/url\(#/g,'url(#a'+i)}</g>`;for(let g=0;g<=100;g+=10)s+=`<path d="M${i*300} ${g*3}h300M${i*300+g*3} 0v300" stroke="#f00" stroke-width=".4" opacity=".5"/>`});
 fs.writeFileSync('/tmp/p.svg',fix(s+'</svg>'));execFileSync('rsvg-convert',['-o','/tmp/z.png','/tmp/p.svg'])}
