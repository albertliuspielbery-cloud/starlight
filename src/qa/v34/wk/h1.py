from PIL import Image
D='/tmp/cz/wk/'
def j(o,L,w,h,c):
    s=Image.new('RGB',(c*w+(c-1)*10,-(-len(L)//c)*(h+10)-10),'white')
    for i,q in enumerate(L):s.paste(Image.open(D+q+'.png').convert('RGB').resize((w,h)),((i%c)*(w+10),(i//c)*(h+10)))
    s.save(D+o)
j('_h1.png',['h29_c_day','h29y_c_day','h29_c_night','h29y_c_night'],603,1311,4)
j('_h2.png',['h29_a_day','h29y_a_day','h29_a_night','h29y_a_night'],1180,820,2)
