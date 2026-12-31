// 場景裡的小動物換成跟角色同一個畫法：南極的企鵝（大的、灰絨毛寶寶、圍圍巾的）、小海豹、雨林的鸚鵡。
// 用法：PEN5.peng({c:'a'|'c',pose,sc}) PEN5.seal() PEN5.parrot(色,{f}) → 100×100 的圖（腳在 y=91）；window.P5Goff=1 看舊的。
window.PEN5=(()=>{
const K=window.CAST5,A=window.A5;if(!K||!K.CF||!A)return null;const {P,S,E,C,op,n,mx,HS,DK}=A,{g2,CF,def}=K;
// 灰絨毛企鵝寶寶
def('penguinC','#C9D0E4','#98A3C2',{ear:'none',shape:HS,mouth:'none',bl:51,bx:19.6,ln:'#6E7A9C',ey:{y:39.6,x:11.6,c:DK},
 marks:I=>P('M20 34C21 24 34 17.6 50 17.6C66 17.6 79 24 80 34C73 26 62 25.6 50 31C38 25.6 27 26 20 34Z',g2(I,'#8A95B6','#6F7A9E'),op(.85))+P('M50 32C46 24.6 31.6 25.6 29.6 38.6C27.6 52.4 37 64.6 50 64.6C63 64.6 72.4 52.4 70.4 38.6C68.4 25.6 54 24.6 50 32Z',g2(I,'#FFFFFF','#EEF1FC')),
 face:I=>P('M50 45.6C54 45.6 57 47.2 56.6 49.4C55.8 52.2 52 54.6 50 55.2C48 54.6 44.2 52.2 43.4 49.4C43 47.2 46 45.6 50 45.6Z',g2(I,'#6E7690','#474E68'))+S('M46.4 47.8Q48.4 47 50.6 47','#fff',1,.6)});
CF.penguinC={...CF.penguin,h:'penguinC',c:'#C9D0E4',c2:'#98A3C2',belly:'#F4F6FC',foot:'#8A93AE',bd:(I,T)=>P('M50 47C40 47 34.4 58 34.4 70.6C34.4 82.4 41 88 50 88C59 88 65.6 82.4 65.6 70.6C65.6 58 60 47 50 47Z',g2(I,'#FFFFFF','#E6EAF5'))+S('M44 66q2 2 4 0M52 66q2 2 4 0M48 73q2 2 4 0M43 79q2 2 4 0M53 79q2 2 4 0','#B8C0D8',1.2,.7)};
// 金剛鸚鵡：白臉、彎彎的大嘴巴、三種顏色的翅膀、長長的尾巴
const PAR={r:['#FF7466','#D93A3E','#FFC23A','#3F86DC'],b:['#5CB8F2','#2A78CC','#FFC23A','#2A62B8'],y:['#FFC84A','#EE9420','#4FB4EE','#2E7CCC']};
Object.keys(PAR).forEach(k=>{const [c,c2,w,t]=PAR[k],nm='parrot5'+k;
 def(nm,c,c2,{ear:'none',shape:HS,mouth:'none',bl:54,bx:23,ln:mx(c2,'#2A1A3A',.35),ey:{y:39.6,x:14.4,c:DK},
  back:I=>P('M42 20C38 13 40 6 45 3C46 7 47 9 49 11C49 5 53 0 58 1C57 6 58 9 60 11C62 9 65 9 67 10C65 16 61 20 57 22Z',g2(I,mx(c,'#FFFFFF',.2),c2)),
  marks:I=>[0,1].map(q=>`<g${q?' transform="translate(100 0) scale(-1 1)"':''}>`+P('M46 34C40 26 27 27 24 37C22 47 28 55 37 55C44 55 47 48 46 34Z',g2(I,'#FFFFFF','#F3EEF6'))+S('M27 47.6C30 49.6 33 50.2 36 50M29 51C31.6 52.4 34 52.6 36 52.4',c2,1,.35)+'</g>').join(''),
  face:I=>P('M50 38C57 38 62 42.4 61.6 48.4C61 55.4 55.6 58.6 52.6 64.4C51.4 66.6 48.6 66.6 47.4 64.4C44.4 58.6 39 55.4 38.4 48.4C38 42.4 43 38 50 38Z',I.V([[0,'#FFF6E4'],[.42,'#F4D9AE'],[.72,'#7A6A7E'],[1,'#3E3650']],38,66))+S('M43 46C44 43 46.6 41.6 49.4 41.4','#fff',1.6,.85)+S('M42 55.6Q50 60.4 58 55.6','#3E3650',1.1,.4)});
 CF[nm]={b:1,h:nm,c,c2,belly:mx(c,'#FFFFFF',.3),w,w2:mx(w,'#8A4A1A',.3),foot:'#8C86A4',tail:(I)=>P('M58 82C62 92 62 104 59 118C56 121 52 120 51 116C49 104 48 94 47 84Z',g2(I,t,mx(t,'#1A1440',.3)))+P('M50 84C52 94 52 103 50 112C47 114 44 113 43.4 110C42.6 101 42.6 93 43 84Z',g2(I,w,mx(w,'#8A4A1A',.3)))+S('M55 90C56.6 98 56.6 106 55.6 114M47 90C47.6 96 47.6 102 47 107','#fff',1.1,.4),
  on:(I)=>[0,1].map(q=>`<g${q?' transform="translate(100 0) scale(-1 1)"':''}>`+'</g>').join('')};
});
// 巨嘴鳥：黑身體、奶油色的臉和胸口、大大的橘色嘴巴
def('toucan5','#565A8C','#2C2F5C',{ear:'none',shape:HS,mouth:'none',bl:54,bx:27,ln:'#1E2048',ey:{y:36.6,x:16.4,rx:4.8,ry:5.8,c:DK},
 marks:I=>P('M50 30C42 22 25 25 22.6 38C21 51 32 62.6 50 62.6C68 62.6 79 51 77.4 38C75 25 58 22 50 30Z',g2(I,'#FFFDF2','#FFEFC4'))+[33.6,66.4].map(x=>C(x,36.6,9.6,'#8FDC7A',op(.75))).join(''),
 face:I=>P('M50 37.6C62.6 37.6 70.6 43.6 70 51.6C69 62 59.6 69 54.6 79.6C52.4 84 47.6 84 45.4 79.6C40.4 69 31 62 30 51.6C29.4 43.6 37.4 37.6 50 37.6Z',I.V([[0,'#FFE469'],[.45,'#FFB642'],[.8,'#F47A2E'],[.93,'#D8482C'],[1,'#7E2438']],37,83))+S('M36.6 48C39 43.4 44 41.4 50 41.4','#fff',2.4,.85)+S('M34 57.4Q50 66 66 57.4','#B4601E',1.3,.55)});
CF.toucan5={b:1,h:'toucan5',c:'#565A8C',c2:'#2C2F5C',belly:'#FFF6D8',foot:'#6FA8E8',tail:I=>P('M44 84H56C58 94 57.6 104 55 113Q50 117 45 113C42.4 104 42 94 44 84Z',g2(I,'#4A4E80','#24264E'))+P('M44.6 107Q50 110.6 55.4 107L54.6 113Q50 117 45.4 113Z','#FF7A6A')};
// 螢火蟲：紫色的頭、會發光的黃肚子
def('firefly5','#A6A2E4','#6C66B4',{ear:'none',shape:HS,ln:'#4A4488',my:52.6,bl:50,ey:{y:40.6},back:I=>[0,1].map(q=>`<g${q?' transform="translate(100 0) scale(-1 1)"':''}>`+S('M41 18C39 9 34.6 3.6 29 1','#6C66B4',2.7)+C(28.4,.6,4.4,I.R([[0,'#FFFBD0'],[.6,'#FFE98A'],[1,'#F2C83E']]))+'</g>').join('')});
CF.firefly5={...CF.bee,h:'firefly5',c:'#FFF6A6',c2:'#F0CE3E',paw:'#A6A2E4',armC:'#A6A2E4',foot:'#6C66B4',leg:'#6C66B4',back:I=>C(50,72,44,I.R([[0,'#FFFFB8',.95],[.5,'#EFFF8A',.5],[1,'#EFFF8A',0]],.5,.5,.5))+CF.bee.back(I),tail:0,bd:(I,T)=>A.cl(I,K.TB,P('M20 40H80V58Q50 66 20 58Z',g2(I,'#A6A2E4','#7C76C4'),op(.95)))+S('M33 71Q50 76.6 67 71M35 80.6Q50 85.6 65 80.6','#E0B62A',1.6,.6)};
const Q={plain:1,calm:1,nomo:1};
const peng=(o={})=>K.inner(o.c==='c'?'penguinC':'penguin',o.pose||'stand',{...Q,...(o.sc?{fitF:I=>({over:K.scarf(I,o.sc)})}:{})});
const nosh=s=>s.replace(/<g class="z5j z5j-sh">[\s\S]*?<\/g>/,'');
const parrot=(c='r',p='stand')=>nosh(K.inner('parrot5'+(PAR[c]?c:'r'),p,Q)),toucan=(p='stand')=>nosh(K.inner('toucan5',p,Q));
// 站在樹枝上（原點在樹枝中間）
const perch=(s,k=.5)=>`<g transform="scale(${k}) translate(-50 -90)">`+S('M14 93Q50 88.6 88 94','#8A5E3A',7)+S('M18 91.6Q50 87.6 82 92','#B98654',2.2,.8)+s+'</g>';
// 雨林遊戲的動物圖鑑（藤蔓盪盪盪）
const O=window.OBJ5,JG={toucan:()=>tuck(toucan('stand')),parrot:()=>tuck(parrot('r')),firefly:()=>K.inner('firefly5','stand',{...Q}),chameleon:()=>K.inner('chameleon45','stand',Q)};
const tuck=s=>`<g transform="translate(7 2) scale(.84)">${s}</g>`;
if(O){const T=O.T,W='#FFFFFF';
 const o64=k=>{const s=O.G&&O.G[k]?O.inner(k):'';return s};
 JG.bananas=()=>{const I=O.kit();const fg=[-40,-14,14,40].map((r,i)=>`<g transform="rotate(${r} 50 26)">`+T.F(I,'M42.6 28C31 50 32 72 45.4 88.6C49 93 58.6 91.4 59.4 85.6C48.6 70 48.6 50 57.4 28Z',i%2?'#FFD84A':'#FFE05E')+T.S('M44.4 36C38 54 39.4 70 48.4 83',W,2.8,.6)+T.S('M52.6 38C46.6 54 47.6 70 55 82','#D99A1E',1.4,.5)+T.P('M45.4 88.6C49 93 58.6 91.4 59.4 85.6L56.4 81.4L43.4 85.8Z','#7A5A2E',T.op(.9))+'</g>');const s=T.E(50,97,30,2.6,'#3A2A5A',T.op(.15))+fg[0]+fg[3]+fg[1]+fg[2]+T.F(I,'M42 32C38 22 43 14 47 4L57.4 5.4C54.6 14 60 22 58.4 32C53 38 47 38 42 32Z','#A98A48')+T.S('M47 27C45.6 20 48 14 50.4 8',W,1.8,.45);return I.def()+s};
 JG.boat=()=>{const I=O.kit();const s=T.P('M2 82Q14 76 26 82T50 82T74 82T98 82V94Q50 99 2 94Z',I.v('#7CC8F4'))+T.F(I,'M48.4 14H52.4V62H48.4Z','#B07A45')+T.FB(I,'M54 16C70 26 80 42 82 56H54Z','#FFF3DC')+T.FB(I,'M46.4 22C34 32 26 44 24 56H46.4Z','#FFA8C0')+T.F(I,'M52.4 14L64 9.6L52.4 6Z','#FFC93E')+T.FB(I,'M8 60H92C90 76 80 86 66 87H34C20 86 10 76 8 60Z','#C98D54')+T.S('M11 67H89M15 75H85','#8A5A30',1.6,.55)+T.F(I,'M5 57.6H95Q97 57.6 97 60V62.6Q97 64.6 95 64.6H5Q3 64.6 3 62.6V60Q3 57.6 5 57.6Z','#E0AC74')+T.S('M14 84Q22 80 30 84M44 88Q52 84 60 88M72 84Q80 80 88 84',W,2,.8);return I.def()+s};
 JG.flower=()=>{let h='';try{h=art('🌺').replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}catch(e){}if(!h)return '';const I=O.kit();const s=T.S('M50 52C49 70 49 84 51 97','#4FA04E',4.6)+T.FB(I,'M50 86C40 72 26 70 18 76C24 90 40 94 50 90Z','#6CC466')+T.FB(I,'M50 80C58 68 72 66 80 71C75 84 61 88 51 85Z','#5AB85A');return I.def()+s+`<g transform="translate(5 -9) scale(1.4)">${h.replace(/<ellipse[^>]*rx="1[0-9.]+"[^>]*opacity="\.1[0-9]*"[^>]*>/,'')}</g>`};
}
const seal=()=>K.inner('sealLie','stand',Q);
// 盪藤蔓的小猴子：一隻手抓著藤蔓（握的地方 42,9；112×136），尾巴、腳、另一隻手分開，遊戲裡會跟著甩
const swing=()=>{const I=A.Z.mk(),c='#B07C50',d='#6C4324',l=mx(c,'#FFFFFF',.32),FUR=I.L([[0,l],[.45,c],[1,mx(c,d,.7)]],0,0,.5,1),BEL=g2(I,'#FFEBD2','#F1C599'),HAND=I.R([[0,'#FFE9D0'],[.7,'#F3CDA4'],[1,'#D9A070']]),FT=I.V([[0,'#A06C44'],[1,'#6A4022']],118,130);
 const tube=(p,w)=>S(p,mx(d,c,.25),w+1.6)+S(p,c,w)+`<g transform="translate(-1.3 -.6)">`+S(p,l,w*.3,.6)+'</g>';
 const ft=(x,y,r)=>`<g transform="rotate(${r} ${x} ${y})">`+E(x,y,8.4,5.2,FT)+E(x-2.6,y-2,3,1.2,'#fff',op(.45))+S(`M${x-2.4} ${n(y+1.4)}v2.6M${x+1.4} ${n(y+1.6)}v2.5`,'#4A2A14',.9,.5)+'</g>';
 const BD='M50 70C38 70 31 79 31 91C31 103 39 109.6 50 109.6C61 109.6 69 103 69 91C69 79 62 70 50 70Z';
 const s=`<g class="cvtl">${tube('M37 101Q15 112 8 98Q4 86 13 84.5Q20 86 16.5 93',5.4)}</g><g class="cvlg">${tube('M42 103Q36 112 39 120',8)+ft(37,124,14)+tube('M59 103Q67 110 64 118',8)+ft(66.5,122,-10)}</g>`
 +P(BD,FUR)+S('M34.6 88C35.4 81 39 76 43.6 74','#fff',2,.4)+E(50.6,93.4,12,13,BEL)+S('M47 88v4M51 87.4v4.6M55 88v4','#C99466',1,.45)
 +`<g class="cvfa">${tube('M64 82Q75 89.6 74 100.6',7.4)+C(74,104,5.6,HAND)+S('M72.6 105.6v2.6M75.6 105.8v2.4','#B07A50',.9,.6)}</g>`
 +`<g transform="translate(50.5 54) scale(.74) translate(-50 -41.6)">${A.HEAD.monkey(I)}</g>`
 +tube('M35.6 82Q14 74 15 50Q17 26 39 12',7.4)+C(GX5,9,6.8,HAND)+S('M37 5.6Q42 3.8 47 5.6M36.4 9Q42 7.4 47.8 9M37 12.4Q42 11 47.2 12.2','#C98E66',1.3,.8);
 return `<svg viewBox="0 0 112 136" aria-hidden="true">${I.def()}${s}</svg>`};
const GX5=42;
const snowman=()=>`<g transform="scale(.5) translate(-50 -95)">${K.inner('snowman','stand',Q)}</g>`;
let q=0;const uid=()=>'pn5'+(q++).toString(36);
// 大藍蝶：新畫風的蝴蝶換成藍色翅膀
JG.butterfly=()=>{let s='';try{s=String(window.SEA33.draw('butterfly')).replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}catch(e){}
 return s.replace(/#[0-9A-Fa-f]{6}/g,h=>{let r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5),16)/255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;if(d<.09)return h;let H=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;H*=60;const sa=d/(1-Math.abs(2*l-1));if(H<230||l<.34)return h;const k=H>300||H<20?200:216,q=(1-Math.abs(2*l-1))*Math.min(1,sa*1.02),x=q*(1-Math.abs((k/60)%2-1)),z=l-q/2,v=k<240?[0,x,q]:[x,0,q];return '#'+v.map(a=>Math.round((a+z)*255).toString(16).padStart(2,'0')).join('')})};
const wire=()=>{const G=window.GA29ART;if(!G||!G.FR)return;Object.keys(JG).forEach(k=>{const o=G.FR[k];G.FR[k]=()=>{if(!window.P5Goff)try{const s=JG[k]();if(s)return s}catch(e){console.log('pen5',k,e)}return o?o():''}})};
return {peng,parrot,toucan,perch,seal,snowman,swing,uid,wire,JG,on:()=>!window.P5Goff};
})();
