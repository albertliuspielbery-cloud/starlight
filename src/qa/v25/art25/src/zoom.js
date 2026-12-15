const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const W={};new Function('window',fs.readFileSync(path.join(__dirname,'art25.js'),'utf8'))(W);
const ids=process.argv.slice(2);let x=0;const parts=ids.map(id=>{const [k,n]=id.split(':');const s=W.G25ART[k](300,n?+n:undefined);const g=`<g transform="translate(${x} 0)"><rect width="300" height="300" fill="#FFF6FB"/>${s}</g>`;x+=310;return g});
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${x}" height="300">${parts.join('')}</svg>`;fs.writeFileSync('/tmp/z25.svg',svg);execFileSync('rsvg-convert',['-o','/tmp/z25.png','/tmp/z25.svg']);
