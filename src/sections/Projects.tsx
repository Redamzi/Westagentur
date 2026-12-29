import React from 'react';
import { useTranslation } from '../i18n';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES_BY_LANG } from '../content/caseStudies';
import { REFERENCES } from '../content/references';
import { BOOKING_PATHS } from '../content/booking';
import { HOME } from '../content/home';

interface ProjectItem {
  name: string;
  desc: string;
  url: string;
  tag: string;
  /** Screenshot of the site (756 × 400); "-handy" is its phone view (520 × 3200). */
  img: string;
}

const Projects = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'en' ? 'en' : 'de';
  const items: ProjectItem[] = t('projects.items', { returnObjects: true });
  const featured = t('projects.featured', { returnObjects: true }) as { slug: string; label: string; title: string; desc: string; cta: string }[];

  return (
    <section id="projekte" className="h-projects scroll-mt-16">
      <div className="container mx-auto px-6">
        <div className="h-head">
          <h2 className="h-display h-heading">{t('projects.title')}</h2>
          <Link to={REFERENCES[lang].path} className="h-textlink">{t('nav.referenzen')}</Link>
        </div>

        <div className="h-cases">
          {featured.map((item) => {
            const study = CASE_STUDIES_BY_LANG[lang].find((c) => c.slug === item.slug)!;
            return (
              <article key={item.slug}>
                <p className="h-case-label">{item.label}</p>
                <h3 className="h-display"><Link to={study.path}>{item.title}</Link></h3>
                <p>{item.desc}</p>
                <dl>
                  {study.highlights.map((h) => (
                    <div key={h.label}><dt>{h.label}</dt><dd className="h-display">{h.value}</dd></div>
                  ))}
                </dl>
                <span aria-hidden="true" className="h-more">{item.cta} <ArrowRight className="h-5 w-5" /></span>
              </article>
            );
          })}
        </div>
      </div>

      <ul className="h-phones">
        {items.map((project) => (
          <li key={project.name}>
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              <span className="h-phone">
                <img src={project.img.replace('.webp', '-handy.webp')} alt={`${HOME[lang].phoneAlt} ${project.name}`} width={520} height={3200} loading="lazy" decoding="async" />
              </span>
              <span className="h-phone-tag">{project.tag} <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></span>
              <h3>{project.name}</h3>
              <p>{project.desc}</p>
              <span className="sr-only"> – {t('projects.visit')} ({REFERENCES[lang].newTab})</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="container mx-auto px-6">
        <Link to={BOOKING_PATHS[lang].book} className="h-next">
          <span className="h-display">{t('projects.next.title')}</span>
          <span className="h-button">{t('projects.next.cta')} <ArrowRight aria-hidden="true" className="h-5 w-5" /></span>
        </Link>
      </div>
    </section>
  );
};

export default Projects;
