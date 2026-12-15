#!/bin/bash
# 把 src/art.js（圖）＋ src/hook.js（接進遊戲）合成 mods/n25d_col.js
cd /home/claude/w/s7_col25 && cat qa/v25/col25/src/art.js qa/v25/col25/src/hook.js > mods/n25d_col.js && node -e "new Function(require('fs').readFileSync('mods/n25d_col.js','utf8'))" && echo mod ok
