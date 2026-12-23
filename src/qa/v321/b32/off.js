// 不用瀏覽器看圖：node off.js "<運算式，回傳 svg 內容>" W H out.png [vbx vby vbw vbh]
const fs=require('fs'),cp=require('child_process');global.window=global;const H='/home/claude/w/s7_b31';eval(fs.readFileSync(H+'/mods/n33b_bg.js','utf8').split('/*WIRE*/')[0]);
const [,,ex,W,Hh,out,...vb]=process.argv;const s=eval(ex);const v=vb.length?vb.join(' '):`0 0 ${W} ${Hh}`;const k=process.env.K||1;const f=out.replace(/\.png$/,'.svg');
fs.writeFileSync(f,/^<svg/.test(s)?s.replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Hh}" `):`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" width="${W*k}" height="${Hh*k}">${s}</svg>`);cp.execSync(`rsvg-convert ${f} -o ${out}`);console.log(s.length);
