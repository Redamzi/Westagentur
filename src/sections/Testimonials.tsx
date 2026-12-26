import React, { useEffect, useState } from 'react';
import { useTranslation } from '../i18n';

interface Quote {
  text: string;
  name: string;
  company: string;
  town: string;
}

// PLACEHOLDERS, not real customers. Until real quotes are entered here, the section is only
// shown with ?vorschau=1 in the address, so no invented customer voice appears on the public page.
const PLACEHOLDER = true;
const QUOTES: Quote[] = [
  { text: 'Platzhalter: Hier steht später die erste echte Kundenstimme – zwei bis drei Sätze zum Ergebnis der Zusammenarbeit.', name: 'Max Mustermann', company: 'Musterbetrieb GmbH', town: 'Musterstadt' },
  { text: 'Platzhalter: Hier steht später die zweite echte Kundenstimme – am besten mit einer konkreten Zahl oder einem Vorher-Nachher.', name: 'Erika Musterfrau', company: 'Muster Handwerk', town: 'Musterstadt' },
  { text: 'Platzhalter: Hier steht später die dritte echte Kundenstimme – zum Beispiel zur Erreichbarkeit und zur Betreuung.', name: 'Jan Beispiel', company: 'Beispiel & Söhne', town: 'Beispielhausen' },
];

const Testimonials = () => {
  const { i18n } = useTranslation();
  const en = i18n.language === 'en';
  // Decided after mounting, so the prerendered page and the first client render stay identical.
  const [visible, setVisible] = useState(!PLACEHOLDER);
  useEffect(() => {
    if (PLACEHOLDER) setVisible(new URLSearchParams(window.location.search).has('vorschau'));
  }, []);
  if (!visible) return null;

  return (
    <section className="section-padding bg-surface border-b border-border">
      <div className="container mx-auto px-6">
        <h2 className="heading-section mb-12 md:mb-16 max-w-3xl">
          {en ? 'What our customers say' : 'Das sagen unsere Kunden'}
        </h2>
        <ul className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          {QUOTES.map((quote) => (
            <li key={quote.name}>
              <figure className="flex flex-col h-full border-t-2 border-primary pt-6">
                <blockquote className="text-lg md:text-xl text-primary leading-relaxed flex-1">„{quote.text}“</blockquote>
                <figcaption className="mt-6">
                  <span className="block font-display font-semibold text-primary">{quote.name}</span>
                  <span className="block text-muted">{quote.company}, {quote.town}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
