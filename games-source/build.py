#!/usr/bin/env python3
"""Builds dist/index.html (all twelve islands, one file) and dist/islands/N/index.html (same file, pinned to island N)."""
import pathlib, glob, sys
root = pathlib.Path(__file__).parent
src = root / "src"
shell = (src / "shell.html").read_text()
isles = "\n".join(pathlib.Path(p).read_text() for p in sorted(glob.glob(str(src / "isle*.js"))))
gl = src / "gl.bundle.js"   # three.js + the shared 3D stage, built from games-source/gl/stage.js
if gl.exists(): isles = gl.read_text().replace("</script", "<\\/script") + "\n" + isles
def make(cfg_prefix=""):
    out = shell.replace("/*@@CONFIG@@*/", cfg_prefix + (src / "config.js").read_text())
    out = out.replace("/*@@ENGINE@@*/", (src / "engine.js").read_text())
    out = out.replace("/*@@ISLES@@*/", isles)
    return out.replace("/*@@BOOT@@*/", (src / "boot.js").read_text())
dist = root / "dist"
dist.mkdir(exist_ok=True)
(dist / "index.html").write_text(make())
if "--vps" in sys.argv:
    names = ["The Isle of First Snow","Bell Tower Isle","Lantern Reach","Ribbon Strand","Glassblower's Cove","The Evergreen","The Long Table","Aurora Point","The Frozen Lake","Ember Isle","Chimney Row","The Star Mooring"]
    for n in range(1, 13):
        # each island keeps its own address, but the page is a tiny hand-off to the one game file
        d = dist / "islands" / str(n); d.mkdir(parents=True, exist_ok=True)
        t = names[n-1]
        (d / "index.html").write_text(f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Christmas Islands · {t}</title><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="../index.html#isle-{n}"><script>location.replace("../index.html#isle-{n}")</script></head><body style="background:#070a1a;color:#efe6cf;font-family:Georgia,serif"><p style="padding:24px"><a style="color:#f3dc9a" href="../index.html#isle-{n}">Go ashore on {t}</a></p></body></html>\n')
    (dist / "islands" / "index.html").write_text(make())
print("built", (dist / "index.html").stat().st_size, "bytes")
