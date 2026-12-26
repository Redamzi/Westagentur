import React from 'react';
import { useTranslation } from '../i18n';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BOOKING_PATHS, BOOKING_TEXT } from '../content/booking';
import ContactForm from '../components/ContactForm';
import ProtectedContact from '../components/ProtectedContact';
import type { PageDef } from '../seo/pages';

const CTA: React.FC<{ page: PageDef }> = ({ page }) => {
  const { t } = useTranslation();
  const booking = BOOKING_TEXT[page.lang];

  return (
    <section id="kontakt" className="section-dark relative section-padding bg-background border-t border-border overflow-hidden scroll-mt-16">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute -top-[20vw] -right-[20vw] w-[80vw] h-[80vw] bg-[radial-gradient(closest-side,rgb(var(--c-accent)/0.12),transparent)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-12 lg:gap-20 items-start">
        {/* The one thing to do here: book the call. */}
        <div>
          <h2 className="heading-xl text-primary mb-8">{t('cta.title')}</h2>
          <p className="text-xl md:text-2xl font-display font-medium text-primary mb-6">{t('cta.sub')}</p>
          <p className="text-lg text-muted mb-10 max-w-xl">{t('cta.desc')}</p>
          <Link to={BOOKING_PATHS[page.lang].book} className="btn-primary w-full sm:w-auto">
            {booking.navLabel} <ArrowRight aria-hidden="true" className="w-5 h-5" />
          </Link>
          <ul className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-3">
            {booking.points.map((point) => (
              <li key={point} className="flex items-center gap-2 text-muted">
                <Check aria-hidden="true" className="w-4 h-4 shrink-0 text-accent" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Everything else stays reachable, but out of the way. */}
        <div className="border border-border bg-surface">
          <div className="p-6 md:p-8">
            <h3 className="text-xl font-display font-semibold text-primary mb-5">{t('cta.alt_title')}</h3>
            <ul className="space-y-1 mb-4">
              <li>
                <ProtectedContact kind="phone" lang={page.lang} icon className="text-xl font-display font-bold text-primary hover:text-accent transition-colors" />
              </li>
              <li>
                <ProtectedContact kind="email" lang={page.lang} icon className="text-lg font-display text-primary hover:text-accent transition-colors" />
              </li>
            </ul>
            <p className="text-sm text-muted">{t('cta.callback')}</p>
          </div>
          <details className="group border-t border-border">
            <summary className="flex items-center justify-between gap-4 px-6 md:px-8 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-display font-medium text-primary hover:text-accent transition-colors">
              {t('cta.write')}
              <Plus aria-hidden="true" className="w-5 h-5 shrink-0 text-accent group-open:rotate-45 motion-safe:transition-transform" />
            </summary>
            <div className="border-t border-border [&>*]:border-0">
              <ContactForm lang={page.lang} defaultService={page.serviceKey} />
            </div>
          </details>
        </div>
      </div>
    </section>
  );
};

export default CTA;
