#!/bin/bash
# 和 A30 一起建置（只在 qa/v30/b30/mix，不動別人的複本）：bash qa/v30/b30/tools/mix.sh
set -e
B=/home/claude/w/s7_b30;M=$B/qa/v30/b30/mix;A=/home/claude/w/s7_a30
if [ ! -d $M/base ];then mkdir -p $M/voice;cp -r $B/base $B/build.py $B/cfg.json $B/font $B/srv.sh $M/;sed -i "s|cd /home/claude/w/s7_b30$|cd $M|" $M/srv.sh;fi
rm -rf $M/mods $M/patches $M/lines;cp -r $B/mods $B/patches $B/lines $M/
cp $A/mods/n30a*.js $M/mods/ 2>/dev/null||true;cp $A/mods/n30b*.js $M/mods/ 2>/dev/null||true;cp $A/mods/n30c*.js $M/mods/ 2>/dev/null||true;cp $A/mods/n30d*.js $M/mods/ 2>/dev/null||true
cp $A/patches/9za_a30.py $M/patches/ 2>/dev/null||true
cd $M && python3 build.py 2>&1 | tail -1
pkill -f "http.server 9622"||true;bash $M/srv.sh
