// Revisión del texto: sin guiones largos ni medios, sin emojis, sin restos de
// la oferta anterior y solo con cifras confirmadas. Necesita `npm run build`.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, process.env.DIST || 'dist');

const visibleText = (html) => html
  .replace(/<script[\s\S]*?<\/script>/g, ' ')
  .replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/&#39;/g, "'")
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ');

// Atributos que se leen o se oyen (alt, aria-label, title, placeholder, content de metas).
const attrText = (html) => [...html.matchAll(/\s(?:alt|aria-label|title|placeholder)="([^"]*)"/g)].map((m) => m[1]).join(' ')
  + ' ' + [...html.matchAll(/<meta (?:name|property)="(?:description|og:title|og:description|twitter:title|twitter:description)" content="([^"]*)"/g)].map((m) => m[1]).join(' ');

async function pages() {
  const files = (await readdir(dist)).filter((f) => f.endsWith('.html'));
  return Promise.all(files.map(async (f) => ({ file: f, html: await readFile(path.join(dist, f), 'utf8') })));
}

// Palabras de la oferta anterior. "llamada(s)" solo puede aparecer en las
// frases que pidió Aleks: "sin llamadas" (con o sin "y sin compromiso") y la pregunta de la FAQ.
const FORBIDDEN = [/auditor[ií]a/i, /auditar/i, /videollamada/i, /15 minutos/i, /3 cambios/i, /mira si encajas/i];
const allowedCall = (text) => text
  .replace(/sin llamadas(?: y sin compromiso)?/gi, '')
  .replace(/¿Tengo que hacer una llamada\?/g, '');

test('sin guiones largos ni medios, sin emojis', async () => {
  for (const { file, html } of await pages()) {
    const text = visibleText(html) + ' ' + attrText(html);
    assert.ok(!/[–—]/.test(text), `${file}: guion largo o medio`);
    assert.ok(!/\p{Extended_Pictographic}/u.test(text.replace(/[©★]/g, '')), `${file}: emoji`);
  }
});

test('sin restos de la oferta anterior (páginas y código)', async () => {
  for (const { file, html } of await pages()) {
    const text = allowedCall(visibleText(html) + ' ' + attrText(html) + ' ' + html);
    for (const re of FORBIDDEN) assert.ok(!re.test(text), `${file}: ${re}`);
    assert.ok(!/llamada/i.test(text), `${file}: "llamada" fuera de las frases permitidas`);
  }
  // Repositorio entero (salvo dependencias, builds y esta prueba).
  const skip = new Set(['node_modules', 'dist', 'dist-test', '.git', 'test-results']);
  const walk = async (dir) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      if (skip.has(e.name)) continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) await walk(p);
      else if (/\.(m?js|gs|md|html|css|json|txt|example)$/.test(e.name) && e.name !== 'content.test.mjs') {
        const text = allowedCall(await readFile(p, 'utf8'));
        for (const re of FORBIDDEN) assert.ok(!re.test(text), `${path.relative(root, p)}: ${re}`);
        assert.ok(!/llamada/i.test(text), `${path.relative(root, p)}: "llamada" fuera de las frases permitidas`);
      }
    }
  };
  await walk(root);
});

test('el CTA principal dice lo mismo en toda la landing', async () => {
  const html = await readFile(path.join(dist, 'index.html'), 'utf8');
  const ctas = [...html.matchAll(/<a class="btn(?: btn-light)?" href="#formulario"[^>]*>([^<]+)</g)].map((m) => m[1].trim());
  assert.ok(ctas.length >= 8, `solo ${ctas.length} CTA`);
  assert.deepEqual([...new Set(ctas)], ['Quiero mi plan']);
  assert.match(html, /<a class="btn btn-s" href="#formulario">Pedir mi plan<\/a>/);
});

// La oferta es "un plan para tu negocio": "gratis" (o "gratuito") no aparece en
// titulares, botones, metaetiquetas ni textos. Solo podría ir en la respuesta
// de "¿Tiene algún coste?". Se exceptúan los nombres internos de los eventos de
// Meta (content_name), que no se ven y no se cambian para no romper la medición.
test('"gratis" solo en la respuesta sobre el coste', async () => {
  const META_NAMES = /content_name: '(?:Formulario estrategia gratis|Estrategia gratis)'/g;
  for (const { file, html } of await pages()) {
    const faq = html.match(/¿Tiene algún coste\?[\s\S]*?<\/p>/)?.[0] || '';
    const rest = html.replace(faq, '').replace(/"acceptedAnswer":\{[^}]*\}/g, '');
    assert.ok(!/gratis|gratuit/i.test(visibleText(rest) + ' ' + attrText(rest) + ' ' + rest.replace(/<script[\s\S]*?<\/script>/g, '')), `${file}: "gratis" fuera de la FAQ del coste`);
  }
  const skip = new Set(['node_modules', 'dist', 'dist-test', '.git', 'test-results', 'salida', 'content.test.mjs', 'package-lock.json']);
  const walk = async (dir) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      if (skip.has(e.name)) continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) await walk(p);
      else if (/\.(m?js|gs|md|html|css|json|example)$/.test(e.name)) {
        const src = (await readFile(p, 'utf8')).replace(META_NAMES, '');
        assert.ok(!/gratis|gratuit/i.test(src), `${path.relative(root, p)}: "gratis" o "gratuito"`);
      }
    }
  };
  await walk(root);
});

