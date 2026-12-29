import de from '../i18n/locales/de.json';
import en from '../i18n/locales/en.json';
import { SERVICES, SERVICE_KEYS, SERVICE_UI, type ServiceKey } from '../content/services';
import type { LegalKey } from '../content/legal';

// Titles only – the legal texts themselves are loaded with the legal page.
const LEGAL_TITLES: Record<LegalKey, string> = { imprint: 'Impressum', privacy: 'Datenschutzerklärung', tos: 'Allgemeine Geschäftsbedingungen' };
import { BOOKING_PATHS, BOOKING_TEXT } from '../content/booking';
import { CASE_STUDIES_BY_LANG } from '../content/caseStudies';
import { REFERENCES } from '../content/references';
import { REDESIGN } from '../content/redesign';
import { HOME } from '../content/home';
import { GUIDES_BY_LANG, GUIDE_INDEX_BY_LANG, GUIDE_UI_BY_LANG } from '../content/guides.en';
import { CONTACT, HOME_PATH, OG_IMAGE, SITE_NAME, SITE_URL, SOCIAL, normalizePath, type Lang } from './site';

export type PageKind = 'home' | 'service' | 'legal' | 'booking' | 'manage' | 'admin' | 'assistant' | 'case' | 'references' | 'redesign' | 'guide' | 'notfound';

export interface PageDef {
  path: string;
  lang: Lang;
  kind: PageKind;
  title: string;
  description: string;
  serviceKey?: ServiceKey;
  legalKey?: LegalKey;
  caseSlug?: string;
  /** Guide article; the guide overview page has kind 'guide' without a slug. */
  guideSlug?: string;
  /** Paths of this page in all available languages (for hreflang). */
  alternates?: Partial<Record<Lang, string>>;
  noindex?: boolean;
  jsonLd: object[];
}

const ORG_ID = `${SITE_URL}/#organization`;
const abs = (path: string) => SITE_URL + (path === '/' ? '/' : path);

const organization = {
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: SITE_NAME,
  url: SITE_URL + '/',
  logo: `${SITE_URL}/logo.png`,
  image: OG_IMAGE,
  priceRange: '€€',
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT.street,
    postalCode: CONTACT.postalCode,
    addressLocality: CONTACT.city,
    addressCountry: CONTACT.country,
  },
  areaServed: { '@type': 'Country', name: 'Deutschland' },
  sameAs: SOCIAL.map((s) => s.href),
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL + '/',
  name: SITE_NAME,
  inLanguage: ['de', 'en'],
  publisher: { '@id': ORG_ID },
};

const faqPage = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});

const breadcrumb = (lang: Lang, name: string, path: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: SERVICE_UI[lang].home, item: abs(HOME_PATH[lang]) },
    { '@type': 'ListItem', position: 2, name, item: abs(path) },
  ],
});

const LANGS: Lang[] = ['de', 'en'];

const breadcrumbTrail = (lang: Lang, items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: SERVICE_UI[lang].home, path: HOME_PATH[lang] }, ...items].map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: abs(item.path),
  })),
});

const guideIndexPage = (lang: Lang): PageDef => {
  const index = GUIDE_INDEX_BY_LANG[lang];
  return {
    path: index.path,
    lang,
    kind: 'guide',
    title: index.title,
    description: index.description,
    alternates: { de: GUIDE_INDEX_BY_LANG.de.path, en: GUIDE_INDEX_BY_LANG.en.path },
    jsonLd: [
      organization,
      {
        '@type': 'CollectionPage',
        name: index.headline,
        description: index.description,
        url: abs(index.path),
        inLanguage: lang,
        hasPart: GUIDES_BY_LANG[lang].map((g) => ({ '@type': 'Article', headline: g.headline, url: abs(g.path) })),
      },
      breadcrumbTrail(lang, [{ name: GUIDE_UI_BY_LANG[lang].label, path: index.path }]),
    ],
  };
};

const guidePages = (lang: Lang): PageDef[] =>
  GUIDES_BY_LANG[lang].map((g, i) => ({
    path: g.path,
    lang,
    kind: 'guide',
    guideSlug: g.slug,
    title: g.title,
    description: g.description,
    alternates: { de: GUIDES_BY_LANG.de[i].path, en: GUIDES_BY_LANG.en[i].path },
    jsonLd: [
      organization,
      {
        '@type': 'Article',
        headline: g.headline,
        description: g.description,
        url: abs(g.path),
        mainEntityOfPage: abs(g.path),
        inLanguage: lang,
        datePublished: g.published,
        dateModified: g.updated,
        image: OG_IMAGE,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        about: g.topic,
      },
      breadcrumbTrail(lang, [
        { name: GUIDE_UI_BY_LANG[lang].label, path: GUIDE_INDEX_BY_LANG[lang].path },
        { name: g.topic, path: g.path },
      ]),
      faqPage(g.faq),
    ],
  }));

