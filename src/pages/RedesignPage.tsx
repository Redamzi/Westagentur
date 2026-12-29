import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, Plus } from 'lucide-react';
import { REDESIGN } from '../content/redesign';
import { BOOKING_PATHS } from '../content/booking';
import type { Lang } from '../seo/site';

const wrap = 'container mx-auto px-6';

/** Everything marked .d-paint is painted once when it is scrolled to. Without JavaScript it is painted from the start. */
const usePaint = () => {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = [...root.current!.querySelectorAll('.d-paint')].filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.8);
    items.forEach((el) => el.classList.add('d-unpainted'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.remove('d-unpainted');
        observer.unobserve(target);
      });
    }, { rootMargin: '0px 0px -28% 0px' });
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return root;
};

const BookButton = ({ lang, className = '' }: { lang: Lang; className?: string }) => (
  <Link to={BOOKING_PATHS[lang].book} className={`d-button ${className}`}>
    {REDESIGN[lang].cta} <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
  </Link>
);

/** The shop: the headline is its sign, the offer hangs in its window. */
const Hero = ({ lang }: { lang: Lang }) => {
  const r = REDESIGN[lang];
  return (
    <section className="d-shop">
      <div className="d-front">
        <picture>
          <source media="(max-width: 1023px)" srcSet="/redesign/laden-handy.webp" width={900} height={837} />
          <img src="/redesign/laden.webp" srcSet="/redesign/laden-1280.webp 1280w, /redesign/laden.webp 2048w" sizes="100vw" alt={r.alt} width={2048} height={1152} fetchPriority="high" />
        </picture>
        <h1 className="d-display d-sign"><span>{r.h1[0]}</span> <span>{r.h1[1]}</span></h1>
      </div>
      <div className="d-notice">
        <p>{r.intro}</p>
        <BookButton lang={lang} />
        <small>{r.ctaNote}</small>
      </div>
    </section>
  );
};

