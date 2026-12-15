# 樣張總表：把 64×64 圖示排成格子轉 png（rsvg-convert）。python3 sheet.py in.json out.png 標題 [每列幾個] [格寬]
import json,re,subprocess,sys,html
d=json.load(open(sys.argv[1]));out=sys.argv[2];title=sys.argv[3];per=int(sys.argv[4]) if len(sys.argv)>4 else 10;cw=int(sys.argv[5]) if len(sys.argv)>5 else 120;bh=int(sys.argv[6]) if len(sys.argv)>6 else cw-16
items=list(d['icons'].items());names=d.get('names',{});grp=d.get('group',{})
def iso(svg,i):
    m=re.match(r'^<svg[^>]*viewBox="([^"]+)"[^>]*>(.*)</svg>$',svg,re.S);vb=m.group(1);inner=m.group(2)
    inner=re.sub(r'id="([^"]+)"',lambda m:f'id="{m.group(1)}_{i}"',inner)
    inner=re.sub(r'url\(#([^)]+)\)',lambda m:f'url(#{m.group(1)}_{i})',inner)
    inner=re.sub(r'href="#([^"]+)"',lambda m:f'href="#{m.group(1)}_{i}"',inner)
    return vb,inner
ch=bh+16+34;cells=[];hdr=60
for i,(k,svg) in enumerate(items):
    x=(i%per)*cw;y=hdr+(i//per)*ch;vb=[float(v) for v in svg and re.search(r'viewBox="([^"]+)"',svg).group(1).split()]
    _,inner=iso(svg,i);w=cw-16;h=w if vb[2]==vb[3] else w*vb[3]/vb[2]
    s=min(w/vb[2],bh/vb[3]);ox=x+(cw-vb[2]*s)/2;oy=y+8+(bh-vb[3]*s)/2
    bg='#FFF7E0' if grp.get(k)=='mn' else '#FFFFFF'
    cells.append(f'<rect x="{x+3}" y="{y+2}" width="{cw-6}" height="{ch-4}" rx="10" fill="{bg}"/>')
    cells.append(f'<rect x="{ox-1}" y="{oy-1}" width="{vb[2]*s+2}" height="{vb[3]*s+2}" fill="#C8C0DC"/>' if d.get('frame') else '');cells.append(f'<svg x="{ox}" y="{oy}" width="{vb[2]*s}" height="{vb[3]*s}" viewBox="{" ".join(map(str,vb))}" overflow="hidden">{inner}</svg>')
    cells.append(f'<text x="{x+cw/2}" y="{y+ch-10}" font-family="Noto Sans CJK TC" font-size="13" text-anchor="middle" fill="#3A2A55">{i+1}. {html.escape(names.get(k,k))}</text>')
W=per*cw;H=hdr+((len(items)+per-1)//per)*ch+10
svg=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{W}" height="{H}"><rect width="100%" height="100%" fill="#EEE8FA"/><text x="14" y="38" font-family="Noto Sans CJK TC" font-size="22" font-weight="bold" fill="#3A2A55">{html.escape(title)}</text>{"".join(cells)}</svg>'
open(out.replace('.png','.svg'),'w').write(svg);subprocess.run(['rsvg-convert',out.replace('.png','.svg'),'-o',out],check=True);print(out,W,H)
