#!/usr/bin/env python3
"""Post-build patch for the home page: the whole island opens at once (all twelve on one night) instead of one island a night.
Usage: python3 tools/whole_island.py index.html app.js [day=23]. Re-runnable on a page that still has the nightly copy; every step asserts it found its target.
OPEN_TS below is midnight ET on that December day; keep it in step with games-source/src/config.js (opens) and the contracts."""
import sys, datetime
html_p, app_p = sys.argv[1], sys.argv[2]
DAY = int(sys.argv[3]) if len(sys.argv) > 3 else 23
OPEN_TS = int(datetime.datetime(2026, 12, DAY, 5, 0, tzinfo=datetime.timezone.utc).timestamp())
h = open(html_p, encoding='utf-8').read(); a = open(app_p, encoding='utf-8').read()
if 'ci-whole-island' in h: sys.exit('already patched')
def swap(s, old, new, count=1):
    assert s.count(old) == count, (old[:70], s.count(old)); return s.replace(old, new)
D = 'December %d' % DAY; d = 'Dec %d' % DAY
# ---- app.js: every island opens on the same night and stays open
for k in range(12): a = swap(a, 'd:%d,page:%d,' % (13 + k, k + 1), 'd:%d,page:%d,' % (DAY, k + 1))
a = swap(a, 'return t<e?"soon":t<e+864e5?"open":"past"', 'return t<e?"soon":ne[i].nye&&t>=e+864e5?"past":"open"')
a = swap(a, 'return t==="open"?"Open tonight"', 'return t==="open"?"Open now"')
a = swap(a, 's=ne.findIndex((c,h)=>i<Sr(h)+864e5)', 's=ne.findIndex((c,h)=>!c.nye||i<Sr(h)+864e5)')
a = swap(a, '`${ne[s].n} is open tonight`', '"All twelve islands are open"')
a = swap(a, '"Island "+Er(s)} opens in ', '"The whole island"} opens in ')
a = swap(a, 'M=g===o,_=a>=Ln(g)+Ni', 'M=a>=Ln(g),_=!1')
a = swap(a, 'e.textContent="Boarding paused"', 'e.textContent=Date.now()<%de3?"Boarding opens %s \\xB7 midnight ET":"Boarding paused"' % (OPEN_TS, d))
# ---- index.html: the copy
h = swap(h, 'unlock every island, Dec 13 to 24, New Year', 'unlock every island: all twelve open together on %s. Then New Year' % d)
h = swap(h, 'Twelve islands open one by one from Dec 13.', 'Twelve islands open together on %s.' % d)
h = swap(h, 'Sailing from December 13', 'The whole island opens %s' % D)
h = swap(h, 'one every midnight from December 13 to Christmas Eve.', 'and at midnight on %s all twelve open at once.' % D)
h = swap(h, 'Each island opens at midnight ET for 24 hours. Play it, then mint the piece you make. 111 per island, one per ticket.', 'All twelve open together at midnight ET on %s. Play any island, then mint the piece you make. 111 per island to start, one per ticket.' % D)
h = swap(h, 'Twelve islands, twelve nights', 'Twelve islands, one opening')
h = swap(h, 'One island surfaces every midnight (ET) from December 13 to 24.', 'All twelve islands open together at midnight (ET) on %s.' % D)
h = swap(h, 'Island I opens at midnight.', 'The whole island opens %s at midnight ET.' % D)
h = swap(h, 'Sail nightly · Dec 13–24</h3><p>At midnight ET a new island opens for 24 hours. Play it, make your piece, mint it with your ticket. 111 pieces per island.', 'Go ashore · from %s</h3><p>All twelve islands are open at once, in any order. Play one, make your piece, mint it with your ticket. 111 pieces per island to start.' % d)
h = swap(h, 'that open one per night from December 13 to 24,', 'that all open together on %s,' % D)
h = swap(h, "<summary>What if I miss a night?</summary><p>Each island's mint window is 24 hours, from midnight to midnight ET. The island stays open to visit after that.</p>", '<summary>How long are the islands open, and how many pieces are there?</summary><p>From midnight ET on %s all twelve islands are open together, in any order. Each island starts with 111 pieces, one per Ferry Ticket. The captain can raise an island\'s count later; it can never go below what has been minted.</p>' % D)
h = swap(h, 'every midnight from December 13 a new island surfaces for 24 hours. Play it, make its piece, fill your log.', 'at midnight on %s all twelve islands open at once. Play them, make their pieces, fill your log.' % D)
h = swap(h, 'One opens every midnight, December 13 to 24.', 'All twelve open together on %s.' % D)
h = swap(h, '<h3>Harbor Day · Dec 13</h3>', '<h3>Harbor Day</h3>')
h = swap(h, '<div><b>Dec 13</b><span id="now-harbor">', '<div><b>Harbor</b><span id="now-harbor">')
h = swap(h, '<span id="now-next">Island I opens soon</span>', '<span id="now-next">The whole island opens soon</span>')
h = swap(h, '<b>Mint a collectible on every island</b> as it opens. Ticket holders only, 111 per island.', '<b>Mint a collectible on every island</b> once the island opens. Ticket holders only, 111 per island to start.')
h = swap(h, '</head>', '<!-- ci-whole-island -->\n</head>')
open(html_p, 'w', encoding='utf-8').write(h); open(app_p, 'w', encoding='utf-8').write(a)
print('patched: whole island opens', D, 'ts', OPEN_TS)
