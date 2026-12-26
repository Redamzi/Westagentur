import React from 'react';
import { useTranslation } from '../i18n';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';
import { CASE_STUDIES_BY_LANG } from '../content/caseStudies';
import { BOOKING_PATHS } from '../content/booking';

interface ProjectItem {
  name: string;
  desc: string;
  url: string;
  tag: string;
  /** Screenshot of the site (756 × 400). */
  img: string;
}

const Projects = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'en' ? 'en' : 'de';
  const items: ProjectItem[] = t('projects.items', { returnObjects: true });
  const featured = t('projects.featured', { returnObjects: true }) as { slug: string; label: string; title: string; desc: string; cta: string }[];

  return (
    <section id="projekte" className="relative section-padding bg-background border-b border-border overflow-hidden scroll-mt-16">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12 md:mb-16">
          <SectionLabel>{t('labels.projects')}</SectionLabel>
          <h2
            className="heading-section"
          >
            {t('projects.title')}
          </h2>
        </div>

        {/* Featured case studies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {featured.map((item) => (
            <Link
              key={item.slug}
              to={CASE_STUDIES_BY_LANG[lang].find((c) => c.slug === item.slug)!.path}
              className="section-dark group flex flex-col bg-background border border-border p-8 md:p-10 hover:border-accent transition-colors"
            >
              <SectionLabel>{item.label}</SectionLabel>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-primary mb-4 leading-tight">{item.title}</h3>
              <p className="text-muted text-lg leading-relaxed mb-8">{item.desc}</p>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 border-t border-border pt-6 mb-8">
                {CASE_STUDIES_BY_LANG[lang].find((c) => c.slug === item.slug)!.highlights.map((h) => (
                  <div key={h.label} className="flex sm:block items-baseline gap-3">
                    <dt className="sr-only">{h.label}</dt>
                    <dd className="shrink-0 w-28 sm:w-auto font-display font-bold text-xl md:text-2xl text-accent">{h.value}</dd>
                    <dd className="text-sm text-muted sm:mt-1 leading-snug">{h.label}</dd>
                  </div>
                ))}
              </dl>
              <span className="mt-auto inline-flex items-center gap-2 font-display font-medium text-accent">
                {item.cta}
                <ArrowRight aria-hidden="true" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {items.map((project) => (
            <li key={project.name} className="bg-surface border border-border">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rise-in group flex flex-col h-full hover:bg-background transition-colors duration-300"
              >
                <div className="overflow-hidden border-b border-border bg-background">
                  <img
                    src={project.img}
                    alt={lang === 'en' ? `Screenshot of the website ${project.name}` : `Bildschirmfoto der Website ${project.name}`}
                    width={756}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="block w-full h-auto motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col flex-1 p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <span className="text-accent font-display text-xs font-bold tracking-widest uppercase">{project.tag}</span>
                    <ArrowUpRight aria-hidden="true" className="w-5 h-5 shrink-0 text-muted group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="text-xl xl:text-2xl font-display font-semibold text-primary mb-2 break-words">{project.name}</h3>
                  <p className="text-muted">{project.desc}</p>
                  <span className="sr-only"> – {t('projects.visit')} ({lang === 'en' ? 'opens in a new tab' : 'öffnet in neuem Tab'})</span>
                </div>
              </a>
            </li>
          ))}
          <li className="section-dark bg-background border border-border md:col-span-2 lg:col-span-3">
            <Link to={BOOKING_PATHS[lang].book} className="group p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="text-accent font-display text-xs font-bold tracking-widest uppercase">{t('projects.next.tag')}</span>
                <h3 className="text-2xl md:text-3xl font-display font-semibold text-primary mt-3">{t('projects.next.title')}</h3>
              </div>
              <span className="inline-flex items-center gap-2 text-accent font-display font-medium text-lg">
                {t('projects.next.cta')} <ArrowRight aria-hidden="true" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Projects;
