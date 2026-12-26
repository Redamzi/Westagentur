import type { Lang } from '../seo/site';

export interface CaseStudy {
  slug: string;
  path: string;
  client: string;
  title: string;
  /** H1 of the case study page. */
  headline: string;
  description: string;
  teaser: string;
  tags: string[];
  situation: string[];
  solution: { title: string; text: string }[];
  /** Optional list, e.g. the automations of a platform. */
  features?: { title: string; items: string[] };
  result: string[];
  highlights: { value: string; label: string }[];
  /** Matching service page for the second button. */
  service: { path: string; label: string };
}

export const CASE_UI: Record<Lang, { label: string; situation: string; solution: string; result: string; cta: string; read: string; back: string }> = {
  de: {
    label: 'Fallstudie',
    situation: 'Ausgangslage',
    solution: 'Die Lösung',
    result: 'Das Ergebnis',
    cta: 'Ähnliches Projekt besprechen',
    read: 'Fallstudie lesen',
    back: 'Alle Referenzen',
  },
  en: {
    label: 'Case study',
    situation: 'The challenge',
    solution: 'The solution',
    result: 'The result',
    cta: 'Discuss a similar project',
    read: 'Read case study',
    back: 'All references',
  },
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'mani-werbedienste',
    path: '/referenzen/mani-werbedienste',
    client: 'Mani Werbedienste GmbH',
    title: 'Fallstudie: Automatisierte Tourenplanung für Mani Werbedienste | Westagentur',
    headline: 'Aus einem Arbeitstag Disposition werden wenige Minuten Kontrolle',
    description:
      'Wie ein selbst entwickeltes Portal die Disposition für rund tausend Verteilbezirke automatisiert: aus einem Arbeitstag Planung werden wenige Minuten Kontrolle.',
    teaser:
      'Ein Portal, das Aufträge selbständig erkennt, Unterlagen prüft und Agenturen, Fahrern und Depots genau ihren Teil liefert. Aus einem Arbeitstag Disposition werden wenige Minuten Kontrolle.',
    tags: ['KI-Automatisierung', 'Prozessautomatisierung', 'Portal'],
    situation: [
      'Die Mani Werbedienste GmbH verteilt Prospekte und Zeitungen im Auftrag großer Werbekunden. Zu jedem Verteiltag trifft ein umfangreiches Auftragspaket ein – mit rund tausend einzelnen Verteilbezirken, verteilt auf dutzende Touren, dazu Straßenverzeichnisse und Kartenmaterial für jeden Bezirk.',
      'Die gesamte Planung entstand bisher in Handarbeit: Welcher Bezirk geht an welche Verteilagentur? Welcher Fahrer übernimmt welche Tour? Wer beliefert welches Depot? Bei jedem neuen Verteiltag begann diese Arbeit von vorn.',
    ],
    solution: [
      {
        title: 'Aufträge werden selbständig erkannt',
        text: 'Das System prüft den Posteingang regelmäßig und verarbeitet ausschließlich Sendungen freigegebener Auftraggeber – alles andere wird zur Prüfung vorgelegt statt blind ausgeführt.',
      },
      {
        title: 'Unterlagen werden automatisch ausgewertet',
        text: 'Mengen, Bezirke, Straßen und Hausnummern werden erfasst und gegen die Vorgaben des Auftraggebers geprüft. Stimmt eine Angabe nicht, meldet das System den Fehler, statt ihn weiterzureichen.',
      },
      {
        title: 'Die Zuordnung wird vorbereitet',
        text: 'Bezirke werden nach Orten gruppiert und der zuständigen Verteilagentur zugeschlagen. Wiederkehrende Aufträge greifen auf die gespeicherte Planung zurück – nur Abweichungen brauchen noch eine Entscheidung.',
      },
      {
        title: 'Jeder bekommt genau seinen Teil',
        text: 'Agenturen erhalten ihre Bezirke mit den passenden Straßenlisten und Kartenausschnitten, Fahrer ihre Tour mit Ladeliste und Anlieferstellen, Depots ihre Mengen und Zeitfenster.',
      },
      {
        title: 'Reklamationen sind in Sekunden geklärt',
        text: 'Eine Adresse genügt, um Bezirk, zuständige Agentur und Verteildatum zu bestimmen.',
      },
    ],
    result: [
      'Aus einem Arbeitstag Disposition werden wenige Minuten Kontrolle. Jede Zuteilung ist dokumentiert und belegbar.',
      'Und weil das System jede Sendung gegen die Vorgaben prüft, fallen Fehler auf, bevor sie beim Kunden ankommen – nicht erst durch eine Beschwerde.',
    ],
    highlights: [
      { value: '~1.000', label: 'Verteilbezirke je Verteiltag' },
      { value: 'Minuten', label: 'statt eines Arbeitstags Disposition' },
      { value: '100 %', label: 'der Zuteilungen dokumentiert' },
    ],
    service: { path: '/ki-automatisierung', label: 'KI-Automatisierung' },
  },
  {
    slug: 'direktverteilung',
    path: '/referenzen/direktverteilung',
    client: 'Direktverteilung.com',
    title: 'Fallstudie: Direktverteilung – Plattform für Flyerverteilung | Westagentur',
    headline: 'Werbeverteilung, die einfach, planbar und nachweisbar ist',
    description:
      'Wie eine Online-Plattform Auftraggeber und geprüfte Verteilagenturen zusammenbringt: Gebietsplanung per Karte, Angebote auf Knopfdruck, GPS-Live-Nachweis und sichere Abwicklung.',
    teaser:
      'Eine Plattform, die Auftraggeber mit geprüften Verteilagenturen in ihrer Region zusammenbringt – von der Gebietsplanung über Angebote und Live-Nachweis bis zur Abrechnung, alles an einem Ort.',
    tags: ['Plattform', 'Webentwicklung', 'Automatisierung'],
    situation: [
      'Wer Flyer, Prospekte oder Werbesendungen an Haushalte verteilen lassen möchte, steht vor denselben Fragen: Welche Gebiete erreichen meine Zielgruppe? Wie hoch muss die Auflage sein? Und vor allem: Welcher Verteiler ist seriös – und kommt die Werbung wirklich an?',
      'Die Suche nach passenden Agenturen, das Einholen von Angeboten und der fehlende Nachweis machten Haushaltswerbung bisher aufwendig und schwer planbar. Direktverteilung nimmt Auftraggebern genau diese Arbeit ab.',
    ],
    solution: [
      {
        title: '1. Gebiet planen',
        text: 'Mit einem intelligenten Werbeplaner wählt der Kunde seine Zielgebiete per Postleitzahl auf einer Karte aus. Eine automatische Zonen- und Haushaltsanalyse zeigt Reichweite und empfohlene Auflage.',
      },
      {
        title: '2. Angebote erhalten',
        text: 'Passende Agenturen in der Region werden automatisch benachrichtigt und geben ihr Angebot ab. Der Kunde vergleicht und bucht online.',
      },
      {
        title: '3. Live-Nachweis',
        text: 'Während der Verteilung sieht der Kunde den Fortschritt in Echtzeit über GPS-Tracking sowie eine Foto-Dokumentation – der transparente Nachweis, dass die Werbung ankommt.',
      },
      {
        title: '4. Sichere Abwicklung',
        text: 'Zahlung und Kommunikation laufen geschützt über die Plattform. Die Auszahlung an die Agentur erfolgt nach Abschluss – mit einem fairen Reklamations- und Ausgleichsverfahren, falls einmal etwas nicht passt.',
      },
    ],
    features: {
      title: 'Automatisierung & Komfort',
      items: [
        'Automatische Gebiets- und Reichweitenanalyse auf Knopfdruck',
        'Automatischer Angebots- und Benachrichtigungsprozess zwischen Kunde und Agentur',
        'Live-Tracking und Foto-Nachweis der laufenden Verteilung',
        'Automatisierte, sichere Zahlungs- und Auszahlungsabwicklung',
        'Integriertes Nachrichtensystem für die direkte Abstimmung – ohne dass Kontaktdaten offengelegt werden',
      ],
    },
    result: [
      'Werbeverteilung wird einfach, planbar und nachweisbar. Auftraggeber müssen nicht mehr selbst nach seriösen Verteilern suchen – passende Agenturen melden sich mit ihrem Angebot.',
      'Live-Nachweise per GPS und Foto schaffen Vertrauen, und die gesamte Zusammenarbeit wird fair und transparent über eine einzige Plattform abgewickelt.',
    ],
    highlights: [
      { value: '4 Schritte', label: 'von der Gebietsplanung bis zum Nachweis' },
      { value: 'Live', label: 'GPS-Tracking und Foto-Dokumentation' },
      { value: '1 Plattform', label: 'für Planung, Angebote, Zahlung und Kommunikation' },
    ],
    service: { path: '/webdesign', label: 'Webdesign & Plattformen' },
  },
];

