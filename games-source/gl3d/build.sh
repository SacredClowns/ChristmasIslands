#!/bin/sh
# Bundles each 3D island (gl3d/isleNN.js + three.js r160 + the shared kit) into dist/islands/i3d-NN.js, fetched only on that island.
# Needs three@0.160.0 and esbuild@0.20.2: set NM to a folder whose node_modules has them (default: bell3d/.nm, installed on first run).
set -e
HERE=$(cd "$(dirname "$0")" && pwd); NM=${NM:-$HERE/../bell3d/.nm}
if [ ! -d "$NM/node_modules/three" ]; then mkdir -p "$NM"; (cd "$NM" && npm init -y >/dev/null && npm i three@0.160.0 esbuild@0.20.2 >/dev/null); fi
mkdir -p "$HERE/../dist/islands"
for f in "$HERE"/isle[0-9][0-9].js; do n=$(basename "$f" .js | cut -c5-6)
  NODE_PATH="$NM/node_modules" "$NM/node_modules/.bin/esbuild" "$f" --bundle --minify --format=iife --target=es2019 --outfile="$HERE/../dist/islands/i3d-$n.js" --log-level=warning --resolve-extensions=.js
done
ls -la "$HERE/../dist/islands/"i3d-*.js
