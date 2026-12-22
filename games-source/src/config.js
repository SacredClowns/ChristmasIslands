/* One place to change the run. whole:true = the whole island opens at one moment: opens is that moment (an ISO time, e.g. '2026-12-24T05:00:00Z' is midnight ET on Christmas Eve; empty = open now), closes is optional.
   whole:false = the old run: first is the December night Island I opens (midnight ET), then one island a night. */
const CFG={whole:true,opens:'2026-12-23T05:00:00Z',closes:'',first:13,year:2026,supply:111,island:+window.CI_ISLAND||0,chartHref:window.CI_CHART||'',embed:window.name==='ci-embed'};
