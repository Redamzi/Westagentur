// Renders every page to static HTML after `vite build` and writes sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE_URL = 'https://westagentur.de';

const { render, PAGES, loadAllPages } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);
await loadAllPages();
// Preload the fonts of the first screen, so the text does not jump when they arrive (layout shift).
const PRELOAD_FONTS = ['space-grotesk-latin-700-normal', 'space-grotesk-latin-500-normal', 'space-grotesk-latin-400-normal', 'inter-latin-400-normal', 'inter-latin-500-normal'];
const assets = fs.readdirSync(path.join(dist, 'assets'));
const fontPreloads = PRELOAD_FONTS.map((name) => assets.find((f) => f.startsWith(`${name}-`) && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n    ');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8').replace('</head>', `  ${fontPreloads}\n  </head>`);

// Display fonts of the pages with their own look (src/visibility.css, src/blog.css).
const LOOK_FONTS = { visibility: 'archivo-condensed-', blog: 'besley-', telephony: 'rubik-', automation: 'barlow-', references: 'public-sans-', webdesign: 'krona-one-', redesign: 'gabarito-', direktverteilung: 'overpass-', 'mani-werbedienste': 'chivo-', booking: 'unbounded-', guide: 'literata-', home: 'west-display-' };
const lookFont = (html) => {
  const prefix = LOOK_FONTS[html.match(/data-look="([\w-]+)"/)?.[1]];
  return prefix && assets.find((f) => f.startsWith(prefix) && f.endsWith('.woff2'));
};

const write = (url, file) => {
  const { html, head, lang } = render(url);
  const font = lookFont(html);
  const out = template
    .replace('<html lang="de">', `<html lang="${lang}">`)
    .replace('<!--seo-head-->', head)
    .replace('<!--app-html-->', html)
    .replace('</head>', font
      ? `  <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>\n  </head>`
      : '</head>');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  console.log(`prerendered ${url} -> ${path.relative(root, file)}`);
};

for (const page of PAGES) {
  const file = page.path === '/' ? path.join(dist, 'index.html') : path.join(dist, page.path.slice(1), 'index.html');
  write(page.path, file);
}
write('/404', path.join(dist, '404.html'));

const abs = (p) => SITE_URL + (p === '/' ? '/' : p);
const today = new Date().toISOString().slice(0, 10);
const urls = PAGES.filter((p) => !p.noindex).map((p) => {
  const alternates = Object.entries(p.alternates ?? {})
    .map(([lang, href]) => `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${abs(href)}"/>`)
    .join('');
  return `  <url>\n    <loc>${abs(p.path)}</loc>\n    <lastmod>${today}</lastmod>${alternates}\n  </url>`;
});
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
);
console.log(`sitemap.xml with ${urls.length} URLs`);

// llms.txt: compact overview for AI search engines (https://llmstxt.org). No email or phone on purpose.
const indexed = PAGES.filter((p) => !p.noindex && p.kind !== 'notfound');
const list = (filter) =>
  indexed
    .filter(filter)
    .map((p) => `- [${p.title.replace(/ \| Westagentur$/, '')}](${abs(p.path)}): ${p.description}`)
    .join('\n');
const llms = `# Westagentur

> Westagentur entwickelt bundesweit Websites, KI-Automatisierungen und KI-Telefonassistenten für kleine und mittlere Unternehmen in Deutschland. Inhaber: Argjend Krasniqi. Alle Lösungen werden selbst entwickelt, ohne Baukasten.

## Leistungen und Preise

- Webdesign Starter: 499 € einmalig zzgl. MwSt. (professioneller Onepager oder kompakte Website)
- Webdesign Pro: ab 1.329 € einmalig zzgl. MwSt. (mehrseitige Website mit individuellem Design, SEO-Struktur und Anbindung von Formularen oder Automatisierungen)
- Website-Redesign: bestehende Websites auf WordPress, Shopify, Baukasten oder eigenem Code werden neu gestaltet oder neu aufgebaut; Umfang und Preis nach kostenlosem Erstgespräch
- KI-Automatisierung: Aufbau ab 1.890 € einmalig, Betrieb ab 95 € im Monat; konkretes Angebot nach kostenlosem Prozess-Check
- KI-Telefonie: KI-Assistent, der Anrufe annimmt, Fragen beantwortet und Termine bucht; Einrichtung ab 1.890 € einmalig, Betrieb ab 65 € im Monat inklusive 100 Gesprächsminuten, jede weitere Minute 0,285 €, eigene Rufnummer 8,55 € im Monat (Rufumleitung von der bestehenden Nummer ohne Aufpreis); auf der eigenen Website auch ohne Abo nach Verbrauch: Chat 30 Credits je Gespräch, Anruf 39 Credits je angefangene Minute
- Google & KI-Sichtbarkeit: misst Google-Plätze und ob ChatGPT, Gemini, Claude und Perplexity einen Betrieb nennen; Gratis-Analyse 0 €, danach ohne Abo 50 Credits je Suchbegriff und 100 Credits je KI-Frage und Lauf
- KI-Blog: Blogbeiträge zu Kundenfragen, online erst nach Freigabe; 150 Credits (1,50 €) je Beitrag, ohne Abo
- Credits: 1 € = 100 Credits, netto zzgl. MwSt.; 500 Credits sind zum Start geschenkt
- Webseiten-Vorlagen für Handwerk und Mittelstand: ${abs('/vorlagen/')}
- Dauer eines Website-Projekts: in der Regel 4–8 Wochen
- Erstgespräch: kostenlos, 30 Minuten per Telefon, online buchbar

## Kontakt

- Anfragen über das Kontaktformular auf ${SITE_URL}/ oder per Online-Terminbuchung: ${abs('/termin')}
- Standort: Hamm, Nordrhein-Westfalen, Deutschland; tätig bundesweit

## Seiten (Deutsch)

${list((p) => p.lang === 'de' && p.kind !== 'legal' && p.kind !== 'guide')}

## Ratgeber

${list((p) => p.lang === 'de' && p.kind === 'guide')}

## Pages (English)

${list((p) => p.lang === 'en' && p.kind !== 'legal')}

## Rechtliches

${list((p) => p.kind === 'legal')}
`;
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);
console.log('llms.txt written');

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