const referencesPage = (lang: Lang): PageDef => {
  const r = REFERENCES[lang];
  const { nav, projects } = lang === 'de' ? de : en;
  return {
    path: r.path,
    lang,
    kind: 'references',
    title: r.title,
    description: r.description,
    alternates: { de: REFERENCES.de.path, en: REFERENCES.en.path },
    jsonLd: [
      organization,
      {
        '@type': 'CollectionPage',
        name: projects.title,
        description: r.description,
        url: abs(r.path),
        inLanguage: lang,
        hasPart: CASE_STUDIES_BY_LANG[lang].map((c) => ({ '@type': 'Article', headline: c.title.replace(/ \| Westagentur$/, ''), url: abs(c.path) })),
      },
      breadcrumb(lang, nav.referenzen, r.path),
    ],
  };
};

const redesignPage = (lang: Lang): PageDef => {
  const r = REDESIGN[lang];
  return {
    path: r.path,
    lang,
    kind: 'redesign',
    // Preselects "web design" in the contact form.
    serviceKey: 'webdesign',
    title: r.title,
    description: r.description,
    alternates: { de: REDESIGN.de.path, en: REDESIGN.en.path },
    jsonLd: [
      organization,
      {
        '@type': 'Service',
        name: 'Website-Redesign',
        serviceType: 'Website redesign',
        description: r.description,
        url: abs(r.path),
        image: `${SITE_URL}/redesign/laden.webp`,
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'Deutschland' },
      },
      breadcrumb(lang, r.navLabel, r.path),
      faqPage(r.faq),
    ],
  };
};

const casePages = (lang: Lang): PageDef[] =>
  CASE_STUDIES_BY_LANG[lang].map((c, i) => ({
    path: c.path,
    lang,
    kind: 'case',
    caseSlug: c.slug,
    title: c.title,
    description: c.description,
    alternates: { de: CASE_STUDIES_BY_LANG.de[i].path, en: CASE_STUDIES_BY_LANG.en[i].path },
    jsonLd: [
      organization,
      {
        '@type': 'Article',
        headline: c.title.replace(/ \| Westagentur$/, ''),
        description: c.description,
        url: abs(c.path),
        inLanguage: lang,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        about: c.tags,
      },
      breadcrumb(lang, c.client, c.path),
    ],
  }));

const HOME_TITLE: Record<Lang, string> = {
  de: 'Webdesign & KI-Automatisierung für den Mittelstand | Westagentur',
  en: 'Web Design & AI Automation for SMEs | Westagentur',
};

/** Every service with its page and its prices in euros (credit prices are converted: 100 credits = 1 €). */
const serviceCatalog = (lang: Lang) => ({
  '@type': 'OfferCatalog',
  name: (lang === 'de' ? de : en).services.title,
  itemListElement: SERVICE_KEYS.map((key) => {
    const s = SERVICES[lang][key];
    // The first packages carry the entry price; optional extras stay on the page of the service.
    const main = s.packages!.slice(0, key === 'visibility' ? 1 : 3);
    return {
      '@type': 'Service',
      name: s.navLabel,
      description: s.description,
      url: abs(s.path),
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'Deutschland' },
      offers: main.map((p) => {
        const exact = !/^(ab|from) /.test(p.price);
        return {
          '@type': 'Offer',
          name: p.name,
          priceSpecification: {
            '@type': p.monthly ? 'UnitPriceSpecification' : 'PriceSpecification',
            [exact ? 'price' : 'minPrice']: p.minPrice,
            priceCurrency: 'EUR',
            valueAddedTaxIncluded: false,
            ...(p.monthly && { unitCode: 'MON' }),
          },
        };
      }),
    };
  }),
});

const homePage = (lang: Lang): PageDef => {
  const { description, intro } = HOME[lang];
  const title = HOME_TITLE[lang];
  const url = abs(HOME_PATH[lang]);
  return {
    path: HOME_PATH[lang],
    lang,
    kind: 'home',
    title,
    description,
    alternates: HOME_PATH,
    jsonLd: [
      { ...organization, description: intro, knowsAbout: SERVICE_KEYS.map((key) => SERVICES[lang][key].navLabel), hasOfferCatalog: serviceCatalog(lang) },
      website,
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: lang, isPartOf: { '@id': website['@id'] }, about: { '@id': ORG_ID } },
      faqPage((lang === 'de' ? de : en).faq.items),
    ],
  };
};

