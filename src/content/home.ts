import type { Lang } from '../seo/site';
import { SERVICES, TELEPHONY_EXTRAS, type ServiceKey } from './services';

/** The services in the order in which a customer meets them: being found first, handling the enquiry last. */
export const JOURNEY: ServiceKey[] = ['visibility', 'blog', 'webdesign', 'telephony', 'automation'];

/** Service texts in i18n/locales (services.items) by position; the AI blog uses its own intro. */
export const SERVICE_ITEM: Partial<Record<ServiceKey, number>> = { webdesign: 0, telephony: 1, automation: 2, visibility: 4 };

export interface PriceRow {
  service: ServiceKey;
  name: string;
  once: string;
  running: string;
  desc: string;
  action: 'order' | 'booking' | { label: string; href: string }[];
}

/** Main prices; amounts come from services.ts, so they are kept in one place. */
export const priceRows = (lang: Lang): PriceRow[] => {
  const s = SERVICES[lang];
  const [starter, pro] = s.webdesign.packages!;
  const [setup, operation, usage] = s.telephony.packages!;
  const [build, run] = s.automation.packages!;
  const de = lang === 'de';
  return [
    { service: 'webdesign', name: `${s.webdesign.navLabel} ${starter.name}`, once: starter.price, running: '–', desc: starter.desc, action: 'order' },
    { service: 'webdesign', name: `${s.webdesign.navLabel} ${pro.name}`, once: pro.price, running: '–', desc: pro.desc, action: 'booking' },
    {
      service: 'telephony', name: s.telephony.navLabel, once: setup.price, running: operation.price, action: 'booking',
      desc: de
        ? `${TELEPHONY_EXTRAS.includedMinutes} Gesprächsminuten im Monat inklusive, jede weitere ${TELEPHONY_EXTRAS.minute.de}, eigene Rufnummer ${TELEPHONY_EXTRAS.number.de}.`.replace(/ €/g, '\u00A0€')
        : `${TELEPHONY_EXTRAS.includedMinutes} minutes per month included, each further minute ${TELEPHONY_EXTRAS.minute.en}, own phone number ${TELEPHONY_EXTRAS.number.en}.`,
    },
    { service: 'telephony', name: de ? 'KI-Telefonie nach Verbrauch' : 'AI telephony, pay per use', once: '–', running: usage.price, desc: usage.desc, action: usage.actions! },
    { service: 'automation', name: s.automation.navLabel, once: build.price, running: run.price, desc: de ? 'Entwicklung, Anbindung an Ihre Systeme und Tests. Im Betrieb: Hosting, Überwachung und kleinere Anpassungen.' : 'Development, connection to your systems and tests. In operation: hosting, monitoring and minor adjustments.', action: 'booking' },
    {
      service: 'visibility', name: s.visibility.navLabel, once: de ? 'Analyse 0 €' : 'Analysis €0', running: de ? 'nach Verbrauch' : 'pay per use', action: [s.visibility.link!],
      desc: de ? 'Kurzprüfung Ihrer Startseite gratis. Danach ohne Abo: 50 Credits je Suchbegriff, 100 Credits je KI-Frage (1 € = 100 Credits).' : 'Quick check of your home page for free. After that without a subscription: 50 credits per keyword, 100 credits per AI question (€1 = 100 credits).',
    },
    {
      service: 'blog', name: s.blog.navLabel, once: '–', running: de ? '1,50 € je Beitrag' : '€1.50 per post', action: [s.blog.link!],
      desc: de ? '150 Credits je Beitrag, ohne Abo. Online geht nur, was Sie freigeben.' : '150 credits per post, no subscription. Only what you approve goes online.',
    },
  ];
};

