#!/usr/bin/env python3
"""Takes the ticket price off the home page until boarding opens. Usage: python3 hide_price.py index.html
The booth still shows the live on-chain price before anyone can pay; this only removes the static $15 copy.
To bring the price back, revert the commit that ran this."""
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
pairs = [
 ('Go straight to the booth · $15</button>', 'Go straight to the booth</button>'),
 ('Then claim your Ferry Ticket for $15, paid in ETH on Robinhood Chain.', 'Then claim your Ferry Ticket, paid in ETH on Robinhood Chain.'),
 ('Finish it and claim your Ferry Ticket for $15. You can also', 'Finish it and claim your Ferry Ticket. You can also'),
 ('<p>$15, paid in ETH on Robinhood Chain. You get', '<p>The price is announced when boarding opens, and it is paid in ETH on Robinhood Chain. You get'),
 ('Claim your Ferry Ticket for $15, paid in ETH on Robinhood Chain. It is', 'Claim your Ferry Ticket, paid in ETH on Robinhood Chain. It is'),
 ('Board &amp; claim it · $15</button>', 'Board &amp; claim it</button>'),
 ('<span class="usd">$15</span><span class="per">per ticket · 333 ever</span>', '<span class="usd">333</span><span class="per">tickets, ever · price announced at boarding</span>'),
 ('Price is set in ETH and kept near $15.', 'The price is announced when boarding opens.'),
]
for a, b in pairs:
    assert s.count(a) == 1, (a[:60], s.count(a))
    s = s.replace(a, b)
assert '$15' not in s, 'a $15 is still on the page'
open(p, 'w', encoding='utf-8').write(s); print('price hidden in', p)
