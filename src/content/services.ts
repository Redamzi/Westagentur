import type { Lang } from '../seo/site';

export type ServiceKey = 'webdesign' | 'automation' | 'telephony' | 'visibility' | 'blog';

export interface ServiceContent {
  path: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  benefits: { title: string; desc: string }[];
  packages?: { name: string; price: string; minPrice: number; desc: string; /** Price per month instead of one-off. */ monthly?: boolean; /** Buttons below the package (e.g. sign up, order). */ actions?: { label: string; href: string }[] }[];
  priceNote: string;
  steps: { title: string; desc: string }[];
  faq: { q: string; a: string }[];
  demo?: boolean;
  /** Additional button in the hero that leads to another site (e.g. the free analysis). */
  link?: { label: string; href: string };
  /** Typical monthly cost, shown large above the single prices. */
  example?: { label: string; value: string; desc: string };
}

/** Running costs of AI telephony besides the monthly price (net). Used by the service page and the guides. */
export const TELEPHONY_EXTRAS = {
  includedMinutes: 100,
  minute: { de: '0,285 €', en: '€0.285' },
  number: { de: '8,55 € / Monat', en: '€8.55 / month' },
};

export const SERVICE_KEYS: ServiceKey[] = ['webdesign', 'automation', 'telephony', 'visibility', 'blog'];

export const SERVICE_UI: Record<Lang, {
  home: string;
  benefits: string;
  packages: string;
  pricingIndividual: string;
  process: string;
  faq: string;
  cta: string;
  demo: string;
  more: string;
}> = {
  de: {
    home: 'Start',
    benefits: 'Ihre Vorteile',
    packages: 'Pakete & Preise',
    pricingIndividual: 'Individuell nach kostenlosem Check',
    process: 'So läuft es ab',
    faq: 'Häufige Fragen',
    cta: 'Kostenloses Erstgespräch',
    demo: 'Jetzt live testen',
    more: 'Mehr erfahren',
  },
  en: {
    home: 'Home',
    benefits: 'Your benefits',
    packages: 'Packages & pricing',
    pricingIndividual: 'Individual quote after a free check',
    process: 'How it works',
    faq: 'Frequently asked questions',
    cta: 'Free consultation',
    demo: 'Try it live',
    more: 'Learn more',
  },
};