/** Four boards, one for each kind of website. */
const Systems = ({ lang }: { lang: Lang }) => {
  const r = REDESIGN[lang];
  return (
    <section className="d-systems">
      <div className={wrap}><h2 className="d-display d-heading">{r.systemsTitle}</h2></div>
      <ul>
        {r.systems.map((s) => (
          <li key={s.title} className="d-board d-paint">
            <div className={wrap}>
              <h3 className="d-display">{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

/** Small pieces of an old and a new website, drawn with HTML. For the eye only. */
const SAMPLE = {
  de: {
    old: ['Home', 'Über uns', 'Wir', 'Leistungen 1', 'Leistungen 2', 'News', 'Archiv', 'Partner', 'Links', 'Galerie', 'Gästebuch', 'Kontakt'],
    now: ['Leistungen', 'Projekte', 'Über uns'],
    book: 'Termin',
    welcome: 'Herzlich willkommen auf unserer Homepage!!!',
    filler: 'Bitte klicken Sie links im Menü auf den gewünschten Punkt. Diese Seite ist optimiert für 1024 x 768 Pixel.',
    claim: 'Altbau, wie neu.',
    line: 'Wir renovieren Läden und Wohnungen.',
    form: 'Kontaktformular (PDF) hier herunterladen, ausdrucken und per Fax senden',
    ask: 'Wann passt es Ihnen?',
    days: ['Mo', 'Di', 'Mi', 'Do', 'Fr'],
    times: ['09:00', '11:30', '14:00'],
  },
  en: {
    old: ['Home', 'About us', 'Team', 'Services 1', 'Services 2', 'News', 'Archive', 'Partners', 'Links', 'Gallery', 'Guestbook', 'Contact'],
    now: ['Services', 'Projects', 'About'],
    book: 'Book',
    welcome: 'Welcome to our homepage!!!',
    filler: 'Please click the item you want in the menu on the left. This page is optimized for 1024 x 768 pixels.',
    claim: 'Old rooms, like new.',
    line: 'We renovate shops and flats.',
    form: 'Download the contact form (PDF) here, print it and send it by fax',
    ask: 'When does it suit you?',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    times: ['09:00', '11:30', '14:00'],
  },
} as const;

const Sample = ({ lang, index }: { lang: Lang; index: number }) => {
  const s = SAMPLE[lang];
  if (index === 0) {
    return (
      <>
        <div className="d-old"><div className="d-oldmenu">{s.old.map((x) => <i key={x}>{x}</i>)}</div></div>
        <div className="d-new"><div className="d-newmenu"><b className="d-dot" />{s.now.map((x) => <i key={x}>{x}</i>)}<b>{s.book}</b></div></div>
      </>
    );
  }
  if (index === 1) {
    return (
      <>
        <div className="d-old"><div className="d-phone"><div className="d-tiny">
          <strong>{s.welcome}</strong>
          <div><span>{s.old.map((x) => <i key={x}>{x}</i>)}</span><p><img src="/redesign/alt.webp" alt="" width={400} height={540} loading="lazy" />{s.filler} {s.filler}</p></div>
        </div></div></div>
        <div className="d-new"><div className="d-phone d-phone-new">
          <span className="d-phonebar"><b className="d-dot" /><Menu className="h-5 w-5" /></span>
          <strong className="d-display">{s.claim}</strong>
          <span>{s.line}</span>
          <img src="/redesign/neu.webp" alt="" width={516} height={540} />
        </div></div>
      </>
    );
  }
  return (
    <>
      <div className="d-old"><p className="d-oldform"><u>{s.form}</u></p></div>
      <div className="d-new"><div className="d-newform">
        <strong>{s.ask}</strong>
        <span>{s.days.map((x, i) => <i key={x} className={i === 2 ? 'd-on' : ''}>{x}</i>)}</span>
        <span>{s.times.map((x, i) => <i key={x} className={i === 1 ? 'd-on' : ''}>{x}</i>)}</span>
      </div></div>
    </>
  );
};

const Changes = ({ lang }: { lang: Lang }) => {
  const r = REDESIGN[lang];
  return (
    <section className="d-changes">
      <div className={wrap}>
        <h2 className="d-display d-heading">{r.changesTitle}</h2>
        <ul>
          {r.changes.map((c, i) => (
            <li key={c.title}>
              <div className="d-change-text">
                <h3 className="d-display">{c.title}</h3>
                <p>{c.desc}</p>
              </div>
              <div aria-hidden="true" className="d-pair d-paint">
                <Sample lang={lang} index={i} />
                <span className="d-label">{r.before}</span>
                <span className="d-label d-label-new">{r.after}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="d-caption">{r.changesNote}</p>
      </div>
    </section>
  );
};

const Keep = ({ lang }: { lang: Lang }) => {
  const r = REDESIGN[lang];
  return (
    <section className="d-keep">
      <div className={wrap}>
        <h2 className="d-display d-heading">{r.keepTitle}</h2>
        <div className="d-doors">
          {r.keep.map((side) => (
            <div key={side.title}>
              <h3 className="d-display">{side.title}</h3>
              <dl>
                {side.items.map((item) => (
                  <div key={item.title}><dt>{item.title}</dt><dd>{item.desc}</dd></div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Steps = ({ lang }: { lang: Lang }) => {
  const r = REDESIGN[lang];
  return (
    <section className="d-steps">
      <div className={wrap}>
        <h2 className="d-display d-heading">{r.stepsTitle}</h2>
        <ol>
          {r.steps.map((s) => <li key={s.title}><h3 className="d-display">{s.title}</h3><p>{s.desc}</p></li>)}
        </ol>
        <div className="d-after">
          <BookButton lang={lang} />
          <p>{r.check.text} <a href={r.check.href}>{r.check.label}</a></p>
        </div>
      </div>
    </section>
  );
};

const Faq = ({ lang }: { lang: Lang }) => {
  const r = REDESIGN[lang];
  return (
    <section className="d-faq">
      <div className={wrap}>
        <h2 className="d-display d-heading">{r.faqTitle}</h2>
        <div>
          {r.faq.map((item) => (
            <details key={item.q} className="group">
              <summary>{item.q}<Plus aria-hidden="true" className="h-6 w-6 shrink-0 transition-transform group-open:rotate-45" /></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

const RedesignPage: React.FC<{ lang: Lang }> = ({ lang }) => (
  <div ref={usePaint()}>
    <Hero lang={lang} />
    <Systems lang={lang} />
    <Changes lang={lang} />
    <Keep lang={lang} />
    <Steps lang={lang} />
    <Faq lang={lang} />
  </div>
);

export default RedesignPage;
