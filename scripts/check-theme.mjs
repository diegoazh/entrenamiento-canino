import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const source = await readFile(new URL('../src/theme.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const exports = {};
runInNewContext(compiled, { exports });
const { resolveTheme, readPreference, savePreference, applyTheme, THEME_KEY } = exports;
assert.equal(THEME_KEY, 'entrenamiento-canino.theme');
for (const dark of [false, true]) {
  for (const stored of ['light', 'dark', null, '', 'invalid', 'DARK']) {
    const expected = stored === 'light' || stored === 'dark' ? stored : dark ? 'dark' : 'light';
    assert.equal(resolveTheme(stored, dark), expected);
    const root = { dataset: {}, style: {} };
    applyTheme(root, expected);
    assert.equal(root.dataset.theme, expected);
    assert.equal(root.style.colorScheme, expected);
    const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
    const bootstrap = html.match(/<script id="theme-init">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(bootstrap, 'early theme initializer exists');
    const document = { documentElement: { dataset: {}, style: {} } };
    runInNewContext(bootstrap, { document, window: { localStorage: { getItem: () => stored }, matchMedia: () => ({ matches: dark }) } });
    assert.equal(document.documentElement.dataset.theme, expected);
    assert.equal(document.documentElement.style.colorScheme, expected);
  }
}
assert.equal(readPreference({ getItem: () => 'invalid' }), null);
assert.equal(readPreference({ getItem() { throw new Error('SecurityError'); } }), null);
assert.doesNotThrow(() => savePreference({ setItem() { throw new Error('QuotaExceededError'); } }, 'dark'));
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const document = { documentElement: { dataset: {}, style: {} } };
runInNewContext(html.match(/<script id="theme-init">([\s\S]*?)<\/script>/)[1], {
  document, window: { get localStorage() { throw new Error('SecurityError'); }, matchMedia: () => ({ matches: true }) },
});
assert.equal(document.documentElement.dataset.theme, 'dark');
let saved;
savePreference({ setItem: (key, value) => { saved = [key, value]; } }, 'light');
assert.deepEqual(saved, [THEME_KEY, 'light']);
console.log('PASS: stored/system theme resolution, invalid preferences, storage failures, document application and bootstrap parity');
