from wk import *
w=WK('/home/claude/w/s7/out/app/app/www')
try:
    w.open(SAVE());print(w.vp,w.js('return navigator.userAgent'),w.js('return window.__errs.slice(0,5)'))
    w.go('title',1.5);w.ev('homeHub()');time.sleep(1.5)
    print(w.js("return [...document.querySelectorAll('.card.hub .hrow')].map(b=>{const s=b.querySelector('.hic').firstElementChild.getBoundingClientRect();return b.dataset.k+' '+Math.round(s.width)+'x'+Math.round(s.height)})"))
    w.js("document.querySelector('.card.hub').scrollTop=240");time.sleep(.5);w.shot('/tmp/wk1.png')
finally:w.close()