// Cifras antiguas del caso Exoneris (las de las capturas anteriores, de octubre
// y principios de noviembre de 2026), buscadas en el texto que se ve y se oye, no en el HTML: ahí </dt><dd>
// separa la cifra de su etiqueta.
const OLD_EXONERIS = [
  /\+\s?600\b/, /\b600\s+seguidores/i, /seguidores[^.]{0,60}\b24\s?(?:h|horas)\b/i, /(?<![\d.,])65[28](?![\d.,])/, /\b106(?:[.,]866|\s?mil)\b/,
  /\b151\s?mil\b/, /\b126\s?mil\b/, /(?<![\d.,])1[.,]058(?![\d.,])/, /(?<![\d.,])1[.,]032(?![\d.,])/, /151[.,]155/, /126[.,]433/, /su primer v[ií]deo/i,
  /\b234\s?mil\b/, /\b171\s?mil\b/, /233[.,]953/, /202[.,]054/, /171[.,]939/, /140[.,]540/, /(?<![\d.,])1[.,]315(?![\d.,])/,
  /(?<![\d.,])932\s+seguidores/, /\+\s?405\s?mil/, /\+\s?342\s?mil/, /(?<![\d.,])2[.,]195(?![\d.,])/, /\+\s?2\.000\s+seguidores/,
  /\b387\s?mil\b/, /\b204\s?mil\b/, /387[.,]459/, /324[.,]357/, /204[.,]158/, /163[.,]901/, /(?<![\d.,])2[.,]005(?![\d.,])/, /(?<![\d.,])1[.,]626(?![\d.,])/,
  /(?<![\d.,])3[.,]544(?![\d.,])/, /\+\s?591\s?mil/, /\+\s?488\s?mil/, /\+\s?3\.500\s+seguidores/,
  /\b438\s?mil\b/, /\b244\s?mil\b/, /438[.,]983/, /362[.,]128/, /244[.,]578/, /196[.,]367/, /(?<![\d.,])2[.,]489(?![\d.,])/, /(?<![\d.,])2[.,]083(?![\d.,])/,
  /(?<![\d.,])4[.,]448(?![\d.,])/, /\+\s?683\s?mil/, /\+\s?558\s?mil/, /\+\s?4\.400\s+seguidores/,
  // Capturas del 4 de noviembre de 2026 (sustituidas por las del 7 de diciembre).
  /\b444\s?mil\b/, /\b249\s?mil\b/, /444[.,]609/, /364[.,]590/, /249[.,]863/, /200[.,]665/, /(?<![\d.,])2[.,]550(?![\d.,])/, /(?<![\d.,])2[.,]149(?![\d.,])/,
  /(?<![\d.,])4[.,]567(?![\d.,])/, /\+\s?694\s?mil/, /\+\s?565\s?mil/, /\+\s?4\.500\s+seguidores/,
];

