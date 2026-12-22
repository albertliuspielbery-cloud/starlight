#!/bin/bash
# 收尾補跑（VOICE=1）：小牙醫版面、關節貼紙截圖、王子版兌換、舞會小驚喜
cd "$(dirname "$0")"; export VOICE=1
N(){ local v=(); while [[ "$1" == *=* ]]; do v+=("$1"); shift; done; echo "== ${v[*]} $1"; flock -w 7200 /tmp/pw.lock timeout 600 env "${v[@]}" node "$1" 2>&1 | grep -v "agent-proxy\|albertliu\|^If a host\|^Allowed\|^Use the Read" | cut -c1-420; }
N SHOT=1 MODES=brush,germ dent.js
N SHOT=1 MODES=brush VP=phoneL dent.js
N SHOT=1 MODES=brush VP=phone dent.js
N ROUNDS=3 dance32.js
N VP=land dance32.js
N VP=phone HERO=prince dance32.js
N BIG=8 HERO=prince buy32.js
N 'CODES=body32:joint@67,cvc32:log-dog@69' SHOT=all MID=3500 types.js
echo ALLDONE
