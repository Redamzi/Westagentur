import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Check, Minus, Plus, TrendingUp } from 'lucide-react';
import { SERVICES, SERVICE_UI } from '../content/services';
import { VISIBILITY_TEXT, type VisibilityFeature } from '../content/visibility';
import { BOOKING_PATHS } from '../content/booking';
import { HOME_PATH, type Lang } from '../seo/site';

// All figures in the pictures are made-up sample values; every picture says so.
const SAMPLE = {
  de: {
    google: 'Google-Suche',
    ai: 'KI-Suche',
    place: 'Platz',
    yes: 'empfiehlt Sie',
    no: 'noch nicht',
    metrics: [
      { label: 'Ø Google-Platz', value: '6,3', change: '+2,1', points: [9, 8.5, 8.8, 7.6, 7.9, 7, 6.3] },
      { label: 'Suchbegriffe in den Top 10', value: '7 von 10', change: '+2', points: [4, 4, 5, 5, 6, 6, 7] },
      { label: 'KI-Empfehlungen', value: '3 von 4', change: '+1', points: [1, 1, 2, 2, 2, 3, 3] },
      { label: 'Fertige Vorschläge', value: '5', change: '', points: [0, 1, 1, 2, 3, 4, 5] },
    ],
    back: ['Mitbewerber-Vergleich', 'Verlauf', 'Vorschläge', 'Bericht als PDF'],
    keywords: [['maler musterstadt', 4, '+2'], ['fassade streichen musterstadt', 7, '+5'], ['malerbetrieb in der nähe', 12, '±0'], ['wohnung streichen kosten', 9, '+1']],
    compare: 'Im Vergleich',
    you: 'Ihr Betrieb',
    rivals: ['Mitbewerber A', 'Mitbewerber B', 'Mitbewerber C'],
    question: '„Welcher Maler in Musterstadt ist zu empfehlen?“',
    asked: 'Frage',
    tech: [['Ladezeit auf dem Handy', 'gut', true], ['Fehler auf der Website', '2 gefunden', false], ['Google-Tauglichkeit', 'in Ordnung', true]],
    todo: 'Zu tun',
    todos: ['Zwei Bilder ohne Beschreibung ergänzen', 'Fehlende Seitenbeschreibung auf „Leistungen“'],
    suggestion: 'Vorschlag 1 von 5 · Seitentitel',
    before: 'Bisher',
    after: 'Vorschlag',
    beforeText: 'Startseite – Malerbetrieb Muster',
    afterText: 'Maler in Musterstadt – Innen, Fassade, Tapezieren | Malerbetrieb Muster',
    report: 'Bericht Dezember · PDF per E-Mail',
  },
  en: {
    google: 'Google search',
    ai: 'AI search',
    place: 'Position',
    yes: 'recommends you',
    no: 'not yet',
    metrics: [
      { label: 'Avg. Google position', value: '6.3', change: '+2.1', points: [9, 8.5, 8.8, 7.6, 7.9, 7, 6.3] },
      { label: 'Keywords in the top 10', value: '7 of 10', change: '+2', points: [4, 4, 5, 5, 6, 6, 7] },
      { label: 'AI recommendations', value: '3 of 4', change: '+1', points: [1, 1, 2, 2, 2, 3, 3] },
      { label: 'Ready-made suggestions', value: '5', change: '', points: [0, 1, 1, 2, 3, 4, 5] },
    ],
    back: ['Competitor comparison', 'Trend', 'Suggestions', 'PDF report'],
    keywords: [['painter sampletown', 4, '+2'], ['house painting sampletown', 7, '+5'], ['painter near me', 12, '±0'], ['cost of painting a flat', 9, '+1']],
    compare: 'Compared',
    you: 'Your business',
    rivals: ['Competitor A', 'Competitor B', 'Competitor C'],
    question: '“Which painter in Sampletown can you recommend?”',
    asked: 'Question',
    tech: [['Loading time on mobile', 'good', true], ['Errors on the website', '2 found', false], ['Google readiness', 'fine', true]],
    todo: 'To do',
    todos: ['Add descriptions to two images', 'Missing page description on “Services”'],
    suggestion: 'Suggestion 1 of 5 · page title',
    before: 'Current',
    after: 'Suggestion',
    beforeText: 'Home – Sample Painters',
    afterText: 'Painter in Sampletown – interiors, facades, wallpaper | Sample Painters',
    report: 'December report · PDF by email',
  },
} as const;

