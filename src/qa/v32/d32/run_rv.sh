#!/bin/bash
# 審查後修改的整套測試，一個一個排隊（每個都包 flock）
cd /home/claude/w/s7_d32; export VOICE=1; O=/tmp/d32_rv.log; [ "$2" = add ] || : > $O
run(){ echo "=== $*" >> $O; flock -w 7200 /tmp/pw.lock timeout 420 node "$@" >> $O 2>&1; echo "--- exit $?" >> $O; }
case "$1" in
 a) run qa/v32/d32/t_album.js; run qa/v32/d32/t_post.js ipad; run qa/v32/d32/t_win4.js ipad; run qa/v32/d32/t_rc2.js; run qa/v32/d32/t_globe3.js;;
 b) for v in phone land; do run qa/v32/d32/t_post.js $v; run qa/v32/d32/t_win4.js $v; done; run qa/v32/d32/t_cam3.js; for v in ipad phone land; do run qa/v32/d32/t_cam.js $v 1; done; for v in ipad phone land; do run qa/v32/d32/t_home.js $v; done;;
esac
echo ALLDONE >> $O
