#!/usr/bin/env python3
"""Post-build patch for the Christmas Islands home page (the bundled index.html).
Turns the eleven-island page into twelve (Dec 13-24, Chimney Row at XI) and opens the island games in place.
Re-runnable: python3 site_patch.py <index.html> <out.html> [<app.js> <out app.js>]. Every step asserts it found its target."""
import re, sys
src, out = sys.argv[1], sys.argv[2]
SEP = '\n/*@@ci-split@@*/\n'
app = sys.argv[3] if len(sys.argv) > 3 else None   # when the bundle is a separate app.js: site_patch.py index.html out.html app.js out_app.js
s = (open(app, encoding='utf-8').read() + SEP if app else '') + open(src, encoding='utf-8').read()
if 'ci-isles-hook' in s: sys.exit('already patched')
def sub(pat, rep, count=1, flags=0):
    global s
    s, n = re.subn(pat, rep, s, flags=flags)
    assert n == count, (pat[:70], n)
def swap(a, b, count=1):
    global s
    assert s.count(a) == count, (a[:70], s.count(a))
    s = s.replace(a, b)
# 1 · the island list: ten islands move one night earlier, Chimney Row joins at XI, Star Mooring becomes XII
for k in range(10):
    swap('d:%d,page:%d,' % (14 + k, k + 1), 'd:%d,page:%d,' % (13 + k, k + 1))
swap('{n:"The Star Mooring",c:"#fff1a8",d:24,page:11,',
     '{n:"Chimney Row",c:"#ff8fa8",d:23,page:11,l:"One street, one night, and a skiff full of parcels. Every chimney is asleep and waiting."},{n:"The Star Mooring",c:"#fff1a8",d:24,page:12,')
# 2 · the 3D sea: thirteen landmarks (twelve islands and New Year's Eve), and the pier lamps move off the island beacon slots
sub(r'for\(let (\w+)=0;\1<12;\1\+\+\)\{let (\w+)=(\w+)\(-1\.1,1\.1,\1/11\)', r'for(let \1=0;\1<13;\1++){let \2=\3(-1.1,1.1,\1/12)')
swap('.setBeacon(12+Math.min(1,', '.setBeacon(14+Math.min(1,')
sub(r'\.setBeacon\(12,(\w+)\.lamps\[1\]', r'.setBeacon(14,\1.lamps[1]')
sub(r'\.setBeacon\(13,(\w+)\.lamps\[3\]', r'.setBeacon(15,\1.lamps[3]')
# 3 · the voyage log: twelve island slots, thirteen collectibles with the ticket
sub(r'=\["I","II","III","IV","V","VI","VII","VIII","IX","X","XI"\],(\w+)=864e5', r'=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],\1=864e5')
swap('<i>/12</i>', '<i>/13</i>')
# 4 · copy
for a, b in [
 ('Eleven enchanted islands rise from a winter sea, one every midnight from December 14 to Christmas Eve.', 'Twelve enchanted islands rise from a winter sea, one every midnight from December 13 to Christmas Eve.'),
 ('The ticket is the first of your twelve Christmas collectibles, and the key that opens the other eleven.', 'The ticket is the first of your thirteen Christmas collectibles, and the key that opens the other twelve.'),
 ('<b>Collectible one of twelve.</b>', '<b>Collectible one of thirteen.</b>'),
 ('<b>Eleven more by Christmas Eve.</b>', '<b>Twelve more by Christmas Eve.</b>'),
 ('<h2>Eleven islands, eleven nights</h2>', '<h2>Twelve islands, twelve nights</h2>'),
 ('every midnight (ET) from December 14 to 24.', 'every midnight (ET) from December 13 to 24.'),
 ('Sail to any of them now for a preview.', 'Go ashore on any of them now to play it in preview.'),
 ('A holiday world of eleven playable islands that open one per night from December 14 to 24', 'A holiday world of twelve playable islands that open one per night from December 13 to 24'),
 ('(collectible one of twelve), the right to mint one piece on each of the eleven islands', '(collectible one of thirteen), the right to mint one piece on each of the twelve islands'),
 ('Your ticket is the first of twelve Christmas collectibles.', 'Island I opens at midnight. Your ticket is the first of thirteen Christmas collectibles.'),
 ('Sail nightly · Dec 14–24', 'Sail nightly · Dec 13–24'),
 ('It is collectible one of twelve, and every midnight from December 14 a new island', 'It is collectible one of thirteen, and every midnight from December 13 a new island'),
 ('Adds all eleven island openings', 'Adds all twelve island openings'),
 ('Gifts for all eleven islands', 'Gifts for all twelve islands'),
]: swap(a, b)
# 5 · island links: relative, so they work on the VPS and inside the preview
n_abs = s.count('/islands/${'); assert n_abs + s.count('"islands/${') == 2, n_abs
s = s.replace('/islands/${', 'islands/${')
# 6 · go ashore without leaving the page
HOOK = '''<!-- ci-isles-hook -->
<style>#isle-ov{position:fixed;inset:0;z-index:40;background:#03040c;opacity:0;visibility:hidden;transition:opacity .9s ease,visibility .9s}#isle-ov.on{opacity:1;visibility:visible}#isle-ov iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#03040c}#isle-x{position:absolute;z-index:2;left:50%;top:max(14px,env(safe-area-inset-top));transform:translateX(-50%)}#isle-ov.loaded #isle-x{display:none}</style>
<div id="isle-ov" role="dialog" aria-label="Island"><iframe id="isle-fr" name="ci-embed" title="Island game" allow="autoplay; fullscreen"></iframe><button id="isle-x" class="chip">‹ Back to the ferry</button></div>
<script>(()=>{const ov=document.getElementById('isle-ov'),fr=document.getElementById('isle-fr'),sb=()=>document.getElementById('sound');let was=false;
function open(n){const s=sb();was=!!s&&!s.classList.contains('off');if(was)s.click();ov.classList.remove('loaded');fr.onload=()=>ov.classList.add('loaded');fr.src='islands/index.html#isle-'+n;ov.classList.add('on');try{fr.focus()}catch(e){}}
function close(){if(!ov.classList.contains('on'))return;ov.classList.remove('on');setTimeout(()=>{fr.onload=null;fr.src='about:blank'},950);const s=sb();if(was&&s&&s.classList.contains('off'))s.click()}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="islands/"]');if(!a)return;const m=/islands\\/(\\d+)\\//.exec(a.getAttribute('href'));if(!m||+m[1]<1)return;e.preventDefault();e.stopPropagation();open(+m[1])},true);
document.getElementById('isle-x').onclick=close;addEventListener('keydown',e=>{if(e.key==='Escape')close()});addEventListener('message',e=>{if(e.data==='ci-close')close()});})();</script>
</body>'''
k = s.rindex('</body>')
s = s[:k] + HOOK + s[k + 7:]
if app:
    js, s = s.split(SEP)
    open(sys.argv[4], 'w', encoding='utf-8').write(js)
open(out, 'w', encoding='utf-8').write(s)
print('patched', len(s), 'bytes ->', out)
