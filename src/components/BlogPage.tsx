import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Globe, PenLine, Plug, Plus, UserPlus } from 'lucide-react';
import { SERVICES, SERVICE_UI } from '../content/services';
import { BOOKING_PATHS } from '../content/booking';
import { HOME_PATH, type Lang } from '../seo/site';
import LogoMark from './LogoMark';

/** Sample post and labels of the pictures. */
const SAMPLE = {
  de: {
    example: 'Beispiel',
    title: 'Neuer Beitrag',
    head: 'Wann muss eine Fassade neu gestrichen werden?',
    short: 'Kurz gesagt: Wenn die Farbe kreidet, Risse zeigt oder abblättert, meist nach 10 bis 15 Jahren. Lage und Untergrund entscheiden mit.',
    sections: ['Woran erkenne ich den richtigen Zeitpunkt?', 'Welche Jahreszeit passt?', 'Was gehört in ein Angebot?'],
    result: 'Wartet auf Ihre Freigabe',
    left: 'Packung nach links drehen',
    right: 'Packung nach rechts drehen',
  },
  en: {
    example: 'Example',
    title: 'New post',
    head: 'When does a façade need repainting?',
    short: 'In short: when the paint chalks, cracks or peels, usually after 10 to 15 years. Location and surface matter too.',
    sections: ['How do I spot the right moment?', 'Which season works best?', 'What belongs in a quote?'],
    result: 'Waiting for your approval',
    left: 'Turn the box to the left',
    right: 'Turn the box to the right',
  },
} as const;

const wrap = 'container mx-auto px-6';
const button = 'inline-flex items-center justify-center gap-2 rounded-[10px] min-h-[56px] px-7 sm:whitespace-nowrap font-medium text-lg transition-colors duration-300';
const heading = 'b-display text-[length:clamp(2.5rem,5.6vw,5rem)] [text-wrap:balance]';
const STEP_ICONS = [UserPlus, Plug, PenLine, Globe];
const FRONT = -30;

const AccountLink = ({ lang, className }: { lang: Lang; className: string }) => {
  const { link } = SERVICES[lang].blog;
  return link ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={`${button} ${className}`}>
      {link.label} <ArrowRight aria-hidden="true" className="w-5 h-5" />
    </a>
  ) : null;
};

/** The product: a box that turns by dragging or with the two buttons. */
const ProductBox = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].blog;
  const t = SAMPLE[lang];
  const [turn, setTurn] = React.useState(FRONT);
  const [drag, setDrag] = React.useState<{ x: number; turn: number } | null>(null);
  const price = s.packages![0];

  const move = (event: React.PointerEvent) => drag && setTurn(drag.turn + (event.clientX - drag.x) * 0.5);
  /** Come to rest where a front or side is well readable. */
  const release = () => {
    if (!drag) return;
    setDrag(null);
    setTurn((value) => Math.round((value - FRONT) / 90) * 90 + FRONT);
  };

  return (
    <div className="relative min-w-0">
      <div
        aria-hidden="true"
        className="b-stage relative grid place-items-center py-6 md:py-8"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          setDrag({ x: event.clientX, turn });
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <span className="absolute bottom-2 left-1/2 h-10 w-[70%] max-w-[30rem] -translate-x-1/2 rounded-[50%] bg-[#0d4a35]/40 blur-xl" />
        <div className="b-box" data-drag={drag !== null} style={{ '--turn': `${turn}deg` } as React.CSSProperties}>
          <div className="b-face b-front bg-[var(--b-green)] text-[color:var(--b-pink)]">
            <div className="flex h-full flex-col justify-between p-[8cqw]">
              <div className="flex items-center gap-[3cqw] text-white text-[5.4cqw] font-medium"><LogoMark className="w-[11cqw] h-[11cqw]" />Westagentur</div>
              <p className="b-display !leading-[0.86] text-[30cqw] tracking-[-0.05em]">{s.navLabel.split('-').length > 1 ? <>{s.navLabel.split('-')[0]}-<br />{s.navLabel.split('-')[1]}</> : <>{s.navLabel.split(' ')[0]}<br />{s.navLabel.split(' ')[1]}</>}</p>
              <div className="-mx-[8cqw] -mb-[8cqw] bg-white px-[8cqw] py-[7cqw] text-primary">
                <p className="b-display !leading-[1.05] text-[8.6cqw]">{s.h1}</p>
              </div>
            </div>
          </div>
          <div className="b-face b-right bg-[#0a3d2b] text-[color:var(--b-pink)]">
            <p className="b-display absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap text-[46cqw]">{price.price}</p>
          </div>
          <div className="b-face b-back bg-[var(--b-green)] text-white">
            <ul className="flex h-full flex-col justify-center gap-[4.5cqw] p-[9cqw]">
              {s.benefits.map((b) => (
                <li key={b.title} className="flex items-center gap-[4cqw] text-[6.6cqw] font-medium leading-tight"><Check className="h-[8cqw] w-[8cqw] shrink-0 text-[color:var(--b-pink)]" />{b.title}</li>
              ))}
            </ul>
          </div>
          <div className="b-face b-left bg-white text-primary">
            <p className="b-display absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 whitespace-nowrap text-[58cqw]">{s.navLabel}</p>
          </div>
          <div className="b-face b-top bg-[#17664b]" />
        </div>
      </div>
      <div className="mt-3 flex justify-center gap-3">
        {([[t.left, -90, ArrowLeft], [t.right, 90, ArrowRight]] as const).map(([label, by, Icon]) => (
          <button key={label} type="button" aria-label={label} title={label} onClick={() => setTurn((value) => value + by)} className="grid h-12 w-12 place-items-center rounded-full border-2 border-primary transition-colors hover:bg-primary hover:text-white">
            <Icon aria-hidden="true" className="w-5 h-5" />
          </button>
        ))}
      </div>
    </div>
  );
};

