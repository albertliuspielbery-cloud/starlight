#!/bin/bash
# C32 最後一次總檢查（一次排隊做完）：50 章 iPad 大圖看顏色、改過的章三種大小闖關圖、其餘章 iPhone 圖看人物位置、第 40 章故事、疊放、安全
cd /home/claude/w/s7/qa/v32/c32
SZ=1088x744 OUT=s4/all LOG=1 timeout 110 node big.js 2>&1 | grep "LOGS\|: "; echo "BIG done $(date +%H:%M:%S)"
for SZ in 358x771 800x400; do SZ=$SZ CHS=1,2,5,8,15,26,38 OUT=s4/$SZ LOG=1 timeout 60 node big.js 2>&1 | grep "LOGS\|: "; done
for V in "" land; do OUT=shots2 VP=$V CHS=1,2,5,8,15,26,38 TAGS=after timeout 90 node shot.js 2>&1 | grep -o 'scr[^,]*\|ERRS.*' | sort | uniq -c; done
OUT=shots2 VP=phone CHS=1,2,5,8,15,26,38,3,4,7,9,10,12,13,14,18,19,20,21,23,24,27,29,32,34,35,36,42,45,46,47,50 TAGS=after timeout 240 node shot.js 2>&1 | grep -o 'scr[^,]*\|ERRS.*' | sort | uniq -c; echo "SHOT done $(date +%H:%M:%S)"
for V in "" phone land; do VP=$V LIST=40 MAXP=6 OUT=st4$V timeout 60 node stories.js 2>&1 | grep ERRS; done
KS=d27_1,d27_2,d27_5,d27_8,d27_15,spacebase,creek38,camp40 timeout 90 node scorder.js 2>&1 | grep "bad=\|ERRS"; timeout 90 node safe.js 2>&1 | grep "bad=\|ERRS"; echo "ALL done $(date +%H:%M:%S)"
