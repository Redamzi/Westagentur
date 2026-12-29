import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '../i18n';
import { Link } from 'react-router-dom';
import { BOOKING_PATHS } from '../content/booking';
import { HOME } from '../content/home';

const Hero = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'en' ? 'en' : 'de';

  return (
    <section className="h-hero">
      <div className="container mx-auto px-6">
        <h1 className="h-display h-title">{t('hero.h1')}</h1>
        <p className="h-lead">{HOME[lang].intro}</p>
        <div className="h-actions">
          <Link to={BOOKING_PATHS[lang].book} className="h-button">
            {t('hero.cta_primary')} <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </Link>
          <a href="#projekte" className="h-button h-button-line">{t('hero.cta_secondary')}</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
