import React from 'react';
import { useTranslation } from '../i18n';
import { HOME } from '../content/home';

const About = () => {
  const { t, i18n } = useTranslation();
  const { facts } = HOME[i18n.language === 'en' ? 'en' : 'de'];
  const advantages: string[] = t('about.advantages', { returnObjects: true });

  return (
    <section id="about" className="h-about scroll-mt-16">
      <div className="container mx-auto px-6">
        <h2 className="h-display h-heading">{t('about.title')}</h2>
        <div className="h-about-grid">
          <div className="h-about-text">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>{t('about.p3')}</p>
          </div>
          <div>
            <h3 className="h-small-title">{facts.title}</h3>
            <dl>
              {facts.rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </div>
        <h3 className="h-small-title h-adv-title">{t('about.advantages_title')}</h3>
        <ul className="h-adv">
          {advantages.map((adv) => <li key={adv}>{adv}</li>)}
        </ul>
      </div>
    </section>
  );
};

export default About;
