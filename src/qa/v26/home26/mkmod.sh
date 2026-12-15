#!/bin/bash
# 把 src/art26.js（圖）＋ src/hook26.js（接進遊戲）合成 mods/n26e_home.js，再產生 lines/H26.tsv
cd /home/claude/w/s7_home26 && cat qa/v26/home26/src/art26.js qa/v26/home26/src/hook26.js > mods/n26e_home.js && node -e "new Function(require('fs').readFileSync('mods/n26e_home.js','utf8'))" && echo mod ok && python3 dev/lines_h26.py