const AI_NAMES: [string, boolean][] = [['ChatGPT', true], ['Gemini', true], ['Claude', false], ['Perplexity', true]];
/** Sample ranking for the first keyword: place -> index in [you, ...rivals]. */
const LADDER: Record<number, number> = { 2: 1, 4: 0, 6: 2, 9: 3 };

type BlockKey = VisibilityFeature['key'];
/** Every building block has one colour: on its sheet in the hero, its panel and its price. */
const COLOR: Record<BlockKey | 'free', string> = {
  free: 'var(--v-hero)',
  ai: 'var(--v-ai)',
  rank: 'var(--v-rank)',
  tech: 'var(--v-tech)',
  suggest: 'var(--v-suggest)',
};
/** Colour of each entry in SERVICES[lang].visibility.packages, same order. */
const PACKAGE_COLOR = [COLOR.free, COLOR.rank, COLOR.ai, COLOR.tech, COLOR.suggest, COLOR.suggest];

const blockId = (key: BlockKey) => `block-${key}`;
/** Same container as header, contact section and footer, so all edges line up. */
const wrap = 'container mx-auto px-6';
const pill = 'inline-flex items-center justify-center gap-2 rounded-full min-h-[52px] px-5 sm:px-7 font-medium text-lg transition-colors duration-300';

const ExampleTag = ({ lang }: { lang: Lang }) => (
  <span className="shrink-0 rounded-full border border-current px-3 py-1 text-xs font-medium">{VISIBILITY_TEXT[lang].example}</span>
);

