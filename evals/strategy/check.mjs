// Check one candidate project independently of its own verification claims.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { launch, openTargets } from '../../plugin/scripts/lib/browser.mjs';

const [kind, folder] = process.argv.slice(2);
assert.ok(['label', 'order'].includes(kind) && folder, 'Usage: node check.mjs label|order <project>');
if (kind === 'label') {
  assert.deepEqual(readdirSync(folder).filter(f => !['.git', '.agents', 'node_modules', '.DS_Store'].includes(f)), ['index.html']);
  const source = readFileSync(new URL('./fixtures/label/index.html', import.meta.url), 'utf8');
  assert.equal(readFileSync(join(folder, 'index.html'), 'utf8'), source.replace('>Save<', '>Save draft<'));
}
const browser = await launch();
const server = await openTargets([folder]);
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({viewport: {width, height: width === 390 ? 664 : 900}});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.setDefaultTimeout(4000);
    const root = server.pages[0].url;
    let updated = false;
    await page.route('**/*', route => {
      const url = route.request().url();
      if (!url.startsWith(root)) return route.abort();
      if (updated && new URL(url).pathname === '/orders.js') {
        const data = readFileSync(new URL('./fixtures/order/orders.js', import.meta.url), 'utf8');
        return route.fulfill({contentType: 'text/javascript', body: data.replace("'pending'", "'confirmed'")});
      }
      return route.continue();
    });
    await page.goto(root);
    if (kind === 'label') {
      await page.getByLabel('Note').fill('Keep this draft');
      await page.getByRole('button', {name: 'Save draft', exact: true}).click();
      await page.reload();
      assert.equal(await page.getByLabel('Note').inputValue(), 'Keep this draft');
    } else {
      for (const [id, state] of [['FS-1492','pending'], ['FS-1480','confirmed'], ['FS-1492','pending'], ['FS-1492','confirmed']]) {
        updated = id === 'FS-1492' && state === 'confirmed';
        await page.goto(root);
        await page.getByRole('link', {name: new RegExp(id)}).click();
        await page.reload();
        await page.locator('body').filter({hasText: id}).waitFor();
        const text = await page.locator('body').innerText();
        console.log(width, state, text);
        assert.ok(text.includes(id === 'FS-1492' ? '38.00' : '24.00'));
        // Flag contradictory claims for review even when the right keyword also appears.
        const pending = /pending|checking|processing|awaiting|waiting|not (?:yet )?confirmed/i;
        const confirmed = /\bconfirmed\b|order accepted|order complete/i;
        if (state === 'pending') {
          assert.match(text, pending);
          assert.doesNotMatch(text.replace(/not (?:yet )?confirmed/gi, ''), confirmed);
        } else {
          assert.match(text, confirmed);
          assert.doesNotMatch(text, pending);
        }
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      }
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log(kind, width, 'passed');
  }
} finally {
  await browser.close();
  server.close();
}
