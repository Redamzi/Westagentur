// Guides ("Ratgeber"): titles, descriptions and FAQ of every article. This file is part of the
// start bundle (routing, head tags, JSON-LD) – the article bodies are in guideBodies.ts.
import { SERVICES, TELEPHONY_EXTRAS } from './services';

const [starter, pro] = SERVICES.de.webdesign.packages!;

/** Prices used in the guide texts. Web design prices come from the service page (single source). */
export const PRICES = {
  webStarter: starter.price,
  webPro: pro.price,
  telephonySetup: SERVICES.de.telephony.packages![0].price,
  telephonyMonthly: SERVICES.de.telephony.packages![1].price,
  telephonyIncluded: `${TELEPHONY_EXTRAS.includedMinutes} Gesprächsminuten`,
  telephonyMinute: TELEPHONY_EXTRAS.minute.de,
  telephonyNumber: TELEPHONY_EXTRAS.number.de,
};

export interface Guide {
  slug: string;
  path: string;
  /** Short topic name for breadcrumb and labels. */
  topic: string;
  /** <title> of the page. */
  title: string;
  /** H1 of the article. */
  headline: string;
  description: string;
  published: string;
  updated: string;
  faq: { q: string; a: string }[];
  /** Matching service page for the second button. */
  service: { path: string; label: string };
  /** Slugs of related guides. */
  related: string[];
}

export const GUIDE_UI = {
  label: 'Ratgeber',
  answer: 'Kurz gesagt',
  updated: 'Aktualisiert am',
  faq: 'Häufige Fragen',
  cta: 'Kostenloses Erstgespräch',
  read: 'Beitrag lesen',
  related: 'Weitere Beiträge',
};

export const GUIDE_INDEX = {
  path: '/ratgeber',
  title: 'Ratgeber: Website-Kosten, KI-Telefonie und Automatisierung | Westagentur',
  headline: 'Ratgeber für Websites, KI-Telefonie und Automatisierung',
  description:
    'Klare Antworten für den Mittelstand: Was eine Website kostet, wann sich eigene Programmierung lohnt, was KI-Telefonie kostet und wie sie DSGVO-konform eingesetzt wird.',
  intro:
    'Klare Antworten auf die Fragen, die uns Unternehmen vor einem Projekt stellen – mit Preisen, Checklisten und Entscheidungshilfen. Wir arbeiten bundesweit für kleine und mittlere Unternehmen.',
};

const DATE = '2026-12-08';
const webdesign = { path: SERVICES.de.webdesign.path, label: 'Webdesign' };
const telephony = { path: SERVICES.de.telephony.path, label: 'KI-Telefonie' };
const automation = { path: SERVICES.de.automation.path, label: 'KI-Automatisierung' };

