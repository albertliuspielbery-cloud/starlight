/* ---- e_col32：顏色更豐富（12/22 家長：「場景顏色可以多一些」）。牆面分色＋壁紙花紋（彩色點點／條紋／星星／小花／三角）、彩色腰板、
 *   彩色地墊（拼圖地墊）、彩虹地毯、條紋地毯、跳格子（沒有數字）、彩色磁磚。紅橙黃綠藍紫都出現；彩度提高但不刺眼、不變暗。 ---- */
const RB32=['#FF7E7E','#FFA552','#FFD84D','#7ED67A','#5EC2F2','#A98CF2'];
// 壁紙小花
const flw32=(x,y,s,c)=>[0,1,2,3,4].map(k=>{const a=k*72*D2R;return C(x+3.4*s*Math.cos(a),y+3.4*s*Math.sin(a),2.6*s,c,' opacity=".6"')}).join('')+C(x,y,1.8*s,'#FFFFFF',' opacity=".85"');
// 牆：上面壁紙（漸層＋花紋）、下面彩色腰板（一格一格的板子）、上緣扶手條、踢腳板。o={a,b,pat,pc,sp,w1,w2,rail}
const wallC32=(W,H,fy,s,o)=>{const g=uid('wc'),top=fy-70*s,pc=o.pc||RB32,sp=(o.sp||46)*s,pat=o.pat||'dots';let d=`<defs>${lg(g,[[0,o.a],[1,o.b]])}</defs>`+R(-400,-10,W+800,fy+10,`url(#${g})`);let i=0;
 if(pat==='stripe'){for(let x=-400;x<W+400;x+=sp,i++)d+=R(x,-10,sp/2,top+10,o.s2||'#FFFFFF',0,' opacity=".28"')+R(x+sp/2-1.4*s,-10,2.8*s,top+10,pc[i%pc.length],0,' opacity=".4"');}
 else for(let y=20*s,r=0;y<top-10*s;y+=sp*.8,r++)for(let x=-400+(r%2?sp/2:0);x<W+400;x+=sp,i++){const c=pc[(i+r*2)%pc.length];
  d+=pat==='star'?P(star5(x,y,5*s),c,' opacity=".6"'):pat==='heart'?P(heartP(x,y,4.4*s),c,' opacity=".55"'):pat==='tri'?P(`M${n(x-5.4*s)} ${n(y-4*s)} L${n(x+5.4*s)} ${n(y-4*s)} L${n(x)} ${n(y+5.4*s)}Z`,c,' opacity=".55"'):pat==='flower'?flw32(x,y,s,c):C(x,y,3.8*s,c,' opacity=".55"')}
 const pw=72*s;d+=R(-400,top,W+800,70*s,o.w1);for(let x=-400,k=0;x<W+400;x+=pw,k++)d+=R(x+8*s,top+12*s,pw-16*s,46*s,o.w2||lt(o.w1,.22),6*s)+(o.wd?C(x+pw/2,top+35*s,5*s,pc[k%pc.length],' opacity=".85"'):'');
 return d+R(-400,top-7*s,W+800,9*s,o.rail||'#FFFFFF')+R(-400,top-7*s,W+800,2.6*s,'#FFFFFF',0,' opacity=".6"')+R(-400,fy-9*s,W+800,9*s,dk(o.w1,.16))};
// 彩色拼圖地墊（有一點透視）：cx 中心、y 最上面那排；nx×ny 格
const matsC32=(cx,y,s,nx,ny,sz=34,cols=RB32)=>{let d='',yy=y;for(let r=0;r<ny;r++){const k0=1+r*.12,k1=1+(r+1)*.12,w0=sz*s*k0,w1=sz*s*k1,h=sz*s*.4*k0;
  for(let c=0;c<nx;c++){const xa=cx+(c-nx/2)*w0,xb=xa+w0,xc=cx+(c+1-nx/2)*w1,xd=cx+(c-nx/2)*w1,cl=cols[(c+r*2)%cols.length];
   d+=P(`M${n(xa)} ${n(yy)} L${n(xb)} ${n(yy)} L${n(xc)} ${n(yy+h)} L${n(xd)} ${n(yy+h)}Z`,cl)+E((xa+xb+xc+xd)/4,yy+h/2,h*.26,h*.17,lt(cl,.3))+SL(`M${n(xa+2*s)} ${n(yy+1.4*s)} H${n(xb-2*s)}`,'#FFFFFF',1.2*s,' opacity=".55"')}yy+=h}
 return d};
// 彩虹圓地毯（一圈一圈）
const rugC32=(x,y,s,rx,ry,cols=RB32,op=1)=>{let d=E(x,y+3*s,rx*s,ry*s,'#000000',' opacity=".06"');cols.forEach((c,i)=>{const k=1-i/(cols.length+1);d+=E(x,y,rx*s*k,ry*s*k,c,op<1?` opacity="${op}"`:'')});
 return d+E(x,y,rx*s*.9,ry*s*.9,'none',` stroke="#FFFFFF" stroke-width="${n(1.6*s)}" stroke-dasharray="${n(5*s)} ${n(7*s)}" opacity=".7"`)+E(x,y,rx*s/(cols.length+1)*.9,ry*s/(cols.length+1)*.9,'#FFFFFF',' opacity=".85"')};
