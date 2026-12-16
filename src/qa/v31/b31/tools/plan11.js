// 第十一季 16 張場景 800×400 一覽（規劃用）
const fs=require('fs'),cp=require('child_process');global.window={};eval(fs.readFileSync('/home/claude/w/s7_b31/mods/n31e_art.js','utf8'));
const B=window.BG61;const ks=process.argv[2]?process.argv[2].split(','):['class61','music61','bands61','concert61','rehearsal62','stomp62','rest62','garden63','studio63','chalk63','theater64','backstage64','seats64','warmup65','stage65','bow65'];
let o='';ks.forEach((k,i)=>{const x=(i%4)*810,y=Math.floor(i/4)*430;o+=`<svg x="${x}" y="${y}" width="800" height="400" viewBox="0 0 800 400" overflow="hidden">${B[k](800,400)}</svg><text x="${x+8}" y="${y+420}" font-size="16" font-family="Noto Sans CJK TC">${k}</text>`});
const H=Math.ceil(ks.length/4)*430;fs.writeFileSync('/tmp/plan11.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="3240" height="${H}"><rect width="100%" height="100%" fill="#fff"/>${o}</svg>`);cp.execSync(`rsvg-convert -z .5 /tmp/plan11.svg -o ${process.argv[3]||'tmp/plan11.png'}`);console.log('ok')
