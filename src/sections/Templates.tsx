import React, { useEffect, useState } from 'react';
import { useTranslation } from '../i18n';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';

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
    <section id="vorlagen" className="relative section-padding bg-background border-b border-border overflow-hidden scroll-mt-16">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12 md:mb-16 max-w-3xl">
          <SectionLabel>{t('labels.templates')}</SectionLabel>
          <h2 className="heading-section">{t('templates.title')}</h2>
          <p className="text-muted text-lg leading-relaxed mt-6">{t('templates.intro')}</p>
        </div>

        {vorlagen.length > 0 && (
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8">
            {vorlagen.map((v) => (
              <li key={v.adresse} className="bg-surface border border-border">
                <a href={v.adresse} className="group flex flex-col h-full hover:bg-background transition-colors duration-300">
                  <div className="overflow-hidden border-b border-border bg-background aspect-[756/400]">
                    {v.bild && (
                      <img
                        src={v.bild}
                        alt={`${t('templates.alt')} ${v.titel}`}
                        width={756}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="block w-full h-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="flex flex-col flex-1 p-6 md:p-8">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <span className="text-accent font-display text-xs font-bold tracking-widest uppercase">{v.gewerk}</span>
                      <ArrowUpRight aria-hidden="true" className="w-5 h-5 shrink-0 text-muted group-hover:text-accent transition-colors" />
                    </div>
                    <h3 className="text-xl xl:text-2xl font-display font-semibold text-primary mb-2 break-words">{v.titel}</h3>
                    {v.beschreibung && <p className="text-muted">{v.beschreibung}</p>}
                    <span className="mt-auto pt-4 font-display font-medium text-accent">{t('templates.card')}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}

        <a
          href="/vorlagen/"
          className="section-dark group bg-background border border-border p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-accent transition-colors"
        >
          <div>
            <span className="text-accent font-display text-xs font-bold tracking-widest uppercase">{t('templates.tag')}</span>
            <h3 className="text-2xl md:text-3xl font-display font-semibold text-primary mt-3">{t('templates.next')}</h3>
          </div>
          <span className="inline-flex items-center gap-2 text-accent font-display font-medium text-lg">
            {t('templates.cta')} <ArrowRight aria-hidden="true" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </a>
      </div>
    </section>
  );
};

export default Templates;