export const SERVICES: Record<Lang, Record<ServiceKey, ServiceContent>> = {
  de: {
    webdesign: {
      path: '/webdesign',
      navLabel: 'Webdesign',
      title: 'Webdesign für den Mittelstand – bundesweit | Westagentur',
      description:
        'Schnelle, conversion-starke Websites für KMU – individuell entwickelt, SEO-optimiert und DSGVO-konform. Starter 499 €, Pro ab 1.329 €, zzgl. MwSt.',
      h1: 'Webdesign für den Mittelstand',
      intro:
        'Wir entwickeln Websites, die nicht nur gut aussehen, sondern Anfragen bringen: schnell geladen, klar strukturiert, auf jedem Gerät stark und von Anfang an für Google optimiert.',
      benefits: [
        { title: 'Individuelles Design', desc: 'Keine Baukasten-Vorlage – Ihr Auftritt wird auf Marke, Zielgruppe und Angebot zugeschnitten.' },
        { title: 'Performance', desc: 'Schlanker Code und optimierte Bilder für kurze Ladezeiten und gute Core Web Vitals.' },
        { title: 'SEO von Anfang an', desc: 'Saubere Struktur, Meta-Daten, strukturierte Daten und Sitemap – technisch bereit für Google.' },
        { title: 'Conversion-Fokus', desc: 'Klare Handlungsaufforderungen, Kontaktformular und Terminbuchung, damit aus Besuchern Anfragen werden.' },
        { title: 'DSGVO & Barrierefreiheit', desc: 'Rechtssichere Umsetzung, selbst gehostete Schriften und Bedienbarkeit nach WCAG.' },
        { title: 'Hosting & Wartung', desc: 'Auf Wunsch übernehmen wir Hosting, Updates, Backups und Weiterentwicklung.' },
      ],
      packages: [
        { name: 'Starter', price: '499 €', minPrice: 499, desc: 'Professioneller Onepager oder kompakte Website für einen schnellen, sauberen Auftritt.' },
        { name: 'Pro', price: 'ab 1.329 €', minPrice: 1329, desc: 'Mehrseitige Website mit individuellem Design, SEO-Struktur und Anbindung von Formularen oder Automatisierungen.' },
      ],
      priceNote: 'Beim Pro-Paket klären wir den genauen Umfang und Preis im kostenlosen Erstgespräch.',
      steps: [
        { title: 'Erstgespräch & Analyse', desc: 'Wir klären Ziele, Zielgruppe und Umfang.' },
        { title: 'Konzept & Design', desc: 'Struktur, Inhalte und Design werden mit Ihnen abgestimmt.' },
        { title: 'Entwicklung', desc: 'Umsetzung mit Fokus auf Performance, SEO und Datenschutz.' },
        { title: 'Launch & Betreuung', desc: 'Go-live, Einrichtung bei Google und auf Wunsch laufende Betreuung.' },
      ],
      faq: [
        { q: 'Wie lange dauert ein Webdesign-Projekt?', a: 'In der Regel 4–8 Wochen, abhängig vom Umfang und davon, wie schnell Inhalte vorliegen.' },
        { q: 'Was kostet eine Website?', a: 'Das Starter-Paket kostet 499 €, das Pro-Paket beginnt bei 1.329 €, jeweils einmalig zzgl. MwSt. Nach dem Erstgespräch erhalten Sie ein konkretes Angebot.' },
        { q: 'Übernehmen Sie auch bestehende Websites?', a: 'Ja. Wir analysieren Ihre aktuelle Seite und modernisieren sie oder bauen sie gezielt neu auf.' },
      ],
    },
    automation: {
      path: '/ki-automatisierung',
      navLabel: 'KI-Automatisierung',
      title: 'KI-Automatisierung für KMU | Prozesse automatisieren',
      description:
        'Weniger Handarbeit, schnellere Abläufe: Wir automatisieren Anfragen, Angebote, Follow-ups und CRM-Prozesse mit KI – individuell für den Mittelstand.',
      h1: 'KI-Automatisierung für den Mittelstand',
      intro:
        'Wiederkehrende Aufgaben kosten Zeit. Wir automatisieren Ihre Abläufe – von der ersten Anfrage über Angebot und Termin bis zum Follow-up – und verbinden sie mit Ihren bestehenden Systemen.',
      benefits: [
        { title: 'Lead-Erfassung', desc: 'Anfragen aus Website, Telefon und E-Mail landen automatisch und vollständig an einem Ort.' },
        { title: 'Automatische Angebote', desc: 'Aus wenigen Angaben entsteht ein fertiges Angebot – ohne Copy & Paste.' },
        { title: 'Follow-ups & Erinnerungen', desc: 'Kein Interessent geht verloren: Nachfassen und Terminerinnerungen laufen von selbst.' },
        { title: 'Tool-Anbindung', desc: 'Wir verbinden CRM, Kalender, E-Mail und Ihre Fachsoftware zu einem durchgängigen Prozess.' },
        { title: 'Auswertungen', desc: 'Klare Zahlen zu Anfragen, Abschlussquote und Bearbeitungszeit.' },
        { title: 'Eigene Entwicklung', desc: 'Individuell programmiert statt Abo-Baukasten – Sie behalten die Kontrolle über Ihre Daten.' },
      ],
      packages: [
        { name: 'Aufbau', price: 'ab 1.890 €', minPrice: 1890, desc: 'Einmalig: Abstimmung, Entwicklung, Anbindung an Ihre Systeme, Tests und Dokumentation einer Automatisierung.' },
        { name: 'Betrieb', price: 'ab 95 € / Monat', minPrice: 95, monthly: true, desc: 'Laufend: Hosting, Überwachung und kleinere Anpassungen.' },
      ],
      priceNote: 'Netto-Einstiegspreise. Im kostenlosen Automatisierungs-Check analysieren wir Ihre Abläufe und zeigen, was sich lohnt – mit konkretem Angebot.',
      steps: [
        { title: 'Automatisierungs-Check', desc: 'Wir analysieren Ihre Abläufe und finden die größten Zeitfresser.' },
        { title: 'Konzept', desc: 'Sie erhalten einen klaren Plan mit Aufwand und Nutzen.' },
        { title: 'Umsetzung', desc: 'Wir entwickeln und testen die Automatisierung in Ihrer Umgebung.' },
        { title: 'Optimierung', desc: 'Wir messen die Ergebnisse und verbessern laufend.' },
      ],
      faq: [
        { q: 'Welche Prozesse lassen sich automatisieren?', a: 'Typisch sind Anfragen, Terminvereinbarungen, Angebotserstellung, Erinnerungen, Datenübertragung zwischen Tools und Reporting.' },
        { q: 'Brauche ich dafür neue Software?', a: 'Meist nicht. Wir bauen auf Ihren vorhandenen Systemen auf und ergänzen nur, was fehlt.' },
        { q: 'Was kostet KI-Automatisierung?', a: 'Der Aufbau einer Automatisierung beginnt bei 1.890 € einmalig, der laufende Betrieb bei 95 € im Monat. Der genaue Preis hängt vom Prozess ab; nach dem kostenlosen Check erhalten Sie ein konkretes Angebot.' },
      ],
    },
    telephony: {
      path: '/ki-telefonie',
      navLabel: 'KI-Telefonie',
      title: 'KI-Telefonie für Unternehmen | 24/7 erreichbar',
      description:
        'Ihr KI-Telefonassistent nimmt Anrufe an, beantwortet Fragen, qualifiziert Interessenten und vereinbart Termine – rund um die Uhr. Jetzt live testen.',
      h1: 'KI-Telefonie für Unternehmen',
      intro:
        'Verpasste Anrufe sind verlorene Aufträge. Unser KI-Telefonassistent nimmt Anrufe an, beantwortet häufige Fragen, qualifiziert Interessenten und vereinbart Termine – in natürlicher Sprache und rund um die Uhr.',
      benefits: [
        { title: '24/7 erreichbar', desc: 'Auch abends, am Wochenende und an Feiertagen geht kein Anruf verloren.' },
        { title: 'Natürliche Gespräche', desc: 'Der Assistent versteht Anliegen und antwortet flüssig auf Deutsch.' },
        { title: 'Terminvereinbarung', desc: 'Termine werden direkt im Gespräch vereinbart und bestätigt.' },
        { title: 'Lead-Qualifizierung', desc: 'Die wichtigsten Fragen werden gestellt, bevor Sie zurückrufen.' },
        { title: 'Zusammenfassung', desc: 'Jedes Gespräch landet als kurze Zusammenfassung bei Ihnen.' },
        { title: 'Entlastung', desc: 'Ihr Team konzentriert sich auf Kunden statt auf Routine-Anrufe.' },
      ],
      packages: [
        { name: 'Einrichtung', price: 'ab 1.890 €', minPrice: 1890, desc: 'Einmalig: Gesprächsablauf, Wissen und Stimme auf Ihr Unternehmen abgestimmt, Anbindung von Kalender und E-Mail, Testphase.' },
        { name: 'Betrieb', price: 'ab 65 € / Monat', minPrice: 65, monthly: true, desc: `Laufend: Betrieb des Assistenten inklusive ${TELEPHONY_EXTRAS.includedMinutes} Gesprächsminuten, Auswertung der Gespräche und Anpassungen.` },
        { name: 'Nach Verbrauch', price: 'ab 30 Credits', minPrice: 0.3, desc: 'Ohne Abo, bequem über Westagentur bezahlt: KI-Assistent für Chat und Anruf auf Ihrer Webseite, angepasst an Ihre Seite und Ihr Angebot, gesteuert über Ihr Konto bei westagentur.de. Chat 30 Credits je Gespräch, Anruf 39 Credits je angefangene Minute.', actions: [
          { label: 'Mit eigener Webseite: Konto anlegen', href: 'https://app.westagentur.de/registrieren' },
          { label: 'Ohne Webseite: Webseite bestellen', href: '/vorlagen/' },
        ] },
      ],
      priceNote: `Nach Verbrauch: 1 € = 100 Credits, netto zzgl. MwSt.; Sie zahlen nur, was Sie nutzen, ohne Credits läuft nichts und es gibt nie eine Nachforderung. Einrichtung und Betrieb: Netto-Einstiegspreise. Jede weitere Gesprächsminute kostet ${TELEPHONY_EXTRAS.minute.de}. Eine eigene Rufnummer kostet ${TELEPHONY_EXTRAS.number.de}; Ihre bestehende Nummer nutzen Sie per Rufumleitung ohne Aufpreis. Der genaue Preis hängt von Gesprächsvolumen und Anbindungen ab – nach dem kostenlosen Check erhalten Sie ein konkretes Angebot.`,
      steps: [
        { title: 'Check', desc: 'Wir klären typische Anrufe, Fragen und Ziele.' },
        { title: 'Einrichtung', desc: 'Stimme, Wissen und Gesprächsablauf werden auf Ihr Unternehmen abgestimmt.' },
        { title: 'Anbindung', desc: 'Kalender, E-Mail und CRM werden verbunden.' },
        { title: 'Live & Optimierung', desc: 'Wir werten Gespräche aus und verbessern den Assistenten laufend.' },
      ],
      faq: [
        { q: 'Wissen Anrufer, dass sie mit einer KI sprechen?', a: 'Ja. Der Assistent stellt sich transparent als KI-Assistent vor.' },
        { q: 'Was passiert bei komplexen Anliegen?', a: 'Der Assistent nimmt einen Rückrufwunsch auf oder leitet an Sie bzw. Ihr Team weiter.' },
        { q: 'Kann ich das vorher testen?', a: 'Ja – direkt auf dieser Seite im Browser oder in einem kostenlosen Erstgespräch.' },
        { q: 'Welche laufenden Kosten hat KI-Telefonie?', a: `Der Betrieb kostet ab 65 € im Monat und enthält ${TELEPHONY_EXTRAS.includedMinutes} Gesprächsminuten. Jede weitere Minute kostet ${TELEPHONY_EXTRAS.minute.de}. Eine eigene Rufnummer kostet ${TELEPHONY_EXTRAS.number.de}; die Rufumleitung von Ihrer bestehenden Nummer ist ohne Aufpreis. Alle Preise netto.` },
      ],
      demo: true,
    },
    visibility: {
      path: '/google-ki-sichtbarkeit',
      navLabel: 'Google & KI-Sichtbarkeit',
      title: 'Google & KI-Sichtbarkeit für Betriebe | Westagentur',
      description:
        'Wo steht Ihr Betrieb bei Google – und empfehlen ChatGPT, Gemini, Claude und Perplexity Sie? Vollautomatische Messung mit Verbesserungsvorschlägen. Ohne Abo, 500 Credits geschenkt.',
      h1: 'Google & KI-Sichtbarkeit',
      intro:
        'Kunden suchen heute bei Google und fragen immer öfter ChatGPT & Co. Wir messen vollautomatisch, auf welchem Platz Ihr Betrieb bei Google steht und ob KI-Assistenten Sie empfehlen – und liefern fertige Vorschläge, mit denen Sie besser gefunden werden.',
      benefits: [
        { title: 'Google-Plätze', desc: 'Auf welchem Platz Sie für Ihre Suchbegriffe bei Google stehen – im Verlauf und im Vergleich mit bis zu drei Mitbewerbern.' },
        { title: 'KI-Sichtbarkeit', desc: 'Wir prüfen, ob ChatGPT, Gemini, Claude und Perplexity Ihren Betrieb nennen, wenn Kunden nach Ihrer Leistung fragen.' },
        { title: 'Technik-Check', desc: 'Geschwindigkeit, Fehler und Google-Tauglichkeit Ihrer Website – mit klarer Liste, was zu tun ist.' },
        { title: 'Verbesserungsvorschläge', desc: 'Bis zu fünf fertige Vorschläge je Lauf: Seitentitel, Beschreibung, FAQ, Firmendaten und Texte. Sie entscheiden, was eingebaut wird.' },
        { title: 'Bericht als PDF', desc: 'Alle Ergebnisse und Verläufe übersichtlich als PDF, auf Wunsch regelmäßig per E-Mail.' },
        { title: 'Volle Kostenkontrolle', desc: 'Kein Abo, keine Mindestlaufzeit, keine Nachforderung: Sie kaufen Credits und legen einen Höchstbetrag je Monat fest.' },
      ],
      packages: [
        { name: 'Gratis-Analyse', price: '0 €', minPrice: 0, desc: 'Kurzprüfung Ihrer Startseite in etwa 30 Sekunden: Technik, Ladezeit auf dem Handy, Angaben für Google und KI.' },
        { name: 'Google-Plätze', price: '50 Credits', minPrice: 0.5, desc: 'Je Suchbegriff und Lauf, bis zu 10 Suchbegriffe je Website. Wöchentlich bis vierteljährlich oder von Hand.' },
        { name: 'KI-Sichtbarkeit', price: '100 Credits', minPrice: 1, desc: 'Je Frage und Lauf, geprüft in ChatGPT, Gemini, Claude und Perplexity. Bis zu 10 Fragen je Website.' },
        { name: 'Technik-Check', price: '300 Credits', minPrice: 3, desc: 'Je Lauf: Geschwindigkeit, Fehler und Google-Tauglichkeit Ihrer Website.' },
        { name: 'Verbesserungsvorschläge', price: '500 Credits', minPrice: 5, desc: 'Je Lauf: bis zu fünf fertige Vorschläge für Seitentitel, Beschreibung, FAQ, Firmendaten und Texte.' },
        { name: 'Bericht als PDF', price: '500 Credits', minPrice: 5, desc: 'Je Bericht: alle Ergebnisse und Verläufe als PDF, per E-Mail.' },
      ],
      priceNote:
        '1 € = 100 Credits, netto, zzgl. MwSt.; Angebot nur für Unternehmen. Sie zahlen nur, was Sie nutzen: 500 Credits sind geschenkt, danach kaufen Sie Credits ab 5 €. Ein Credit-Konto gilt für alle Leistungen. Ohne Credits läuft nichts – es gibt nie eine Nachforderung.',
      example: {
        label: 'Typischer Betrieb',
        value: 'rund 3.000 Credits im Monat',
        desc: '10 Suchbegriffe alle zwei Wochen, 10 KI-Fragen, Technik-Check und Bericht jeden Monat sowie Vorschläge alle drei Monate. Das sind rund 30 €. Kein Abo, keine Mindestlaufzeit.',
      },
      steps: [
        { title: 'Gratis-Analyse', desc: 'Sie geben Ihre Website ein und sehen in 30 Sekunden, wo sie steht.' },
        { title: 'Registrieren', desc: 'Konto anlegen, 500 Credits geschenkt bekommen, Suchbegriffe und Mitbewerber eintragen.' },
        { title: 'Automatik einstellen', desc: 'Sie legen fest, was wie oft läuft – oder starten einzelne Läufe von Hand.' },
        { title: 'Verbessern', desc: 'Sie erhalten Ergebnisse, Vorschläge und Berichte und sehen, wie sich Ihre Plätze entwickeln.' },
      ],
      faq: [
        { q: 'Was bedeutet KI-Sichtbarkeit?', a: 'Immer mehr Menschen fragen ChatGPT, Gemini, Claude oder Perplexity nach einem Betrieb in ihrer Nähe. KI-Sichtbarkeit zeigt, ob Ihr Betrieb in diesen Antworten genannt wird – und was Sie dafür tun können.' },
        { q: 'Was kostet Google & KI-Sichtbarkeit?', a: 'Es gibt kein Abo. Sie zahlen je Lauf mit Credits (1 € = 100 Credits): Google-Plätze 50 Credits je Suchbegriff, KI-Sichtbarkeit 100 Credits je Frage, Technik-Check 300 Credits, Verbesserungsvorschläge und Bericht je 500 Credits. 500 Credits sind geschenkt. Alle Preise netto.' },
        { q: 'Gibt es eine Mindestlaufzeit?', a: 'Nein. Es gibt weder Abo noch Mindestlaufzeit. Ohne Credits läuft nichts, und es gibt nie eine Nachforderung.' },
        { q: 'Muss ich an meiner Website etwas ändern?', a: 'Für die Messung nicht. Die Verbesserungsvorschläge erhalten Sie fertig formuliert; Sie entscheiden selbst, was eingebaut wird.' },
        { q: 'Für wen ist das Angebot gedacht?', a: 'Für kleine und mittlere Betriebe – Handwerk, Handel und Dienstleister –, die wissen wollen, wo sie bei Google und in KI-Assistenten stehen. Das Angebot richtet sich ausschließlich an Unternehmen.' },
      ],
      link: { label: 'Gratis-Analyse starten', href: 'https://app.westagentur.de/llms-check' },
    },
    blog: {
      path: '/ki-blog',
      navLabel: 'KI-Blog',
      title: 'KI-Blog: Beiträge, die sich selbst schreiben | Westagentur',
      description:
        'Neue Blogbeiträge zu echten Kundenfragen, geschrieben für Google und KI-Assistenten. Online erst nach Ihrer Freigabe. Ohne Abo, 150 Credits (1,50 €) je Beitrag.',
      h1: 'Ein Blog, der sich selbst schreibt',
      intro:
        'Kunden stellen Google und ChatGPT Fragen, die Ihr Betrieb beantworten kann. Unser KI-Blog schreibt dazu regelmäßig Beiträge für Ihre Website und veröffentlicht sie, sobald Sie zustimmen.',
      benefits: [
        { title: 'Echte Kundenfragen', desc: 'Themen kommen aus Ihren Suchbegriffen und KI-Fragen. Eigene Themen merken Sie einfach vor.' },
        { title: 'Für Google und KI', desc: 'Jeder Beitrag beginnt mit einer kurzen Antwort, hat klare Zwischenfragen und häufige Fragen samt strukturierter Daten.' },
        { title: 'Sie geben frei', desc: 'Online geht nur, was Sie freigeben. Auf Wunsch schalten Sie die Veröffentlichung ohne Freigabe ein.' },
        { title: 'Geprüfte Texte', desc: 'Vor der Übergabe prüfen wir automatisch: keine fremde Telefonnummer, keine Kopie anderer Beiträge.' },
        { title: 'Ein Einbau', desc: 'Per WordPress-Plugin als normale Beiträge oder mit zwei Zeilen Code auf jeder anderen Website.' },
        { title: 'Volle Kostenkontrolle', desc: 'Sie bestimmen, wie oft geschrieben wird, und legen einen Höchstbetrag je Monat fest. Kein Abo.' },
      ],
      packages: [
        { name: 'KI-Blog', price: '150 Credits', minPrice: 1.5, desc: 'Je Beitrag, das sind 1,50 €. Wöchentlich, alle zwei Wochen, monatlich oder auf Knopfdruck.' },
      ],
      priceNote:
        '1 € = 100 Credits, netto, zzgl. MwSt.; Angebot nur für Unternehmen. 500 Credits sind zum Start geschenkt. Dasselbe Credit-Konto gilt für alle Leistungen. Entsteht kein brauchbarer Beitrag, bekommen Sie die Credits zurück.',
      steps: [
        { title: 'Registrieren', desc: 'Konto anlegen, Website eintragen und 500 Credits geschenkt bekommen.' },
        { title: 'Verbinden', desc: 'WordPress-Plugin installieren oder den Code auf Ihrer Blog-Seite einfügen.' },
        { title: 'Lesen und freigeben', desc: 'Sie bekommen eine E-Mail, sobald ein Beitrag fertig ist, und können ihn ändern.' },
        { title: 'Online', desc: 'Der Beitrag erscheint auf Ihrer Website. Herunternehmen geht jederzeit.' },
      ],
      faq: [
        { q: 'Muss ich jeden Beitrag selbst lesen?', a: 'Wir empfehlen es: Nur Sie kennen Ihren Betrieb genau. Wer das nicht möchte, schaltet die Veröffentlichung ohne Freigabe ein und trägt die Verantwortung für den Inhalt.' },
        { q: 'Funktioniert das ohne WordPress?', a: 'Ja, mit zwei Zeilen Code auf jeder Website. Die Beiträge lädt dann der Browser nach. Google kann das lesen, viele KI-Assistenten nicht. Mit dem WordPress-Plugin oder auf unserem Hosting stehen die Beiträge fest in Ihrer Website, das ist besser.' },
        { q: 'Garantiert der Blog bessere Plätze bei Google?', a: 'Nein, das kann niemand versprechen. Gute Antworten auf echte Fragen verbessern die Chance, gefunden und als Quelle genannt zu werden.' },
        { q: 'Was passiert mit den Beiträgen, wenn ich aufhöre?', a: 'In WordPress bleiben sie als normale Beiträge bestehen, auch wenn Sie das Plugin löschen.' },
      ],
      link: { label: 'Konto anlegen', href: 'https://app.westagentur.de/registrieren' },
    },
  },
  en: {
    webdesign: {
      path: '/en/web-design',
      navLabel: 'Web design',
      title: 'Web Design for SMEs | Westagentur',
      description:
        'Fast, conversion-focused websites for small and medium-sized businesses – custom built, SEO-optimised and GDPR-compliant. Starter €499, Pro from €1,329, plus VAT.',
      h1: 'Web design for SMEs',
      intro:
        'We build websites that do more than look good – they generate enquiries: fast, clearly structured, strong on every device and optimised for Google from day one.',
      benefits: [
        { title: 'Custom design', desc: 'No template – your website is tailored to your brand, audience and offer.' },
        { title: 'Performance', desc: 'Lean code and optimised images for fast loading and good Core Web Vitals.' },
        { title: 'SEO from the start', desc: 'Clean structure, meta data, structured data and sitemap – technically ready for Google.' },
        { title: 'Conversion focus', desc: 'Clear calls to action, contact form and booking so visitors become enquiries.' },
        { title: 'GDPR & accessibility', desc: 'Compliant implementation, self-hosted fonts and WCAG-friendly usability.' },
        { title: 'Hosting & maintenance', desc: 'On request we take care of hosting, updates, backups and further development.' },
      ],
      packages: [
        { name: 'Starter', price: '€499', minPrice: 499, desc: 'Professional one-pager or compact website for a fast, clean presence.' },
        { name: 'Pro', price: 'from €1,329', minPrice: 1329, desc: 'Multi-page website with custom design, SEO structure and integrated forms or automations.' },
      ],
      priceNote: 'For the Pro package we clarify the exact scope and price in a free initial consultation.',
      steps: [
        { title: 'Consultation & analysis', desc: 'We clarify goals, audience and scope.' },
        { title: 'Concept & design', desc: 'Structure, content and design are agreed with you.' },
        { title: 'Development', desc: 'Built with a focus on performance, SEO and privacy.' },
        { title: 'Launch & support', desc: 'Go-live, Google setup and ongoing support on request.' },
      ],
      faq: [
        { q: 'How long does a web design project take?', a: 'Usually 4–8 weeks, depending on scope and how quickly content is available.' },
        { q: 'How much does a website cost?', a: 'The Starter package costs €499, the Pro package starts at €1,329, each one-off plus VAT. After the consultation you receive a concrete quote.' },
        { q: 'Do you take over existing websites?', a: 'Yes. We analyse your current site and modernise or rebuild it.' },
      ],
    },
    automation: {
      path: '/en/ai-automation',
      navLabel: 'AI automation',
      title: 'AI Automation for SMEs | Automate Your Processes',
      description:
        'Less manual work, faster processes: we automate enquiries, quotes, follow-ups and CRM workflows with AI – tailored to small and medium-sized businesses.',
      h1: 'AI automation for SMEs',
      intro:
        'Repetitive tasks cost time. We automate your workflows – from the first enquiry to quote, appointment and follow-up – and connect them with your existing systems.',
      benefits: [
        { title: 'Lead capture', desc: 'Enquiries from website, phone and email land automatically and completely in one place.' },
        { title: 'Automatic quotes', desc: 'A few details turn into a finished quote – no copy and paste.' },
        { title: 'Follow-ups & reminders', desc: 'No lead gets lost: follow-ups and appointment reminders run on their own.' },
        { title: 'Tool integration', desc: 'We connect CRM, calendar, email and your business software into one process.' },
        { title: 'Reporting', desc: 'Clear numbers on enquiries, conversion rate and processing time.' },
        { title: 'Custom development', desc: 'Individually built instead of subscription tools – you stay in control of your data.' },
      ],
      packages: [
        { name: 'Setup', price: 'from €1,890', minPrice: 1890, desc: 'One-off: scoping, development, integration with your systems, testing and documentation of one automation.' },
        { name: 'Operation', price: 'from €95 / month', minPrice: 95, monthly: true, desc: 'Ongoing: hosting, monitoring and minor adjustments.' },
      ],
      priceNote: 'Net starting prices. In a free automation check we analyse your workflows and show what pays off – with a concrete quote.',
      steps: [
        { title: 'Automation check', desc: 'We analyse your workflows and find the biggest time sinks.' },
        { title: 'Concept', desc: 'You get a clear plan with effort and benefit.' },
        { title: 'Implementation', desc: 'We build and test the automation in your environment.' },
        { title: 'Optimisation', desc: 'We measure results and keep improving.' },
      ],
      faq: [
        { q: 'Which processes can be automated?', a: 'Typically enquiries, appointment booking, quotes, reminders, data transfer between tools and reporting.' },
        { q: 'Do I need new software?', a: 'Usually not. We build on your existing systems and only add what is missing.' },
        { q: 'How much does AI automation cost?', a: 'Building an automation starts at €1,890 one-off, ongoing operation at €95 per month. The exact price depends on the process; after the free check you receive a concrete quote.' },
      ],
    },
    telephony: {
      path: '/en/ai-telephony',
      navLabel: 'AI telephony',
      title: 'AI Telephony for Businesses | Available 24/7',
      description:
        'Your AI phone assistant answers calls, responds to questions, qualifies leads and books appointments – around the clock. Try it live now.',
      h1: 'AI telephony for businesses',
      intro:
        'Missed calls are lost orders. Our AI phone assistant answers calls, responds to common questions, qualifies prospects and books appointments – in natural language, around the clock.',
      benefits: [
        { title: 'Available 24/7', desc: 'No call is lost – evenings, weekends and holidays included.' },
        { title: 'Natural conversations', desc: 'The assistant understands requests and answers fluently.' },
        { title: 'Appointment booking', desc: 'Appointments are booked and confirmed during the call.' },
        { title: 'Lead qualification', desc: 'Key questions are asked before you call back.' },
        { title: 'Call summary', desc: 'Every call reaches you as a short summary.' },
        { title: 'Relief for your team', desc: 'Your team focuses on customers instead of routine calls.' },
      ],
      packages: [
        { name: 'Setup', price: 'from €1,890', minPrice: 1890, desc: 'One-off: conversation flow, knowledge and voice tailored to your business, calendar and email integration, test phase.' },
        { name: 'Operation', price: 'from €65 / month', minPrice: 65, monthly: true, desc: `Ongoing: running the assistant including ${TELEPHONY_EXTRAS.includedMinutes} call minutes, reviewing calls and adjustments.` },
        { name: 'Pay as you go', price: 'from 30 credits', minPrice: 0.3, desc: 'No subscription, paid conveniently through Westagentur: AI assistant for chat and calls on your website, tailored to your site and your offer, managed in your account at westagentur.de. Chat 30 credits per conversation, call 39 credits per started minute.', actions: [
          { label: 'With your own website: create account (in German)', href: 'https://app.westagentur.de/registrieren' },
          { label: 'No website yet: order a website (in German)', href: '/vorlagen/' },
        ] },
      ],
      priceNote: `Pay as you go: €1 = 100 credits, net, plus VAT; you only pay for what you use, nothing runs without credits and there are never additional charges. Setup and operation: net starting prices. Each additional call minute costs ${TELEPHONY_EXTRAS.minute.en}. A dedicated phone number costs ${TELEPHONY_EXTRAS.number.en}; your existing number works via call forwarding at no extra charge. The exact price depends on call volume and integrations – after the free check you receive a concrete quote.`,
      steps: [
        { title: 'Check', desc: 'We clarify typical calls, questions and goals.' },
        { title: 'Setup', desc: 'Voice, knowledge and call flow are tailored to your business.' },
        { title: 'Integration', desc: 'Calendar, email and CRM are connected.' },
        { title: 'Live & optimisation', desc: 'We review calls and keep improving the assistant.' },
      ],
      faq: [
        { q: 'Do callers know they are talking to an AI?', a: 'Yes. The assistant transparently introduces itself as an AI assistant.' },
        { q: 'What happens with complex requests?', a: 'The assistant records a callback request or forwards the call to you or your team.' },
        { q: 'Can I test it first?', a: 'Yes – right here in your browser or in a free consultation.' },
        { q: 'What are the running costs of AI telephony?', a: `Operation costs from €65 per month and includes ${TELEPHONY_EXTRAS.includedMinutes} call minutes. Each additional minute costs ${TELEPHONY_EXTRAS.minute.en}. A dedicated phone number costs ${TELEPHONY_EXTRAS.number.en}; call forwarding from your existing number is at no extra charge. All prices net.` },
      ],
      demo: true,
    },
    visibility: {
      path: '/en/google-ai-visibility',
      navLabel: 'Google & AI visibility',
      title: 'Google & AI Visibility for Businesses | Westagentur',
      description:
        'Where does your business rank on Google – and do ChatGPT, Gemini, Claude and Perplexity recommend you? Fully automated tracking with suggestions. No subscription, 500 credits included.',
      h1: 'Google & AI visibility',
      intro:
        'Customers search on Google and increasingly ask ChatGPT and other AI assistants. We automatically track where your business ranks on Google and whether AI assistants recommend you – and deliver ready-made suggestions to help you get found.',
      benefits: [
        { title: 'Google positions', desc: 'Where you rank on Google for your keywords – over time and compared with up to three competitors.' },
        { title: 'AI visibility', desc: 'We check whether ChatGPT, Gemini, Claude and Perplexity mention your business when customers ask for your service.' },
        { title: 'Technical check', desc: 'Speed, errors and Google readiness of your website – with a clear list of what to fix.' },
        { title: 'Suggestions', desc: 'Up to five ready-made suggestions per run: page title, description, FAQ, business details and copy. You decide what goes live.' },
        { title: 'PDF report', desc: 'All results and trends in one PDF, sent regularly by email if you like.' },
        { title: 'Full cost control', desc: 'No subscription, no minimum term, no additional charges: you buy credits and set a monthly cap.' },
      ],
      packages: [
        { name: 'Free analysis', price: '€0', minPrice: 0, desc: 'Quick check of your home page in about 30 seconds: technology, mobile loading time, details for Google and AI.' },
        { name: 'Google positions', price: '50 credits', minPrice: 0.5, desc: 'Per keyword and run, up to 10 keywords per website. Weekly to quarterly, or on demand.' },
        { name: 'AI visibility', price: '100 credits', minPrice: 1, desc: 'Per question and run, checked in ChatGPT, Gemini, Claude and Perplexity. Up to 10 questions per website.' },
        { name: 'Technical check', price: '300 credits', minPrice: 3, desc: 'Per run: speed, errors and Google readiness of your website.' },
        { name: 'Suggestions', price: '500 credits', minPrice: 5, desc: 'Per run: up to five ready-made suggestions for page title, description, FAQ, business details and copy.' },
        { name: 'PDF report', price: '500 credits', minPrice: 5, desc: 'Per report: all results and trends as a PDF, by email.' },
      ],
      priceNote:
        '€1 = 100 credits, net, plus VAT; for businesses only. You only pay for what you use: 500 credits are included, after that you buy credits from €5. One credit account covers all services. Nothing runs without credits – there are never additional charges.',
      example: {
        label: 'Typical use',
        value: 'around 3,000 credits per month',
        desc: '10 keywords every two weeks, 10 AI questions, technical check and report every month plus suggestions every three months. That is around €30. No subscription, no minimum term.',
      },
      steps: [
        { title: 'Free analysis', desc: 'Enter your website and see where it stands in 30 seconds.' },
        { title: 'Sign up', desc: 'Create an account, receive 500 free credits, add keywords and competitors.' },
        { title: 'Set the schedule', desc: 'You decide what runs how often – or start single runs on demand.' },
        { title: 'Improve', desc: 'You receive results, suggestions and reports and see how your positions develop.' },
      ],
      faq: [
        { q: 'What does AI visibility mean?', a: 'More and more people ask ChatGPT, Gemini, Claude or Perplexity for a business nearby. AI visibility shows whether your business is mentioned in those answers – and what you can do about it.' },
        { q: 'How much does Google & AI visibility cost?', a: 'There is no subscription. You pay per run with credits (€1 = 100 credits): Google positions 50 credits per keyword, AI visibility 100 credits per question, technical check 300 credits, suggestions and report 500 credits each. 500 credits are included. All prices net.' },
        { q: 'Is there a minimum term?', a: 'No. There is neither a subscription nor a minimum term. Nothing runs without credits, and there are never additional charges.' },
        { q: 'Do I have to change my website?', a: 'Not for the tracking. You receive the suggestions ready to use and decide yourself what goes live.' },
      ],
      link: { label: 'Start free analysis (in German)', href: 'https://app.westagentur.de/llms-check' },
    },
    blog: {
      path: '/en/ai-blog',
      navLabel: 'AI blog',
      title: 'AI Blog: Posts That Write Themselves | Westagentur',
      description:
        'New blog posts answering real customer questions, written for Google and AI assistants. Published only after your approval. No subscription, 150 credits (€1.50) per post.',
      h1: 'A blog that writes itself',
      intro:
        'Customers ask Google and ChatGPT questions your business can answer. Our AI blog regularly writes posts for your website and publishes them once you approve. Posts are written in German.',
      benefits: [
        { title: 'Real customer questions', desc: 'Topics come from your keywords and AI questions. You can queue your own topics too.' },
        { title: 'For Google and AI', desc: 'Every post starts with a short answer and has clear sub-questions plus an FAQ with structured data.' },
        { title: 'You approve', desc: 'Only what you approve goes live. If you prefer, you can switch on publishing without approval.' },
        { title: 'Checked copy', desc: 'We check automatically before handing over: no wrong phone number, no copy of other posts.' },
        { title: 'One integration', desc: 'As regular posts via the WordPress plugin, or with two lines of code on any other website.' },
        { title: 'Full cost control', desc: 'You decide how often posts are written and set a monthly cap. No subscription.' },
      ],
      packages: [
        { name: 'AI blog', price: '150 credits', minPrice: 1.5, desc: 'Per post, which is €1.50. Weekly, every two weeks, monthly or on demand.' },
      ],
      priceNote:
        '€1 = 100 credits, net, plus VAT; for businesses only. 500 credits are included to start. The same credit account covers all services. If no usable post is produced, you get your credits back.',
      steps: [
        { title: 'Sign up', desc: 'Create an account, add your website and receive 500 free credits.' },
        { title: 'Connect', desc: 'Install the WordPress plugin or add the code to your blog page.' },
        { title: 'Read and approve', desc: 'You get an email when a post is ready and can edit it.' },
        { title: 'Online', desc: 'The post appears on your website. You can take it down at any time.' },
      ],
      faq: [
        { q: 'Do I have to read every post?', a: 'We recommend it: only you know your business in detail. If you prefer not to, you can switch on publishing without approval and take responsibility for the content.' },
        { q: 'Does it work without WordPress?', a: 'Yes, with two lines of code on any website. The browser then loads the posts. Google can read this, many AI assistants cannot. With the WordPress plugin or on our hosting the posts are part of your website, which works better.' },
        { q: 'Does the blog guarantee better Google rankings?', a: 'No, nobody can promise that. Good answers to real questions improve your chances of being found and cited.' },
        { q: 'What happens to the posts if I stop?', a: 'In WordPress they remain as regular posts, even if you delete the plugin.' },
      ],
      link: { label: 'Create account (in German)', href: 'https://app.westagentur.de/registrieren' },
    },
  },
};
