#!/bin/bash
cd /home/claude/w/s7/qa/v25/art
for r in "3 13" "14 24" "25 35" "36 45" "46 55"; do set -- $r; flock -w 3600 /tmp/pw.lock timeout 1500 node emo.js $1 $2 2>&1 | tail -2; done
for r in "1 28" "29 55"; do set -- $r; flock -w 3600 /tmp/pw.lock timeout 1500 node shots_stage.js $1 $2 2>&1 | tail -3; done
echo ALLDONE
