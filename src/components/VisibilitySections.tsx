import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileText, Minus, Search, Sparkles, TrendingUp } from 'lucide-react';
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
const RIVAL_BARS = [78, 61, 46, 30];

const Sparkline = ({ points, invert = false }: { points: readonly number[]; invert?: boolean }) => {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const coords = points.map((p, i) => {
    const ratio = max === min ? 0.5 : (p - min) / (max - min);
    const y = invert ? 4 + ratio * 24 : 28 - ratio * 24;
    return `${(i / (points.length - 1)) * 120},${y.toFixed(1)}`;
  });
  return (
    <svg aria-hidden="true" viewBox="0 0 120 32" preserveAspectRatio="none" className="w-full h-8 text-accent">
      <polyline points={coords.join(' ')} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
};

const ExampleTag = ({ lang }: { lang: Lang }) => (
  <span className="text-[11px] font-display uppercase tracking-[0.2em] text-muted">{VISIBILITY_TEXT[lang].example}</span>
);

/** Centered hero with a sample dashboard, used instead of the two-column service hero. */
export const VisibilityHero = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].visibility;
  const ui = SERVICE_UI[lang];
  const v = VISIBILITY_TEXT[lang];
  const t = SAMPLE[lang];

  return (
    <section className="section-dark relative bg-background border-b border-border overflow-hidden pt-28 md:pt-36 pb-14 md:pb-20">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute left-1/2 top-[55%] -translate-x-1/2 w-[90vw] max-w-[1100px] aspect-[2/1] bg-[radial-gradient(closest-side,rgb(var(--c-accent)/0.14),transparent)] pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
            <ol className="flex flex-wrap items-center justify-center gap-2">
              <li>
                <Link to={HOME_PATH[lang]} className="hover:text-accent transition-colors inline-block py-2.5">{ui.home}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-primary">{s.navLabel}</li>
            </ol>
          </nav>
          <h1 className="heading-xl lg:text-[clamp(3rem,5.4vw,5rem)] text-primary mb-6 [text-wrap:balance]">{s.h1}</h1>
          <p className="text-lg md:text-xl text-muted leading-relaxed mb-10 max-w-3xl mx-auto [text-wrap:pretty]">{s.intro}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            {s.link && (
              <a href={s.link.href} target="_blank" rel="noopener noreferrer" className="btn-primary w-full sm:w-auto">
                {s.link.label} <ArrowRight aria-hidden="true" className="w-5 h-5" />
              </a>
            )}
            <Link to={BOOKING_PATHS[lang].book} className="btn-ghost w-full sm:w-auto">{ui.cta}</Link>
          </div>
          <p className="mt-5 text-sm text-muted">{v.note}</p>
        </div>

        {/* Sample dashboard */}
        <div aria-hidden="true" className="relative max-w-5xl mx-auto mt-14 md:mt-20">
          <div className="hidden md:grid grid-cols-4 gap-3 px-10 opacity-60">
            {t.back.map((label) => (
              <div key={label} className="border border-border border-b-0 bg-surface px-4 pt-3 pb-8 text-[11px] font-display uppercase tracking-[0.18em] text-muted truncate">{label}</div>
            ))}
          </div>
          <div className="relative md:-mt-4 border border-border bg-surface shadow-2xl shadow-black">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 md:px-6 py-4 border-b border-border">
              <div className="inline-flex border border-border text-sm font-display">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary"><Search className="w-3.5 h-3.5" />{t.google}</span>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 text-muted"><Sparkles className="w-3.5 h-3.5 text-accent" />{t.ai}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline text-xs text-muted">ChatGPT · Gemini · Claude · Perplexity</span>
                <ExampleTag lang={lang} />
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border">
              {t.metrics.map((m, i) => (
                <div key={m.label} className="bg-surface p-5 md:p-6">
                  <p className="text-[11px] font-display uppercase tracking-[0.16em] text-muted min-h-[2.5em]">{m.label}</p>
                  <p className="mt-2 flex flex-wrap items-baseline gap-x-2 font-display font-bold text-primary text-2xl md:text-3xl tabular-nums">
                    {m.value}
                    {m.change && <span className="inline-flex items-center gap-1 text-sm font-medium text-accent"><TrendingUp className="w-3.5 h-3.5" />{m.change}</span>}
                  </p>
                  <div className="mt-4"><Sparkline points={m.points} invert={i === 0} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ul className="mt-10 md:mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted">
          {v.facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2"><Check aria-hidden="true" className="w-4 h-4 text-accent" />{fact}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const Frame = ({ lang, title, children }: { lang: Lang; title: string; children: React.ReactNode }) => (
  <div aria-hidden="true" className="section-dark bg-background border border-border p-5 sm:p-8">
    <div className="border border-border bg-surface">
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-border">
        <p className="font-display font-semibold text-primary text-sm">{title}</p>
        <ExampleTag lang={lang} />
      </div>
      <div className="p-5">{children}</div>
    </div>
  </div>
);

const FeatureVisual = ({ feature, lang }: { feature: VisibilityFeature; lang: Lang }) => {
  const t = SAMPLE[lang];

  if (feature.key === 'ai') {
    return (
      <Frame lang={lang} title={feature.title}>
        <p className="text-[11px] font-display uppercase tracking-[0.18em] text-muted mb-2">{t.asked}</p>
        <p className="border border-border bg-background px-4 py-3 text-sm text-primary leading-relaxed mb-5">{t.question}</p>
        <ul className="divide-y divide-border border-t border-border">
          {AI_NAMES.map(([name, yes]) => (
            <li key={name} className="flex items-center justify-between gap-4 py-3 text-sm">
              <span className="font-display font-medium text-primary">{name}</span>
              <span className={`inline-flex items-center gap-1.5 ${yes ? 'text-accent' : 'text-muted'}`}>
                {yes ? <Check className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                {yes ? t.yes : t.no}
              </span>
            </li>
          ))}
        </ul>
      </Frame>
    );
  }

  if (feature.key === 'rank') {
    return (
      <Frame lang={lang} title={feature.title}>
        <ul className="divide-y divide-border mb-6">
          {t.keywords.map(([keyword, place, change]) => (
            <li key={keyword} className="flex items-center justify-between gap-4 py-2.5 text-sm">
              <span className="text-primary min-w-0 truncate">{keyword}</span>
              <span className="shrink-0 flex items-center gap-3 tabular-nums">
                <span className="font-display font-semibold text-primary">{t.place} {place}</span>
                <span className={`w-9 text-right ${change.startsWith('+') ? 'text-accent' : 'text-muted'}`}>{change}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="text-[11px] font-display uppercase tracking-[0.18em] text-muted mb-3">{t.compare}</p>
        <ul className="space-y-2.5">
          {[t.you, ...t.rivals].map((name, i) => (
            <li key={name} className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-3 text-xs">
              <span className={i === 0 ? 'text-primary font-medium' : 'text-muted'}>{name}</span>
              <span className="h-2 bg-border">
                <span className={`block h-full ${i === 0 ? 'bg-accent' : 'bg-muted/50'}`} style={{ width: `${RIVAL_BARS[i]}%` }} />
              </span>
            </li>
          ))}
        </ul>
      </Frame>
    );
  }

  if (feature.key === 'tech') {
    return (
      <Frame lang={lang} title={feature.title}>
        <ul className="divide-y divide-border mb-6">
          {t.tech.map(([label, value, ok]) => (
            <li key={label} className="flex items-center justify-between gap-4 py-3 text-sm">
              <span className="text-primary">{label}</span>
              <span className={`inline-flex items-center gap-1.5 font-display font-medium ${ok ? 'text-accent' : 'text-primary'}`}>
                {ok && <Check className="w-4 h-4" />}
                {value}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-[11px] font-display uppercase tracking-[0.18em] text-muted mb-3">{t.todo}</p>
        <ul className="space-y-2">
          {t.todos.map((todo) => (
            <li key={todo} className="flex gap-3 border border-border bg-background px-4 py-2.5 text-sm text-primary">
              <span className="mt-1 w-3 h-3 shrink-0 border border-muted" />
              {todo}
            </li>
          ))}
        </ul>
      </Frame>
    );
  }

  return (
    <Frame lang={lang} title={t.suggestion}>
      <p className="text-[11px] font-display uppercase tracking-[0.18em] text-muted mb-2">{t.before}</p>
      <p className="border border-border px-4 py-3 text-sm text-muted line-through decoration-muted/60 mb-4">{t.beforeText}</p>
      <p className="text-[11px] font-display uppercase tracking-[0.18em] text-accent mb-2">{t.after}</p>
      <p className="border border-accent/60 bg-accent/10 px-4 py-3 text-sm text-primary leading-relaxed">{t.afterText}</p>
      <p className="mt-6 pt-4 border-t border-border flex items-center gap-2 text-sm text-primary">
        <FileText className="w-4 h-4 text-accent shrink-0" />
        {t.report}
      </p>
    </Frame>
  );
};

/** Alternating feature rows: text with three points on one side, a sample picture on the other. */
export const VisibilityFeatures = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].visibility;
  const v = VISIBILITY_TEXT[lang];

  return (
    <section className="section-padding bg-background border-b border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24">
          <h2 className="heading-section [hyphens:manual] mb-4">{v.featuresTitle}</h2>
          <p className="text-lg text-muted">{v.featuresSub}</p>
        </div>
        <div className="space-y-16 md:space-y-28">
          {v.features.map((feature, i) => (
            <div key={feature.key} className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <h3 className="text-3xl md:text-4xl font-display font-bold text-primary leading-tight">{feature.title}</h3>
                <p className="text-lg text-muted mt-3 mb-8">{feature.sub}</p>
                <ul className="space-y-5 mb-8">
                  {feature.points.map((point) => (
                    <li key={point.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4">
                      <span aria-hidden="true" className="mt-2.5 w-2 h-2 bg-accent" />
                      <div>
                        <p className="font-display font-semibold text-primary text-lg">{point.title}</p>
                        <p className="text-muted leading-relaxed">{point.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                {s.link && (
                  <a href={s.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2.5 font-display font-medium text-accent hover:underline underline-offset-4">
                    {s.link.label}<span className="sr-only">: {feature.title}</span>
                    <ArrowRight aria-hidden="true" className="w-4 h-4" />
                  </a>
                )}
              </div>
              <FeatureVisual feature={feature} lang={lang} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