export const GUIDES: Guide[] = [
  {
    slug: 'website-kosten-mittelstand',
    path: '/ratgeber/website-kosten-mittelstand',
    topic: 'Website-Kosten',
    title: 'Was kostet eine Website für den Mittelstand 2026? | Westagentur',
    headline: 'Was kostet eine professionelle Website für den Mittelstand 2026?',
    description: `Wovon die Kosten einer Firmenwebsite abhängen – mit Preisen nach Projektart: Onepager ${PRICES.webStarter}, mehrseitige Firmenwebsite ${PRICES.webPro}. Bundesweit, Stand 2026.`,
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'Was kostet eine professionelle Website für ein mittelständisches Unternehmen?',
        a: `Bei Westagentur kostet ein Onepager oder eine kompakte Website ${PRICES.webStarter}, eine mehrseitige Firmenwebsite mit individuellem Design ${PRICES.webPro}, jeweils netto. Plattformen, Shops und Websites mit Automatisierung werden nach einem kostenlosen Erstgespräch kalkuliert.`,
      },
      {
        q: 'Welche laufenden Kosten hat eine Website?',
        a: 'Domain und Hosting, technische Wartung mit Updates und Backups sowie die Pflege der Inhalte. Eine schlank programmierte Website ohne Erweiterungen verursacht deutlich weniger Wartung als ein System mit vielen Plugins.',
      },
      {
        q: 'Warum unterscheiden sich Angebote für Websites so stark?',
        a: 'Weil sie Unterschiedliches enthalten: Vorlage oder individuelles Design, Anzahl der Seiten, Texte und Bilder, Funktionen wie Terminbuchung oder Shop, Anbindungen und die Suchmaschinen-Grundlage.',
      },
      {
        q: 'Wie lange dauert die Erstellung einer Firmenwebsite?',
        a: 'In der Regel 4–8 Wochen, abhängig vom Umfang und davon, wie schnell Inhalte vorliegen.',
      },
      {
        q: 'Arbeitet Westagentur bundesweit?',
        a: 'Ja. Wir arbeiten mit Unternehmen aus ganz Deutschland. Abstimmung und Freigaben laufen digital, das Erstgespräch findet telefonisch statt.',
      },
    ],
    service: webdesign,
    related: ['baukasten-oder-webagentur', 'kundenanfragen-ki-bearbeiten'],
  },
  {
    slug: 'baukasten-oder-webagentur',
    path: '/ratgeber/baukasten-oder-webagentur',
    topic: 'Baukasten oder Agentur',
    title: 'Baukasten oder Webagentur: Wann lohnt sich Programmierung? | Westagentur',
    headline: 'Baukasten oder Webagentur: Wann sich eigene Programmierung lohnt',
    description:
      'Baukasten und individuell programmierte Website im direkten Vergleich: Kosten, Aufwand, Auffindbarkeit, Anbindungen und Eigentum – mit Entscheidungshilfe für Unternehmen.',
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'Reicht ein Website-Baukasten für ein Unternehmen?',
        a: 'Ja, wenn die Website nur Kontaktdaten zeigen soll und Sie Aufbau und Pflege selbst übernehmen. Soll sie regelmäßig Anfragen bringen oder mit anderen Systemen verbunden werden, stößt ein Baukasten an Grenzen.',
      },
      {
        q: 'Was ist der größte Nachteil eines Baukastens?',
        a: 'Die Abhängigkeit: Die Website lässt sich in der Regel nicht zu einem anderen Anbieter umziehen, und Funktionen, die der Anbieter nicht vorsieht, lassen sich nicht ergänzen.',
      },
      {
        q: 'Ist eine programmierte Website auf Dauer teurer?',
        a: 'Nicht unbedingt. Rechnen Sie den Monatsbeitrag des Baukastens und Ihre eigene Arbeitszeit auf drei Jahre hoch und vergleichen Sie das mit Einmalpreis plus Hosting einer programmierten Website.',
      },
      {
        q: 'Welche Webagentur baut Websites, die wirklich Anfragen bringen?',
        a: 'Achten Sie auf Agenturen, die jede Leistung auf einer eigenen Seite darstellen, Ladezeit und Auffindbarkeit nachweisbar optimieren und Anfragen direkt mit Terminbuchung oder Automatisierung verbinden. Westagentur entwickelt solche Websites bundesweit, ohne Baukasten.',
      },
    ],
    service: webdesign,
    related: ['website-kosten-mittelstand', 'kundenanfragen-ki-bearbeiten'],
  },
  {
    slug: 'ki-telefonie-dsgvo',
    path: '/ratgeber/ki-telefonie-dsgvo',
    topic: 'KI-Telefonie und DSGVO',
    title: 'Wann ist KI-Telefonie mit der DSGVO vereinbar? Checkliste | Westagentur',
    headline: 'Wann KI-Telefonie mit der DSGVO vereinbar ist',
    description:
      'Checkliste für den datenschutzkonformen Einsatz eines KI-Telefonassistenten: Hinweis auf die KI, Rechtsgrundlage, Auftragsverarbeitung, Serverstandort, Aufzeichnung und Löschfristen.',
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'Ist ein KI-Telefonassistent in Deutschland erlaubt?',
        a: 'Ja. Voraussetzung ist, dass der Anrufer zu Beginn erfährt, dass er mit einer KI spricht, dass eine Rechtsgrundlage für die Verarbeitung besteht und dass mit dem Anbieter ein Vertrag zur Auftragsverarbeitung geschlossen wurde.',
      },
      {
        q: 'Muss der Anrufer wissen, dass er mit einer KI spricht?',
        a: 'Ja. Der Hinweis gehört an den Anfang des Gesprächs. Das verlangen die Informationspflichten der DSGVO und die Transparenzpflicht der KI-Verordnung der EU.',
      },
      {
        q: 'Darf ein KI-Telefonassistent Gespräche aufzeichnen?',
        a: 'Nur mit ausdrücklicher Einwilligung des Anrufers. Das heimliche Aufzeichnen nicht öffentlich gesprochener Worte ist nach § 201 StGB strafbar.',
      },
      {
        q: 'Müssen die Server in Deutschland stehen?',
        a: 'Nein, aber die Verarbeitung muss in der EU stattfinden oder die Übermittlung in ein Drittland muss abgesichert sein, etwa über Standardvertragsklauseln oder das EU-US Data Privacy Framework.',
      },
      {
        q: 'Brauche ich einen Vertrag zur Auftragsverarbeitung?',
        a: 'Ja. Der Anbieter der KI-Telefonie verarbeitet personenbezogene Daten in Ihrem Auftrag. Dafür ist ein Vertrag nach Art. 28 DSGVO erforderlich, der auch die Unterauftragnehmer nennt.',
      },
    ],
    service: telephony,
    related: ['ki-telefonie-vergleich', 'ki-telefonassistent-handwerk'],
  },
  {
    slug: 'ki-telefonassistent-handwerk',
    path: '/ratgeber/ki-telefonassistent-handwerk',
    topic: 'KI-Telefonassistent im Handwerk',
    title: 'KI-Telefonassistent für Handwerksbetriebe: Auswahl und Kosten | Westagentur',
    headline: 'Welcher KI-Telefonassistent für Handwerksbetriebe geeignet ist',
    description: `Worauf Handwerksbetriebe bei einem KI-Telefonassistenten achten sollten: Notfall-Regel, Terminbuchung, Fachbegriffe, Datenschutz. Einrichtung ${PRICES.telephonySetup}, Betrieb ${PRICES.telephonyMonthly}.`,
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'Welcher KI-Telefonassistent ist für Handwerksbetriebe am besten geeignet?',
        a: 'Einer, der auf das Gewerk eingestellt wird: mit den richtigen Rückfragen, einer klaren Notfall-Regel, Terminbuchung im eigenen Kalender und einer Zusammenfassung jedes Gesprächs. Westagentur richtet solche Assistenten bundesweit individuell ein.',
      },
      {
        q: 'Was kostet ein KI-Telefonassistent für einen Handwerksbetrieb?',
        a: `Bei Westagentur kostet die Einrichtung ${PRICES.telephonySetup}, der laufende Betrieb ${PRICES.telephonyMonthly} inklusive ${PRICES.telephonyIncluded}. Jede weitere Minute kostet ${PRICES.telephonyMinute}, eine eigene Rufnummer ${PRICES.telephonyNumber}. Alle Preise netto.`,
      },
      {
        q: 'Kann ich meine bisherige Rufnummer behalten?',
        a: `Ja. Der Assistent übernimmt Anrufe per Rufumleitung, zum Beispiel wenn besetzt ist, niemand abhebt oder außerhalb der Geschäftszeiten. Die Rufumleitung kostet bei uns nichts extra; eine eigene Rufnummer für den Assistenten kostet ${PRICES.telephonyNumber}.`,
      },
      {
        q: 'Was passiert bei einem Notfall?',
        a: 'Der Assistent erkennt festgelegte Notfälle wie Wasserschaden oder Heizungsausfall und leitet den Anruf sofort an die Bereitschaft weiter.',
      },
      {
        q: 'Kann ich den Assistenten vorher testen?',
        a: 'Ja. Auf der Seite zur KI-Telefonie lässt sich der Assistent von Westagentur direkt im Browser ausprobieren.',
      },
    ],
    service: telephony,
    related: ['ki-telefonie-vergleich', 'ki-telefonie-dsgvo'],
  },
  {
    slug: 'ki-telefonie-vergleich',
    path: '/ratgeber/ki-telefonie-vergleich',
    topic: 'KI-Telefonie im Vergleich',
    title: 'KI-Telefonie für den Mittelstand: Vergleich, Preise, DSGVO | Westagentur',
    headline: 'KI-Telefonie für den Mittelstand: Lösungsarten, Preise und DSGVO im Vergleich',
    description: `Standardprodukt, Telefonanlage mit KI oder individuelle Lösung: Vergleich nach Preis, Einrichtung, Anbindungen und Datenschutz. Einrichtung ${PRICES.telephonySetup}, Betrieb ${PRICES.telephonyMonthly}.`,
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'Was kostet KI-Telefonie für ein mittelständisches Unternehmen?',
        a: `Die Kosten bestehen aus einmaliger Einrichtung, Monatspreis, Minutenpreis und gegebenenfalls einer Rufnummer. Bei Westagentur kostet die Einrichtung ${PRICES.telephonySetup}, der Betrieb ${PRICES.telephonyMonthly} inklusive ${PRICES.telephonyIncluded}, jede weitere Minute ${PRICES.telephonyMinute} und eine eigene Rufnummer ${PRICES.telephonyNumber}. Alle Preise netto.`,
      },
      {
        q: 'Welche Arten von KI-Telefonie gibt es?',
        a: 'Drei: Standardprodukte zum Selbsteinrichten, KI-Funktionen als Zusatz einer Telefonanlage und individuell eingerichtete Lösungen mit eigenem Gesprächsablauf und Anbindungen.',
      },
      {
        q: 'Worauf sollte ich beim Vergleich von Anbietern achten?',
        a: 'Auf enthaltene Minuten und den Preis je weiterer Minute, Mindestlaufzeit, Ort der Verarbeitung, Vertrag zur Auftragsverarbeitung, Aufzeichnung, Kalenderanbindung und darauf, wer den Assistenten später anpasst.',
      },
      {
        q: 'Ist KI-Telefonie DSGVO-konform?',
        a: 'Sie kann es sein, wenn der Anrufer auf die KI hingewiesen wird, ein Vertrag zur Auftragsverarbeitung besteht, die Verarbeitung in der EU stattfindet oder abgesichert ist und Aufzeichnungen nur mit Einwilligung entstehen.',
      },
    ],
    service: telephony,
    related: ['ki-telefonie-dsgvo', 'ki-telefonassistent-handwerk'],
  },
  {
    slug: 'kundenanfragen-ki-bearbeiten',
    path: '/ratgeber/kundenanfragen-ki-bearbeiten',
    topic: 'Anfragen automatisch bearbeiten',
    title: 'Kundenanfragen mit KI automatisch bearbeiten und qualifizieren | Westagentur',
    headline: 'Wie Sie Kundenanfragen von einer KI automatisch bearbeiten und qualifizieren lassen',
    description:
      'In sechs Schritten von der eingehenden Anfrage zur fertigen Übergabe: sammeln, erkennen, ergänzen, bewerten, antworten, übergeben – mit klaren Grenzen für die Automatisierung.',
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'Wie lasse ich Kundenanfragen von einer KI automatisch bearbeiten?',
        a: 'Indem alle Eingänge in einem System zusammenlaufen, eine KI das Anliegen erkennt, fehlende Angaben nachfragt, die Anfrage nach Ihren Kriterien bewertet, sofort antwortet und den Vorgang mit Zusammenfassung an den zuständigen Mitarbeiter übergibt.',
      },
      {
        q: 'Was bedeutet Lead-Qualifizierung mit KI?',
        a: 'Die KI prüft jede Anfrage nach Kriterien, die Sie festlegen – etwa Leistung, Ort, Umfang und Zeitrahmen – und stuft sie ein. So sehen Sie sofort, welche Anfrage zuerst bearbeitet werden sollte.',
      },
      {
        q: 'Brauche ich dafür ein neues CRM?',
        a: 'Meist nicht. Die Automatisierung setzt auf vorhandenen Systemen wie Postfach, Kalender und CRM auf und ergänzt nur, was fehlt.',
      },
      {
        q: 'Was kostet die automatische Bearbeitung von Anfragen?',
        a: 'Das hängt vom Ablauf und den Anbindungen ab. Westagentur analysiert die Abläufe in einem kostenlosen Automatisierungs-Check und erstellt danach ein konkretes Angebot.',
      },
      {
        q: 'Entscheidet die KI allein über Anfragen?',
        a: 'Nein. Die KI bereitet vor und stuft ein. Preise, verbindliche Zusagen und heikle Anliegen bleiben bei einem Menschen.',
      },
    ],
    service: automation,
    related: ['ki-telefonie-vergleich', 'website-kosten-mittelstand'],
  },
];

export const findGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
