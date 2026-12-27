// Generated ornament artwork: neon rainbow-gradient pictures with an emblem per project.
// Everything is drawn on a 512x640 canvas (the frame's 4:5 opening).
export const AW = 512, AH = 640;

function rng(seed) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function heart(c, x, y, s) {
  c.beginPath(); c.moveTo(x, y + s * .35);
  c.bezierCurveTo(x - s * .9, y - s * .25, x - s * .45, y - s * .95, x, y - s * .45);
  c.bezierCurveTo(x + s * .45, y - s * .95, x + s * .9, y - s * .25, x, y + s * .35); c.closePath();
}
function star(c, x, y, r, n = 5, k = .45, rot = -Math.PI / 2) {
  c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath();
}
function sparkle(c, x, y, r) {
  c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r);
  c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.closePath();
}

export function background(c, pal, seed) {
  const R = rng(seed);
  const g = c.createLinearGradient(0, 0, AW * .3, AH);
  g.addColorStop(0, pal[0]); g.addColorStop(1, pal[1]); c.fillStyle = g; c.fillRect(0, 0, AW, AH);
  // rainbow swirl bands
  c.save(); c.globalCompositeOperation = 'screen';
  const cols = ['#ff4fb8', '#ffb13d', '#fff36b', '#6bff9c', '#4fd8ff', '#9a6bff'];
  const cx = AW * (R() < .5 ? -.15 : 1.15), cy = AH * (.15 + R() * .3);
  for (let i = 0; i < cols.length; i++) {
    c.strokeStyle = cols[i]; c.globalAlpha = .18; c.lineWidth = 34;
    c.beginPath(); c.arc(cx, cy, 300 + i * 34, 0, Math.PI * 2); c.stroke();
  }
  c.restore();
  // soft glow center
  const rg = c.createRadialGradient(AW / 2, AH * .42, 10, AW / 2, AH * .42, AW * .7);
  rg.addColorStop(0, 'rgba(255,255,255,.35)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = rg; c.fillRect(0, 0, AW, AH);
  // glitter: dots, stars, hearts
  for (let i = 0; i < 70; i++) {
    const x = R() * AW, y = R() * AH, s = 2 + R() * 5;
    c.globalAlpha = .35 + R() * .5; c.fillStyle = R() < .5 ? '#fff' : cols[(R() * 6) | 0];
    c.beginPath(); c.arc(x, y, s * .5, 0, 7); c.fill();
  }
  for (let i = 0; i < 14; i++) {
    const x = R() * AW, y = R() * AH, s = 8 + R() * 14; c.globalAlpha = .55 + R() * .4; c.fillStyle = '#fff';
    const t = R(); if (t < .45) sparkle(c, x, y, s); else if (t < .75) star(c, x, y, s * .8); else heart(c, x, y, s * .9); c.fill();
  }
  c.globalAlpha = 1;
}

// ---------- emblems: drawn white with a neon glow, centered at (x,y) size s ----------
const M = {
  cat(c, x, y, s) {
    c.beginPath(); c.moveTo(x - s * .55, y - s * .05); c.lineTo(x - s * .5, y - s * .62); c.lineTo(x - s * .18, y - s * .4);
    c.quadraticCurveTo(x, y - s * .48, x + s * .18, y - s * .4); c.lineTo(x + s * .5, y - s * .62); c.lineTo(x + s * .55, y - s * .05);
    c.quadraticCurveTo(x + s * .55, y + s * .5, x, y + s * .5); c.quadraticCurveTo(x - s * .55, y + s * .5, x - s * .55, y - s * .05); c.fill();
    // spiral eyes
    c.strokeStyle = this.ink; c.lineWidth = s * .035;
    for (const ex of [-1, 1]) { c.beginPath(); for (let a = 0; a < 12; a += .2) { const r = a * s * .011; c.lineTo(x + ex * s * .22 + Math.cos(a) * r, y + Math.sin(a) * r); } c.stroke(); }
    c.fillStyle = this.ink; heart(c, x, y + s * .2, s * .1); c.fill();
    c.beginPath(); for (const ex of [-1, 1]) for (const k of [-1, 1]) { c.moveTo(x + ex * s * .12, y + s * .25 + k * s * .03); c.lineTo(x + ex * s * .62, y + s * .2 + k * s * .1); } c.stroke();
  },
  pill(c, x, y, s) {
    c.save(); c.translate(x, y); c.rotate(-.6);
    const w = s * 1.1, h = s * .44, r = h / 2;
    c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, r); c.fill();
    c.fillStyle = this.ink; c.beginPath(); c.roundRect(0, -h / 2, w / 2, h, [0, r, r, 0]); c.fill();
    c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.roundRect(-w * .38, -h * .32, w * .3, h * .14, 5); c.fill();
    c.restore();
    c.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { sparkle(c, x + Math.cos(i * 1.7) * s * .62, y + Math.sin(i * 1.7) * s * .55, s * .07); c.fill(); }
  },
  coin(c, x, y, s) {
    c.beginPath(); c.arc(x, y, s * .52, 0, 7); c.fill();
    c.strokeStyle = this.ink; c.lineWidth = s * .05; c.beginPath(); c.arc(x, y, s * .42, 0, 7); c.stroke();
    c.fillStyle = this.ink; c.font = `900 ${s * .62}px Fredoka, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', x, y + s * .03);
  },
  knot(c, x, y, s) {
    c.lineWidth = s * .16; c.lineCap = 'round'; c.strokeStyle = '#fff';
    c.beginPath(); for (let t = 0; t <= Math.PI * 2 + .05; t += .05) { const d = 1 + Math.sin(t) ** 2; c.lineTo(x + s * .6 * Math.cos(t) / d, y + s * .6 * Math.sin(t) * Math.cos(t) / d); } c.stroke();
    c.lineWidth = s * .05; c.strokeStyle = this.ink;
    c.beginPath(); for (let t = 0; t <= Math.PI * 2 + .05; t += .05) { const d = 1 + Math.sin(t) ** 2; c.lineTo(x + s * .6 * Math.cos(t) / d, y + s * .6 * Math.sin(t) * Math.cos(t) / d); } c.stroke();
  },
  chain(c, x, y, s) {
    c.lineWidth = s * .13; c.strokeStyle = '#fff';
    for (const [dx, a] of [[-.26, -.6], [.26, -.6]]) { c.save(); c.translate(x + dx * s, y + (dx < 0 ? .12 : -.12) * s); c.rotate(a); c.beginPath(); c.roundRect(-s * .34, -s * .18, s * .68, s * .36, s * .18); c.stroke(); c.restore(); }
    c.lineWidth = s * .035; c.strokeStyle = this.ink;
    for (const [dx, a] of [[-.26, -.6], [.26, -.6]]) { c.save(); c.translate(x + dx * s, y + (dx < 0 ? .12 : -.12) * s); c.rotate(a); c.beginPath(); c.roundRect(-s * .34, -s * .18, s * .68, s * .36, s * .18); c.stroke(); c.restore(); }
  },
  hood(c, x, y, s) {
    c.beginPath(); c.moveTo(x - s * .55, y + s * .55); c.quadraticCurveTo(x - s * .62, y - s * .6, x, y - s * .62);
    c.quadraticCurveTo(x + s * .62, y - s * .6, x + s * .55, y + s * .55); c.closePath(); c.fill();
    c.fillStyle = this.ink; c.beginPath(); c.ellipse(x, y + s * .02, s * .3, s * .38, 0, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.shadowBlur = s * .15;
    for (const ex of [-1, 1]) { c.beginPath(); c.ellipse(x + ex * s * .12, y - s * .02, s * .055, s * .035, ex * .3, 0, 7); c.fill(); }
  },
  lips(c, x, y, s) {
    c.beginPath(); c.moveTo(x - s * .62, y);
    c.bezierCurveTo(x - s * .4, y - s * .32, x - s * .18, y - s * .38, x, y - s * .2);
    c.bezierCurveTo(x + s * .18, y - s * .38, x + s * .4, y - s * .32, x + s * .62, y);
    c.bezierCurveTo(x + s * .35, y + s * .42, x - s * .35, y + s * .42, x - s * .62, y); c.fill();
    c.strokeStyle = this.ink; c.lineWidth = s * .04; c.beginPath(); c.moveTo(x - s * .58, y);
    c.quadraticCurveTo(x - s * .2, y + s * .08, x, y + s * .02); c.quadraticCurveTo(x + s * .2, y + s * .08, x + s * .58, y); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(x + s * .2, y + s * .17, s * .1, s * .035, -.2, 0, 7); c.fill();
  },
  plush(c, x, y, s) {
    heart(c, x, y + s * .12, s * .95); c.fill();
    c.setLineDash([s * .06, s * .05]); c.strokeStyle = this.ink; c.lineWidth = s * .03; heart(c, x, y + s * .1, s * .78); c.stroke(); c.setLineDash([]);
    c.fillStyle = this.ink; for (const ex of [-1, 1]) { c.beginPath(); c.arc(x + ex * s * .2, y - s * .12, s * .05, 0, 7); c.fill(); }
    c.lineWidth = s * .035; c.beginPath(); c.arc(x, y - s * .02, s * .1, .3, Math.PI - .3); c.stroke();
  },
  bug(c, x, y, s) {
    heart(c, x, y + s * .2, s * .85); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = s * .05; c.lineCap = 'round';
    for (const ex of [-1, 1]) { c.beginPath(); c.moveTo(x + ex * s * .12, y - s * .3); c.quadraticCurveTo(x + ex * s * .2, y - s * .65, x + ex * s * .42, y - s * .62); c.stroke(); heart(c, x + ex * s * .44, y - s * .6, s * .14); c.fill(); }
    c.fillStyle = this.ink; c.fillRect(x - s * .015, y - s * .3, s * .03, s * .55);
    for (const [dx, dy] of [[-.24, -.08], [.24, -.08], [-.16, .12], [.16, .12]]) { c.beginPath(); c.arc(x + dx * s, y + dy * s, s * .07, 0, 7); c.fill(); }
  },
  flask(c, x, y, s) {
    c.beginPath(); c.moveTo(x - s * .12, y - s * .6); c.lineTo(x + s * .12, y - s * .6); c.lineTo(x + s * .12, y - s * .2);
    c.lineTo(x + s * .5, y + s * .5); c.quadraticCurveTo(x + s * .52, y + s * .6, x + s * .4, y + s * .6); c.lineTo(x - s * .4, y + s * .6);
    c.quadraticCurveTo(x - s * .52, y + s * .6, x - s * .5, y + s * .5); c.lineTo(x - s * .12, y - s * .2); c.closePath(); c.fill();
    c.fillStyle = this.ink; c.beginPath(); c.moveTo(x - s * .3, y + s * .15); c.lineTo(x + s * .3, y + s * .15); c.lineTo(x + s * .43, y + s * .5);
    c.lineTo(x - s * .43, y + s * .5); c.closePath(); c.fill();
    c.fillStyle = '#fff'; for (const [dx, dy, r] of [[-.12, .3, .06], [.1, .38, .04], [.02, .22, .03], [.2, -.75, .06], [-.05, -.85, .04]]) { c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill(); }
  },
  rabbit(c, x, y, s) {
    for (const ex of [-1, 1]) { c.beginPath(); c.ellipse(x + ex * s * .17, y - s * .4, s * .12, s * .36, ex * .18, 0, 7); c.fill(); }
    c.beginPath(); c.ellipse(x, y + s * .15, s * .42, s * .36, 0, 0, 7); c.fill();
    c.fillStyle = this.ink; for (const ex of [-1, 1]) { c.beginPath(); c.ellipse(x + ex * s * .17, y - s * .38, s * .05, s * .24, ex * .18, 0, 7); c.fill(); c.beginPath(); c.arc(x + ex * s * .15, y + s * .08, s * .05, 0, 7); c.fill(); }
    heart(c, x, y + s * .24, s * .09); c.fill();
  },
  star(c, x, y, s) {
    star(c, x, y, s * .62, 5, .48); c.fill();
    c.fillStyle = this.ink; star(c, x, y, s * .3, 5, .48); c.fill();
    c.fillStyle = '#fff'; sparkle(c, x + s * .55, y - s * .5, s * .1); c.fill(); sparkle(c, x - s * .55, y + s * .45, s * .08); c.fill();
  },
  squiggle(c, x, y, s) {
    c.lineCap = 'round'; for (const [w, col] of [[s * .18, '#fff'], [s * .06, this.ink]]) {
      c.lineWidth = w; c.strokeStyle = col; c.beginPath();
      for (let t = -1; t <= 1.001; t += .02) c.lineTo(x + t * s * .6, y + Math.sin(t * 7.5) * s * .22 * (1 - t * t * .3)); c.stroke();
    }
  },
  island(c, x, y, s) {
    c.beginPath(); c.ellipse(x, y + s * .42, s * .62, s * .16, 0, Math.PI, 0); c.fill();
    c.beginPath(); c.moveTo(x, y - s * .5); c.lineTo(x + s * .26, y + s * .3); c.lineTo(x - s * .26, y + s * .3); c.closePath(); c.fill();
    c.fillStyle = '#ffe9a8'; star(c, x, y - s * .58, s * .14); c.fill();
    c.fillStyle = this.ink; for (const [dx, dy] of [[-.08, -.1], [.1, .05], [-.12, .18], [.04, -.28]]) { c.beginPath(); c.arc(x + dx * s, y + dy * s, s * .035, 0, 7); c.fill(); }
  },
  ferry(c, x, y, s) {
    c.beginPath(); c.moveTo(x - s * .62, y + s * .05); c.lineTo(x + s * .62, y + s * .05); c.lineTo(x + s * .45, y + s * .32); c.lineTo(x - s * .5, y + s * .32); c.closePath(); c.fill();
    c.fillRect(x - s * .32, y - s * .2, s * .55, s * .25); c.fillRect(x - s * .05, y - s * .42, s * .1, s * .22);
    c.fillStyle = this.ink; for (let i = 0; i < 4; i++) c.fillRect(x - s * .27 + i * s * .13, y - s * .13, s * .07, s * .09);
    c.fillStyle = '#ffe9a8'; for (let i = 0; i < 9; i++) { const t = i / 8; c.beginPath(); c.arc(x - s * .6 + t * s * 1.2, y - s * .05 - Math.sin(t * Math.PI) * s * .5, s * .025, 0, 7); c.fill(); }
  },
  // a hooded figure built from big square pixels
  mini(c, x, y, s) {
    const u = s * .15, rows = ['..XXXX..', '.XXXXXX.', 'XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX', '.XXXXXX.', '.XX..XX.', 'XXX..XXX'], ox = x - u * 4, oy = y - u * 4.1;
    rows.forEach((r, j) => { for (let i = 0; i < 8; i++) if (r[i] === 'X') c.fillRect(ox + i * u, oy + j * u, u * 1.02, u * 1.02); });
    c.shadowBlur = 0; c.fillStyle = this.ink; c.fillRect(ox + u * 2, oy + u * 2, u * 4, u * 3);
    c.fillStyle = '#fff'; c.fillRect(ox + u * 2.5, oy + u * 3, u, u); c.fillRect(ox + u * 4.5, oy + u * 3, u, u);
  },
  // a bat with its wings out, and two small fangs
  bat(c, x, y, s) {
    c.beginPath(); c.moveTo(x - s * .1, y - s * .3); c.lineTo(x - s * .2, y - s * .52); c.lineTo(x - s * .02, y - s * .36); c.lineTo(x + s * .02, y - s * .36); c.lineTo(x + s * .2, y - s * .52); c.lineTo(x + s * .1, y - s * .3);
    c.quadraticCurveTo(x + s * .34, y - s * .46, x + s * .72, y - s * .3); c.quadraticCurveTo(x + s * .56, y - s * .12, x + s * .62, y + s * .14);
    c.quadraticCurveTo(x + s * .46, y - s * .02, x + s * .36, y + s * .22); c.quadraticCurveTo(x + s * .26, y + s * .06, x + s * .14, y + s * .3);
    c.quadraticCurveTo(x, y + s * .52, x - s * .14, y + s * .3); c.quadraticCurveTo(x - s * .26, y + s * .06, x - s * .36, y + s * .22);
    c.quadraticCurveTo(x - s * .46, y - s * .02, x - s * .62, y + s * .14); c.quadraticCurveTo(x - s * .56, y - s * .12, x - s * .72, y - s * .3);
    c.quadraticCurveTo(x - s * .34, y - s * .46, x - s * .1, y - s * .3); c.closePath(); c.fill();
    c.shadowBlur = 0; c.fillStyle = this.ink;
    for (const ex of [-1, 1]) { c.beginPath(); c.ellipse(x + ex * s * .07, y - s * .12, s * .035, s * .05, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(x + ex * s * .02, y + s * .04); c.lineTo(x + ex * s * .1, y + s * .04); c.lineTo(x + ex * s * .06, y + s * .18); c.closePath(); c.fill(); }
  },
  // a fox's face: pointed ears, pale cheeks, a dark nose
  fox(c, x, y, s) {
    c.beginPath(); c.moveTo(x - s * .62, y - s * .56); c.lineTo(x - s * .2, y - s * .26); c.lineTo(x + s * .2, y - s * .26); c.lineTo(x + s * .62, y - s * .56);
    c.lineTo(x + s * .56, y + s * .08); c.quadraticCurveTo(x + s * .3, y + s * .5, x, y + s * .62); c.quadraticCurveTo(x - s * .3, y + s * .5, x - s * .56, y + s * .08); c.closePath(); c.fill();
    c.shadowBlur = 0; c.fillStyle = 'rgba(255,255,255,.88)';
    for (const ex of [-1, 1]) { c.beginPath(); c.moveTo(x + ex * s * .54, y + s * .1); c.quadraticCurveTo(x + ex * s * .2, y + s * .12, x + ex * s * .04, y + s * .34); c.lineTo(x, y + s * .6); c.quadraticCurveTo(x + ex * s * .3, y + s * .48, x + ex * s * .54, y + s * .1); c.closePath(); c.fill(); }
    c.fillStyle = this.ink;
    for (const ex of [-1, 1]) { c.beginPath(); c.ellipse(x + ex * s * .24, y - s * .04, s * .06, s * .075, ex * .3, 0, 7); c.fill(); c.beginPath(); c.moveTo(x + ex * s * .52, y - s * .42); c.lineTo(x + ex * s * .3, y - s * .27); c.lineTo(x + ex * s * .48, y - s * .16); c.closePath(); c.fill(); }
    c.beginPath(); c.ellipse(x, y + s * .5, s * .085, s * .065, 0, 0, 7); c.fill();
  },
  plus(c, x, y, s) {
    c.lineCap = 'round'; c.lineWidth = s * .12; c.strokeStyle = '#fff';
    c.beginPath(); c.moveTo(x - s * .3, y); c.lineTo(x + s * .3, y); c.moveTo(x, y - s * .3); c.lineTo(x, y + s * .3); c.stroke();
    c.setLineDash([s * .08, s * .07]); c.lineWidth = s * .03; c.beginPath(); c.arc(x, y, s * .55, 0, 7); c.stroke(); c.setLineDash([]);
  },
};

function fitText(c, txt, max, size, weight = 700, fam = 'Fredoka') {
  let s = size; c.font = `${weight} ${s}px ${fam}, sans-serif`;
  while (c.measureText(txt).width > max && s > 18) { s -= 2; c.font = `${weight} ${s}px ${fam}, sans-serif`; }
  return s;
}

export function drawProject(cv, p) {
  const c = cv.getContext('2d'); cv.width = AW; cv.height = AH;
  background(c, p.pal, p.slug);
  const ink = p.pal[1];
  c.save(); c.shadowColor = p.house ? '#ffe9a8' : '#ffffff'; c.shadowBlur = 28; c.fillStyle = '#fff';
  M[p.motif].call({ ink }, c, AW / 2, AH * .4, 250); c.restore();
  // name plate
  c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  const fs = fitText(c, p.name, AW * .7, 62);
  c.shadowColor = ink; c.shadowBlur = 18; c.fillStyle = '#fff'; c.fillText(p.name, AW / 2, AH * .8);
  c.shadowBlur = 0; c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.35)'; c.strokeText(p.name, AW / 2, AH * .8);
  c.font = `600 26px Fredoka, sans-serif`; c.fillStyle = 'rgba(255,255,255,.88)'; c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 8;
  if (p.by) c.fillText(p.house ? p.by : 'by ' + p.by, AW / 2, AH * .8 + fs * .2 + 30);
  return cv;
}

export function drawEmptySlot(cv) {
  const c = cv.getContext('2d'); cv.width = AW; cv.height = AH;
  const g = c.createLinearGradient(0, 0, AW, AH); g.addColorStop(0, '#2a1458'); g.addColorStop(.5, '#5b2a86'); g.addColorStop(1, '#173a6b');
  c.fillStyle = g; c.fillRect(0, 0, AW, AH);
  const R = rng('empty');
  for (let i = 0; i < 90; i++) { c.globalAlpha = .2 + R() * .6; c.fillStyle = R() < .5 ? '#ff9ad5' : '#9af0ff'; c.beginPath(); c.arc(R() * AW, R() * AH, 1 + R() * 3, 0, 7); c.fill(); }
  c.globalAlpha = 1; c.save(); c.shadowColor = '#ff4fb8'; c.shadowBlur = 30; M.plus.call({ ink: '#fff' }, c, AW / 2, AH * .4, 260); c.restore();
  c.textAlign = 'center'; c.fillStyle = '#fff'; c.shadowColor = '#ff4fb8'; c.shadowBlur = 16;
  c.font = `700 54px Fredoka, sans-serif`; c.fillText('Your ornament', AW / 2, AH * .79);
  c.font = `600 26px Fredoka, sans-serif`; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText('hang an NFT from your wallet', AW / 2, AH * .79 + 44);
  return cv;
}

// A wallet NFT inside the frame: cover-fit image with a small caption ribbon.
export function drawNft(cv, img, title) {
  const c = cv.getContext('2d'); cv.width = AW; cv.height = AH;
  c.fillStyle = '#120a26'; c.fillRect(0, 0, AW, AH);
  if (img) {
    const r = Math.max(AW / img.width, AH / img.height), w = img.width * r, h = img.height * r;
    c.imageSmoothingQuality = 'high'; c.drawImage(img, (AW - w) / 2, (AH - h) / 2, w, h);
  }
  if (title) {
    const g = c.createLinearGradient(0, AH * .74, 0, AH); g.addColorStop(0, 'rgba(10,4,30,0)'); g.addColorStop(1, 'rgba(10,4,30,.78)');
    c.fillStyle = g; c.fillRect(0, AH * .7, AW, AH * .3);
    c.textAlign = 'center'; c.fillStyle = '#fff'; c.shadowColor = '#ff4fb8'; c.shadowBlur = 14;
    fitText(c, title, AW * .66, 40, 600); c.fillText(title, AW / 2, AH * .86);
  }
  return cv;
}
