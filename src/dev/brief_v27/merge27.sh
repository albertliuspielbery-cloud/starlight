#!/bin/bash
# 2.4 整合：列出各代理複本裡「主工作區沒有的檔案」和改過的檔案；加 -c 才真的複製新檔（改過的既有檔要人工看）
cd /home/claude/w
for c in ${CS:-s9data s9art s9types write9 bath hands40 park24 art24 ui24 vo24}; do
  D=s7_$c; echo "== $c"
  for d in mods patches lines dev qa/v27 tools; do
    [ -d $D/$d ] || continue
    for f in $(cd $D/$d && find . -type f -not -name '*.png' -not -name '*.jpg' -not -name '*.webm' | sed 's#^\./##'); do
      if [ ! -e s7/$d/$f ]; then echo "  新 $d/$f"; [ "$1" = "-c" ] && mkdir -p $(dirname s7/$d/$f) && cp $D/$d/$f s7/$d/$f
      elif ! cmp -s $D/$d/$f s7/$d/$f; then echo "  改 $d/$f"; fi
    done
  done
  for f in build.py cfg.json base/index.html; do cmp -s $D/$f s7/$f || echo "  改 $f"; done
done