/** English versions; same slugs, own paths. */
export const CASE_STUDIES_EN: CaseStudy[] = [
  {
    slug: 'mani-werbedienste',
    path: '/en/references/mani-werbedienste',
    client: 'Mani Werbedienste GmbH',
    title: 'Case Study: Automated Route Planning for Mani Werbedienste | Westagentur',
    headline: 'A full working day of dispatch becomes a few minutes of review',
    description:
      'How a custom-built portal automates dispatch for around a thousand distribution districts: a full working day of planning becomes a few minutes of review.',
    teaser:
      'A portal that detects orders on its own, checks the documents and gives agencies, drivers and depots exactly their part. A full working day of dispatch becomes a few minutes of review.',
    tags: ['AI automation', 'Process automation', 'Portal'],
    situation: [
      'Mani Werbedienste GmbH distributes leaflets and newspapers on behalf of large advertisers. For every distribution day an extensive order package arrives – with around a thousand individual distribution districts spread over dozens of routes, plus street directories and maps for every district.',
      'Until now the entire planning was done by hand: which district goes to which distribution agency? Which driver takes which route? Who supplies which depot? With every new distribution day this work started all over again.',
    ],
    solution: [
      {
        title: 'Orders are detected automatically',
        text: 'The system checks the inbox regularly and only processes consignments from approved clients – everything else is submitted for review instead of being executed blindly.',
      },
      {
        title: 'Documents are evaluated automatically',
        text: 'Quantities, districts, streets and house numbers are captured and checked against the client’s specifications. If a detail is wrong, the system reports the error instead of passing it on.',
      },
      {
        title: 'The allocation is prepared',
        text: 'Districts are grouped by town and assigned to the responsible distribution agency. Recurring orders draw on the saved planning – only deviations still need a decision.',
      },
      {
        title: 'Everyone gets exactly their part',
        text: 'Agencies receive their districts with the matching street lists and map sections, drivers their route with loading list and delivery points, depots their quantities and time windows.',
      },
      {
        title: 'Complaints are resolved in seconds',
        text: 'An address is enough to determine the district, the responsible agency and the distribution date.',
      },
    ],
    result: [
      'A full working day of dispatch becomes a few minutes of review. Every allocation is documented and verifiable.',
      'And because the system checks every consignment against the specifications, errors are noticed before they reach the customer – not only through a complaint.',
    ],
    highlights: [
      { value: '~1,000', label: 'distribution districts per distribution day' },
      { value: 'Minutes', label: 'instead of a full working day of dispatch' },
      { value: '100%', label: 'of allocations documented' },
    ],
    service: { path: '/en/ai-automation', label: 'AI automation' },
  },
  {
    slug: 'direktverteilung',
    path: '/en/references/direktverteilung',
    client: 'Direktverteilung.com',
    title: 'Case Study: Direktverteilung – Platform for Leaflet Distribution | Westagentur',
    headline: 'Leaflet distribution that is simple, plannable and verifiable',
    description:
      'How an online platform brings advertisers and vetted distribution agencies together: area planning on a map, quotes at the push of a button, live GPS proof and secure handling.',
    teaser:
      'A platform that brings advertisers together with vetted distribution agencies in their region – from area planning through quotes and live proof to billing, all in one place.',
    tags: ['Platform', 'Web development', 'Automation'],
    situation: [
      'Anyone who wants flyers, leaflets or advertising mail delivered to households faces the same questions: which areas reach my target group? How large does the print run have to be? And above all: which distributor is reputable – and does the advertising really arrive?',
      'Searching for suitable agencies, obtaining quotes and the lack of proof have so far made household advertising laborious and hard to plan. Direktverteilung takes exactly this work off advertisers’ hands.',
    ],
    solution: [
      {
        title: '1. Plan the area',
        text: 'With an intelligent advertising planner the customer selects target areas by postcode on a map. An automatic zone and household analysis shows reach and recommended print run.',
      },
      {
        title: '2. Receive quotes',
        text: 'Suitable agencies in the region are notified automatically and submit their quote. The customer compares and books online.',
      },
      {
        title: '3. Live proof',
        text: 'During distribution the customer sees the progress in real time via GPS tracking and photo documentation – transparent proof that the advertising arrives.',
      },
      {
        title: '4. Secure handling',
        text: 'Payment and communication run protected via the platform. The agency is paid out after completion – with a fair complaints and compensation procedure in case something is not right.',
      },
    ],
    features: {
      title: 'Automation & convenience',
      items: [
        'Automatic area and reach analysis at the push of a button',
        'Automatic quote and notification process between customer and agency',
        'Live tracking and photo proof of the ongoing distribution',
        'Automated, secure payment and payout handling',
        'Integrated messaging system for direct coordination – without disclosing contact details',
      ],
    },
    result: [
      'Leaflet distribution becomes simple, plannable and verifiable. Advertisers no longer have to search for reputable distributors themselves – suitable agencies come forward with their quote.',
      'Live proof via GPS and photo builds trust, and the entire collaboration is handled fairly and transparently on a single platform.',
    ],
    highlights: [
      { value: '4 steps', label: 'from area planning to proof' },
      { value: 'Live', label: 'GPS tracking and photo documentation' },
      { value: '1 platform', label: 'for planning, quotes, payment and communication' },
    ],
    service: { path: '/en/web-design', label: 'Web design & platforms' },
  },
];

export const CASE_STUDIES_BY_LANG: Record<Lang, CaseStudy[]> = { de: CASE_STUDIES, en: CASE_STUDIES_EN };

export const findCaseStudy = (slug: string, lang: Lang = 'de') => CASE_STUDIES_BY_LANG[lang].find((c) => c.slug === slug);
