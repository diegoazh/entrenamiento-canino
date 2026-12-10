import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Fixed pre-change copy, independent of the current locale and Git history.
const intro = [
  "La pasión por los perros viene desde la cuna, toda mi vida sentí curiosidad sobre cómo se comportaban los perros, siempre quise aprender a comunicarme con ellos y saber cómo ayudarlos cuando tenían problemas, a calmarse cuando tenían miedo, se ponían agresivos, cuando tenían ansiedad al quedarse solos y todos los problemas que vemos en los perros desde muy chico siempre quise intervenir y ayudarles. Para mí estar con perros y pasar tiempo con ellos, es algo fascinante, siempre tratando de entender su lenguaje sus emociones, sus gestos.",
  "Al pasar el tiempo fue convirtiéndose en una realidad, y a los 16 años comencé mis estudios sobre el comportamiento canino. Tuve muchos mentores a lo largo de mi carrera, intente sacar lo mejor de cada uno según mi propio punto de vista que siempre fue muy claro, yo quería trabajar con perros revolucionando el adiestramiento, salir de lo convencional y tradicional donde había mucho maltrato, eso siempre fue en contra del todo lo que yo sentía y no soportaba ver cómo algunos perros sufrían por ese tipo de adiestramiento.",
  "Mi formación, Carlos Alfonso López es el autor de la mayoría de mis libros y una persona a la cual admiro profundamente, James O Heare, Frank H., Lindssay Steven., MC Connel P. ,. Claudio Gerzovich, Entre otros forman mi biblioteca los favoritos.",
  "Mis mentores en la práctica el gran Osbaldo Bonavera, Antonio Bellido Del Sid, Juan Carlos Moreda, Juan Pablo Frisicaro. Mis profundos agradecimientos a todos ellos."
];
const training = [
  "Neuropsicología canina.",
  "Adiestramiento Cognitivo emocional.",
  "Técnicas avanzadas de adiestramiento para perros de trabajo.",
  "Rastro, búsqueda en grandes áreas, búsqueda de explosivos, narcóticos, cadáver y personas vivas.",
  "Adiestramiento de perros de intervención táctica grupos especiales de la fuerza.",
  "Perros para funciones militares.",
  "Perros para seguridad de personas custodias y seguridad para familias.",
  "Técnico en corrección de conductas caninas, enfoque gestionalista.",
  "Adiestramiento para perros de deporte IGP, Ring Francés."
];
const closing = [
  "Esta profesión está en constante evolución, lo que sabíamos hace 10 años es absolutamente diferente a lo que sabemos hoy, la ciencia avanzó y nos proporciona técnicas y conocimientos sorprendentes los cuales actualicé de manera constante y lo seguiré haciendo durante toda mi vida, porque la curiosidad que siento por entender a los perros y mejorarles la vida no solo no mermo nunca, sino que cada vez es más intensa.",
  "Estoy agradecido de poder ayudar a las familias y a los perros a entenderse cada vez mejor y a través de técnicas absolutamente amigables, respetando a los perros y cuidando de su salud comportamental, física y emocional."
];
const es = JSON.parse(await readFile(new URL('../src/locales/es/es.json', import.meta.url), 'utf8')).translation;
const source = await readFile(new URL('../src/sections/About.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS },
}).outputText;
const exports = {};
const require = createRequire(import.meta.url);
runInNewContext(compiled, {
  exports,
  require: (name) => {
    if (name === 'react-i18next') return {
      useTranslation: () => ({
        t: (key) => key.split('.').reduce((value, part) => value[part], es),
      }),
    };
    if (name.endsWith('.scss')) return { default: {} };
    if (name.endsWith('.webp')) return { default: name };
    return require(name);
  },
});
const rendered = renderToStaticMarkup(createElement(exports.About));
const escape = (text) => renderToStaticMarkup(createElement('span', null, text)).slice(6, -7);
const items = [...rendered.matchAll(/<li[^>]*>(.*?)<\/li>/gs)].map((match) => match[1]);
assert.deepEqual(items, training.map(escape), 'Nine exact specialties must render as list items');
assert.match(rendered, /<h3[^>]*>Formación y especialidades<\/h3>/);
assert.equal((rendered.match(/<ul[ >]/g) || []).length, 1);
const prose = [...rendered.matchAll(/<p[^>]*>(.*?)<\/p>/gs)].map((match) => match[1]);
assert.deepEqual(prose, [...intro, ...closing].map(escape), 'All surrounding prose stays unchanged');
const orderedCopy = [...rendered.matchAll(/<(p|li)[^>]*>(.*?)<\/\1>/gs)].map((match) => match[2]);
assert.deepEqual(orderedCopy, [...intro, ...training, ...closing].map(escape));
assert.equal((rendered.match(/<img /g) || []).length, 2);
for (const path of ['../assets/about.webp', '../assets/about2.webp']) assert.ok(rendered.includes(path));
assert.ok(!rendered.includes('✅'));
console.log('PASS: actual About renderer preserves all original ordered prose, nine exact list items and both images');
