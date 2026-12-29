import React, { useEffect, useState } from 'react';
import { useTranslation } from '../i18n';
import { ArrowRight } from 'lucide-react';

interface Vorlage {
  titel: string;
  beschreibung: string;
  gewerk: string;
  stadt: string;
  adresse: string;
  bild: string;
}

/** Webseiten-Vorlagen aus der Galerie unter /vorlagen/ (gleiche Domain). */
const Templates = () => {
  const { t } = useTranslation();
  const [vorlagen, setVorlagen] = useState<Vorlage[]>([]);

  useEffect(() => {
    let aktiv = true;
    fetch('/vorlagen/liste.json', { headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : []))
      .then((daten) => { if (aktiv && Array.isArray(daten)) setVorlagen(daten.slice(0, 6)); })
      .catch(() => {});
    return () => { aktiv = false; };
  }, []);

  return (
    <section id="vorlagen" className="h-templates scroll-mt-16">
      <div className="container mx-auto px-6">
        <div className="h-templates-grid">
          <h2 className="h-display h-heading">{t('templates.title')}</h2>
          <div>
            <p className="h-lead">{t('templates.intro')}</p>
            <a href="/vorlagen/" className="h-button">{t('templates.cta')} <ArrowRight aria-hidden="true" className="h-5 w-5" /></a>
          </div>
        </div>
        {vorlagen.length > 0 && (
          <ul className={vorlagen.length === 1 ? 'h-single' : ''}>
            {vorlagen.map((v) => (
              <li key={v.adresse}>
                <a href={v.adresse}>
                  {v.bild && <img src={v.bild} alt={`${t('templates.alt')} ${v.titel}`} width={756} height={400} loading="lazy" decoding="async" />}
                  <div>
                    <span className="h-phone-tag">{v.gewerk}</span>
                    <h3>{v.titel}</h3>
                    {v.beschreibung && <p>{v.beschreibung}</p>}
                    <span className="h-more">{t('templates.card')} <ArrowRight aria-hidden="true" className="h-5 w-5" /></span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default Templates;
