import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTranslation } from '../i18n';
import { CASE_STUDIES_BY_LANG } from '../content/caseStudies';
import { REFERENCES } from '../content/references';
import { BOOKING_PATHS } from '../content/booking';
import { SERVICE_UI } from '../content/services';
import { HOME_PATH, type Lang } from '../seo/site';

interface Project { name: string; desc: string; url: string; tag: string; img: string }
interface Featured { slug: string; label: string; title: string; desc: string; cta: string }

const wrap = 'container mx-auto px-6';
/** File name of the project's pictures, also its anchor and the name of its colours in references.css. */
const slugOf = (p: Project) => p.img.replace(/^.*\/|\.webp$/g, '');
/** Longest part of an address that cannot wrap; the headline is sized so that it fits. */
const longest = (name: string) => Math.max(...name.split('-').map((part) => part.length + 1));

const Intro = ({ lang, projects }: { lang: Lang; projects: Project[] }) => {
  const { t } = useTranslation();
  return (
    <section className="r-intro">
      <div className={wrap}>
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to={HOME_PATH[lang]} className="inline-block py-2.5 underline-offset-4 hover:underline">{SERVICE_UI[lang].home}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium">{t('nav.referenzen')}</li>
          </ol>
        </nav>
        <div className="r-head">
          <h1 className="r-display r-title">{t('projects.title')}</h1>
          <a href="#fallstudien" className="r-jump">{REFERENCES[lang].cases} <ArrowDown aria-hidden="true" className="w-5 h-5" /></a>
        </div>
      </div>
      <ul className="r-row">
        {projects.map((p) => (
          <li key={p.name} className={`r-look-${slugOf(p)}`}>
            <a href={`#${slugOf(p)}`} className="r-tile">
              <span className="r-tile-name">{p.name}</span>
              {/* Small screens: the phone view in full width instead of a cut-off desktop view. */}
              <picture>
                <source media="(max-width: 1023px)" srcSet={`/projects/${slugOf(p)}-handy.webp`} width={520} height={3200} />
                <img src={p.img} alt="" width={756} height={400} decoding="async" />
              </picture>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

/** Laptop and phone; without pictures they stay empty (the next project). */
const Devices = ({ slug, alt = '' }: { slug?: string; alt?: string }) => (
  <div className={`r-devices ${slug ? '' : 'r-empty'}`}>
    <div className="r-laptop">
      <div className="r-lid"><div className="r-glass">
        {slug && <img src={`/projects/${slug}-lang.webp`} alt={alt} width={1280} height={2000} loading="lazy" decoding="async" />}
      </div></div>
      <div className="r-base" />
    </div>
    <div className="r-phone"><div className="r-glass">
      {slug && <img src={`/projects/${slug}-handy.webp`} alt="" width={520} height={3200} loading="lazy" decoding="async" />}
    </div></div>
  </div>
);

/** One project per screen; the next one slides over it, and its pages run along while scrolling. */
const Stage = ({ lang, projects }: { lang: Lang; projects: Project[] }) => {
  const { t } = useTranslation();
  const stage = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = stage.current!;
    const panels = [...list.children] as HTMLElement[];
    let frame = 0;
    const draw = () => {
      frame = 0;
      const top = list.getBoundingClientRect().top;
      const height = panels[0].offsetHeight;
      const step = height + parseFloat(getComputedStyle(panels[0]).marginBottom);
      const free = getComputedStyle(panels[0]).position !== 'sticky';
      panels.forEach((panel, i) => {
        // 0: in place, 1: mostly covered by the next one.
        const way = free ? window.innerHeight - panel.getBoundingClientRect().top : window.innerHeight - top - i * step;
        const p = (way - height * 1.05) / (step - height * 0.5);
        panel.style.setProperty('--p', Math.min(Math.max(p, 0), 1).toFixed(4));
      });
    };
    const plan = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', plan, { passive: true });
    window.addEventListener('resize', plan);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', plan);
      window.removeEventListener('resize', plan);
    };
  }, []);

  // Anchors: sticky panels report where they are stuck, so the target is calculated.
  useEffect(() => {
    const go = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.<HTMLAnchorElement>('a.r-tile');
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      const list = stage.current!;
      const panels = [...list.children] as HTMLElement[];
      const i = panels.findIndex((panel) => panel.id === link.hash.slice(1));
      if (i < 0) return;
      e.preventDefault();
      const step = panels[0].offsetHeight + parseFloat(getComputedStyle(panels[0]).marginBottom);
      const sticky = getComputedStyle(panels[0]).position === 'sticky';
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const top = window.scrollY + (sticky ? list.getBoundingClientRect().top + i * step : panels[i].getBoundingClientRect().top - 64);
      window.scrollTo({ top: Math.ceil(top), behavior: calm ? 'instant' : 'smooth' });
      panels[i].querySelector('a')?.focus({ preventScroll: true });
    };
    document.addEventListener('click', go);
    return () => document.removeEventListener('click', go);
  }, []);

  // Keyboard: a focused panel has to be the visible one.
  const onFocus = (i: number) => (e: React.FocusEvent<HTMLElement>) => {
    const list = stage.current!;
    const first = list.children[0] as HTMLElement;
    if (!e.target.matches(':focus-visible') || getComputedStyle(first).position !== 'sticky') return;
    const step = first.offsetHeight + parseFloat(getComputedStyle(first).marginBottom);
    window.scrollTo({ top: Math.ceil(window.scrollY + list.getBoundingClientRect().top + i * step), behavior: 'instant' });
  };

  return (
    <ul ref={stage} className="r-stage">
      {projects.map((p, i) => (
        <li key={p.name} id={slugOf(p)} className={`r-panel r-look-${slugOf(p)}`} onFocus={onFocus(i)}>
          <div className={`${wrap} r-inner`}>
            <div className="r-text">
              <p className="r-tag">{p.tag}</p>
              <h2 className="r-display r-name" style={{ '--len': longest(p.name) } as React.CSSProperties}>{p.name}</h2>
              <p className="r-desc">{p.desc}</p>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="r-button group">
                {t('projects.visit')} <ArrowUpRight aria-hidden="true" className="w-5 h-5" />
                <span className="sr-only"> {p.name} ({REFERENCES[lang].newTab})</span>
              </a>
            </div>
            <Devices slug={slugOf(p)} alt={lang === 'en' ? `Screenshot of the website ${p.name}` : `Bildschirmfoto der Website ${p.name}`} />
          </div>
        </li>
      ))}
      <li className="r-panel r-next" onFocus={onFocus(projects.length)}>
        <div className={`${wrap} r-inner`}>
          <div className="r-text">
            <p className="r-tag">{t('projects.next.tag')}</p>
            <h2 className="r-display r-name">{t('projects.next.title')}</h2>
            <Link to={BOOKING_PATHS[lang].book} className="r-button group">{t('projects.next.cta')} <ArrowRight aria-hidden="true" className="w-5 h-5" /></Link>
          </div>
          <Devices />
        </div>
      </li>
    </ul>
  );
};

/** The two case studies in the colours of the two projects. */
const Cases = ({ lang }: { lang: Lang }) => {
  const { t } = useTranslation();
  const featured: Featured[] = t('projects.featured', { returnObjects: true });
  return (
    <section id="fallstudien" className="r-cases scroll-mt-16">
      <div className={wrap}>
        <h2 className="r-display r-cases-title">{REFERENCES[lang].cases}</h2>
        <ul className="grid gap-8 md:gap-12">
          {featured.map((item) => {
            const study = CASE_STUDIES_BY_LANG[lang].find((c) => c.slug === item.slug)!;
            return (
              <li key={item.slug} className={`r-look-${item.slug}`}>
                <Link to={study.path} className="r-sign group">
                  <span className="r-sign-main">
                    <span className="r-tag">{item.label}</span>
                    <span role="heading" aria-level={3} className="r-display r-sign-title">{item.title}</span>
                    <span className="r-sign-desc">{item.desc}</span>
                    <span className="r-go">{item.cta} <ArrowRight aria-hidden="true" className="w-5 h-5" /></span>
                  </span>
                  <span className="r-facts">
                    {study.highlights.map((h) => (
                      <span key={h.label} className="r-fact">
                        <span className="r-display">{h.value}</span>
                        <span>{h.label}</span>
                      </span>
                    ))}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

const ReferencesPage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { t } = useTranslation();
  const projects: Project[] = t('projects.items', { returnObjects: true });
  return (
    <>
      <Intro lang={lang} projects={projects} />
      <Stage lang={lang} projects={projects} />
      <Cases lang={lang} />
    </>
  );
};

export default ReferencesPage;
