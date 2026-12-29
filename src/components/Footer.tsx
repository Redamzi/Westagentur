import React from 'react';
import { REDESIGN } from '../content/redesign';
import { REFERENCES } from '../content/references';
import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n';
import { SERVICES, SERVICE_KEYS } from '../content/services';
import { legalPath } from '../seo/pages';
import { GUIDE_INDEX_BY_LANG, GUIDE_UI_BY_LANG } from '../content/guides.en';
import { Camera, ThumbsUp, type LucideIcon } from 'lucide-react';
import { CONTACT, HOME_PATH, SOCIAL, type Lang } from '../seo/site';
import ProtectedContact from './ProtectedContact';
import LogoMark from './LogoMark';

/** Generic icons instead of brand logos, as on direktverteilung.com; the channel name is the label. */
const SOCIAL_ICONS: Record<(typeof SOCIAL)[number]['name'], LucideIcon> = { Facebook: ThumbsUp, Instagram: Camera };

const linkClass = 'inline-block py-2.5 text-muted hover:text-accent font-sans transition-colors';

const Footer: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { t } = useTranslation();
  const home = HOME_PATH[lang];

  return (
    <footer className="bg-surface py-12 md:py-16 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to={home} aria-label={lang === 'en' ? 'Westagentur – home' : 'Westagentur – Startseite'} className="text-3xl font-display font-bold tracking-tight text-primary mb-6 inline-flex items-center gap-3 py-1">
              <LogoMark className="w-10 h-10" />
              <span>WEST<span className="text-accent italic font-normal">AGENTUR</span></span>
            </Link>
            <p className="text-muted font-sans text-lg max-w-sm mb-6">
              {t('hero.subheadline')}
            </p>
            <address className="not-italic text-muted leading-relaxed mb-8">
              {CONTACT.street}, {CONTACT.postalCode} {CONTACT.city}
              <br />
              <ProtectedContact kind="phone" lang={lang} className="text-muted hover:text-accent transition-colors" />
              <br />
              <ProtectedContact kind="email" lang={lang} className="text-muted hover:text-accent transition-colors" />
            </address>
            <ul className="flex items-center gap-2 mb-8" aria-label={lang === 'de' ? 'Unsere Kanäle' : 'Our channels'}>
              {SOCIAL.map(({ name, href }) => {
                const Icon = SOCIAL_ICONS[name];
                const label = lang === 'de' ? `Westagentur auf ${name} (öffnet in neuem Tab)` : `Westagentur on ${name} (opens in new tab)`;
                return (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={name}
                      aria-label={label}
                      className="w-11 h-11 flex items-center justify-center bg-background border border-border text-muted hover:text-accent hover:border-accent focus-visible:text-accent transition-colors"
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-wrap gap-3 items-center">
               <span className="px-3 py-1 bg-background border border-border text-xs font-display uppercase tracking-widest text-muted">SSL Secured</span>
               <span className="px-3 py-1 bg-background border border-border text-xs font-display uppercase tracking-widest text-muted">{t('footer.made_in')}</span>
            </div>
          </div>
          <div>
            <h2 className="text-base text-primary font-display font-bold uppercase tracking-widest mb-6">{t('nav.leistungen')}</h2>
            <ul className="space-y-1">
              {SERVICE_KEYS.map((key) => (
                <li key={key}>
                  <Link to={SERVICES[lang][key].path} className={linkClass}>{SERVICES[lang][key].navLabel}</Link>
                </li>
              ))}
              <li><Link to={REDESIGN[lang].path} className={linkClass}>{REDESIGN[lang].navLabel}</Link></li>
              <li><Link to={REFERENCES[lang].path} className={linkClass}>{t('nav.referenzen')}</Link></li>
              <li><Link to={`${home}#faq`} className={linkClass}>{t('nav.faq')}</Link></li>
              <li><Link to={`${home}#about`} className={linkClass}>{t('nav.about')}</Link></li>
              <li><Link to={`${home}#kontakt`} className={linkClass}>{t('nav.contact')}</Link></li>
              <li><Link to={GUIDE_INDEX_BY_LANG[lang].path} className={linkClass}>{GUIDE_UI_BY_LANG[lang].label}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-base text-primary font-display font-bold uppercase tracking-widest mb-6">
              {lang === 'de' ? 'Rechtliches' : 'Legal'}
            </h2>
            <ul className="space-y-1">
              <li><Link to={legalPath('imprint')} className={linkClass}>{t('footer.imprint')}</Link></li>
              <li><Link to={legalPath('privacy')} className={linkClass}>{t('footer.privacy')}</Link></li>
              <li><Link to={legalPath('tos')} className={linkClass}>{t('footer.tos')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted font-display text-sm tracking-wide">
            © {new Date().getFullYear()} Westagentur. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
