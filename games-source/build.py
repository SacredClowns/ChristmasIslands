#!/usr/bin/env python3
"""Builds dist/index.html (all twelve islands, one file) and dist/islands/N/index.html (same file, pinned to island N)."""
import pathlib, glob, sys, hashlib, json
root = pathlib.Path(__file__).parent
src = root / "src"
shell = (src / "shell.html").read_text()
isles = "\n".join(pathlib.Path(p).read_text() for p in sorted(glob.glob(str(src / "isle*.js"))))
def make(cfg_prefix=""):
    out = shell.replace("/*@@CONFIG@@*/", cfg_prefix + (src / "config.js").read_text())
    lore = root.parent / "lore" / "dist" / "lore.js"  # trait engine (lore/traits.json), window.CI_LORE
    out = out.replace("/*@@ENGINE@@*/", (lore.read_text() + "\n" if lore.exists() else "") + (src / "engine.js").read_text())
    out = out.replace("/*@@ISLES@@*/", isles)
    out = out.replace("/*@@BOOT@@*/", (src / "boot.js").read_text())
    bell = root / "dist" / "islands" / "bell3d.js"  # built by bell3d/build.sh; the version busts caches when it changes
    out = out.replace("@@BELLV@@", hashlib.md5(bell.read_bytes()).hexdigest()[:8] if bell.exists() else "0")
    i3d = {int(p.name[4:6]): hashlib.md5(p.read_bytes()).hexdigest()[:8] for p in sorted((root / "dist" / "islands").glob("i3d-*.js"))}  # built by gl3d/build.sh
    heir = root / "dist" / "islands" / "heirlooms.js"  # built by heirlooms/build.sh
    out = out.replace("@@HEIRV@@", hashlib.md5(heir.read_bytes()).hexdigest()[:8] if heir.exists() else "0")
    mint = root.parent / "islands" / "mint.js"  # islands/mint.js is served as-is; the stamp busts caches
    out = out.replace("@@MINTV@@", hashlib.md5(mint.read_bytes()).hexdigest()[:8] if mint.exists() else "0")
    return out.replace("/*@@I3DV@@*/{}", json.dumps(i3d))
dist = root / "dist"
dist.mkdir(exist_ok=True)
(dist / "index.html").write_text(make())
if "--vps" in sys.argv:
    names = ["The Isle of First Snow","Bell Tower Isle","Lantern Reach","Ribbon Strand","Glassblower's Cove","The Evergreen","The Long Table","Aurora Point","The Frozen Lake","Ember Isle","Chimney Row","The Star Mooring"]
    for n in range(1, 13):
        d = dist / "islands" / str(n); d.mkdir(parents=True, exist_ok=True)
        page = make(f"window.CI_ISLAND={n};window.CI_CHART='../../#islands';\n")
        page = page.replace("<title>Christmas Islands · The Twelve Island Games</title>", f"<title>Christmas Islands · {names[n-1]}</title>")
        (d / "index.html").write_text(page)
    (dist / "islands" / "index.html").write_text(make())
# the art behind each island: heirloom stills for the chart tiles
import shutil
(dist / "islands" / "art").mkdir(parents=True, exist_ok=True)
for a in sorted((root / "art").glob("*.jpg")): shutil.copy(a, dist / "islands" / "art" / a.name)
print("built", (dist / "index.html").stat().st_size, "bytes")
