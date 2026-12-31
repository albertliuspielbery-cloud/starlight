/* ================= 小牙醫的病人換成新畫風（hero/dent5.js）—— 2026-12-31 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 嘴巴、牙齒、眼睛的位置照原本（mods/n32e_art 的 dFace、mods/n32b_dentist 的牙齒和笑臉疊圖），刷牙、找細菌都不用改。window.C5off=1 看改之前。 */
try{
window.D5=(()=>{
const K=window.CAST5,A=window.A5;if(!K||!K.CF)return null;const {P,S,E,C,op,mir,n,mx,tone,head,HR,HS,Z,BR,DK,HEAD}=A,{g2,CF,def}=K,XS=Z.XS;
const D={as:null};
const patch=I=>P('M52 14C64 12.6 76 21 77.6 33C78 41 73.6 47.6 66.4 47.4C58.6 47 53.6 41 53.4 33C53.2 26 54.6 19 52 14Z',g2(I,'#C68E58','#A06A3A'),op(.92));
// big＝嘴巴張很大（鼻子往上移）
const O={
 dog:b=>({...tone('#FFF0DA','#E0BC90'),ear:'flop',in:['#A9713F','#7A4A24'],earH:[[0,'#C48E58'],[.5,'#A06A3A'],[1,'#6E4322']],nz:['#4A3238',4.8,3.4],brow:'#B4844C',ln:'#8A5E30',marks:I=>patch(I)}),
 cat:b=>({...tone('#FFD092','#E8964A'),ear:'cat',nz:['#D8687E',3.4,2.4],ln:'#A8601E',wh:b?0:'#B4702E',marks:I=>S('M43.6 15.4Q44.6 21 43.8 26.4M50 14V28.6M56.4 15.4Q55.4 21 56.2 26.4','#DD7E34',3.6,.85)+S('M23 37L30.6 38.6M22.4 44L29.6 44M77 37L69.4 38.6M77.6 44L70.4 44','#DD7E34',2.6,.75)}),
 bear:b=>({...tone('#D69A68','#A5683C'),ear:'round',er:{x:29,y:20,r:10.8,in:['#F7D2B0','#DDA078']},nz:['#5A3A34',4.8,3.4],brow:'#7A4A2A',ln:'#6E4222',muzc:['#FFF4E2','#F3D6B2']}),
 bunny:b=>({...tone('#FAF7FF','#D3C8EC'),ear:'long',in:['#FFD3DE','#F7A3B8'],nz:['#F0708C',3.2,2.3],ln:'#8A76B4',ec:['#3A1E3A','#7A3E6A','#F2A6CE']}),
 hippo:b=>({...tone('#DCC2F2','#A98AD0'),shape:'M50 14.5C64 14.5 73.4 22 75 33C80.4 38 82.6 45.4 80.4 52C77 61.6 64.6 65.4 50 65.4C35.4 65.4 23 61.6 19.6 52C17.4 45.4 19.6 38 25 33C26.6 22 36 14.5 50 14.5Z',ear:'round',er:{x:30,y:16.6,r:7,in:['#FFD3E0','#EFA2BC']},fur:0,ln:'#7A5EA8',marks:I=>P('M18 50C22 42 35 40.4 50 40.4C65 40.4 78 42 82 50C82 64 66 68 50 68C34 68 18 64 18 50Z',g2(I,'#F2E4FB','#D6BEEE')),face:I=>E(42,43.6,2.4,1.9,'#8E72BC')+E(58,43.6,2.4,1.9,'#8E72BC')}),
 beaver:b=>({...tone('#CE9660','#8E5C30'),ear:'round',er:{x:27,y:22,r:7.6,in:['#F0C89A','#B87E4C']},nz:['#4A2E2A',4.8,3.4],brow:'#6E4422',ln:'#6A4020',muzc:['#FFF0DA','#EBCBA2']}),
 otter:b=>({...tone('#B28458','#6C4527'),shape:HS,ear:'round',er:{x:26.6,y:22.6,r:6.4,in:['#EBC6A0','#C08C5E']},nz:['#3E2A2A',5,3.5],wh:b?0:'#7A5232',ln:'#5A3820',marks:I=>P('M50 37C40 37 29 42 28.6 51C28.8 61 39 66 50 66C61 66 71.2 61 71.4 51C71 42 60 37 50 37Z',g2(I,'#FFF6E8','#F0D5B2'))}),
 dolphin:b=>({...tone('#9ED2FA','#4E92DE'),shape:HS,ear:'none',fur:0,ln:'#2A5EA8',marks:I=>P('M50 36C38 36 26 42 25.6 51C27 62 38 67 50 67C62 67 73 62 74.4 51C74 42 62 36 50 36Z',g2(I,'#FFFFFF','#DDEEFC')),back:I=>P('M44 17C44.6 7 50 .6 58.6 -1.6C57.6 5.6 58.6 11.6 61.6 17.6Z',g2(I,'#8CC8F6','#4488D6'))}),
 seal:b=>({...tone('#C6D2E6','#7E8EAE'),shape:HS,ear:'none',fur:0,nz:['#3A3A50',4.6,3.2],wh:b?0:'#8A9ABA',ln:'#56668A',ec:DK,marks:I=>P('M50 37C40 37 29.6 42 29.6 51C30 61 40 66 50 66C60 66 70 61 70.4 51C70.4 42 60 37 50 37Z',g2(I,'#FFFFFF','#E6ECF6'))+E(34,24,3,2.2,'#9AA8C4',op(.6))+E(64,22.4,2.6,1.9,'#9AA8C4',op(.6))+E(71,29,2,1.5,'#9AA8C4',op(.6))})};
// 海底牙醫站：小鯊魚、小虎鯨
const W3=(I,x=0)=>P('M50 36C38 36 26 42 25.6 51C27 62 38 67 50 67C62 67 73 62 74.4 51C74 42 62 36 50 36Z',g2(I,'#FFFFFF','#E4ECF6'));
const FIN=(I,a,b)=>P('M42 17.6C42.6 6 49 -1.6 59.6 -4.4C57.8 3.4 58.6 11 62.4 18Z',g2(I,a,b));
O.shark=b=>({...tone('#B9CBDD','#7189A6'),shape:HS,ear:'none',fur:0,ln:'#4A6482',ec:DK,marks:I=>W3(I)+S('M25.4 40.6q-1.4 3 0 6M22.4 42q-1.2 2.4 0 4.8M74.6 40.6q1.4 3 0 6M77.6 42q1.2 2.4 0 4.8','#5E7896',1.3,.75),back:I=>FIN(I,'#A9BED2','#6E87A4')});
O.orca=b=>({...tone('#66728E','#2E3850'),shape:HS,ear:'none',fur:0,ln:'#1E2638',ec:DK,marks:I=>W3(I)+['',1].map(q=>{const e=P('M29.6 24.4C34 20.6 42.6 21.8 45.4 27.6C47.6 33 47 41 43 43.6C37 46.4 28.4 42.4 26.4 35.4C25.4 31 26.6 26.8 29.6 24.4Z','#FFFFFF');return q?mir(e):e}).join(''),back:I=>FIN(I,'#56627E','#2C354C')});
O.dolphin=(f=>b=>({...f(b),back:I=>FIN(I,'#8CC8F6','#4488D6')}))(O.dolphin);
const pick=a=>a==='dolphin'&&D.as||a;
const face=(a,cx,cy,r,mouth,eyes)=>{const f=O[pick(a)];if(!f)return '';const b=mouth==='big',o=f(b),I=Z.mk(),up=eyes==='up'?-.6:0,s=r/28.6,ny=b?39.6:42.4;
 const q={...o,mouth:'none',bl:45.4,bx:19.4,ey:{x:10.6,y:33.8+up,rx:5,ry:6.1,c:o.ec||BR},nz:o.nz?[ny,o.nz[1],o.nz[2],o.nz[0]]:0,muz:o.muzc&&!b?[12,8.6,48.4,o.muzc[0],o.muzc[1]]:0,brow:eyes==='worry'?0:o.brow&&0};
 XS.e=eyes==='happy'?'happy':'';XS.m='';let h='';try{h=(o.back?o.back(I):'')+head(I,q)}finally{XS.e=''}
 if(eyes==='worry')h+=S('M33.6 26.6L42.6 23.4M66.4 26.6L57.4 23.4','#5A4A6A',1.8,.85);
 return `<g transform="translate(${n(cx-50*s)} ${n(cy-40*s)}) scale(${n(s)})">${I.def()}${h}</g>`};
/* 坐在牙醫椅上（等候區）：跟小客人同一套身體，圍著藍色圍兜 */
def('beaverZ','#CE9660','#8E5C30',{ear:'round',er:{x:27,y:22,r:7.6,in:['#F0C89A','#B87E4C']},muz:[12,9.4,53.2,'#FFF0DA','#EBCBA2'],nz:[49.2,4.8,3.4,'#4A2E2A'],ln:'#6A4020',my:54.2,fx:I=>P('M45.8 57.4H49.7V61.8C49.7 62.8 45.8 62.8 45.8 61.8ZM50.3 57.4H54.2V61.8C54.2 62.8 50.3 62.8 50.3 61.8Z','#FFFFFF',' stroke="#D9C8B0" stroke-width=".5"')});
CF.beaverZ={h:'beaverZ',c:'#CE9660',c2:'#8E5C30',belly:'#F3D8B4',foot:'#6E4422',tail:(I,T)=>P('M64 82C74 76 88 76 94 82C96 88 90 94 80 94C72 94 66 91 63 88Z',g2(I,'#8A6044','#5A3A26'))+S('M72 80L80 93M80 78.6L88 91.6M70 88L84 79M76 92L91 82','#C89A74',.8,.45)};
const BIB=I=>P('M37 55C43 60.6 57 60.6 63 55L66 77C60 83.6 40 83.6 34 77Z',g2(I,'#E2F5FF','#AEDCF6'))+S('M34.4 76.6C40.4 82.8 59.6 82.8 65.6 76.6','#7CC4EE',1.5)+P('M44.6 66C44.6 62.4 47 62 50 63C53 62 55.4 62.4 55.4 66C55.4 70 54 75.6 52.8 75.6C51.6 75.6 51.4 71.6 50 71.6C48.6 71.6 48.4 75.6 47.2 75.6C46 75.6 44.6 70 44.6 66Z','#FFFFFF');
const FLK=(a,b)=>(I,T)=>P('M50 82C44 84.4 34 83.6 24 91.6C32.6 97.6 43.6 96.8 50 92.2C56.4 96.8 67.4 97.6 76 91.6C66 83.6 56 84.4 50 82Z',g2(I,a,b))+S('M32 91.4Q40 88.6 46 88.4M68 91.4Q60 88.6 54 88.4','#fff',1.2,.4);
[['dolphin','#9ED2FA','#4E92DE'],['shark','#B9CBDD','#7189A6'],['orca','#66728E','#2E3850']].forEach(([k,c,c2])=>{const o=O[k](false);
 def(k+'Z',c,c2,{shape:HS,ear:'none',fur:0,my:52.4,bl:50,ln:o.ln,ey:{y:38.6,rx:5.4,ry:6.6,c:o.ec||BR},marks:o.marks,back:o.back,fx:k==='shark'?I=>P('M44.6 53.6L46.6 57.2L48.6 54.4ZM51.4 54.4L53.4 57.2L55.4 53.6Z','#FFFFFF',' stroke="#C3CEDC" stroke-width=".5"'):0});
 CF[k+'Z']={h:k+'Z',c,c2,belly:'#FFFFFF',fur:0,fluke:FLK(c,c2)}});
const SK={dolphin:'dolphinZ',shark:'sharkZ',orca:'orcaZ',dog:'dog',cat:'kitten',bear:'bear',bunny:'bunny',hippo:'hippo43',beaver:'beaverZ',otter:'otter48',seal:'seal'};
const sit=a=>{const k=SK[pick(a)];if(!k||!CF[k])return '';const q={plain:1,calm:1,nomo:1,front:(()=>{const I=Z.mk(),s=BIB(I);return I.def()+s})(),open:1};let s=k==='dog'?K.bodyFit('dog','sit',{...q,fitF:()=>({})}):K.inner(k,'sit',q);s=s.replace(/<g class="z5j z5j-sh">[\s\S]*?<\/g>/,'');return `<g transform="translate(14.4 15.4) scale(.64)">${s}</g>`};
// 結束畫面：全身站著，拿小鏡子照一照、笑一個（腳、頭都看得到）
const mirr=()=>{const I=Z.mk(),s=S('M78.4 45L81 38','#E0A23A',2.6)+C(83.4,31.6,7.6,g2(I,'#FFE9A8','#E0A23A'))+C(83.4,31.6,5.6,g2(I,'#F4FBFF','#A8D8F4'))+S('M80.4 30.4Q81.4 28 84 27.6','#fff',1.2,.9);return I.def()+s};
const full=a=>{const k=SK[a];if(!k||!CF[k])return '';const b=Z.mk(),q={plain:1,nomo:1,happy:1,open:1,front:(()=>{const s=BIB(b);return b.def()+s})(),prop:mirr()};const s=k==='dog'?K.bodyFit('dog','wave',{...q,fitF:()=>({})}):K.inner(k,'wave',q);return `<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`};
return Object.assign(D,{face,sit,full})})();
}catch(e){console.log('dent5',e)}