// 條紋長地毯（梯形，有流蘇）
const stripRug32=(x,y,s,w,h,cols=RB32)=>{let d=P(`M${n(x-w*s/2+8*s)} ${n(y)} L${n(x+w*s/2-8*s)} ${n(y)} L${n(x+w*s/2)} ${n(y+h*s)} L${n(x-w*s/2)} ${n(y+h*s)}Z`,'#FFFFFF');const k=cols.length;
 for(let i=0;i<k;i++){const t0=i/k,t1=(i+.62)/k;const xa=x-w*s/2+8*s*(1-t0),xb=x-w*s/2+8*s*(1-t1);d+=P(`M${n(xa+0)} ${n(y+h*s*t0)} L${n(x+(x-xa))} ${n(y+h*s*t0)} L${n(x+(x-xb))} ${n(y+h*s*t1)} L${n(xb)} ${n(y+h*s*t1)}Z`,cols[i])}
 for(let t=0;t<=1.001;t+=.1){const xx=x-w*s/2+w*s*t;d+=SL(`M${n(xx)} ${n(y+h*s)} v${n(4*s)}`,'#FFFFFF',1.6*s)}return d};
// 跳格子（彩色格子，不寫數字）：x,y 最下面那格的中心，往上排
const hopC32=(x,y,s,cols=RB32)=>{let d='';const L=[[0],[-.5,.5],[0],[-.5,.5],[0]];let yy=y;L.forEach((row,r)=>{const k=1-r*.08,w=30*s*k,h=18*s*k;row.forEach((o,j)=>{const xx=x+o*w;const cl=cols[(r*2+j)%cols.length];
  d+=P(`M${n(xx-w/2+2*s*k)} ${n(yy-h)} L${n(xx+w/2-2*s*k)} ${n(yy-h)} L${n(xx+w/2)} ${n(yy)} L${n(xx-w/2)} ${n(yy)}Z`,cl,' opacity=".9"')+P(star5(xx,yy-h/2,3*s*k),'#FFFFFF',' opacity=".75"')});yy-=h+2*s*k});
 return d+P(`M${n(x-14*s)} ${n(yy)} Q${n(x)} ${n(yy-18*s)} ${n(x+14*s)} ${n(yy)}Z`,cols[5%cols.length],' opacity=".9"')};
// 彩色磁磚牆（浴室、洗手台）：o={a,b,line,band:[c...],band2}
const tileC32=(W,H,fy,s,o)=>{const g=uid('tc');let d=`<defs>${lg(g,[[0,o.a],[1,o.b]])}</defs>`+R(-400,-10,W+800,fy+10,`url(#${g})`);const t=26*s,r=rng(o.seed||5);
 for(let y=fy-t;y>-10;y-=t)for(let x=-400;x<W+400;x+=t)if(r()<.07)d+=R(x+1,y+1,t-2,t-2,(o.acc||RB32)[(r()*6)|0],2*s,' opacity=".35"');
 for(let y=fy;y>-10;y-=t)d+=SL(`M-400 ${n(y)} H${n(W+400)}`,'#FFFFFF',1.4*s,' opacity=".9"');for(let x=-400;x<W+400;x+=t)d+=SL(`M${n(x)} -10 V${n(fy)}`,'#FFFFFF',1.4*s,' opacity=".9"');
 const by=fy-78*s,bc=o.band||RB32;for(let x=-400,i=0;x<W+400;x+=t,i++)d+=R(x,by,t,t,bc[i%bc.length])+(i%2?P(star5(x+t/2,by+t/2,5*s),'#FFFFFF',' opacity=".85"'):C(x+t/2,by+t/2,4*s,'#FFFFFF',' opacity=".8"'));
 return d+R(-400,by-3*s,W+800,3*s,'#FFFFFF')+R(-400,by+t,W+800,3*s,'#FFFFFF')+R(-400,fy-6*s,W+800,6*s,o.line||'#9ACDE0')};
// 彩色地磚（有透視、隔幾格一塊彩色）
const floorC32=(W,H,fy,s,o)=>{const g=uid('fc');let d=`<defs>${lg(g,[[0,o.a],[1,o.b]])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);const vx=W/2,vy=fy-H*.9,N=24,M=7,cols=o.acc||RB32;
 const X0=(i,y)=>{const xb=-400+(W+800)*i/N;return vx+(xb-vx)*((y-vy)/(H+10-vy))};const Yk=k=>fy+(H-fy)*(k/M)*(k/M)*1.1;
 for(let k=0;k<M;k++)for(let i=0;i<N;i++)if((i+k)%o.every===0){const y0=Yk(k),y1=Math.min(H+10,Yk(k+1));d+=P(`M${n(X0(i,y0))} ${n(y0)} L${n(X0(i+1,y0))} ${n(y0)} L${n(X0(i+1,y1))} ${n(y1)} L${n(X0(i,y1))} ${n(y1)}Z`,cols[(i*2+k)%cols.length],' opacity=".4"')}
 for(let i=0;i<=N;i++)d+=SL(`M${n(X0(i,fy))} ${n(fy)} L${n(X0(i,H+10))} ${n(H+10)}`,'#FFFFFF',1.2*s,' opacity=".9"');for(let k=1;k<M;k++)d+=SL(`M-400 ${n(Yk(k))} H${n(W+400)}`,'#FFFFFF',1.2*s,' opacity=".9"');return d};
