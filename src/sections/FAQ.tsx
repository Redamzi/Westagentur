import React from 'react';
import { useTranslation } from '../i18n';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { GUIDES_BY_LANG, GUIDE_INDEX_BY_LANG } from '../content/guides.en';
import { HOME } from '../content/home';

const FAQ = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'en' ? 'en' : 'de';
  const items: { q: string; a: string }[] = t('faq.items', { returnObjects: true });
  const { guides } = HOME[lang];

  return (
    <>
      <section id="faq" className="h-faq scroll-mt-16">
        <div className="container mx-auto px-6 h-faq-grid">
          <h2 className="h-display h-heading">{t('faq.title')}</h2>
          {/* <details> keeps every answer in the page for search engines and AI assistants. */}
          <div>
            {items.map((item, index) => (
              <details key={item.q} open={index === 0} className="group">
                <summary>
                  <h3>{item.q}</h3>
                  <Plus aria-hidden="true" className="h-6 w-6 shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="h-guides">
        <div className="container mx-auto px-6">
          <div className="h-head">
            <h2 className="h-display h-heading">{guides.title}</h2>
            <Link to={GUIDE_INDEX_BY_LANG[lang].path} className="h-textlink">{guides.all}</Link>
          </div>
          <ul>
            {GUIDES_BY_LANG[lang].map((g) => (
              <li key={g.slug}><Link to={g.path}><span>{g.topic}</span><h3>{g.headline}</h3></Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default FAQ;
