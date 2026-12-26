import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';
import type { Guide } from '../content/guides';
import { GUIDES_BY_LANG, GUIDE_INDEX_BY_LANG, GUIDE_UI_BY_LANG, findGuideIn } from '../content/guides.en';
import { GUIDE_BODIES } from '../content/guideBodies';
import { GUIDE_BODIES_EN } from '../content/guideBodies.en';
import { BOOKING_PATHS } from '../content/booking';
import { HOME_PATH, type Lang } from '../seo/site';

const crumbLink = 'hover:text-accent transition-colors inline-block py-2.5';

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const formatDate = (iso: string, lang: Lang) => {
  const [year, month, day] = iso.split('-');
  return lang === 'en' ? `${Number(day)} ${MONTHS_EN[Number(month) - 1]} ${year}` : `${day}.${month}.${year}`;
};

const Breadcrumb: React.FC<{ current?: string; lang: Lang }> = ({ current, lang }) => {
  const GUIDE_INDEX = GUIDE_INDEX_BY_LANG[lang];
  const GUIDE_UI = GUIDE_UI_BY_LANG[lang];
  return (
  <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
    <ol className="flex flex-wrap items-center gap-2">
      <li><Link to={HOME_PATH[lang]} className={crumbLink}>{lang === 'en' ? 'Home' : 'Start'}</Link></li>
      <li aria-hidden="true">/</li>
      {current ? (
        <>
          <li><Link to={GUIDE_INDEX.path} className={crumbLink}>{GUIDE_UI.label}</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-primary">{current}</li>
        </>
      ) : (
        <li aria-current="page" className="text-primary">{GUIDE_UI.label}</li>
      )}
    </ol>
  </nav>
  );
};

const GuideIndex: React.FC<{ lang: Lang }> = ({ lang }) => {
  const GUIDES = GUIDES_BY_LANG[lang];
  const GUIDE_INDEX = GUIDE_INDEX_BY_LANG[lang];
  const GUIDE_UI = GUIDE_UI_BY_LANG[lang];
  return (
  <>
    <section className="section-dark relative bg-background border-b border-border overflow-hidden pt-28 md:pt-40 pb-16 md:pb-24">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <Breadcrumb lang={lang} />
          <h1 className="heading-xl text-primary mb-8">{GUIDE_INDEX.headline}</h1>
          <p className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed">{GUIDE_INDEX.intro}</p>
        </div>
      </div>
    </section>
    <section className="section-padding bg-background border-b border-border">
      <div className="container mx-auto px-6">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
          {GUIDES.map((g) => (
            <li key={g.slug} className="bg-surface">
              <Link to={g.path} className="group block h-full p-8 hover:bg-background transition-colors">
                <SectionLabel>{g.topic}</SectionLabel>
                <h2 className="text-xl md:text-2xl font-display font-semibold text-primary mb-3">{g.headline}</h2>
                <p className="text-muted leading-relaxed mb-6">{g.description}</p>
                <span className="inline-flex items-center gap-2 font-display font-medium text-accent">
                  {GUIDE_UI.read} <ArrowRight aria-hidden="true" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
  );
};

const GuideArticle: React.FC<{ guide: Guide; lang: Lang }> = ({ guide, lang }) => {
  const body = (lang === 'en' ? GUIDE_BODIES_EN : GUIDE_BODIES)[guide.slug];
  const GUIDE_UI = GUIDE_UI_BY_LANG[lang];
  return (
  <>
    <section className="section-dark relative bg-background border-b border-border overflow-hidden pt-28 md:pt-40 pb-16 md:pb-24">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <Breadcrumb current={guide.topic} lang={lang} />
          <SectionLabel>{GUIDE_UI.label} · {guide.topic}</SectionLabel>
          <h1 className="heading-xl text-primary mb-8">{guide.headline}</h1>
          <p className="text-sm text-muted">
            {GUIDE_UI.updated} <time dateTime={guide.updated}>{formatDate(guide.updated, lang)}</time>
          </p>
        </div>
      </div>
    </section>

    <article className="section-padding bg-background border-b border-border">
      <div className="container mx-auto px-6 max-w-3xl space-y-14">
        <div className="border-l-2 border-accent pl-6">
          <SectionLabel>{GUIDE_UI.answer}</SectionLabel>
          <p className="text-lg md:text-xl text-primary leading-relaxed">{body.answer}</p>
        </div>

        {body.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-6">{section.heading}</h2>
            <div className="space-y-4 text-lg text-muted leading-relaxed">
              {section.paragraphs?.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
              {section.list && (
                <ul className="list-disc pl-6 space-y-2">
                  {section.list.map((item) => <li key={item.slice(0, 32)}>{item}</li>)}
                </ul>
              )}
            </div>
            {section.table && (
              <div className="mt-6 overflow-x-auto border border-border">
                <table className="w-full text-left text-base">
                  <thead className="bg-surface">
                    <tr>
                      {section.table.head.map((cell) => (
                        <th key={cell} scope="col" className="p-4 font-display font-semibold text-primary border-b border-border">{cell}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row[0]} className="border-b border-border last:border-b-0">
                        {row.map((cell, i) =>
                          i === 0 ? (
                            <th key={i} scope="row" className="p-4 font-display font-semibold text-primary align-top">{cell}</th>
                          ) : (
                            <td key={i} className="p-4 text-muted align-top">{cell}</td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {section.table && section.table.head.length > 2 && (
              <p className="md:hidden mt-2 text-sm text-muted">{lang === 'en' ? 'Swipe the table sideways to see all columns.' : 'Tabelle seitlich wischen, um alle Spalten zu sehen.'}</p>
            )}
            {section.note && <p className="mt-4 text-base text-muted leading-relaxed">{section.note}</p>}
          </section>
        ))}

        <section>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-6">{GUIDE_UI.faq}</h2>
          <div className="border-t border-border">
            {guide.faq.map((item) => (
              <details key={item.q} className="group border-b border-border">
                <summary className="flex items-center justify-between gap-4 py-6 cursor-pointer list-none text-lg md:text-xl font-display font-medium text-primary hover:text-accent transition-colors">
                  {item.q}
                  <Plus aria-hidden="true" className="w-5 h-5 shrink-0 text-accent group-open:rotate-45 transition-transform" />
                </summary>
                <p className="pb-6 text-muted leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link to={BOOKING_PATHS[lang].book} className="btn-primary">
            {GUIDE_UI.cta} <ArrowRight aria-hidden="true" className="w-5 h-5" />
          </Link>
          <Link to={guide.service.path} className="btn-ghost">{guide.service.label}</Link>
        </div>

        {guide.related.length > 0 && (
          <section>
            <h2 className="text-xl font-display font-bold text-primary mb-4">{GUIDE_UI.related}</h2>
            <ul className="space-y-1">
              {guide.related.map((slug) => {
                const other = findGuideIn(lang, slug);
                return other ? (
                  <li key={slug}>
                    <Link to={other.path} className="inline-block py-2.5 text-accent hover:underline">{other.headline}</Link>
                  </li>
                ) : null;
              })}
            </ul>
          </section>
        )}
      </div>
    </article>
  </>
  );
};

/** Guide article (with slug) or the overview of all guides (without). */
const GuidePage: React.FC<{ slug?: string; lang?: Lang }> = ({ slug, lang = 'de' }) => {
  const guide = slug ? findGuideIn(lang, slug) : undefined;
  return guide ? <GuideArticle guide={guide} lang={lang} /> : <GuideIndex lang={lang} />;
};

export default GuidePage;
