#!/bin/bash
# C32 最後：第 38 章蘑菇（和 17/31/39）三種大小、改過的故事頁三種大小、scorder 只跑 creek38/camp40、safe
cd /home/claude/w/s7/qa/v32/c32
G="agent-proxy\|albertliu\|If a host\|Allowed domains\|Use the Read"
for SZ in 1088x744 358x771 800x400; do SZ=$SZ CHS=11,17,38,49 OUT=s4/$SZ LOG=1 timeout 60 node big.js 2>&1 | grep "LOGS\|: "; done
for V in "" phone land; do OUT=shots2 VP=$V CHS=11,17,31,38,39,49 TAGS=after timeout 90 node shot.js 2>&1 | grep -o 'scr[^,]*\|ERRS.*' | sort | uniq -c; done
LIST=38,40 MAXP=6 OUT=st3 timeout 80 node stories.js 2>&1 | grep -v "$G"
for V in phone land; do VP=$V LIST=11,17,25,38,40,47,49 MAXP=6 OUT=st3$V timeout 160 node stories.js 2>&1 | grep -v "$G"; done
KS=traffic17,creek38,camp40,d27_11,park49 timeout 60 node scorder.js 2>&1 | grep -v "$G"; timeout 90 node safe.js 2>&1 | grep -v "$G"; echo "ALL done $(date +%H:%M:%S)"