test('Exoneris con las cifras nuevas y ninguna antigua', async () => {
  const html = await readFile(path.join(dist, 'index.html'), 'utf8');
  const text = visibleText(html) + ' ' + attrText(html);
  for (const re of OLD_EXONERIS) assert.ok(!re.test(text), `cifra antigua: ${re}`);
  for (const old of ['2 vídeos: +10.000 seguidores nuevos', '11,3 mil', '31 publicaciones', '30 cuentas']) assert.ok(!text.includes(old), `texto antiguo: ${old}`);
  // Trabaja solo: nada de "nosotros" fuera de las reseñas de los clientes.
  const own = visibleText(html.replace(/<blockquote[\s\S]*?<\/blockquote>/g, ''));
  assert.ok(!/\b(nosotros|nuestr[oa]s?|hacemos|trabajamos|ayudamos|creamos|gestionamos)\b/i.test(own), `primera persona del plural: ${own.match(/.{0,40}\b(nosotros|nuestr[oa]s?|hacemos|trabajamos|ayudamos|creamos|gestionamos)\b.{0,40}/i)?.[0]}`);
  for (const now of ['De 0 a casi 12.000 seguidores en su primer mes', '+1,2 M', '+978 mil', '12,2 mil seguidores', '32 publicaciones', '+40 negocios', 'Más de 40 negocios confían en mí', '752 mil', '498 mil', '752.719', '586.084', '5.076 seguidores nuevos', '498.694', '392.396', '5.411 seguidores nuevos']) {
    assert.ok(text.includes(now), `falta: ${now}`);
  }
  // Y en ningún archivo del repositorio (salvo dependencias, builds, la salida
  // de las historias y esta prueba; el aviso de las 24 h sí puede aparecer en el código).
  const skip = new Set(['node_modules', 'dist', 'dist-test', '.git', 'test-results', 'salida', 'package-lock.json', 'content.test.mjs']);
  const walk = async (dir) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      if (skip.has(e.name)) continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) await walk(p);
      else if (/\.(m?js|gs|md|html|css|json|example)$/.test(e.name)) {
        const src = await readFile(p, 'utf8');
        for (const re of OLD_EXONERIS.filter((_, i) => i !== 2)) assert.ok(!re.test(src), `${path.relative(root, p)}: ${re}`);
      }
    }
  };
  await walk(root);
});

test('solo cifras confirmadas en la landing', async () => {
  const html = await readFile(path.join(dist, 'index.html'), 'utf8');
  // Los prefijos telefónicos del selector no son cifras de resultados.
  // Ni el ejemplo del campo de teléfono (600 000 000), para que no tape un "+600".
  const page = html.replace(/ placeholder="600 000 000"/g, '');
  const body = page.replace(/<head>[\s\S]*?<\/head>/, '').replace(/<select[\s\S]*?<\/select>/g, '');
  const text = visibleText(body) + ' ' + attrText(page);
  const numbers = new Set((text.match(/(?<![\p{L}\d])[+<]?\d[\d.,]*\d(?:\s?(?:millones|mil|M)\b)?|(?<![\p{L}\d])[+<]?\d(?:\s?(?:millones|mil|M)\b)?/gu) || []).map((n) => n.trim()));
  const allowed = [
    // Agencia y casos (sección 3 del encargo y web aasmarketing.com)
    '+20 M', '20 millones', '+30', '+500', '+4.000', '+11.000', '1,1 M', '5,0', '+5.000', '2,5 millones', '+2,5 M', '<3', '3', '2', '24',
    // Exoneris (capturas del 7 de diciembre de 2026)
    '+1,2 M', '+978 mil', '978 mil', '12.000', '12,2 mil', '32', '752 mil', '498 mil', '752.719', '586.084', '5.076',
    '498.694', '392.396', '5.411', '52,9 mil', '47,5 mil', '43,4 mil', '20.000', '15', '16',
    // Capturas de reels (alt del origen)
    '1,1 M', '1,1 millones', '551 mil', '+406 mil', '406 mil', '359 mil', '306,9 mil', '174 mil', '153,8 mil', '111 mil', '105 mil',
    '88,8 mil', '85,9 mil', '53,8 mil', '38,3 mil', '37,4 mil', '32 mil', '22,1 mil', '20,8 mil',
    // Capturas de perfiles y casos (alt del origen)
    '59,1 mil', '19 mil', '8.975', '7.772', '5.784', '4.878', '4.784', '3.878', '3.159', '2.616', '1.777', '1.768', '1.377', '1.368',
    '1.267', '1.057', '1.046', '863', '790', '732', '716', '583', '543', '148', '128', '3.541', '74,2 mil',
    '3.000', '5.000', '30', '10',
    // Testimonios en vídeo y VytalGroup (diciembre de 2026)
    '+40', '40', '~30', '900', '3 millones', '+3 millones', '450', '45.000', '+45.000', '45',
    // El "18" del nombre de usuario de una reseña de Google (teeo_18)
    '18',
    // Publicaciones del perfil de Javier Núñez (alt de su captura)
    '11',
    // "al menos 300 seguidores", de la reseña de Ana Alguera, y los tramos de inversión (300, 600 y 1.500 €)
    '300', '600', '1.500',
    // Textos: pasos, plazos, formulario, contacto y legal
    '1', '4', '5', '1/5', '100', '10/10', '100%', '2026', '695', '850', '590', '+34', '34', '0', '1.0', '6',
  ];
  const unknown = [...numbers].filter((n) => !allowed.includes(n.trim()) && !allowed.includes(n.replace(/^[+<]/, '').trim()));
  const where = unknown.map((n) => `${n} → «${text.slice(Math.max(0, text.indexOf(n) - 40), text.indexOf(n) + 40)}»`);
  assert.deepEqual(unknown, [], `cifras sin confirmar:\n${where.join('\n')}`);
});
