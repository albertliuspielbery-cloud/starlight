/* ---- y_export：掛到 window ---- */
const _has=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
const ART30={
 CODES:CODES.slice(),NAME,FLAG_RATIO,
 flag,flagIn,
 land:k=>(typeof LAND!=='undefined'&&_has(LAND,k))?svgW('0 0 120 100',LAND[k](),'a30xland'):'',
 food:k=>(typeof FOOD!=='undefined'&&_has(FOOD,k))?svgW('0 0 100 100',FOOD[k](),'a30xfood'):'',
 friend:(id,pose)=>(typeof FR!=='undefined'&&_has(FR,id))?svgW('0 0 100 100',FR[id](pose||'stand'),'a30xfr a30x-'+id):'',
 friendIn:(id,pose)=>(typeof FR!=='undefined'&&_has(FR,id))?FR[id](pose||'stand'):'',
 scene:(k,W,H)=>{W=W||800;H=H||450;return (typeof BGS!=='undefined'&&_has(BGS,k))?`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="a30xscene" aria-hidden="true">${BGS[k](W,H)}</svg>`:''},
 stamp:k=>(typeof STAMP!=='undefined')?STAMP(k):'',
 obj:k=>(typeof OBJ!=='undefined'&&_has(OBJ,k))?svgW('0 0 64 64',OBJ[k](),'a30xobj'):'',
 chic:ch=>(typeof chic!=='undefined')?chic(ch):'',
 list:()=>({codes:CODES.slice(),flags:CODES.filter(c=>FL[c]),land:typeof LAND!=='undefined'?Object.keys(LAND):[],food:typeof FOOD!=='undefined'?Object.keys(FOOD):[],
   friends:typeof FR!=='undefined'?Object.keys(FR):[],scenes:typeof BGS!=='undefined'?Object.keys(BGS):[],stamps:typeof STAMP!=='undefined'?CODES.concat(['done']):[],obj:typeof OBJ!=='undefined'?Object.keys(OBJ):[]}),
 LAND_NAME:typeof LAND_NAME!=='undefined'?LAND_NAME:{},FOOD_NAME:typeof FOOD_NAME!=='undefined'?FOOD_NAME:{},FRIEND_NAME:typeof FR_NAME!=='undefined'?FR_NAME:{},OBJ_NAME:typeof OBJ_NAME!=='undefined'?OBJ_NAME:{}
};
G.ART30=ART30;
const S56=G.S56||{};S56.LIVE=true;if(typeof S56X!=='undefined')Object.assign(S56,S56X);if(typeof S56.hook!=='function')S56.hook=function(){try{if(typeof HOOK56==='function')HOOK56()}catch(e){console.log('S56.hook',e)}};
G.S56=S56;
if(typeof BGS!=='undefined'){G.BG56=Object.assign(G.BG56||{},BGS);
 G.BG56_CH={56:'market56',57:'square57',58:'falls58',59:'savanna59',60:'beach60'};
 G.BG56_OPEN={56:'airport56',57:'train57',58:'maple58',59:'boat59',60:'ship60'};
 G.BG56_STORY={56:['bay56','market56','taj56'],57:['square57','gears57','castle57'],58:['falls58','market58','rain58'],59:['boat59','savanna59','desert59'],60:['beach60','party60','ship60']};
 G.BG56_FIN='fin60'}
if(typeof FR!=='undefined'){const CH=G.CH56||{};Object.keys(FR).forEach(k=>{CH[k]={f:(e)=>FR[k](e==='talk'?'talk':'happy'),svg:(a,e)=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" ${a||''} aria-hidden="true">${FR[k](e==='talk'?'talk':'happy')}</svg>`}});G.CH56=CH;
 G.CH56_NAME={elephant56:'嘟嘟',owl57:'咕咕',beaver58:'木木',meerkat59:'望望',platypus60:'扁扁',kiwi30:'奇奇'}}
if(typeof CSS30!=='undefined'&&typeof document!=='undefined'){try{if(!document.getElementById('a30xcss')){const st=document.createElement('style');st.id='a30xcss';st.textContent=CSS30;(document.head||document.documentElement).appendChild(st)}}catch(e){}}
