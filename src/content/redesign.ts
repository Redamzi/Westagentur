import type { Lang } from '../seo/site';

type Item = { title: string; desc: string };

export interface RedesignText {
  path: string;
  navLabel: string;
  title: string;
  description: string;
  /** Headline as a shop sign: the first part is on the weathered side, the second on the painted one. */
  h1: [string, string];
  alt: string;
  intro: string;
  cta: string;
  ctaNote: string;
  systemsTitle: string;
  systems: Item[];
  changesTitle: string;
  changesNote: string;
  before: string;
  after: string;
  changes: Item[];
  keepTitle: string;
  keep: { title: string; items: Item[] }[];
  stepsTitle: string;
  steps: Item[];
  check: { text: string; label: string; href: string };
  faqTitle: string;
  faq: { q: string; a: string }[];
}

/** Page for businesses that already have a website and want it redesigned. */
export const REDESIGN: Record<Lang, RedesignText> = {
  de: {
    path: '/website-redesign',
    navLabel: 'Redesign',
    title: 'Website-Redesign: WordPress, Shopify, eigener Code | Westagentur',
    description:
      'Wir gestalten Ihre alte Website neu, egal ob WordPress, Shopify, Baukasten oder eigener Code. Aufbau, Design und Technik aus einer Hand. Jetzt kostenloses Erstgespräch vereinbaren.',
    h1: ['Alte Website,', 'neu gestaltet'],
    alt: 'Ladenfront, links verwittert mit abblätternder Farbe, rechts frisch in Türkis gestrichen',
    intro: 'Website-Redesign für WordPress, Shopify und eigenen Code. Sie behalten, was gut ist. Den Rest machen wir neu.',
    cta: 'Termin vereinbaren',
    ctaNote: '30 Minuten per Telefon, kostenlos',
    systemsTitle: 'Egal, womit Ihre Seite gebaut ist',
    systems: [
      { title: 'WordPress', desc: 'Neues Design statt altem Theme, aufgeräumte Plugins. Auf Wunsch mit Shop über WooCommerce.' },
      { title: 'Shopify', desc: 'Startseite, Kategorien und Produktseiten neu gestaltet. Ihre Produkte bleiben im Shop.' },
      { title: 'Baukasten', desc: 'Wenn der Baukasten zu eng wird, bauen wir Ihre Seite als eigene Website neu auf.' },
      { title: 'Eigener Code', desc: 'Auch ältere, selbst programmierte Seiten modernisieren wir oder entwickeln sie neu.' },
    ],
    changesTitle: 'Was Ihre Besucher sofort merken',
    changesNote: 'Nachgestelltes Beispiel, kein Kundenprojekt.',
    before: 'Vorher',
    after: 'Nachher',
    changes: [
      { title: 'Sie finden sich zurecht', desc: 'Aus vielen Menüpunkten werden wenige, klar benannte Wege.' },
      { title: 'Sie lesen ohne zu zoomen', desc: 'Die Seite passt sich dem Bildschirm an, auch auf dem Handy.' },
      { title: 'Sie melden sich direkt', desc: 'Statt lange nach der Kontaktseite zu suchen, wählen sie gleich einen Termin.' },
    ],
    keepTitle: 'Nicht alles Alte muss weg',
    keep: [
      {
        title: 'Das bleibt',
        items: [
          { title: 'Domain und Hosting', desc: 'Sie behalten Ihre Adresse und auf Wunsch auch Ihren Anbieter.' },
          { title: 'Gute Texte und Bilder', desc: 'Was noch stimmt, übernehmen wir.' },
          { title: 'Bekannte Unterseiten', desc: 'Ändert sich eine Adresse, leiten wir die alte weiter.' },
        ],
      },
      {
        title: 'Das wird neu',
        items: [
          { title: 'Aufbau und Design', desc: 'Zugeschnitten auf Ihre Marke, Ihre Zielgruppe und Ihr Angebot.' },
          { title: 'Technik', desc: 'Schlanker Code und optimierte Bilder für kurze Ladezeiten.' },
          { title: 'Struktur für Google', desc: 'Saubere Überschriften, Meta-Daten, strukturierte Daten und Sitemap.' },
        ],
      },
    ],
    stepsTitle: 'Vom Termin zur neuen Website',
    steps: [
      { title: 'Erstgespräch', desc: 'Wir sehen uns Ihre Seite an und klären, was Sie stört und was sie leisten soll.' },
      { title: 'Entwurf', desc: 'Aufbau und Design stimmen wir mit Ihnen ab, bevor wir bauen.' },
      { title: 'Umsetzung', desc: 'Wir bauen die neue Seite. Ihre alte bleibt so lange online.' },
      { title: 'Livegang', desc: 'Wir laden die neue Seite auf Ihr Hosting hoch. Auf Wunsch betreuen wir sie weiter.' },
    ],
    check: { text: 'Sie wollen erst wissen, wie Ihre Seite heute dasteht?', label: 'Kostenlos prüfen lassen', href: 'https://app.westagentur.de/llms-check' },
    faqTitle: 'Häufige Fragen zum Redesign',
    faq: [
      { q: 'Was kostet ein Website-Redesign?', a: 'Eine neue kompakte Website kostet im Starter-Paket 499 €, mehrseitige Websites beginnen im Pro-Paket bei 1.329 €, jeweils einmalig zzgl. MwSt. Was Ihre bestehende Seite braucht, klären wir im kostenlosen Erstgespräch. Danach erhalten Sie ein konkretes Angebot.' },
      { q: 'Wie lange dauert ein Redesign?', a: 'In der Regel 4–8 Wochen, abhängig vom Umfang und davon, wie schnell Inhalte vorliegen.' },
      { q: 'Kann ich bei WordPress oder Shopify bleiben?', a: 'Ja. Wir gestalten Ihre Seite im vorhandenen System neu oder bauen sie neu auf, wenn das besser zu Ihrem Vorhaben passt. Das besprechen wir im Erstgespräch.' },
      { q: 'Verliere ich durch das Redesign meine Plätze bei Google?', a: 'Schwankungen nach einem Umbau lassen sich nicht ausschließen. Wir halten das Risiko klein: Wichtige Inhalte und Adressen bleiben erhalten. Ändert sich doch eine Adresse, leiten wir die alte weiter.' },
      { q: 'Kann ich mein Hosting behalten?', a: 'Ja. Wir laden die neue Seite auf Ihr vorhandenes Hosting hoch, ein Umzug ist nicht nötig. Shopify-Shops bleiben bei Shopify. Nur wenn Sie einen Baukasten verlassen, braucht die neue Seite ein eigenes Hosting. Auf Wunsch übernehmen wir das.' },
      { q: 'Was brauchen Sie von mir?', a: 'Für das Erstgespräch reicht die Adresse Ihrer Website. Zugänge und neue Inhalte brauchen wir erst, wenn wir gemeinsam starten.' },
    ],
  },
  en: {
    path: '/en/website-redesign',
    navLabel: 'Redesign',
    title: 'Website Redesign: WordPress, Shopify, Custom Code | Westagentur',
    description:
      'We redesign your old website, whether it runs on WordPress, Shopify, a site builder or custom code. Structure, design and technology from one team. Book a free first call.',
    h1: ['Old website,', 'made new'],
    alt: 'Shopfront, weathered with peeling paint on the left, freshly painted turquoise on the right',
    intro: 'Website redesign for WordPress, Shopify and custom code. You keep what works. We renew the rest.',
    cta: 'Book a call',
    ctaNote: '30 minutes by phone, free of charge',
    systemsTitle: 'Whatever your site is built with',
    systems: [
      { title: 'WordPress', desc: 'A new design instead of an old theme, with tidied-up plugins. With a WooCommerce shop if you like.' },
      { title: 'Shopify', desc: 'Home page, categories and product pages redesigned. Your products stay in the shop.' },
      { title: 'Site builder', desc: 'When the builder gets too tight, we rebuild your site as a website of its own.' },
      { title: 'Custom code', desc: 'We also modernize older, self-programmed sites or develop them from scratch.' },
    ],
    changesTitle: 'What your visitors notice right away',
    changesNote: 'Recreated example, not a client project.',
    before: 'Before',
    after: 'After',
    changes: [
      { title: 'They find their way', desc: 'Many menu items become a few clearly named paths.' },
      { title: 'They read without zooming', desc: 'The page adapts to the screen, on phones too.' },
      { title: 'They get in touch directly', desc: 'Instead of searching for the contact page, they pick an appointment.' },
    ],
    keepTitle: 'Not everything old has to go',
    keep: [
      {
        title: 'This stays',
        items: [
          { title: 'Domain and hosting', desc: 'You keep your address and, if you like, your provider too.' },
          { title: 'Good texts and pictures', desc: 'We take over whatever is still right.' },
          { title: 'Known subpages', desc: 'If an address changes, we redirect the old one.' },
        ],
      },
      {
        title: 'This is new',
        items: [
          { title: 'Structure and design', desc: 'Tailored to your brand, your audience and your offer.' },
          { title: 'Technology', desc: 'Lean code and optimized images for short loading times.' },
          { title: 'Structure for Google', desc: 'Clean headings, metadata, structured data and a sitemap.' },
        ],
      },
    ],
    stepsTitle: 'From the first call to the new website',
    steps: [
      { title: 'First call', desc: 'We look at your site and clarify what bothers you and what it should achieve.' },
      { title: 'Draft', desc: 'We agree on structure and design with you before we build.' },
      { title: 'Build', desc: 'We build the new site. Your old one stays online in the meantime.' },
      { title: 'Launch', desc: 'We upload the new site to your hosting. We keep looking after it if you wish.' },
    ],
    check: { text: 'Want to know first how your site is doing today?', label: 'Check it for free (in German)', href: 'https://app.westagentur.de/llms-check' },
    faqTitle: 'Common questions about a redesign',
    faq: [
      { q: 'What does a website redesign cost?', a: 'A new compact website costs €499 in the Starter package, multi-page websites start at €1,329 in the Pro package, each one-off plus VAT. We clarify what your existing site needs in the free first call. You then receive a specific offer.' },
      { q: 'How long does a redesign take?', a: 'Usually 4–8 weeks, depending on the scope and how quickly content is available.' },
      { q: 'Can I stay with WordPress or Shopify?', a: 'Yes. We redesign your site in the existing system, or rebuild it if that suits your plans better. We discuss this in the first call.' },
      { q: 'Will I lose my Google rankings?', a: 'Fluctuations after a rebuild cannot be ruled out. We keep the risk small: important content and addresses are retained. If an address does change, we redirect the old one.' },
      { q: 'Can I keep my hosting?', a: 'Yes. We upload the new site to your existing hosting, no move required. Shopify shops stay with Shopify. Only if you leave a site builder does the new site need hosting of its own. We can take care of that if you wish.' },
      { q: 'What do you need from me?', a: 'The address of your website is enough for the first call. We only need access and new content once we start together.' },
    ],
  },
};
