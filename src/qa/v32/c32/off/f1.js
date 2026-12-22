// 離線畫第 1 章：base 的 forest → n27d DAYIFY → 我的換色 → SVG（不用瀏覽器，用 rsvg-convert 看）
const fs=require('fs');const R='/home/claude/w/s7/';const base=fs.readFileSync(R+'base/index.html','utf8');
const src=fs.readFileSync(R+'qa/v32/c32/off/forest_src.js','utf8');const forest=new Function('S','window','document',src+'\nreturn forest;')({lite:false},{},{});
const m=fs.readFileSync(R+'mods/n27d_look.js','utf8');const a=m.indexOf('function DAYIFY'),b=m.indexOf('/* ---------- 1. 第 1～11');
const {DAYIFY,A27CFG}=new Function(m.slice(a,b)+'\nreturn {DAYIFY,A27CFG}')();
const W=+process.argv[2]||1088,H=+process.argv[3]||744;const raw=forest(W,H);const day=DAYIFY(raw,A27CFG[1]);
module.exports={raw,day,DAYIFY,A27CFG,W,H};
if(require.main===module){const one=c=>DAYIFY('<x fill="'+c+'"/>',{tint:130,lift:.5}).match(/#\w+/)[0];
 for(const c of ['#1E1636','#3A2A58','#55407A','#2A1E48','#4A3870','#34264E','#140E28','#7A68B8','#1A1030','#241C44','#2F6E74','#1A4656','#102E42','#3E8A8A','#25606E','#17405A','#2E7470','#368A80','#2A6468','#2A6672','#2C5A6E','#1F4058','#152C44','#1C3A50','#0E2034','#3C3A86','#5E4E9E','#22306E','#2E3878','#5A4A9A','#7A62B0','#5FB8A8','#8FE0C8','#3E8A6E','#2F6E64','#3A2A58','#3A8A7A','#9A8AD8','#7FA8D8','#B8A6E8','#C9B8F0'])console.log(c,one(c));
 fs.writeFileSync('/home/claude/w/s7/qa/v32/c32/off/f1_day.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'">'+day+'</svg>')}
