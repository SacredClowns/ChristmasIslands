#!/bin/sh
# Bundles the twelve heirlooms (heirlooms.js + three.js r160) into dist/islands/heirlooms.js, fetched only when a reveal or the collection needs it.
# Needs three@0.160.0 and esbuild@0.20.2: set NM to a folder whose node_modules has them (default: bell3d/.nm, installed on first run).
set -e
HERE=$(cd "$(dirname "$0")" && pwd); NM=${NM:-$HERE/../bell3d/.nm}
if [ ! -d "$NM/node_modules/three" ]; then mkdir -p "$NM"; (cd "$NM" && npm init -y >/dev/null && npm i three@0.160.0 esbuild@0.20.2 >/dev/null); fi
mkdir -p "$HERE/../dist/islands"
NODE_PATH="$NM/node_modules" "$NM/node_modules/.bin/esbuild" "$HERE/heirlooms.js" --bundle --minify --format=iife --target=es2019 --outfile="$HERE/../dist/islands/heirlooms.js" --log-level=warning --resolve-extensions=.js
ls -la "$HERE/../dist/islands/heirlooms.js"
