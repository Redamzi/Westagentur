// Article bodies of the guides. Loaded together with the guide page only (see lazyPages.tsx),
// so the start page does not ship them. Titles, descriptions and FAQ are in guides.ts.
import { PRICES } from './guides';
import { TELEPHONY_EXTRAS } from './services';

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
  /** Small print below the section, e.g. the date of a price comparison. */
  note?: string;
}

export interface GuideBody {
  /** Direct answer to the question of the article, shown first. */
  answer: string;
  sections: GuideSection[];
}

export const GUIDE_BODIES: Record<string, GuideBody> = {
  'website-kosten-mittelstand': {
    answer: `Eine professionelle Firmenwebsite kostet bei uns ${PRICES.webStarter} als Onepager oder kompakte Website und ${PRICES.webPro} als mehrseitiger Auftritt mit individuellem Design. Der Endpreis hängt vor allem von vier Dingen ab: Umfang, Design, Inhalten und Funktionen. Plattformen, Shops und individuelle Software kalkulieren wir nach einem kostenlosen Erstgespräch.`,
    sections: [
      {
        heading: 'Preise nach Projektart',
        table: {
          head: ['Projektart', 'Typischer Umfang', 'Preis bei Westagentur'],
          rows: [
            ['Onepager / kompakte Website', 'Eine lange Seite oder wenige Unterseiten, Kontaktformular, Rechtstexte eingebunden', PRICES.webStarter],
            ['Mehrseitige Firmenwebsite', 'Individuelles Design, Leistungsseiten, SEO-Struktur, Formulare oder Terminbuchung', PRICES.webPro],
            ['Website mit Automatisierung', 'Wie oben, zusätzlich Anbindung an Kalender, CRM, E-Mail oder KI-Assistent', 'Angebot nach Erstgespräch'],
            ['Plattform, Portal, Shop', 'Nutzerkonten, Zahlungen, eigene Geschäftslogik', 'Angebot nach Erstgespräch'],
          ],
        },
        note: 'Alle Preise sind Netto-Einstiegspreise zuzüglich Umsatzsteuer. Stand: Dezember 2026.',
      },
      {
        heading: 'Wovon die Kosten einer Firmenwebsite abhängen',
        paragraphs: ['Zwei Angebote für „eine Website“ können weit auseinanderliegen, weil sie Unterschiedliches enthalten. Diese Punkte bestimmen den Preis:'],
        list: [
          'Umfang: Anzahl der Seiten und Seitentypen. Zehn Leistungsseiten mit eigenem Aufbau kosten mehr als zehn Seiten nach demselben Muster.',
          'Design: Ein individuell entworfener Auftritt braucht mehr Zeit als eine angepasste Vorlage, hebt Sie aber vom Wettbewerb ab.',
          'Inhalte: Liefern Sie Texte und Bilder, oder sollen sie erstellt werden? Fehlende Inhalte sind der häufigste Grund für Verzögerungen.',
          'Funktionen: Terminbuchung, Angebotsrechner, Mehrsprachigkeit, Kundenbereich oder Shop erhöhen den Aufwand deutlich.',
          'Anbindungen: Schnittstellen zu Kalender, CRM, Warenwirtschaft oder Telefonassistent müssen entwickelt und getestet werden.',
          'Suchmaschinen-Grundlage: Saubere Seitenstruktur, Meta-Daten, strukturierte Daten und kurze Ladezeiten gehören in ein gutes Angebot.',
          'Recht und Barrierefreiheit: Datenschutzkonforme Einbindung von Schriften und Diensten, bedienbar mit Tastatur und Screenreader.',
        ],
      },
      {
        heading: 'Laufende Kosten nach dem Start',
        paragraphs: [
          'Zum einmaligen Preis kommen laufende Posten: Domain und Hosting, technische Wartung mit Updates und Backups sowie die Pflege der Inhalte. Wie hoch diese ausfallen, hängt von der Technik ab. Ein System mit vielen Erweiterungen braucht regelmäßig Updates; eine schlank programmierte Website ohne Erweiterungen verursacht deutlich weniger Wartung.',
          'Fragen Sie bei jedem Angebot nach, welche laufenden Kosten entstehen, ob eine Mindestlaufzeit gilt und ob die Website Ihnen gehört, wenn Sie den Anbieter wechseln.',
        ],
      },
      {
        heading: 'So vergleichen Sie Angebote richtig',
        list: [
          'Ist das Design individuell oder eine Vorlage?',
          'Wie viele Seiten und Korrekturrunden sind enthalten?',
          'Wer schreibt die Texte, wer liefert die Bilder?',
          'Sind Suchmaschinen-Grundlage, Ladezeit-Optimierung und mobile Darstellung enthalten?',
          'Sind Impressum, Datenschutzerklärung und Einwilligungen berücksichtigt?',
          'Wem gehören Code, Inhalte und Domain?',
          'Kauf oder Miete: Was zahlen Sie über drei Jahre insgesamt?',
        ],
      },
      {
        heading: 'Wann sich die Investition rechnet',
        paragraphs: [
          'Entscheidend ist nicht der Preis der Website, sondern was eine Anfrage für Ihr Unternehmen wert ist. Rechnen Sie mit Ihren eigenen Zahlen: durchschnittlicher Auftragswert, Anteil der Anfragen, aus denen ein Auftrag wird, und Anzahl der zusätzlichen Anfragen, die Sie pro Monat erwarten. Daraus ergibt sich, nach wie vielen Aufträgen die Website bezahlt ist.',
          'Eine Website bringt nur dann Anfragen, wenn sie gefunden wird, schnell lädt und Besucher klar zum nächsten Schritt führt. Genau darauf legen wir jede Seite aus.',
        ],
      },
    ],
  },

  'baukasten-oder-webagentur': {
    answer:
      'Ein Baukasten reicht, wenn Sie schnell eine einfache Visitenkarte im Netz brauchen und Zeit haben, sie selbst zu pflegen. Eigene Programmierung lohnt sich, sobald die Website Anfragen bringen soll, in Suchmaschinen und KI-Antworten gefunden werden muss oder mit Kalender, CRM oder anderen Systemen verbunden wird.',
    sections: [
      {
        heading: 'Der Vergleich auf einen Blick',
        table: {
          head: ['Kriterium', 'Baukasten', 'Eigene Programmierung'],
          rows: [
            ['Kosten', 'Niedriger Monatsbeitrag, dauerhaft', `Einmalig ${PRICES.webStarter}, danach geringe laufende Kosten`],
            ['Zeit bis zum Start', 'Wenige Tage, wenn Sie selbst bauen', 'In der Regel 4–8 Wochen'],
            ['Eigener Aufwand', 'Hoch: Aufbau, Texte, Pflege liegen bei Ihnen', 'Gering: Abstimmung und Freigaben'],
            ['Design', 'Vorlage mit begrenzter Anpassung', 'Individuell auf Marke und Zielgruppe'],
            ['Ladezeit', 'Abhängig vom Anbieter, kaum beeinflussbar', 'Gezielt optimierbar'],
            ['Auffindbarkeit', 'Grundfunktionen vorhanden', 'Seitenstruktur, strukturierte Daten und Inhalte frei gestaltbar'],
            ['Anbindungen', 'Nur, was der Anbieter vorsieht', 'Jede Schnittstelle möglich'],
            ['Eigentum', 'Website bleibt beim Anbieter, Umzug kaum möglich', 'Code und Inhalte gehören Ihnen'],
          ],
        },
      },
      {
        heading: 'Wann ein Baukasten die richtige Wahl ist',
        list: [
          'Sie gründen gerade und brauchen zunächst nur eine Adresse im Netz.',
          'Sie haben Zeit und Lust, Aufbau und Pflege selbst zu übernehmen.',
          'Die Website muss keine Anfragen erzeugen, sondern nur Kontaktdaten zeigen.',
          'Sie brauchen keine Anbindung an andere Systeme.',
        ],
      },
      {
        heading: 'Wann sich eigene Programmierung lohnt',
        list: [
          'Die Website soll regelmäßig Anfragen bringen und ist Teil Ihres Vertriebs.',
          'Sie stehen im Wettbewerb um Suchbegriffe und wollen in Suchmaschinen und KI-Antworten genannt werden.',
          'Anfragen sollen automatisch weiterverarbeitet werden: Terminbuchung, Rückruf, Angebot, Nachfassen.',
          'Sie brauchen Funktionen, die kein Baukasten vorsieht, etwa einen Rechner, ein Kundenportal oder Mehrsprachigkeit.',
          'Sie wollen unabhängig bleiben und die Website jederzeit zu einem anderen Hoster umziehen können.',
        ],
      },
      {
        heading: 'Was eine Website braucht, damit Anfragen kommen',
        paragraphs: ['Ob Baukasten oder Agentur: Diese Punkte entscheiden, ob aus Besuchern Anfragen werden.'],
        list: [
          'Eine klare Aussage im ersten Bildschirm: Was bieten Sie an, für wen, und was ist der nächste Schritt?',
          'Eine eigene Seite je Leistung statt einer Sammelseite.',
          'Kurze Ladezeit, auch auf dem Smartphone im Mobilfunknetz.',
          'Ein einfacher Weg zur Anfrage: Formular, Terminbuchung oder Rückruf ohne Umwege.',
          'Antworten auf die Fragen, die Kunden vor dem Kauf wirklich stellen, einschließlich Preisen.',
          'Nachweise: Referenzen, Fallstudien, nachvollziehbare Ergebnisse.',
        ],
      },
      {
        heading: 'Die Gesamtkosten über drei Jahre vergleichen',
        paragraphs: [
          'Baukästen wirken günstig, weil der Monatsbeitrag klein ist. Rechnen Sie den Beitrag auf drei Jahre hoch und addieren Sie Ihre eigene Arbeitszeit für Aufbau und Pflege zu Ihrem Stundensatz. Stellen Sie diesem Betrag den Einmalpreis einer programmierten Website plus Hosting gegenüber. Erst dieser Vergleich zeigt, welche Lösung für Sie günstiger ist.',
        ],
      },
    ],
  },

  'ki-telefonie-dsgvo': {
    answer:
      'KI-Telefonie ist mit der DSGVO vereinbar, wenn fünf Voraussetzungen erfüllt sind: Der Anrufer erfährt zu Beginn, dass er mit einer KI spricht; es gibt eine Rechtsgrundlage für die Verarbeitung; mit dem Anbieter besteht ein Vertrag zur Auftragsverarbeitung; die Übermittlung in Länder außerhalb der EU ist abgesichert; und Aufzeichnungen entstehen nur mit Einwilligung und werden nach festen Fristen gelöscht.',
    sections: [
      {
        heading: 'Die Checkliste vor dem Start',
        table: {
          head: ['Punkt', 'Was erfüllt sein muss'],
          rows: [
            ['Transparenz', 'Der Assistent stellt sich zu Beginn als KI vor. Das verlangt neben der DSGVO auch die KI-Verordnung der EU.'],
            ['Rechtsgrundlage', 'Meist Vertragsanbahnung oder berechtigtes Interesse (Art. 6 Abs. 1 lit. b oder f DSGVO), etwa bei Terminwünschen und Anfragen.'],
            ['Auftragsverarbeitung', 'Vertrag nach Art. 28 DSGVO mit dem Anbieter der Telefonie und allen Unterauftragnehmern für Spracherkennung, Sprachmodell und Sprachausgabe.'],
            ['Ort der Verarbeitung', 'Verarbeitung in der EU oder abgesicherte Übermittlung in Drittländer, zum Beispiel über Standardvertragsklauseln oder das EU-US Data Privacy Framework.'],
            ['Aufzeichnung', 'Mitschnitte nur nach ausdrücklicher Einwilligung des Anrufers. Das heimliche Aufzeichnen von Gesprächen ist in Deutschland strafbar (§ 201 StGB).'],
            ['Datensparsamkeit', 'Der Assistent fragt nur ab, was für das Anliegen nötig ist. Gesundheitsdaten und andere besonders geschützte Angaben brauchen eine gesonderte Prüfung.'],
            ['Löschfristen', 'Feste Fristen für Mitschnitte, Transkripte und Zusammenfassungen, technisch umgesetzt und dokumentiert.'],
            ['Information', 'Die Datenschutzerklärung beschreibt den Telefonassistenten, die beteiligten Dienstleister und die Speicherdauer.'],
            ['Kein Training', 'Vertraglich ausgeschlossen, dass Gespräche zum Training fremder KI-Modelle verwendet werden.'],
            ['Menschlicher Ansprechpartner', 'Anrufer können jederzeit einen Rückruf oder die Weiterleitung an einen Menschen verlangen.'],
          ],
        },
      },
      {
        heading: 'Wo die meisten Projekte scheitern',
        list: [
          'Der Hinweis auf die KI fehlt oder kommt erst im Verlauf des Gesprächs.',
          'Es gibt einen Vertrag mit dem Hauptanbieter, aber die Unterauftragnehmer sind nicht geprüft.',
          'Gespräche werden standardmäßig mitgeschnitten, ohne dass der Anrufer zugestimmt hat.',
          'Transkripte bleiben unbegrenzt gespeichert, weil niemand eine Löschfrist eingerichtet hat.',
          'Die Datenschutzerklärung erwähnt den Telefonassistenten nicht.',
        ],
      },
      {
        heading: 'Anbieter aus den USA: geht das?',
        paragraphs: [
          'Viele Bausteine der KI-Telefonie stammen von Anbietern aus den USA. Das ist nicht grundsätzlich unzulässig. Es kommt darauf an, ob der Anbieter unter dem EU-US Data Privacy Framework zertifiziert ist oder Standardvertragsklauseln anbietet, ob er einen Vertrag zur Auftragsverarbeitung schließt und ob sich die Verarbeitung auf eine Region in der EU festlegen lässt.',
          'Wer besonders sensible Gespräche führt, etwa in Arztpraxen, Kanzleien oder Beratungsstellen, sollte auf eine Verarbeitung ausschließlich in der EU bestehen und den Einsatz vorab mit dem Datenschutzbeauftragten abstimmen.',
        ],
      },
      {
        heading: 'Was wir bei der Einrichtung klären',
        paragraphs: [
          'Bevor ein Telefonassistent bei Ihnen live geht, legen wir gemeinsam fest, welche Daten er abfragt, wie lange sie gespeichert werden, welche Dienstleister beteiligt sind und wie der Hinweis an den Anrufer lautet. Sie erhalten eine Übersicht der beteiligten Dienstleister für Ihre Unterlagen.',
        ],
        note: 'Dieser Beitrag gibt einen Überblick und ersetzt keine Rechtsberatung. Lassen Sie den Einsatz im Einzelfall von Ihrem Datenschutzbeauftragten oder einer Kanzlei prüfen.',
      },
    ],
  },

  'ki-telefonassistent-handwerk': {
    answer: `Für Handwerksbetriebe eignet sich ein KI-Telefonassistent, der Anrufe sofort annimmt, das Anliegen mit den richtigen Rückfragen aufnimmt, Notfälle erkennt und weiterleitet und Termine direkt in den Kalender einträgt. Entscheidend ist nicht die Marke, sondern dass der Assistent auf Ihr Gewerk eingestellt wird. Bei uns kostet die Einrichtung ${PRICES.telephonySetup}, der laufende Betrieb ${PRICES.telephonyMonthly} inklusive ${PRICES.telephonyIncluded}; jede weitere Minute kostet ${PRICES.telephonyMinute}.`,
    sections: [
      {
        heading: 'Warum das Telefon im Handwerk Aufträge kostet',
        paragraphs: [
          'Wer auf der Baustelle, auf dem Dach oder beim Kunden steht, kann nicht ans Telefon gehen. Viele Anrufer hinterlassen keine Nachricht auf dem Anrufbeantworter, sondern rufen den nächsten Betrieb an. Ein Telefonassistent nimmt jeden Anruf an, auch abends und am Wochenende, und übergibt Ihnen das Anliegen fertig aufbereitet.',
        ],
      },
      {
        heading: 'Was der Assistent im Handwerk übernimmt',
        list: [
          'Anliegen aufnehmen: Was ist zu tun, wo, wie dringend, wer ist der Ansprechpartner?',
          'Gewerkspezifische Rückfragen stellen, etwa Baujahr der Heizung, Art des Schadens oder Größe der Fläche.',
          'Notfälle erkennen, zum Beispiel Wasserschaden oder Heizungsausfall, und sofort an die Bereitschaft weiterleiten.',
          'Termine für Besichtigung oder Wartung direkt im Kalender eintragen und bestätigen.',
          'Häufige Fragen beantworten: Einsatzgebiet, Öffnungszeiten, Leistungen, Ablauf.',
          'Jedes Gespräch als kurze Zusammenfassung per E-Mail zustellen.',
        ],
      },
      {
        heading: 'Worauf Handwerksbetriebe bei der Auswahl achten sollten',
        table: {
          head: ['Kriterium', 'Darauf kommt es an'],
          rows: [
            ['Deutsch und Fachbegriffe', 'Der Assistent versteht Dialekt, Straßennamen und die Begriffe Ihres Gewerks.'],
            ['Notfall-Regel', 'Klare Regel, wann sofort ein Mensch angerufen wird, mit Bereitschaftsplan.'],
            ['Kalender', 'Termine landen direkt in Ihrem Kalender, nicht in einer weiteren Software.'],
            ['Rufnummer', 'Ihre bekannte Nummer bleibt bestehen; der Assistent übernimmt per Rufumleitung.'],
            ['Übergabe', 'Zusammenfassung mit allen Angaben, die Sie für den Rückruf oder das Angebot brauchen.'],
            ['Datenschutz', 'Hinweis auf die KI zu Beginn, Vertrag zur Auftragsverarbeitung, feste Löschfristen.'],
            ['Kosten', 'Einrichtung, Monatspreis, enthaltene Minuten und Preis je weiterer Minute klar benannt.'],
          ],
        },
      },
      {
        heading: 'So läuft die Einrichtung ab',
        list: [
          'Check: Wir gehen Ihre typischen Anrufe durch und legen fest, was der Assistent wissen und fragen soll.',
          'Einrichtung: Begrüßung, Stimme, Wissen und Notfall-Regeln werden auf Ihren Betrieb eingestellt.',
          'Anbindung: Kalender und E-Mail werden verbunden, die Rufumleitung eingerichtet.',
          'Testphase: Sie rufen selbst an und prüfen typische Fälle, bevor Kunden den Assistenten erreichen.',
          'Betrieb: Wir werten Gespräche aus und verbessern die Antworten laufend.',
        ],
      },
      {
        heading: 'Vorher testen',
        paragraphs: [
          'Auf unserer Seite zur KI-Telefonie können Sie unseren eigenen Assistenten direkt im Browser ausprobieren. So hören Sie, wie ein Gespräch klingt, bevor Sie sich entscheiden.',
        ],
      },
    ],
  },

  'ki-telefonie-vergleich': {
    answer: `KI-Telefonie für den Mittelstand gibt es in drei Formen: als Standardprodukt zum Selbsteinrichten, als Zusatzfunktion der Telefonanlage und als individuell eingerichtete Lösung. Sie unterscheiden sich in Preis, Einrichtungsaufwand und Anpassbarkeit. Bei Westagentur kostet die individuelle Einrichtung ${PRICES.telephonySetup}, der laufende Betrieb ${PRICES.telephonyMonthly}.`,
    sections: [
      {
        heading: 'Die drei Lösungsarten im Vergleich',
        table: {
          head: ['Kriterium', 'Standardprodukt', 'Telefonanlage mit KI', 'Individuelle Lösung'],
          rows: [
            ['Für wen', 'Kleine Betriebe mit einfachen Anliegen', 'Unternehmen, die die Anlage dieses Anbieters bereits nutzen', 'Betriebe mit eigenen Abläufen und Anbindungen'],
            ['Einrichtung', 'Selbst, über eine Weboberfläche', 'Selbst oder über den Anbieter', 'Durch den Dienstleister, nach Ihren Vorgaben'],
            ['Anpassung', 'Begrenzt auf vorgesehene Felder', 'Begrenzt auf die Funktionen der Anlage', 'Gesprächsablauf, Wissen und Regeln frei gestaltbar'],
            ['Anbindungen', 'Gängige Kalender und E-Mail', 'Innerhalb der Anlage', 'Kalender, CRM, Fachsoftware, eigene Schnittstellen'],
            ['Preismodell', 'Monatspaket mit Minuten- oder Anrufkontingent', 'Aufpreis je Nutzer oder Anschluss', 'Einmalige Einrichtung plus Monatspreis'],
            ['Datenschutz', 'Unterlagen des Anbieters prüfen', 'Unterlagen des Anbieters prüfen', 'Dienstleister und Speicherfristen werden gemeinsam festgelegt'],
          ],
        },
      },
      {
        heading: 'Was KI-Telefonie kostet',
        paragraphs: [
          'Die Kosten bestehen fast immer aus vier Teilen: einer einmaligen Einrichtung, einem Monatspreis mit Minutenkontingent, einem Preis je weiterer Gesprächsminute und der Rufnummer. Vergleichen Sie deshalb nie nur den Monatspreis, sondern rechnen Sie mit Ihrer tatsächlichen Anzahl an Anrufen und der durchschnittlichen Gesprächsdauer.',
          `Ein Rechenbeispiel mit unseren Preisen: Bei 150 Anrufen im Monat mit durchschnittlich zwei Minuten fallen 300 Gesprächsminuten an. ${TELEPHONY_EXTRAS.includedMinutes} davon sind im Monatspreis enthalten, die übrigen 200 Minuten kosten 57 €. Zusammen mit dem Monatspreis von 65 € sind das 122 € netto im Monat, mit eigener Rufnummer 130,55 €.`,
        ],
        table: {
          head: ['Posten', 'Preis bei Westagentur'],
          rows: [
            ['Einrichtung (einmalig)', PRICES.telephonySetup],
            ['Betrieb (monatlich)', `${PRICES.telephonyMonthly}, inklusive ${PRICES.telephonyIncluded}`],
            ['Jede weitere Gesprächsminute', PRICES.telephonyMinute],
            ['Eigene Rufnummer (optional)', PRICES.telephonyNumber],
            ['Rufumleitung von Ihrer bestehenden Nummer', 'ohne Aufpreis'],
            ['Erstgespräch und Check', 'kostenlos'],
          ],
        },
        note: 'Netto-Einstiegspreise zuzüglich Umsatzsteuer. Der genaue Preis hängt von Gesprächsvolumen und Anbindungen ab. Stand: Dezember 2026.',
      },
      {
        heading: 'Fragen, die Sie jedem Anbieter stellen sollten',
        list: [
          'Wie viele Minuten oder Anrufe sind im Monatspreis enthalten, und was kostet jede weitere Minute?',
          'Gibt es eine Mindestlaufzeit?',
          'Wo werden Gespräche verarbeitet und gespeichert, und welche Unterauftragnehmer sind beteiligt?',
          'Wird ein Vertrag zur Auftragsverarbeitung angeboten?',
          'Werden Gespräche aufgezeichnet, und lässt sich das abschalten?',
          'Kann der Assistent Termine in meinem Kalender eintragen und an Mitarbeiter weiterleiten?',
          'Wer passt den Assistenten an, wenn sich Leistungen oder Öffnungszeiten ändern?',
          'Kann ich die Lösung vor Vertragsschluss testen?',
        ],
      },
      {
        heading: 'Welche Lösung passt zu welchem Unternehmen',
        list: [
          'Standardprodukt: wenn der Assistent vor allem Rückrufwünsche aufnehmen soll und Sie die Einrichtung selbst übernehmen möchten.',
          'Telefonanlage mit KI: wenn Sie bereits eine Cloud-Telefonanlage nutzen und deren Zusatzfunktion Ihre Anliegen abdeckt.',
          'Individuelle Lösung: wenn der Assistent Anfragen qualifizieren, Termine buchen, Notfälle unterscheiden oder Daten an Ihr CRM übergeben soll.',
        ],
      },
    ],
  },

  'kundenanfragen-ki-bearbeiten': {
    answer:
      'Kundenanfragen lassen sich in sechs Schritten automatisch bearbeiten: alle Eingänge an einem Ort sammeln, das Anliegen von einer KI erkennen lassen, fehlende Angaben nachfragen, die Anfrage nach festen Kriterien bewerten, sofort antworten oder einen Termin anbieten und den Vorgang vollständig an den zuständigen Mitarbeiter übergeben. Ein Mensch entscheidet weiterhin über Angebot und Abschluss.',
    sections: [
      {
        heading: 'Die sechs Schritte im Überblick',
        table: {
          head: ['Schritt', 'Was passiert', 'Ergebnis'],
          rows: [
            ['1. Sammeln', 'Formular, E-Mail, Telefon und Chat laufen in einem System zusammen.', 'Keine Anfrage geht verloren.'],
            ['2. Erkennen', 'Die KI liest die Anfrage und ordnet sie ein: Neukunde, Bestandskunde, Reklamation, Bewerbung, Werbung.', 'Jede Anfrage hat eine Kategorie.'],
            ['3. Ergänzen', 'Fehlen Angaben, fragt das System automatisch nach, per E-Mail, Chat oder am Telefon.', 'Vollständige Angaben ohne Rückruf.'],
            ['4. Bewerten', 'Feste Kriterien wie Leistung, Einsatzgebiet, Umfang und Zeitrahmen ergeben eine Einstufung.', 'Sie sehen sofort, welche Anfrage zuerst dran ist.'],
            ['5. Antworten', 'Der Interessent erhält sofort eine passende Antwort und kann einen Termin buchen.', 'Reaktion in Minuten statt Tagen.'],
            ['6. Übergeben', 'Der Vorgang landet mit Zusammenfassung beim zuständigen Mitarbeiter oder im CRM.', 'Der Rückruf beginnt mit allen Informationen.'],
          ],
        },
      },
      {
        heading: 'Was „qualifizieren“ konkret bedeutet',
        paragraphs: [
          'Qualifizieren heißt: prüfen, ob eine Anfrage zu Ihrem Angebot passt und wie dringend sie ist. Dafür legen Sie die Kriterien fest, nicht die KI. Typische Kriterien sind die gewünschte Leistung, der Ort, der Umfang, der gewünschte Zeitpunkt und ob bereits ein Budget genannt wurde.',
          'Die KI wendet diese Kriterien auf jede Anfrage an und begründet ihre Einstufung in einem Satz. So bleibt nachvollziehbar, warum eine Anfrage als dringend oder als unpassend markiert wurde.',
        ],
      },
      {
        heading: 'Wo die Grenze der Automatisierung liegt',
        list: [
          'Preise und verbindliche Zusagen gibt weiterhin ein Mensch frei.',
          'Bei Beschwerden und heiklen Anliegen übergibt das System sofort an einen Mitarbeiter.',
          'Ist die KI unsicher, legt sie die Anfrage zur Prüfung vor, statt zu raten.',
          'Der Interessent erfährt, wenn er mit einem automatischen System schreibt oder spricht.',
        ],
      },
      {
        heading: 'Was Sie dafür brauchen',
        list: [
          'Eine Liste Ihrer häufigsten Anfragen und der Rückfragen, die Sie heute von Hand stellen.',
          'Klare Kriterien, welche Anfragen Sie annehmen und welche nicht.',
          'Zugang zu den Systemen, in denen Anfragen ankommen und weiterbearbeitet werden: Postfach, Kalender, CRM.',
          'Einen Ansprechpartner, der die ersten Wochen Rückmeldung zu den Einstufungen gibt.',
        ],
        paragraphs: ['Neue Software ist meist nicht nötig. Die Automatisierung setzt auf Ihren vorhandenen Systemen auf und ergänzt nur, was fehlt.'],
      },
      {
        heading: 'Ein Beispiel aus der Praxis',
        paragraphs: [
          'Für die Mani Werbedienste GmbH haben wir ein Portal entwickelt, das eingehende Aufträge selbständig erkennt, die Unterlagen gegen die Vorgaben prüft und die Zuordnung vorbereitet. Unklare Sendungen legt das System zur Prüfung vor, statt sie blind auszuführen. Die Fallstudie beschreibt den Ablauf im Detail.',
        ],
      },
    ],
  },
};
