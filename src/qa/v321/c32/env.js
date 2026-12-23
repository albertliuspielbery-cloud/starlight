// 離線環境：在 node 裡載入 n31d3（LIB）、n31e_art（__MK31 小動物）、n32d（vivid、LIB）、n33c（我的）；不需要瀏覽器
const fs=require('fs');const R='/home/claude/w/s7_c32/mods/';const vm=require('vm');
const st=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains:()=>false},appendChild(){},setAttribute(){},querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){}});
const g=globalThis;g.window=g;g.document=Object.assign(st(),{head:st(),body:st(),documentElement:st(),createElement:st,getElementById:()=>null,createElementNS:st});
g.addEventListener=()=>{};g.innerWidth=1180;g.innerHeight=820;g.matchMedia=()=>({matches:false,addEventListener(){}});g.S={screen:'',ch:0,lite:false};g.CHBG={};g.SCREENS={};g.CHAPTERS=[];g.reduced=false;g.AN={};g.ICONART={};
g.__ev=s=>(0,eval)(s);const log=console.log;const load=f=>{console.log=()=>{};try{(0,eval)(fs.readFileSync(R+f,'utf8'))}catch(e){log('load',f,e.message)}finally{console.log=log}};
['n31d3_scene.js','n31e_art.js','n32d_scene1_50.js'].forEach(load);module.exports={load,R};
