#!/bin/sh
# Bundles the KiSS Tree (three.js r160 + main.js) into /tree/app.js.
# Needs three@0.160.0 and esbuild: set NM to a folder whose node_modules has them (default /tmp/t3, installed on first run).
set -e
HERE=$(cd "$(dirname "$0")" && pwd); NM=${NM:-/tmp/t3}
if [ ! -d "$NM/node_modules/three" ]; then mkdir -p "$NM"; (cd "$NM" && npm init -y >/dev/null && npm i three@0.160.0 esbuild@0.20.2 >/dev/null); fi
NODE_PATH="$NM/node_modules" "$NM/node_modules/.bin/esbuild" "$HERE/main.js" --bundle --minify --format=iife --target=es2020 --outfile="$HERE/../../tree/app.js" --log-level=warning
ls -la "$HERE/../../tree/app.js"
