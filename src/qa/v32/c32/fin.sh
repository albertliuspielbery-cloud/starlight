#!/bin/bash
# C32 第四階段收尾：一次排隊做完（故事頁、整張大圖、scorder、safe、闖關前後）
cd /home/claude/w/s7/qa/v32/c32
G="agent-proxy\|albertliu\|If a host\|Allowed domains\|Use the Read"
rm -rf st2; LIST=11,17,25,38,40,41,46,47,49,50 MAXP=6 OUT=st2 timeout 200 node stories.js 2>&1 | grep -v "$G"; echo "STORY done $(ls st2/*.jpg | wc -l) $(date +%H:%M:%S)"
for SZ in 1088x744 358x771 800x400; do SZ=$SZ CHS=11,17,25,31,38,39,40,49 OUT=s4/$SZ LOG=1 timeout 60 node big.js 2>&1 | grep "LOGS\|: "; done; echo "BIG done $(date +%H:%M:%S)"
KS=traffic17,home31,safety39,camp40,creek38,park49,d27_25,town,d27_11,street timeout 90 node scorder.js 2>&1 | grep -v "$G"
timeout 90 node safe.js 2>&1 | grep -v "$G"; echo "CHECK done $(date +%H:%M:%S)"
for V in "" phone; do OUT=shots2 VP=$V CHS=17,31,39 TAGS=before,after timeout 90 node shot.js 2>&1 | grep -o 'scr[^,]*\|ERRS.*' | sort | uniq -c; done; echo "ALL done $(date +%H:%M:%S)"
