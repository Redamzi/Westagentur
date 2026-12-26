import type { Lang } from '../seo/site';

/** Layout texts of the Google & AI visibility page. Facts come from SERVICES[lang].visibility. */
export interface VisibilityFeature {
  key: 'ai' | 'rank' | 'tech' | 'suggest';
  title: string;
  sub: string;
  points: { title: string; desc: string }[];
}

export const VISIBILITY_TEXT: Record<Lang, {
  note: string;
  facts: string[];
  featuresTitle: string;
  featuresSub: string;
  features: VisibilityFeature[];
  example: string;
}> = {
  de: {
    note: '5 € Startguthaben geschenkt · kein Abo',
    facts: ['Kein Abo', 'Keine Mindestlaufzeit', 'Höchstbetrag je Monat festlegen', 'Nie eine Nachforderung'],
    featuresTitle: 'Messen, vergleichen, verbessern',
    featuresSub: 'Vier Bausteine, die Sie einzeln nutzen oder automatisch laufen lassen.',
    example: 'Beispiel',
    features: [
      {
        key: 'ai',
        title: 'KI-Sichtbarkeit',
        sub: 'Empfehlen KI-Assistenten Ihren Betrieb?',
        points: [
          { title: 'Vier Assistenten geprüft', desc: 'Wir fragen ChatGPT, Gemini, Claude und Perplexity und sehen nach, ob Ihr Betrieb genannt wird.' },
          { title: 'Ihre eigenen Fragen', desc: 'Bis zu 10 Fragen je Website – so, wie Kunden nach Ihrer Leistung fragen.' },
          { title: 'Wissen, was zu tun ist', desc: 'Sie sehen, wo Sie fehlen, und was Sie dafür tun können, genannt zu werden.' },
        ],
      },
      {
        key: 'rank',
        title: 'Google-Plätze',
        sub: 'Auf welchem Platz stehen Sie für Ihre Suchbegriffe?',
        points: [
          { title: 'Bis zu 10 Suchbegriffe', desc: 'Je Website legen Sie fest, wofür Sie gefunden werden wollen.' },
          { title: 'Verlauf und Vergleich', desc: 'Ihre Plätze im Verlauf und im Vergleich mit bis zu drei Mitbewerbern.' },
          { title: 'Ihr Rhythmus', desc: 'Wöchentlich bis vierteljährlich – oder einzelne Läufe von Hand.' },
        ],
      },
      {
        key: 'tech',
        title: 'Technik-Check',
        sub: 'Ist Ihre Website schnell und für Google in Ordnung?',
        points: [
          { title: 'Geschwindigkeit', desc: 'Wie schnell Ihre Website lädt.' },
          { title: 'Fehler', desc: 'Was auf Ihrer Website nicht funktioniert.' },
          { title: 'Klare Liste', desc: 'Google-Tauglichkeit geprüft – mit klarer Liste, was zu tun ist.' },
        ],
      },
      {
        key: 'suggest',
        title: 'Vorschläge & Bericht',
        sub: 'Fertig formuliert statt nur gemessen.',
        points: [
          { title: 'Bis zu fünf Vorschläge je Lauf', desc: 'Für Seitentitel, Beschreibung, FAQ, Firmendaten und Texte.' },
          { title: 'Sie entscheiden', desc: 'Die Vorschläge kommen fertig formuliert. Was eingebaut wird, bestimmen Sie.' },
          { title: 'Bericht als PDF', desc: 'Alle Ergebnisse und Verläufe als PDF, auf Wunsch regelmäßig per E-Mail.' },
        ],
      },
    ],
  },
  en: {
    note: '€5 starting credit included · no subscription',
    facts: ['No subscription', 'No minimum term', 'Set a monthly cap', 'Never additional charges'],
    featuresTitle: 'Track, compare, improve',
    featuresSub: 'Four building blocks you can use one by one or run automatically.',
    example: 'Example',
    features: [
      {
        key: 'ai',
        title: 'AI visibility',
        sub: 'Do AI assistants recommend your business?',
        points: [
          { title: 'Four assistants checked', desc: 'We ask ChatGPT, Gemini, Claude and Perplexity and see whether your business is mentioned.' },
          { title: 'Your own questions', desc: 'Up to 10 questions per website – the way customers ask for your service.' },
          { title: 'Know what to do', desc: 'You see where you are missing and what you can do to be mentioned.' },
        ],
      },
      {
        key: 'rank',
        title: 'Google positions',
        sub: 'Where do you rank for your keywords?',
        points: [
          { title: 'Up to 10 keywords', desc: 'Per website you decide what you want to be found for.' },
          { title: 'Trend and comparison', desc: 'Your positions over time and compared with up to three competitors.' },
          { title: 'Your schedule', desc: 'Weekly to quarterly – or single runs on demand.' },
        ],
      },
      {
        key: 'tech',
        title: 'Technical check',
        sub: 'Is your website fast and ready for Google?',
        points: [
          { title: 'Speed', desc: 'How fast your website loads.' },
          { title: 'Errors', desc: 'What does not work on your website.' },
          { title: 'A clear list', desc: 'Google readiness checked – with a clear list of what to fix.' },
        ],
      },
      {
        key: 'suggest',
        title: 'Suggestions & report',
        sub: 'Ready-made wording instead of numbers only.',
        points: [
          { title: 'Up to five suggestions per run', desc: 'For page title, description, FAQ, business details and copy.' },
          { title: 'You decide', desc: 'The suggestions arrive ready to use. What goes live is up to you.' },
          { title: 'PDF report', desc: 'All results and trends as a PDF, sent regularly by email if you like.' },
        ],
      },
    ],
  },
};
