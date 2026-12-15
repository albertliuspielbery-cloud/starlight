#!/bin/bash
# A30 和 B30 一起建置（照 B30 的 qa/v30/b30/tools/mix.sh；只在 qa/v30/a30/mix，不動別人的複本）：bash qa/v30/a30/tools/mix.sh
# 用 A30 的埠號 9612（測試腳本不用改）；測完要回到 A30 自己的版本：cd /home/claude/w/s7_a30 && pkill -f "http.server 9612"; bash srv.sh
set -e
A=/home/claude/w/s7_a30;B=/home/claude/w/s7_b30;M=$A/qa/v30/a30/mix
if [ ! -d $M/base ];then mkdir -p $M;cp -r $A/base $A/build.py $A/cfg.json $A/font $M/;ln -sfn $A/voice $M/voice
 printf '#!/bin/bash\ncd %s\ncurl -s -o /dev/null http://127.0.0.1:9612/index.html && exit 0\nnohup python3 -m http.server 9612 --bind 127.0.0.1 --directory out/app/app/www >/dev/null 2>&1 &\nsleep 1; curl -s -o /dev/null -w "%%{http_code}\\n" http://127.0.0.1:9612/index.html\n' $M > $M/srv.sh;fi
rm -rf $M/mods $M/patches $M/lines;cp -r $B/mods $B/patches $B/lines $M/
cp $A/mods/m8sfz_a30bike.js $A/mods/n30a*.js $A/mods/n30b*.js $A/mods/n30c*.js $A/mods/n30d*.js $M/mods/;cp $A/patches/9za_a30.py $M/patches/;cp $A/lines/*.tsv $A/lines/*.json $M/lines/ 2>/dev/null||true
cd $M && python3 build.py 2>&1 | tail -1
pkill -f "http.server 9612"||true;bash $M/srv.sh