const servicePage = (lang: Lang, key: ServiceKey): PageDef => {
  const s = SERVICES[lang][key];
  return {
    path: s.path,
    lang,
    kind: 'service',
    serviceKey: key,
    title: s.title,
    description: s.description,
    alternates: { de: SERVICES.de[key].path, en: SERVICES.en[key].path },
    jsonLd: [
      organization,
      {
        '@type': 'Service',
        name: s.h1,
        description: s.description,
        url: abs(s.path),
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'Deutschland' },
        ...(s.packages && {
          offers: s.packages.map((p) => ({
            '@type': 'Offer',
            name: p.name,
            description: p.desc,
            priceSpecification: p.monthly
              ? { '@type': 'UnitPriceSpecification', minPrice: p.minPrice, priceCurrency: 'EUR', unitCode: 'MON' }
              : { '@type': 'PriceSpecification', minPrice: p.minPrice, priceCurrency: 'EUR' },
          })),
        }),
      },
      breadcrumb(lang, s.navLabel, s.path),
      faqPage(s.faq),
    ],
  };
};

const LEGAL_PATHS: Record<LegalKey, string> = { imprint: '/impressum', privacy: '/datenschutz', tos: '/agb' };

const legalPage = (key: LegalKey): PageDef => ({
  path: LEGAL_PATHS[key],
  lang: 'de',
  kind: 'legal',
  legalKey: key,
  title: `${LEGAL_TITLES[key]} | Westagentur`,
  description: `${LEGAL_TITLES[key]} der Westagentur – Webdesign & KI-Automatisierung für den Mittelstand.`,
  jsonLd: [organization, breadcrumb('de', LEGAL_TITLES[key], LEGAL_PATHS[key])],
});

const bookingPage = (lang: Lang): PageDef => ({
  path: BOOKING_PATHS[lang].book,
  lang,
  kind: 'booking',
  title: BOOKING_TEXT[lang].title,
  description: BOOKING_TEXT[lang].description,
  alternates: { de: BOOKING_PATHS.de.book, en: BOOKING_PATHS.en.book },
  jsonLd: [organization, breadcrumb(lang, BOOKING_TEXT[lang].navLabel, BOOKING_PATHS[lang].book)],
});

const managePage = (lang: Lang): PageDef => ({
  path: BOOKING_PATHS[lang].manage,
  lang,
  kind: 'manage',
  title: `${BOOKING_TEXT[lang].manageTitle} | Westagentur`,
  description: BOOKING_TEXT[lang].manageDescription,
  alternates: { de: BOOKING_PATHS.de.manage, en: BOOKING_PATHS.en.manage },
  noindex: true,
  jsonLd: [],
});

export const PAGES: PageDef[] = [
  homePage('de'),
  homePage('en'),
  ...SERVICE_KEYS.flatMap((key) => [servicePage('de', key), servicePage('en', key)]),
  ...LANGS.map(redesignPage),
  ...LANGS.map(referencesPage),
  ...LANGS.flatMap(casePages),
  ...LANGS.flatMap((lang) => [guideIndexPage(lang), ...guidePages(lang)]),
  bookingPage('de'),
  bookingPage('en'),
  managePage('de'),
  managePage('en'),
  ...(Object.keys(LEGAL_PATHS) as LegalKey[]).map(legalPage),
  {
    path: '/assistent',
    lang: 'de',
    kind: 'assistant',
    title: 'KI-Assistent | Westagentur',
    description: '',
    noindex: true,
    jsonLd: [],
  },
  {
    path: '/admin',
    lang: 'de',
    kind: 'admin',
    title: 'Admin | Westagentur',
    description: '',
    noindex: true,
    jsonLd: [],
  },
];

export const legalPath = (key: LegalKey) => LEGAL_PATHS[key];

export const notFoundPage = (path: string, lang: Lang): PageDef => ({
  path,
  lang,
  kind: 'notfound',
  title: lang === 'de' ? 'Seite nicht gefunden | Westagentur' : 'Page not found | Westagentur',
  description: '',
  noindex: true,
  jsonLd: [],
});

export const findPage = (pathname: string): PageDef | undefined => {
  const path = normalizePath(pathname);
  return PAGES.find((p) => p.path === path);
};