const Hero = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].blog;
  const ui = SERVICE_UI[lang];
  const price = s.packages![0];
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(var(--b-pink)_0_72%,var(--b-pink-deep)_72%)] max-lg:bg-none max-lg:bg-[var(--b-pink)] text-primary pt-24 md:pt-28 pb-12 lg:pb-14">
      <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-16 items-center`}>
        <div className="min-w-0 lg:order-2">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to={HOME_PATH[lang]} className="inline-block py-2.5 underline-offset-4 hover:underline">{ui.home}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium">{s.navLabel}</li>
            </ol>
          </nav>
          <h1 className="b-display text-[length:clamp(2.7rem,4.7vw,4.5rem)] [text-wrap:balance]">{s.h1}</h1>
          <p className="mt-6 text-lg md:text-xl leading-relaxed max-w-[36rem] [text-wrap:pretty]">{s.intro}</p>
          {/* Buying area, as on a product page */}
          <div className="mt-8 max-w-[36rem] rounded-2xl bg-white p-6 md:p-7">
            <p className="b-display text-4xl md:text-5xl">{price.price}</p>
            <p className="mt-2.5 mb-6 leading-relaxed text-muted">{price.desc}</p>
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <AccountLink lang={lang} className="sm:flex-auto !px-5 bg-[var(--b-green)] text-white hover:bg-primary" />
              <Link to={BOOKING_PATHS[lang].book} className={`${button} sm:flex-auto !px-5 border-2 border-primary hover:bg-primary hover:text-white`}>{ui.cta}</Link>
            </div>
          </div>
        </div>
        <ProductBox lang={lang} />
      </div>
    </section>
  );
};

/** What comes out of the box: one finished post. */
const SamplePost = ({ lang }: { lang: Lang }) => {
  const t = SAMPLE[lang];
  return (
    <section aria-label={`${t.title} (${t.example})`} className="relative overflow-hidden bg-[var(--b-green)] py-16 md:py-28">
      <div className={wrap}>
        <div className="relative mx-auto max-w-[58rem]">
          <span aria-hidden="true" className="absolute inset-0 rotate-[2.2deg] rounded-sm bg-[var(--b-pink-deep)]" />
          <article className="relative rounded-sm bg-white text-primary px-6 py-9 md:px-16 md:py-16">
            <div className="mb-8 flex items-center justify-between gap-4">
              <p className="font-medium">{t.title}</p>
              <span className="rounded-full border border-primary px-3 py-1 text-xs font-medium">{t.example}</span>
            </div>
            <p className="b-display text-[length:clamp(2.1rem,5vw,4.2rem)] [text-wrap:balance] [hyphens:auto]">{t.head}</p>
            <p className="mt-7 md:mt-9 border-l-[6px] border-[var(--b-pink-deep)] pl-5 md:pl-7 text-xl md:text-2xl leading-relaxed">{t.short}</p>
            <ul className="mt-9 border-t-2 border-primary">
              {t.sections.map((line) => (
                <li key={line} className="border-b border-border py-4 text-lg md:text-xl font-medium">{line}</li>
              ))}
            </ul>
            <p className="mt-9 inline-flex items-center gap-3 rounded-lg border-[3px] border-[var(--b-green)] px-5 py-3 text-lg md:text-xl font-medium -rotate-2">
              <PenLine aria-hidden="true" className="w-6 h-6 shrink-0" />{t.result}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

const Benefits = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].blog;
  return (
    <section className="relative overflow-hidden bg-white text-primary py-20 md:py-28">
      <div className={`${wrap} relative`}>
        <h2 className={`${heading} mb-10 xl:mb-0 xl:absolute xl:right-6 xl:top-0 xl:w-[calc(50%-3.5rem)] xl:z-10`}>{SERVICE_UI[lang].benefits}</h2>
        <ul className="b-net grid sm:grid-cols-2 gap-3 xl:gap-0">
          {s.benefits.map((b, i) => (
            <li key={b.title} className={`flex flex-col justify-between gap-6 rounded-2xl p-6 xl:p-7 ${i === 2 ? 'bg-[var(--b-pink)]' : 'bg-[var(--b-green)] text-white'}`}>
              <h3 className="b-display !leading-[1.08] text-[1.7rem] [hyphens:auto]">{b.title}</h3>
              <p className="leading-relaxed">{b.desc}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 xl:mt-0 xl:absolute xl:right-6 xl:bottom-0 xl:w-[calc(50%-3.5rem)]">
          <AccountLink lang={lang} className="w-full sm:w-auto bg-[var(--b-green)] text-white hover:bg-primary" />
        </div>
      </div>
    </section>
  );
};

const Price = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].blog;
  return (
    <section className="relative overflow-hidden bg-[var(--b-pink)] text-primary py-20 md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20 items-center`}>
        <div className="min-w-0 lg:order-2">
          <h2 className={heading}>{SERVICE_UI[lang].packages}</h2>
          <p className="mt-7 mb-8 text-lg leading-relaxed">{s.priceNote}</p>
          <AccountLink lang={lang} className="w-full sm:w-auto bg-[var(--b-green)] text-white hover:bg-primary" />
        </div>
        {/* Price tag */}
        {s.packages!.map((p) => (
          <div key={p.name} className="relative lg:-rotate-3 bg-white py-10 md:py-14 pr-7 md:pr-12 pl-16 md:pl-28 [clip-path:polygon(3.2rem_0,100%_0,100%_100%,3.2rem_100%,0_70%,0_30%)] md:[clip-path:polygon(5rem_0,100%_0,100%_100%,5rem_100%,0_70%,0_30%)]">
            <span aria-hidden="true" className="absolute left-5 md:left-10 top-1/2 h-6 w-6 md:h-9 md:w-9 -translate-y-1/2 rounded-full bg-[var(--b-pink)]" />
            <h3 className="text-xl md:text-2xl font-medium">{p.name}</h3>
            <p className="b-display my-3 md:my-5 !leading-[0.95] text-[length:clamp(3.2rem,7.4vw,6.6rem)]">{p.price}</p>
            <p className="text-lg leading-relaxed max-w-[30rem]">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

/** The four steps as the instruction leaflet of the product. */
const Steps = ({ lang }: { lang: Lang }) => (
  <section className="relative bg-white text-primary py-20 md:py-28">
    <div className={wrap}>
      <h2 className={`${heading} mb-10 md:mb-14`}>{SERVICE_UI[lang].process}</h2>
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 border-2 border-primary">
        {SERVICES[lang].blog.steps.map((step, i) => {
          const Icon = STEP_ICONS[i];
          return (
            <li key={step.title} className={`p-6 md:p-7 border-primary ${['', 'max-sm:border-t-2 sm:border-l-2', 'max-lg:border-t-2 lg:border-l-2', 'max-lg:border-t-2 sm:border-l-2'][i]}`}>
              <div className="flex items-start justify-between">
                <span className="b-display !leading-none text-4xl">{i + 1}</span>
                <Icon aria-hidden="true" strokeWidth={1.1} className="h-24 w-24 md:h-32 md:w-32" />
              </div>
              <h3 className="b-display text-2xl mt-8 mb-3">{step.title}</h3>
              <p className="leading-relaxed text-muted">{step.desc}</p>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

const Questions = ({ lang }: { lang: Lang }) => (
  <section className="relative bg-[var(--b-pale)] text-primary py-20 md:py-28">
    <div className={`${wrap} max-w-[60rem]`}>
      <h2 className={`${heading} mb-10 md:mb-12`}>{SERVICE_UI[lang].faq}</h2>
      <div className="space-y-3">
        {SERVICES[lang].blog.faq.map((item) => (
          <details key={item.q} className="group rounded-2xl bg-white px-6 md:px-8">
            <summary className="flex items-center justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-lg md:text-xl font-medium">
              {item.q}
              <Plus aria-hidden="true" className="w-6 h-6 shrink-0 group-open:rotate-45 motion-safe:transition-transform" />
            </summary>
            <p className="pb-7 text-lg leading-relaxed text-muted max-w-[46rem]">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/** The whole AI blog page, presented as a packaged product (look: blog.css). */
export const BlogPage = ({ lang }: { lang: Lang }) => (
  <>
    <Hero lang={lang} />
    <SamplePost lang={lang} />
    <Benefits lang={lang} />
    <Price lang={lang} />
    <Steps lang={lang} />
    <Questions lang={lang} />
  </>
);
