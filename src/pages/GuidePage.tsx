import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import type { Guide } from '../content/guides';
import { GUIDES_BY_LANG, GUIDE_INDEX_BY_LANG, GUIDE_UI_BY_LANG, findGuideIn } from '../content/guides.en';
import { GUIDE_BODIES } from '../content/guideBodies';
import { GUIDE_BODIES_EN } from '../content/guideBodies.en';
import { BOOKING_PATHS } from '../content/booking';
import { HOME_PATH, type Lang } from '../seo/site';

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const formatDate = (iso: string, lang: Lang) => {
  const [year, month, day] = iso.split('-');
  return lang === 'en' ? `${Number(day)} ${MONTHS_EN[Number(month) - 1]} ${year}` : `${day}.${month}.${year}`;
};

const wrap = 'container mx-auto px-6';

const Breadcrumb: React.FC<{ current?: string; lang: Lang }> = ({ current, lang }) => {
  const label = GUIDE_UI_BY_LANG[lang].label;
  const link = 'inline-block py-2.5 underline-offset-4 hover:underline';
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link to={HOME_PATH[lang]} className={link}>{lang === 'en' ? 'Home' : 'Start'}</Link></li>
        <li aria-hidden="true">/</li>
        {current ? (
          <>
            <li><Link to={GUIDE_INDEX_BY_LANG[lang].path} className={link}>{label}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium">{current}</li>
          </>
        ) : (
          <li aria-current="page" className="font-medium">{label}</li>
        )}
      </ol>
    </nav>
  );
};

/** All guides as the tabbed sheets of a folder. */
const GuideIndex: React.FC<{ lang: Lang }> = ({ lang }) => (
  <section className="g-index">
    <div className={wrap}>
      <Breadcrumb lang={lang} />
      <h1 className="g-display g-title">{GUIDE_INDEX_BY_LANG[lang].headline}</h1>
      <p className="g-intro">{GUIDE_INDEX_BY_LANG[lang].intro}</p>
    </div>
    <ul className="g-folder">
      {GUIDES_BY_LANG[lang].map((g, i) => (
        <li key={g.slug} style={{ '--i': i } as React.CSSProperties}>
          <Link to={g.path} className="group">
            <span className={wrap}><span className="g-tab">{g.topic}</span></span>
            <span className="g-sheet">
              <span className={wrap}>
                <span role="heading" aria-level={2} className="g-display">{g.headline}</span>
                <span className="g-desc">{g.description}</span>
                <span className="g-read">{GUIDE_UI_BY_LANG[lang].read} <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1" /></span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

const GuideArticle: React.FC<{ guide: Guide; lang: Lang }> = ({ guide, lang }) => {
  const body = (lang === 'en' ? GUIDE_BODIES_EN : GUIDE_BODIES)[guide.slug];
  const ui = GUIDE_UI_BY_LANG[lang];
  const contents = [...body.sections.map((s) => s.heading), ui.faq];
  return (
    <>
      <section className="g-head">
        <div className={wrap}>
          <Breadcrumb current={guide.topic} lang={lang} />
          <h1 className="g-display g-title">{guide.headline}</h1>
          <div className="g-answer">
            <h2>{ui.answer}</h2>
            <p>{body.answer}</p>
          </div>
        </div>
      </section>

      <div className={`${wrap} g-body`}>
        <nav aria-label={lang === 'en' ? 'Contents' : 'Inhalt'} className="g-contents">
          <ol>{contents.map((heading, i) => <li key={heading}><a href={`#teil-${i + 1}`}>{heading}</a></li>)}</ol>
          <p>{ui.updated} <time dateTime={guide.updated}>{formatDate(guide.updated, lang)}</time></p>
        </nav>

        <article>
          {body.sections.map((section, i) => (
            <section key={section.heading} id={`teil-${i + 1}`}>
              <h2 className="g-display">{section.heading}</h2>
              {section.paragraphs?.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
              {section.list && <ul>{section.list.map((item) => <li key={item.slice(0, 32)}>{item}</li>)}</ul>}
              {section.table && (
                <div className="g-table">
                  <table>
                    <thead><tr>{section.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>{row.map((cell, j) => (j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>))}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.table && section.table.head.length > 2 && (
                <p className="g-small md:hidden">{lang === 'en' ? 'Swipe the table sideways to see all columns.' : 'Tabelle seitlich wischen, um alle Spalten zu sehen.'}</p>
              )}
              {section.note && <p className="g-small">{section.note}</p>}
            </section>
          ))}

          <section id={`teil-${contents.length}`}>
            <h2 className="g-display">{ui.faq}</h2>
            {guide.faq.map((item) => (
              <details key={item.q} className="group">
                <summary>{item.q}<Plus aria-hidden="true" className="h-6 w-6 shrink-0 transition-transform group-open:rotate-45" /></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </section>

          <div className="g-links">
            <Link to={BOOKING_PATHS[lang].book} className="g-button">{ui.cta} <ArrowRight aria-hidden="true" className="h-5 w-5" /></Link>
            <Link to={guide.service.path} className="g-more">{guide.service.label}</Link>
          </div>
        </article>
      </div>

      {guide.related.length > 0 && (
        <section className="g-related">
          <div className={wrap}>
            <h2 className="g-display">{ui.related}</h2>
            <ul>
              {guide.related.map((slug) => {
                const other = findGuideIn(lang, slug);
                return other ? <li key={slug}><Link to={other.path}>{other.headline} <ArrowRight aria-hidden="true" className="h-6 w-6 shrink-0" /></Link></li> : null;
              })}
            </ul>
          </div>
        </section>
      )}
    </>
  );
};

/** Guide article (with slug) or the overview of all guides (without). */
const GuidePage: React.FC<{ slug?: string; lang?: Lang }> = ({ slug, lang = 'de' }) => {
  const guide = slug ? findGuideIn(lang, slug) : undefined;
  return guide ? <GuideArticle guide={guide} lang={lang} /> : <GuideIndex lang={lang} />;
};

export default GuidePage;
