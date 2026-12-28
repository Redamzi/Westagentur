import React from 'react';
import { useTranslation } from '../i18n';
import SectionLabel from '../components/SectionLabel';
import { Link } from 'react-router-dom';
import { ArrowRight, MonitorSmartphone, PenLine, PhoneCall, Search, ShieldCheck, ShoppingCart, Workflow, type LucideIcon } from 'lucide-react';
import { SERVICES, SERVICE_UI, type ServiceKey } from '../content/services';
import type { Lang } from '../seo/site';

// Service entries by position in services.items: the four with their own
// detail page are the main cards (the AI blog follows full width), the other two are listed below them.
const MAIN: { index: number; key: ServiceKey; icon: LucideIcon }[] = [
  { index: 0, key: 'webdesign', icon: MonitorSmartphone },
  { index: 1, key: 'telephony', icon: PhoneCall },
  { index: 2, key: 'automation', icon: Workflow },
  { index: 4, key: 'visibility', icon: Search },
];
const EXTRA: { index: number; icon: LucideIcon }[] = [
  { index: 3, icon: ShoppingCart },
  { index: 5, icon: ShieldCheck },
];

const Services = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language === 'en' ? 'en' : 'de') as Lang;
  const items: { title: string; desc: string }[] = t('services.items', { returnObjects: true });

  return (
    <section id="leistungen" className="relative section-padding bg-background border-b border-border overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <SectionLabel>{t('labels.services')}</SectionLabel>
            <h2 className="heading-section">{t('services.title')}</h2>
          </div>
          <div className="w-full md:w-1/3 h-[1px] bg-border" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-border border border-border">
          {MAIN.map(({ index, key, icon: Icon }) => (
            <Link
              key={key}
              to={SERVICES[lang][key].path}
              className="card-swiss group flex flex-col md:p-10 lg:p-12"
            >
              <Icon aria-hidden="true" strokeWidth={1.5} className="w-10 h-10 text-accent mb-8" />
              <h3 className="text-2xl md:text-3xl font-display font-semibold text-primary mb-4 leading-tight">{items[index].title}</h3>
              <p className="text-muted leading-relaxed font-sans max-w-xl">{items[index].desc}</p>
              <span className="mt-auto pt-8 self-start inline-flex items-center gap-2 font-display font-medium text-accent group-hover:underline underline-offset-4">
                {SERVICE_UI[lang].more}
                <ArrowRight aria-hidden="true" className="w-4 h-4 motion-safe:transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
          <Link to={SERVICES[lang].blog.path} className="card-swiss group flex flex-col md:flex-row md:items-center gap-6 md:gap-12 md:col-span-2 md:p-10 lg:p-12">
            <PenLine aria-hidden="true" strokeWidth={1.5} className="w-10 h-10 shrink-0 text-accent" />
            <div className="flex-1">
              <h3 className="text-2xl md:text-3xl font-display font-semibold text-primary mb-4 leading-tight">{SERVICES[lang].blog.navLabel}</h3>
              <p className="text-muted leading-relaxed font-sans max-w-3xl">{SERVICES[lang].blog.intro}</p>
            </div>
            <span className="self-start md:self-center inline-flex items-center gap-2 font-display font-medium text-accent group-hover:underline underline-offset-4">
              {SERVICE_UI[lang].more}
              <ArrowRight aria-hidden="true" className="w-4 h-4 motion-safe:transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 mt-2">
          {EXTRA.map(({ index, icon: Icon }) => (
            <li key={index} className="flex gap-5 py-8 border-b border-border">
              <Icon aria-hidden="true" strokeWidth={1.5} className="w-6 h-6 shrink-0 text-accent mt-1" />
              <div>
                <h3 className="text-lg font-display font-semibold text-primary mb-1">{items[index].title}</h3>
                <p className="text-muted leading-relaxed">{items[index].desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
