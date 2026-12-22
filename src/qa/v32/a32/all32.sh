#!/bin/bash
# A32 第三階段全部測一次（VOICE=1；每支自己排 /tmp/pw.lock）。用法：bash all32.sh > /tmp/a32/all32.log
cd "$(dirname "$0")"; export VOICE=1
R(){ echo "== $*"; env "$@" 2>&1 | grep -v "agent-proxy\|^- albert\|^If a host\|^Allowed\|^Use the Read"; }
N(){ local v=(); while [[ "$1" == *=* ]]; do v+=("$1"); shift; done; echo "== ${v[*]} $1"; flock -w 7200 /tmp/pw.lock timeout 600 env "${v[@]}" node "$1" 2>&1 | grep -v "agent-proxy\|albertliu\|^If a host\|^Allowed\|^Use the Read" | cut -c1-420; }
N SHOT=1 MODES=brush,germ dent.js
N SHOT=1 MODES=count,brush SEA=1 dent.js
N SHOT=1 MODES=brush VP=phone dent.js
N SHOT=1 MODES=germ VP=phoneL dent.js
N 'CODES=body32:joint@67,ph31:l@69,cvc32:lid-kid@69,blend31:leg|log|lip@69' 'SHOT=body32:joint@67' MID=3500 types.js
N K=teeth32 SHOT=done craft32.js
N K=scope32 SHOT=done VP=phone craft32.js
N DIFFS=easy,hard SHOT=menu,roll chef32.js
N DIFFS=mid VP=phone SHOT=roll chef32.js
N sea.js
N BIG=8 buy32.js
N BIG=0 WALLET=5 buy32.js
N BIG=8 HERO=prince buy32.js
N VP=land dance32.js
N ROUNDS=3 dance32.js
N VP=land PLACES=moon,jupiter rocket32.js
N PLACES=moon,moon,mars rocket32.js
N 'CODES=ear32:zh@66,body32:face@66,body32:joint@67,body32:slide@68,cvc32:cat-hat@67,hand32:span@67,hand32:tall@70,sub32:13-5@66,cmp32:46|64@68' voice.js
N 'CODES=quest32:68@68,zpic31:眼睛|耳朵|鼻子|嘴巴@66,ph31:snd:o@66,blend31:fan|fin@69,ok31:69@69,order31:tooth69@69,tally31:taste@66,ten31:8+5@68,quiz:換新牙@69' voice.js
N voiced.js
echo ALLDONE
