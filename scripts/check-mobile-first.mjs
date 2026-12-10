import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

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
assert.ok([...es.about.intro, ...es.about.training, ...es.about.closing].join('\n\n').length > 1000);
// The dedicated actual-renderer check pins every original biography line.
await import('./check-about.mjs');
// Compile in memory: exercise the actual renderer without generated test files.
const source = await readFile(new URL('../src/components/ServiceDescription.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS },
}).outputText;
const exports = {};
runInNewContext(compiled, { exports, require: createRequire(import.meta.url) });
const render = (text) => renderToStaticMarkup(createElement(exports.ServiceDescription, { text }));
const escape = (text) => renderToStaticMarkup(createElement('span', null, text)).slice(6, -7);
for (const service of Object.values(es.training)) {
  const rendered = render(service.description);
  const expectedLines = service.description.split('\n').filter(Boolean);
  const actualLines = [...rendered.matchAll(/<(?:p|span)>(.*?)<\/(?:p|span)>/gs)].map((match) => match[1]);
  assert.deepEqual(actualLines, expectedLines.map((line) => escape(line.replace(/^\s*✅\s*/, ''))));
  assert.equal((rendered.match(/<li>/g) || []).length, expectedLines.filter((line) => /^\s*✅/.test(line)).length);
  assert.ok(!rendered.includes('✅'));
}
const mixed = render('Intro 🤣\n\n✅ First\n✅Second\nConclusion ✅ retained\n✅ Last');
assert.equal((mixed.match(/<ul /g) || []).length, 2);
assert.equal((mixed.match(/<li>/g) || []).length, 3);
assert.ok(mixed.includes('<p>Intro 🤣</p>'));
assert.ok(mixed.includes('<p>Conclusion ✅ retained</p>'));
assert.ok(mixed.includes('aria-hidden="true"'));
assert.equal(render('').includes('<li>'), false);
for (const name of ['Home', 'Training']) {
  const section = await readFile(new URL(`../src/sections/${name}.tsx`, import.meta.url), 'utf8');
  assert.doesNotMatch(section, /grid-cols|↗|↓/);
  assert.match(section, /href="#contact"/);
}
const contact = await readFile(new URL('../src/sections/Contact.tsx', import.meta.url), 'utf8');
for (const key of ['whatsAppNumber', 'whatsAppMessage', 'instagramUrl', 'facebookUrl']) {
  assert.ok(contact.includes(`t('contact.${key}')`));
}
const css = await readFile(new URL('../src/index.scss', import.meta.url), 'utf8');
assert.match(css, /display: inline-flex/);
assert.match(css, /min-height: 44px/);
assert.match(css, /prefers-reduced-motion/);
console.log('PASS: metadata, locales, five services, exact rendered prose preservation, semantic checks, mixed/empty cases, contact bindings and layout smoke');