export const HOME: Record<Lang, {
  description: string;
  intro: string;
  /** Price line on the colour field of a service. */
  from: Record<ServiceKey, string>;
  open: string;
  net: string;
  also: string;
  storyTitle: string;
  /** What the customer does and what the service does then. */
  story: Record<ServiceKey, [string, string]>;
  prices: { title: string; intro: string; cols: [string, string, string, string]; order: string; booking: string };
  facts: { title: string; rows: [string, string][] };
  phoneAlt: string;
  guides: { title: string; all: string };
}> = {
  de: {
    description:
      'Digitalagentur aus Hamm, bundesweit tätig: Websites ab 499 €, KI-Telefonie und KI-Automatisierung für kleine und mittlere Unternehmen. Erstgespräch kostenlos.',
    intro:
      'Die Westagentur aus Hamm baut Websites, KI-Telefonassistenten und Automatisierungen für kleine und mittlere Unternehmen in ganz Deutschland.',
    from: {
      visibility: 'Analyse 0 €',
      blog: '1,50 € je Beitrag',
      webdesign: 'ab 499 €',
      telephony: 'ab 1.890 €, dann ab 65 € im Monat',
      automation: 'ab 1.890 €, dann ab 95 € im Monat',
    },
    open: 'Mehr erfahren',
    net: 'Alle Preise netto, zzgl. MwSt.',
    also: 'Außerdem bauen und betreuen wir',
    storyTitle: 'Von der Suche bis zum Termin',
    story: {
      visibility: ['Kunden suchen', 'Sie fragen Google und ChatGPT. Wir messen, ob Ihr Betrieb genannt wird.'],
      blog: ['Sie haben Fragen', 'Der KI-Blog beantwortet sie mit Beiträgen auf Ihrer Website.'],
      webdesign: ['Sie sehen sich um', 'Die Website zeigt Ihr Angebot und führt zur Anfrage.'],
      telephony: ['Sie rufen an', 'Der KI-Telefonassistent nimmt ab und vereinbart den Termin, auch abends.'],
      automation: ['Der Termin steht', 'Die Automatisierung trägt alles in Kalender und CRM ein.'],
    },
    prices: {
      title: 'Was es kostet',
      intro: 'Sie können mit einer Leistung anfangen und später erweitern. Vor jedem größeren Projekt bekommen Sie ein konkretes Angebot.',
      cols: ['Leistung', 'Einmalig', 'Laufend', 'Enthalten'],
      order: 'Jetzt bestellen',
      booking: 'Erstgespräch buchen',
    },
    facts: {
      title: 'Auf einen Blick',
      rows: [
        ['Sitz', 'Hamm, Nordrhein-Westfalen'],
        ['Tätig', 'in ganz Deutschland, persönliche Termine bei Bedarf'],
        ['Für wen', 'kleine und mittlere Unternehmen'],
        ['Eigene Produkte', 'Mailscout.app, Direktverteilung.com'],
        ['Dauer einer Website', 'in der Regel 4–8 Wochen'],
        ['Server', 'in Deutschland; die KI-Dienste laufen bei Anbietern in den USA'],
        ['Erstgespräch', '30 Minuten am Telefon, kostenlos'],
      ],
    },
    phoneAlt: 'Handy-Ansicht der Website',
    guides: { title: 'Antworten, bevor Sie fragen', all: 'Alle Beiträge im Ratgeber' },
  },
  en: {
    description:
      'Digital agency from Hamm, working across Germany: websites from €499, AI telephony and AI automation for small and medium-sized businesses. Free consultation.',
    intro:
      'Westagentur from Hamm builds websites, AI phone assistants and automations for small and medium-sized businesses across Germany.',
    from: {
      visibility: 'Analysis €0',
      blog: '€1.50 per post',
      webdesign: 'from €499',
      telephony: 'from €1,890, then from €65 per month',
      automation: 'from €1,890, then from €95 per month',
    },
    open: 'Learn more',
    net: 'All prices net, plus VAT.',
    also: 'We also build and look after',
    storyTitle: 'From the search to the appointment',
    story: {
      visibility: ['Customers search', 'They ask Google and ChatGPT. We measure whether your business is mentioned.'],
      blog: ['They have questions', 'The AI blog answers them with posts on your website.'],
      webdesign: ['They look around', 'The website shows what you offer and leads to an enquiry.'],
      telephony: ['They call', 'The AI phone assistant picks up and books the appointment, even in the evening.'],
      automation: ['The appointment is set', 'The automation enters everything in your calendar and CRM.'],
    },
    prices: {
      title: 'What it costs',
      intro: 'You can start with one service and add more later. Before every larger project you receive a concrete quote.',
      cols: ['Service', 'One-off', 'Running', 'Included'],
      order: 'Order now (in German)',
      booking: 'Book a consultation',
    },
    facts: {
      title: 'At a glance',
      rows: [
        ['Based in', 'Hamm, North Rhine-Westphalia'],
        ['Working', 'across Germany, meetings in person if required'],
        ['For', 'small and medium-sized businesses'],
        ['Own products', 'Mailscout.app, Direktverteilung.com'],
        ['Time for a website', 'usually 4–8 weeks'],
        ['Servers', 'in Germany; the AI services run with providers in the USA'],
        ['Consultation', '30 minutes by phone, free of charge'],
      ],
    },
    phoneAlt: 'Mobile view of the website',
    guides: { title: 'Answers before you ask', all: 'All guides' },
  },
};
