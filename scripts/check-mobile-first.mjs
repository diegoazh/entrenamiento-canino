import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Structural smoke check for Vite's document and localized content.
// Run with: node scripts/check-mobile-first.mjs
// Viewport layout and interactions are verified separately in the browser.
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const domain = (await readFile(new URL('../CNAME', import.meta.url), 'utf8')).trim();
assert.match(html, /<html\s+lang="es"/);
assert.match(html, /<meta\s+name="description"\s+content="[^"]+"/);
assert.ok(html.includes(`rel="canonical" href="https://${domain}/"`));
const es = JSON.parse(await readFile(new URL('../src/locales/es/es.json', import.meta.url), 'utf8')).translation;
const en = JSON.parse(await readFile(new URL('../src/locales/en/en.json', import.meta.url), 'utf8')).translation;
for (const key of ['home', 'services', 'about', 'contact']) {
  assert.equal(typeof es.menu[key], 'string');
  assert.equal(typeof en.menu[key], 'string');
}
for (const key of ['dogs', 'puppies', 'aggressive', 'work', 'tutor']) {
  assert.ok(es.training[key].description.length > 100);
}
assert.ok(es.about.content.length > 1000);
console.log('PASS: Spanish document, description, CNAME canonical, navigation locale parity, five full services and biography');
