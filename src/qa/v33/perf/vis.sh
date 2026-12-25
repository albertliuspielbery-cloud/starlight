#!/bin/bash
# 用法：vis.sh 資料夾 DEV LITE LAND SCR
D=$1; mkdir -p $D; rm -f $D/*; export NODE_PATH=$(npm root -g) DEV=$2 LITE=$3 LAND=$4 SCR=$5 OUT=$D
TAG=a APPURL=http://127.0.0.1:8980/index.html timeout 560 node vis.js > $D/a.log 2>&1 & P=$!
TAG=b timeout 560 node vis.js > $D/b.log 2>&1; wait $P; grep -hv agent-proxy $D/*.log