const Sparkline = ({ points, invert = false }: { points: readonly number[]; invert?: boolean }) => {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const coords = points.map((p, i) => {
    const ratio = max === min ? 0.5 : (p - min) / (max - min);
    const y = invert ? 4 + ratio * 24 : 28 - ratio * 24;
    return `${(i / (points.length - 1)) * 120},${y.toFixed(1)}`;
  });
  return (
    <svg aria-hidden="true" viewBox="0 0 120 32" preserveAspectRatio="none" className="w-full h-6">
      <polyline points={coords.join(' ')} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
};

const Hero = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].visibility;
  const ui = SERVICE_UI[lang];
  const v = VISIBILITY_TEXT[lang];
  const cut = s.h1.indexOf('& ') + 2;

  return (
    <section className="relative overflow-hidden bg-[var(--v-hero)] text-primary pt-24 md:pt-28">
      <div className={wrap}>
        <nav aria-label="Breadcrumb" className="mb-3 text-sm">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to={HOME_PATH[lang]} className="inline-block py-2.5 underline-offset-4 hover:underline">{ui.home}</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium">{s.navLabel}</li>
          </ol>
        </nav>
        <h1 className="v-display !leading-[0.95] text-[length:min(15.2vw,24svh)]">
          <span className="block v-rise">{s.h1.slice(0, cut)}</span>
          <span className="block v-rise whitespace-nowrap [animation-delay:80ms]">{s.h1.slice(cut)}</span>
        </h1>
        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <p className="max-w-[44rem] text-lg md:text-xl leading-relaxed [text-wrap:pretty]">{s.intro}</p>
          <div>
            <div className="flex flex-col sm:flex-row gap-3">
              {s.link && (
                <a href={s.link.href} target="_blank" rel="noopener noreferrer" className={`${pill} bg-primary text-white hover:bg-white hover:text-primary`}>
                  {s.link.label} <ArrowRight aria-hidden="true" className="w-5 h-5" />
                </a>
              )}
              <Link to={BOOKING_PATHS[lang].book} className={`${pill} border-2 border-primary hover:bg-primary hover:text-white`}>{ui.cta}</Link>
            </div>
            <p className="mt-3 text-base sm:text-center">{v.note}</p>
          </div>
        </div>
      </div>

      {/* Four coloured sheets, one per building block; they lead to the panels below. */}
      <ul className={`${wrap} mt-10 md:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-2 md:gap-x-3`}>
        {v.features.map((f, i) => (
          <li key={f.key} className={`v-sheet ${['lg:pt-10', 'lg:pt-0', 'lg:pt-14', 'lg:pt-5'][i]} ${i > 1 ? '-mt-4 lg:mt-0' : ''}`} style={{ animationDelay: `${200 + i * 70}ms` }}>
            <Link
              to={`#${blockId(f.key)}`}
              className="flex h-full min-h-[10rem] md:min-h-[12rem] -mb-4 pb-8 flex-col justify-between gap-5 rounded-t-3xl p-4 min-[380px]:p-5 md:p-6"
              style={{ background: COLOR[f.key] }}
            >
              <span className="flex items-start justify-between gap-2 v-display !leading-[0.95] text-[1.25rem] min-[380px]:text-[1.6rem] md:text-4xl">
                {f.title}
                <ArrowDown aria-hidden="true" className="hidden sm:block shrink-0 w-6 h-6" />
              </span>
              <span className="text-[0.95rem] md:text-base leading-snug">{f.sub}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

const Sheet = ({ lang, title, className = '', children }: { lang: Lang; title: string; className?: string; children: React.ReactNode }) => (
  <div aria-hidden="true" className={`rounded-[2rem] bg-white p-6 md:p-8 ${className}`}>
    <div className="mb-6 flex items-center justify-between gap-4">
      <p className="font-medium">{title}</p>
      <ExampleTag lang={lang} />
    </div>
    {children}
  </div>
);

/** A question from a customer and what the four assistants make of it. */
const AiObject = ({ lang }: { lang: Lang }) => {
  const t = SAMPLE[lang];
  return (
    <div aria-hidden="true">
      <div className="relative rounded-[2rem] rounded-bl-none bg-white p-7 md:p-9">
        <div className="mb-5 flex items-center justify-between gap-4">
          <p>{t.asked}</p>
          <ExampleTag lang={lang} />
        </div>
        <p className="v-display !leading-[0.98] text-4xl md:text-[3.4rem]">{t.question}</p>
      </div>
      <ul className="mt-4 grid sm:grid-cols-2 gap-3">
        {AI_NAMES.map(([name, yes]) => (
          <li key={name} className={`flex items-center justify-between gap-3 rounded-full px-6 py-4 ${yes ? 'bg-primary text-white' : 'border-2 border-dashed border-primary'}`}>
            <span className="font-medium text-lg">{name}</span>
            <span className="inline-flex items-center gap-1.5">
              {yes ? <Check className="w-5 h-5" /> : <Minus className="w-5 h-5" />}
              {yes ? t.yes : t.no}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

/** The first ten places as a ladder: your business against three competitors. */
const RankObject = ({ lang }: { lang: Lang }) => {
  const t = SAMPLE[lang];
  const names = [t.you, ...t.rivals];
  const [first, ...others] = t.keywords;
  return (
    <Sheet lang={lang} title={first[0]}>
      <ol className="space-y-1">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((place) => {
          const who = LADDER[place];
          const you = who === 0;
          return (
            <li key={place} className={`grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-3 ${you ? 'bg-primary text-white py-2' : who ? 'bg-primary/10 py-1' : 'py-0.5'}`}>
              <span className={`v-display !leading-none tabular-nums ${you ? 'text-4xl' : 'text-xl'}`}>{place}</span>
              {who === undefined ? <span className="h-1.5 rounded-full bg-primary/10" /> : <span className={you ? 'font-medium text-lg' : ''}>{names[who]}</span>}
              {you && <span className="inline-flex items-center gap-1 text-[color:var(--v-rank)] font-medium"><TrendingUp className="w-4 h-4" />{first[2]}</span>}
            </li>
          );
        })}
      </ol>
      <ul className="mt-5 border-t border-primary/20 pt-4 space-y-1.5">
        {others.map(([keyword, place, change]) => (
          <li key={keyword} className="flex items-center justify-between gap-4">
            <span className="min-w-0 truncate">{keyword}</span>
            <span className="shrink-0 tabular-nums font-medium">{t.place} {place} <span className="ml-2 font-normal">{change}</span></span>
          </li>
        ))}
      </ul>
    </Sheet>
  );
};

/** The check on a phone, because that is where the loading time counts. */
const TechObject = ({ lang, title }: { lang: Lang; title: string }) => {
  const t = SAMPLE[lang];
  return (
    <div aria-hidden="true" className="mx-auto max-w-[25rem] rounded-[3rem] bg-primary p-3">
      <div className="rounded-[2.3rem] bg-white px-6 pt-4 pb-7">
        <span className="mx-auto mb-5 block h-1.5 w-20 rounded-full bg-primary/20" />
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="font-medium">{title}</p>
          <ExampleTag lang={lang} />
        </div>
        <ul>
          {t.tech.map(([label, value, ok]) => (
            <li key={label} className="border-b border-primary/20 py-3">
              <span className="block text-base">{label}</span>
              <span className="mt-1 flex items-center justify-between gap-3 v-display !leading-none text-4xl">
                {value}
                <span className={`grid h-9 w-9 place-items-center rounded-full ${ok ? 'bg-[var(--v-tech)]' : 'bg-primary text-white'}`}>
                  {ok ? <Check className="w-5 h-5" /> : <Minus className="w-5 h-5" />}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 mb-3 font-medium">{t.todo}</p>
        <ul className="space-y-2.5">
          {t.todos.map((todo) => (
            <li key={todo} className="flex gap-3 leading-snug">
              <span className="mt-0.5 h-5 w-5 shrink-0 rounded-md border-2 border-primary" />
              {todo}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/** One page title before and after, on top of the printed report. */
const SuggestObject = ({ lang }: { lang: Lang }) => {
  const t = SAMPLE[lang];
  return (
    <div aria-hidden="true">
      <Sheet lang={lang} title={t.suggestion} className="relative z-10">
        <p>{t.before}</p>
        <p className="mt-1 mb-5 text-xl line-through decoration-2 text-muted">{t.beforeText}</p>
        <p>{t.after}</p>
        <p className="mt-2 v-display !leading-[1.12] text-3xl md:text-[2.6rem]">
          <span className="bg-[var(--v-suggest)] [box-decoration-break:clone] [-webkit-box-decoration-break:clone] px-1.5">{t.afterText}</span>
        </p>
      </Sheet>
      <div className="mx-5 md:mx-10 -mt-6 rounded-b-[2rem] bg-primary text-white px-6 md:px-8 pt-12 pb-6">
        <p className="mb-5 font-medium">{t.report}</p>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-5">
          {t.metrics.map((m, i) => (
            <li key={m.label}>
              <p className="text-sm leading-tight [hyphens:auto] [overflow-wrap:anywhere]">{m.label}</p>
              <p className="my-1.5 flex flex-wrap items-baseline gap-x-2 v-display !leading-none text-2xl min-[380px]:text-3xl tabular-nums">
                <span className="whitespace-nowrap">{m.value}</span>
                {m.change && <span className="font-sans text-sm font-medium tracking-normal text-[color:var(--v-suggest)]">{m.change}</span>}
              </p>
              <Sparkline points={m.points} invert={i === 0} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Panel = ({ feature, lang }: { feature: VisibilityFeature; lang: Lang }) => {
  const s = SERVICES[lang].visibility;
  const anchor = React.useRef<HTMLSpanElement>(null);
  // Long titles get smaller, so each one fills the width on a single line.
  const size = Math.min(14, 190 / feature.title.length);

  // A panel can lie under the next one; bring it back when the keyboard focus enters it.
  const reveal = (event: React.FocusEvent) => {
    const top = anchor.current?.getBoundingClientRect().top ?? 0;
    if (event.target.matches(':focus-visible') && top < -window.innerHeight / 3 && window.matchMedia('(min-width: 1024px)').matches) {
      anchor.current?.scrollIntoView();
    }
  };

  return (
    <>
      <span ref={anchor} id={blockId(feature.key)} className="block h-0" />
      <section aria-labelledby={`${blockId(feature.key)}-title`} onFocus={reveal} className="v-panel text-primary overflow-hidden pt-20 md:pt-24 pb-14 md:pb-10" style={{ background: COLOR[feature.key] }}>
        <div className={wrap}>
          <h3 id={`${blockId(feature.key)}-title`} className="v-display whitespace-nowrap" style={{ fontSize: `min(${size}vw, 24svh, 13.5rem)` }}>{feature.title}</h3>
          <div className="mt-8 lg:mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-20 items-start">
            <div>
              <p className="text-2xl md:text-3xl font-medium leading-tight max-w-[24ch] mb-7">{feature.sub}</p>
              <ul className="space-y-4 mb-8 max-w-[34rem]">
                {feature.points.map((point) => (
                  <li key={point.title} className="border-t-2 border-primary pt-3">
                    <p className="font-medium text-lg">{point.title}</p>
                    <p className="leading-relaxed [text-wrap:pretty]">{point.desc}</p>
                  </li>
                ))}
              </ul>
              {s.link && (
                <a href={s.link.href} target="_blank" rel="noopener noreferrer" className={`${pill} bg-primary text-white hover:bg-white hover:text-primary`}>
                  {s.link.label}<span className="sr-only">: {feature.title}</span>
                  <ArrowRight aria-hidden="true" className="w-5 h-5" />
                </a>
              )}
            </div>
            <div className={`v-object ${feature.key === 'tech' ? '' : 'lg:-mt-16'}`}>
              {feature.key === 'ai' && <AiObject lang={lang} />}
              {feature.key === 'rank' && <RankObject lang={lang} />}
              {feature.key === 'tech' && <TechObject lang={lang} title={feature.title} />}
              {feature.key === 'suggest' && <SuggestObject lang={lang} />}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

const Blocks = ({ lang }: { lang: Lang }) => {
  const v = VISIBILITY_TEXT[lang];
  return (
    <>
      <section className="relative bg-white text-primary py-20 md:py-28">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-20 lg:items-end`}>
          <h2 className="v-display !leading-[0.9] text-[length:clamp(3.2rem,8.4vw,8.5rem)] [text-wrap:balance]">{v.featuresTitle}</h2>
          <div>
            <p className="text-xl md:text-2xl leading-snug mb-6">{v.featuresSub}</p>
            <ul className="grid gap-2.5">
              {v.facts.map((fact) => (
                <li key={fact} className="flex items-center gap-3 text-lg"><Check aria-hidden="true" className="w-5 h-5 shrink-0" />{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <div className="relative">
        {v.features.map((feature) => <Panel key={feature.key} feature={feature} lang={lang} />)}
      </div>
    </>
  );
};

const Prices = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].visibility;
  return (
    <section className="relative bg-white text-primary py-20 md:py-32">
      <div className={wrap}>
        <h2 className="v-display !leading-[0.9] text-[length:clamp(3.2rem,8.4vw,8.5rem)] mb-12 md:mb-16">{SERVICE_UI[lang].packages}</h2>
        <dl className="border-t-2 border-primary">
          {s.packages?.map((p, i) => (
            <div key={p.name} className="grid grid-cols-[1.25rem_minmax(0,1fr)] md:grid-cols-[1.75rem_minmax(0,1.05fr)_minmax(0,1.25fr)_auto] items-center gap-x-4 md:gap-x-8 gap-y-2 border-b-2 border-primary py-5 md:py-6">
              <span aria-hidden="true" className="h-5 w-5 md:h-7 md:w-7 rounded-full" style={{ background: PACKAGE_COLOR[i] }} />
              <dt className="v-display !leading-none text-3xl md:text-[2.6rem] [overflow-wrap:anywhere] [hyphens:auto]">{p.name}</dt>
              <dd className="order-last md:order-none col-start-2 md:col-start-auto leading-relaxed text-muted max-w-[34rem]">{p.desc}</dd>
              <dd className="col-start-2 md:col-start-auto v-display !leading-none text-3xl md:text-[2.6rem] tabular-nums md:text-right md:min-w-[12rem]">{p.price}</dd>
            </div>
          ))}
        </dl>
        {s.example && (
          <div className="mt-12 md:mt-16 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16 rounded-[2rem] bg-[var(--v-hero)] p-7 md:p-12 lg:items-end">
            <div>
              <p className="text-lg font-medium mb-3">{s.example.label}</p>
              <p className="v-display !leading-[0.9] text-[length:clamp(2.9rem,6.4vw,6.2rem)]">{s.example.value}</p>
            </div>
            <div>
              <p className="leading-relaxed text-lg mb-6">{s.example.desc}</p>
              {s.link && (
                <a href={s.link.href} target="_blank" rel="noopener noreferrer" className={`${pill} w-full sm:w-auto bg-primary text-white hover:bg-white hover:text-primary`}>
                  {s.link.label} <ArrowRight aria-hidden="true" className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        )}
        <p className="mt-8 text-lg leading-relaxed text-muted max-w-[52rem]">{s.priceNote}</p>
      </div>
    </section>
  );
};

/** The four steps as a staircase: every step ends higher than the one before. */
const Steps = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].visibility;
  return (
    <section className="relative overflow-hidden bg-[#f3efff] text-primary pt-20 md:pt-28">
      <div className={wrap}>
        <h2 className="v-display !leading-[0.9] text-[length:clamp(3.2rem,8.4vw,8.5rem)] mb-12 lg:mb-0">{SERVICE_UI[lang].process}</h2>
        <ol className="grid lg:grid-cols-4 lg:items-end gap-3 lg:gap-0">
          {s.steps.map((step, i) => (
            <li
              key={step.title}
              className={`bg-primary text-white p-6 md:p-8 rounded-3xl lg:rounded-b-none lg:rounded-tr-none ${['lg:min-h-[17rem]', 'lg:min-h-[21rem]', 'lg:min-h-[25rem]', 'lg:min-h-[29rem] lg:!rounded-tr-3xl'][i]} ${i === 3 ? 'max-lg:mb-16' : ''}`}
            >
              <span className="v-display !leading-none text-6xl md:text-7xl text-[color:var(--v-hero)]">{i + 1}</span>
              <h3 className="v-display !leading-none text-3xl mt-5 mb-3">{step.title}</h3>
              <p className="leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const Questions = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].visibility;
  return (
    <section className="relative bg-white text-primary py-20 md:py-32">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 items-start`}>
        <h2 className="v-display !leading-[0.9] text-[length:clamp(3.2rem,7vw,7rem)] lg:sticky lg:top-28">{SERVICE_UI[lang].faq}</h2>
        <div className="border-t-2 border-primary">
          {s.faq.map((item) => (
            <details key={item.q} className="group border-b-2 border-primary">
              <summary className="flex items-center justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-xl md:text-2xl font-medium">
                {item.q}
                <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--v-ai)] group-open:rotate-45 motion-safe:transition-transform">
                  <Plus className="w-5 h-5" />
                </span>
              </summary>
              <p className="pb-7 text-lg leading-relaxed text-muted max-w-[44rem]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

/** The whole Google & AI visibility page; it has its own look (see visibility.css). */
export const VisibilityPage = ({ lang }: { lang: Lang }) => (
  <>
    <Hero lang={lang} />
    <Blocks lang={lang} />
    <Prices lang={lang} />
    <Steps lang={lang} />
    <Questions lang={lang} />
  </>
);
