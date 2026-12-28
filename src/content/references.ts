import type { Lang } from '../seo/site';

/** Own page of the references. The projects themselves are in i18n/locales (projects), the case studies in caseStudies.ts. */
export const REFERENCES: Record<Lang, { path: string; title: string; description: string; cases: string; newTab: string }> = {
  de: {
    path: '/referenzen',
    title: 'Referenzen: Websites, Plattformen und KI-Projekte | Westagentur',
    description:
      'Projekte, die wir umgesetzt haben: Websites, Plattformen und eine Web-App mit KI. Dazu zwei Fallstudien, von der automatisierten Disposition bis zur Plattform für Flyerverteilung.',
    cases: 'Fallstudien',
    newTab: 'öffnet in neuem Tab',
  },
  en: {
    path: '/en/references',
    title: 'References: Websites, Platforms and AI Projects | Westagentur',
    description:
      'Projects we have realized: websites, platforms and a web app with AI. Plus two case studies, from automated dispatch to a platform for leaflet distribution.',
    cases: 'Case studies',
    newTab: 'opens in a new tab',
  },
};
