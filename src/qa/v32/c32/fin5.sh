#!/bin/bash
# C32 補跑：疊放、安全、第 2／38 章最後修改、第 47／50 章 iPhone、第 40 章故事 iPhone／橫放
cd /home/claude/w/s7/qa/v32/c32
KS=d27_1,d27_2,d27_5,d27_8,d27_15,spacebase,creek38,camp40,lake timeout 150 node scorder.js 2>&1 | grep "bad=\|ERRS"; timeout 150 node safe.js 2>&1 | grep "bad=\|ERRS"; echo "CHECK done $(date +%H:%M:%S)"
OUT=shots2 VP="" CHS=2,38 TAGS=after timeout 60 node shot.js 2>&1 | grep -o 'ERRS.*'
OUT=shots2 VP=phone CHS=2,38,47,50 TAGS=after timeout 80 node shot.js 2>&1 | grep -o 'ERRS.*'
OUT=shots2 VP=land CHS=2,38 TAGS=after timeout 60 node shot.js 2>&1 | grep -o 'ERRS.*'
for V in "" phone land; do VP=$V LIST=40 MAXP=6 OUT=st4$V timeout 80 node stories.js 2>&1 | grep ERRS; done; echo "ALL done $(date +%H:%M:%S)"
