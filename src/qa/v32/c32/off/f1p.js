// 離線套我的 grad／sub／換色，輸出改前、改後
const fs=require('fs');const F=require('./f1.js');const P='/home/claude/w/s7/mods/n32d_scene1_50.js';const m=fs.readFileSync(P,'utf8');
const vs=m.slice(m.indexOf('const VC=new Map();'),m.indexOf('const VMEMO=new Map();'));const {recolor}=new Function(vs+'\nreturn {recolor}')();
const subs=(r,L)=>{L.forEach(([a,b])=>{r=a.slice(0,3)==='re:'?r.replace(new RegExp(a.slice(3),'g'),b):r.split(a).join(b)});return r};
const i=m.indexOf(' d27_1:{'),j=m.indexOf('\n',m.indexOf("front:{L:[['c32fern',18]]",i));const C=new Function('return ({'+m.slice(i,j)+'})')().d27_1;
const w=(n,s)=>fs.writeFileSync(__dirname+'/'+n+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+F.W+' '+F.H+'">'+s+'</svg>');
let r=F.day;Object.keys(C.grad).forEach(g=>{let n=0;r=r.replace(new RegExp('(<(?:linear|radial)Gradient id="'+g+'"[^>]*>)[\\s\\S]*?(</(?:linear|radial)Gradient>)'),(mm,a,b)=>{n++;return a+C.grad[g].map((c,i,A)=>`<stop offset="${i/(A.length-1)}" stop-color="${c}"/>`).join('')+b});if(!n)console.log('no',g)});
C.sub.forEach(([a])=>{if(!r.includes(a))console.log('sub none',a)});r=subs(r,C.sub);r=recolor(r,C.vivid);w('f1_new',r);w('f1_old',recolor(F.day,{s:1.18,g:1.4,b:1.35}));
