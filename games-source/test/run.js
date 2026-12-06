// usage: node test/run.js <islands e.g. 1,2,3|all> [w] [h] [secondsPerAct]
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const arg = process.argv[2] || 'all', W = +process.argv[3] || 1280, H = +process.argv[4] || 800, SEC = +process.argv[5] || 4;
  const list = arg === 'all' ? [...Array(12)].map((_, i) => i + 1) : arg.split(',').map(Number);
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const out = path.join(__dirname, 'shots'); fs.mkdirSync(out, { recursive: true });
  let bad = 0;
  for (const n of list) {
    const page = await browser.newPage({ viewport: { width: W, height: H } });
    const errs = [];
    page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_/.test(m.text())) errs.push(m.text()); });
    page.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
    await page.goto('file://' + path.join(__dirname, '..', 'dist', 'index.html'));
    await page.waitForTimeout(500);
    if (n === list[0]) await page.screenshot({ path: path.join(out, `chart_${W}.png`) });
    const count = await page.evaluate(() => CI.ISLES.length);
    if (n > count) { await page.close(); continue; }
    await page.evaluate(i => CI.arrive(i), n - 1);
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(out, `i${n}_0card_${W}.png`) });
    await page.click("#cd-go");await page.waitForTimeout(1300);await page.screenshot({ path: path.join(out, `i${n}_cine_${W}.png`) });
    for (let act = 0; act < 4; act++) {
      await page.waitForFunction(a => CI.E.act === a && CI.E.mode === 'play' && !CI.E.ending, act, { timeout: 90000 }).catch(() => errs.push('act ' + act + ' never started'));
      await page.waitForTimeout(600);
      const t0 = Date.now(); let k = 0;
      // play like a person: drags, taps, circles
      while (Date.now() - t0 < SEC * 1000) {
        k++;
        const x = W * (.15 + .7 * Math.random()), y = H * (.18 + .62 * Math.random());
        await page.mouse.move(x, y, { steps: 4 });
        await page.mouse.down();
        if (k % 3 === 0) { for (let a = 0; a < 14; a++) await page.mouse.move(x + Math.cos(a / 2.2) * 90, y + Math.sin(a / 2.2) * 90); }
        else if (k % 3 === 1) await page.mouse.move(W * (.15 + .7 * Math.random()), H * (.18 + .62 * Math.random()), { steps: 10 });
        else await page.waitForTimeout(120);
        await page.mouse.up();
        const st = await page.evaluate(() => CI.E.ending || CI.E.mode !== 'play'); if (st) break;
      }
      await page.screenshot({ path: path.join(out, `i${n}_${act + 1}act_${W}.png`) });
      const pr = await page.evaluate(() => [CI.E.prog.toFixed(2), CI.E.score, CI.E.hits, CI.E.misses]);
      console.log(`  island ${n} act ${act + 1}: prog ${pr[0]} score ${pr[1]} hits ${pr[2]} misses ${pr[3]}`);
      await page.evaluate(() => { if (CI.E.mode === 'play' && !CI.E.ending) document.querySelector('#h-skip').click(); });
    }
    await page.waitForFunction(() => CI.E.mode === 'reveal', null, { timeout: 120000 }).catch(() => errs.push('never revealed'));
    await page.waitForTimeout(2600);
    await page.screenshot({ path: path.join(out, `i${n}_5rev_${W}.png`) });
    const png = await page.evaluate(() => document.querySelector('#piece').toDataURL('image/png'));
    fs.writeFileSync(path.join(out, `i${n}_piece.png`), Buffer.from(png.split(',')[1], 'base64'));
    const fps = await page.evaluate(() => new Promise(r => { let c = 0; const t = performance.now(); (function f() { c++; performance.now() - t < 1000 ? requestAnimationFrame(f) : r(c) })() }));
    console.log(`island ${n}: ${errs.length ? 'ERRORS\n   ' + [...new Set(errs)].slice(0, 6).join('\n   ') : 'clean'} · reveal ${fps} fps`);
    bad += errs.length; await page.close();
  }
  await browser.close(); process.exit(bad ? 1 : 0);
})();
