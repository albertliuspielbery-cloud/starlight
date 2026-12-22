// 不用瀏覽器看第 66～70 章場景：真的 n32e_art＋n32e5（框景、生活小東西），題目列、答案卡、主角用半透明框表示。node tools/scoff.js <輸出夾> [k,k]
const fs=require('fs'),cp=require('child_process');const H0='/home/claude/w/s7_b31';const OUT=process.argv[2]||'/tmp/off';fs.mkdirSync(OUT,{recursive:true});
global.window=global;global.S={screen:'stage'};global.reduced=false;global.document=undefined;
const SCN={CFG:{},on:true,CUT:'<!--scn31-->',install(){return 0},wrap(){return false}};global.SCN31=SCN;global.setTimeout=()=>0;
eval(fs.readFileSync(H0+'/mods/n31e_art.js','utf8'));eval(fs.readFileSync(H0+'/mods/n32e_art.js','utf8'));
global.document={body:{classList:{contains:()=>false}}};global.__ev=s=>(0,eval)(s);eval(fs.readFileSync(H0+'/mods/n32e5_scene12.js','utf8'));if(global.__b32scnErr)console.log(global.__b32scnErr);
const VP={ipad:[1086,742,177,[[884,575,1062,730],[266,242,434,438],[458,242,626,438],[650,242,818,438],[130,18,1070,102],[30,8,100,104]]],ph:[358,768,186,[[245,600,340,756],[145,672,228,756],[20,208,338,522],[16,14,340,122]]],land:[812,316,104,[[695,220,795,306],[256,74,556,262],[118,14,794,96],[40,10,100,96]]],story:[800,450,0,[[242,238,294,418],[380,270,447,418],[494,324,574,418]]]};
global.__b32nk=()=>S.screen==='story';
const n1=v=>Math.round(v*10)/10;const keys=(process.argv[3]||'check66,sense66,gate66,gym67,field67,sunny67,snack68,slide68,wash68,gate68,bath69,class69,bathN69,night70,morning70,cert70').split(',');
for(const vp in VP){const [W,H,band,box]=VP[vp];for(const k of keys){SCN.lastStage=band?[W,H]:null;S.screen=band?'map':'story';
 let str=BG66[k](W,H);const C=SCN.CFG[k];let fr='';if(C){const s=Math.min(H/400,W/290),sf=Math.min(s,W/450);const a={W,H,s:sf,T:v=>n1(v*sf),lite:false,band};const id='bc'+k;
  const det=(C.details||[]).filter(x=>x.before).map(x=>x.f({W,H,s,T:v=>n1(v*s),lite:false,horizon:(C.hy||.6)*H})).join('');str=str.replace('<g/><!--scn31-->',det);
  fr=(C.frame||[]).map(f=>f(a)).join('');if(band)fr=`<clipPath id="${id}"><rect x="${-W}" y="${band}" width="${W*3}" height="${H*2}"/></clipPath><g clip-path="url(#${id})">${fr}</g>`}
 const bx=process.env.BOX==='0'?'':box.map(b=>`<rect x="${b[0]}" y="${b[1]}" width="${b[2]-b[0]}" height="${b[3]-b[1]}" rx="14" fill="#3A2A7A" opacity=".45"/>`).join('');
 const f=`${OUT}/${k}_${vp}`;fs.writeFileSync(f+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${str}${fr}${bx}</svg>`);
 try{cp.execSync(`rsvg-convert ${f}.svg -o ${f}.png 2>&1`)}catch(e){console.log(k,vp,String(e.stdout||e).slice(0,200))}}}
console.log('ok',OUT);
