import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n';
import { SERVICES, SERVICE_KEYS } from '../content/services';
import { HOME_PATH } from '../seo/site';
import { BOOKING_PATHS, BOOKING_TEXT } from '../content/booking';
import { REFERENCES } from '../content/references';
import { REDESIGN } from '../content/redesign';
import LogoMark from './LogoMark';
import type { PageDef } from '../seo/pages';

const Navbar: React.FC<{ page: PageDef }> = ({ page }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslation();
  const lang = page.lang;
  const otherLang = lang === 'de' ? 'en' : 'de';
  const switchPath = page.alternates?.[otherLang] ?? HOME_PATH[otherLang];
  const home = HOME_PATH[lang];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setMobileMenuOpen(false), [page.path]);

  // Pages without a dark hero always get the solid header.
  const hasDarkHero = page.kind === 'home' || page.kind === 'service' || page.kind === 'case' || page.kind === 'references' || page.kind === 'guide' || page.kind === 'booking' || page.kind === 'manage';
  const solid = isScrolled || !hasDarkHero;
  const onBooking = page.kind === 'booking' || page.kind === 'manage';

  // `external`: served by another app on the same domain, so the browser has to load it.
  const navLinks = [
    ...SERVICE_KEYS.flatMap((key) => [
      { name: SERVICES[lang][key].navLabel, to: SERVICES[lang][key].path, wide: key === 'blog' },
      ...(key === 'webdesign' ? [{ name: REDESIGN[lang].navLabel, to: REDESIGN[lang].path, wide: false }] : []),
    ]),
    { name: t('nav.referenzen'), to: REFERENCES[lang].path, wide: false },
    { name: t('nav.vorlagen'), to: '/vorlagen/', wide: false, external: true },
    { name: t('nav.faq'), to: `${home}#faq`, wide: false },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 py-4 border-b transition-colors duration-300 ${
        solid ? 'bg-background border-border' : 'section-dark bg-transparent border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 max-[359px]:px-3.5 flex items-center justify-between gap-2 sm:gap-4 xl:grid xl:grid-cols-[1fr_auto_1fr]">
        <Link to={home} aria-label={lang === 'en' ? 'Westagentur – home' : 'Westagentur – Startseite'} className="text-xl sm:text-2xl font-display font-bold tracking-tight text-primary flex items-center gap-2 sm:gap-3 min-h-[44px] xl:justify-self-start">
          <LogoMark className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
          <span>WEST<span className="text-accent italic font-normal">AGENTUR</span></span>
        </Link>

        {/* Desktop Nav: the links are in the middle of the page, language and appointment on the right. */}
        <nav aria-label={lang === 'de' ? 'Hauptnavigation' : 'Main navigation'} className="hidden xl:flex items-center gap-4 2xl:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              reloadDocument={'external' in link}
              aria-current={link.to === page.path ? 'page' : undefined}
              className={`text-[13px] 2xl:text-sm font-medium whitespace-nowrap text-muted hover:text-accent aria-[current=page]:text-primary transition-colors ${link.wide ? 'hidden 2xl:inline' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden xl:flex items-center justify-self-end gap-4 2xl:gap-6">
          <Link
            to={switchPath}
            hrefLang={otherLang}
            aria-label={lang === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'}
            className="flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors min-h-[44px]"
          >
            <Globe className="w-4 h-4" />
            {otherLang.toUpperCase()}
          </Link>

          <Link to={BOOKING_PATHS[lang].book} className="btn-primary py-2.5 px-4 2xl:px-6 text-sm whitespace-nowrap">
            {BOOKING_TEXT[lang].navLabel} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-1 xl:hidden">
          {!onBooking && (
            <Link
              to={BOOKING_PATHS[lang].book}
              aria-label={BOOKING_TEXT[lang].navLabel}
              className="btn-primary px-3.5 py-0 h-11 text-sm"
            >
              {lang === 'de' ? 'Termin' : 'Book'}
            </Link>
          )}
          <button
            className="text-primary flex items-center justify-center min-h-[44px] min-w-[44px]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? (lang === 'de' ? 'Menü schließen' : 'Close menu') : lang === 'de' ? 'Menü öffnen' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'de' ? 'Mobile Navigation' : 'Mobile navigation'}
          className="reveal-in absolute top-full left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-2 xl:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              reloadDocument={'external' in link}
              className="text-lg font-display font-medium text-muted hover:text-primary py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to={switchPath}
            hrefLang={otherLang}
            className="flex items-center gap-2 text-lg font-display font-medium text-muted hover:text-primary py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Globe aria-hidden="true" className="w-4 h-4" />
            {lang === 'de' ? 'English' : 'Deutsch'}
          </Link>
          <Link to={BOOKING_PATHS[lang].book} className="btn-primary w-full mt-4" onClick={() => setMobileMenuOpen(false)}>
            {BOOKING_TEXT[lang].navLabel} <ArrowRight className="w-4 h-4" />
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
