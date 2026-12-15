// 夜景→白天：顏色轉換（星光工作室 Starlight Studio 2026-12-04）
function DAYIFY(s,o){o=o||{};
 const hx=c=>{c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(c.substr(i,2),16)/255)};
 const toHsl=([r,g,b])=>{const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2;let h=0,s=0;if(M!==m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return [h,s,l]};
 const toHex=([h,s,l])=>{const f=n=>{const k=(n+h/30)%12,a=s*Math.min(l,1-l);const v=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4)};
 const lift=o.lift==null?.5:o.lift,top=o.top||.86,tint=o.tint,ts=o.ts||[.3,.62],band=o.band||[205,290];
 const map=c=>{const k=c.toUpperCase();if(o.cmap&&o.cmap[k])return o.cmap[k];if(k==='#FFFFFF'||k==='#FFF')return c;let [h,s,l]=toHsl(hx(c));
  if(l<top)l=l+(top-l)*lift*(l<.12?1.1:1);
  if(tint!=null&&h>=band[0]&&h<=band[1]&&s<.85&&l<.9){h=Array.isArray(tint)?tint[0]+(h-band[0])/(band[1]-band[0])*(tint[1]-tint[0]):tint;s=Math.max(ts[0],Math.min(ts[1],s*.85+.08))}
  return toHex([h,s,l])};
 const RID=p=>{const m=s.match(new RegExp('id="('+p+')"'));return m?m[1]:null};
 // 天空：第一個 linearGradient
 if(o.sky){const re=/(<linearGradient id="[^"]+"[^>]*>)[\s\S]*?(<\/linearGradient>)/;
  const st=(o.skyStops||[['0','#78C6F0'],['.45','#A6DBF6'],['.75','#D6EFFC'],['1','#FFF3DA']]).map(([a,c])=>`<stop offset="${a}" stop-color="${c}"/>`).join('');
  s=s.replace(re,(m,a,b)=>a.replace(/__X__/,'')+'__SKY__'+b)}
 // 拿掉暗角、指定元素
 s=s.replace(/<rect[^>]*fill="url\(#r4\w*vg\d+\)"[^>]*\/>/g,'');
 if(o.stars!==false){s=s.replace(/<circle cx="[-\d.]+" cy="[-\d.]+" r="[0-2](?:\.\d+)?" fill="#F[0-9A-F]{5}" opacity="0?\.\d+"\/>/gi,'').replace(/<path d="M[-\d.]+ [-\d.]+L[^"]{40,140}Z" fill="#FFF6C8" opacity="\.9"\/>/g,'')
  .replace(/<path d="(M[-\d.]+ [-\d.]+(?:Q[-\d.]+ [-\d.]+ [-\d.]+ [-\d.]+){4}Z)" fill="#F[0-9A-F]{5}"(?: opacity="[\d.]+")?\/>/gi,(m,d)=>{const n=d.match(/-?[\d.]+/g).map(Number);const xs=n.filter((v,i)=>!(i%2)),ys=n.filter((v,i)=>i%2);return (Math.max(...xs)-Math.min(...xs)<18&&Math.max(...ys)-Math.min(...ys)<18)?'':m})}
 if(o.sun&&RID(o.sun)){const sg=RID(o.sun);s=s.replace(new RegExp('(<radialGradient id="'+sg+'"[^>]*>)[\\s\\S]*?(</radialGradient>)'),(m,a,b)=>a+'<stop offset="0" stop-color="#FFFBE0"/><stop offset=".55" stop-color="#FFE36E"/><stop offset="1" stop-color="#FFC43D"/>'+b);
  s=s.replace(new RegExp('<path d="M([-\\d.]+) ([-\\d.]+)A([\\d.]+) [\\d.]+ 0 1 0 \\1 ([-\\d.]+)A[^"]*" fill="url\\(#'+sg+'\\)"/>','g'),(m,x,y1,r,y2)=>`<circle cx="${x}" cy="${(+y1+ +y2)/2}" r="${r}" fill="url(#${sg})"/>`)}
 if(o.dots)s=s.replace(/<circle cx="[-\d.]+" cy="[-\d.]+" r="(?:[0-1](?:\.\d+)?|2(?:\.[0-4]\d*)?)" fill="#(?:[0-9A-F]{6}|[0-9A-F]{3})"(?: opacity="[\d.]+")?\/>/gi,'');
 (o.drop||[]).forEach(r=>{s=s.replace(r,'')});
 s=s.replace(/#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b(?![0-9A-Fa-f])/g,m=>map(m));
 if(o.sky){const st=(o.skyStops||[['0','#78C6F0'],['.45','#A6DBF6'],['.75','#D6EFFC'],['1','#FFF3DA']]).map(([a,c])=>`<stop offset="${a}" stop-color="${c}"/>`).join('');s=s.replace('__SKY__',st)}
 const SUN=(x,y,r)=>{x=+x;y=+y;r=+r;const R=r*1.25;let ray='';for(let i=0;i<10;i++){const a=i*Math.PI/5;ray+=`<path d="M${(x+Math.cos(a)*R*1.15).toFixed(1)} ${(y+Math.sin(a)*R*1.15).toFixed(1)}L${(x+Math.cos(a)*R*1.5).toFixed(1)} ${(y+Math.sin(a)*R*1.5).toFixed(1)}" stroke="#FFD95A" stroke-width="${(r*.16).toFixed(1)}" stroke-linecap="round" opacity=".8"/>`}
  return `<circle cx="${x}" cy="${y}" r="${(R*1.7).toFixed(1)}" fill="#FFF6C0" opacity=".28"/>${ray}<circle cx="${x}" cy="${y}" r="${R.toFixed(1)}" fill="#FFD84A"/><circle cx="${x}" cy="${y}" r="${(R*.78).toFixed(1)}" fill="#FFE77E"/><circle cx="${(x-R*.35).toFixed(1)}" cy="${(y-R*.35).toFixed(1)}" r="${(R*.2).toFixed(1)}" fill="#FFFFFF" opacity=".8"/>`};
 if(o.moon!==false){s=s.replace(/<path d="M\s*([-\d.]+)\s+([-\d.]+)\s*A\s*([\d.]+)\s+[\d.]+\s+0\s+1\s+0\s+\1\s+([-\d.]+)\s*A[^"]*" fill="(?:#F[0-9A-Fa-f]{5}|url\(#\w+\))"\/>/gi,(m,x,y1,r,y2)=>SUN(x,(+y1+ +y2)/2,r))}
 Object.entries(o.grad||{}).forEach(([id,st])=>{id=RID(id);if(!id)return;s=s.replace(new RegExp('(<(linear|radial)Gradient id="'+id+'"[^>]*>)[\\s\\S]*?(</(?:linear|radial)Gradient>)'),(m,a,b,c)=>a+st.map((x,i)=>`<stop offset="${i/(st.length-1)}" stop-color="${x}"/>`).join('')+c)});
 (o.full||[]).forEach(re=>{s=s.replace(re,(m,x,y,r)=>SUN(x,y,r))});
 (o.post||[]).forEach(([a,b])=>{s=s.replace(a,b)});
 return s+(o.add?o.add:'')}
if(typeof module!=='undefined')module.exports=DAYIFY;
