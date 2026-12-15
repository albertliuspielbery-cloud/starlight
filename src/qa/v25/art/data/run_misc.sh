#!/bin/bash
cd /home/claude/w/s7/qa/v25/art
flock -w 3600 /tmp/pw.lock timeout 900 node shots_misc.js S 1 55 2>&1 | tail -3
flock -w 3600 /tmp/pw.lock timeout 900 node shots_misc.js M 1 55 2>&1 | tail -3
flock -w 3600 /tmp/pw.lock timeout 900 node shots_misc.js W,P,C 2>&1 | tail -3
echo MISCDONE
