# 3.3（7.3.1）教學卡：手機橫放時，發亮的東西太高、上下都放不下 → 卡片放到旁邊（以前上緣會超出畫面，還蓋住要看的東西）。
# 2026-12-25 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rep("""  $('.cskip',el).onclick=e=>{e.stopPropagation();finish()};
 }""","""  $('.cskip',el).onclick=e=>{e.stopPropagation();finish()};
  if(W>H&&H<520)try{const b=$('.cbub',el),x0=b.offsetLeft-b.offsetWidth/2,x1=x0+b.offsetWidth,y0=b.offsetTop,y1=y0+b.offsetHeight;
   if(y0<6||y1>H-6||(y0<r.bottom&&y1>r.top&&x0<r.right&&x1>r.left)){const rt=W-r.right-pad-14,lf=r.left-pad-14,sp=Math.max(rt,lf);
    if(sp>=300){const w=Math.min(520,sp-14);b.style.width=w+'px';b.style.left=(rt>=lf?r.right+pad+14+w/2:r.left-pad-14-w/2)+'px';b.style.bottom='auto';b.style.top='8px';const h=b.offsetHeight;b.style.top=Math.max(8,Math.min(H-h-8,r.top+r.height/2-h/2))+'px'}}}catch(e){}
 }""")
