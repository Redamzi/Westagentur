import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MoveHorizontal, Plus } from 'lucide-react';
import { SERVICES, SERVICE_UI } from '../content/services';
import { BOOKING_PATHS } from '../content/booking';
import { HOME_PATH, type Lang } from '../seo/site';
import { openOrderWindow } from './orderWindow';

const wrap = 'container mx-auto px-6';
const heading = 'w-display w-heading';

const UI: Record<Lang, { slider: string; alt: string; net: string; order: string }> = {
  de: { slider: 'Entwurf und fertige Website vergleichen', alt: 'Website DPF-Reinigung-Engels.de, links als Entwurf, rechts fertig', net: 'einmalig, zzgl. MwSt.', order: 'Jetzt bestellen' },
  en: { slider: 'Compare the draft with the finished website', alt: 'Website DPF-Reinigung-Engels.de, as a draft on the left, finished on the right', net: 'one-off, plus VAT', order: 'Order now (in German)' },
};

/** Part of the finished website that is visible above its drawing, in percent: top, right, bottom, left. */
type Cut = readonly [number, number, number, number];
const NONE: Cut = [0, 0, 0, 100];
const ALL: Cut = [0, 0, 0, 0];

/** The visible part of the page: 1280 × 860 of the 1280 × 2000 pixels of both pictures. */
const VIEW = { w: 1280, h: 860 };
const part = (x: number, y: number, w: number, h: number): Cut => [
  (y / VIEW.h) * 100,
  (1 - (x + w) / VIEW.w) * 100,
  (1 - (y + h) / VIEW.h) * 100,
  (x / VIEW.w) * 100,
];
const inset = (cut: Cut) => `inset(${cut.map((v) => `${v.toFixed(3)}%`).join(' ')})`;

/** What each of the six benefits is about on the sample page; the last one is the address, so the page is complete. */
const PARTS: Cut[] = [
  part(0, 73, 1280, 735),
  part(676, 138, 525, 525),
  part(66, 178, 590, 204),
  part(66, 476, 456, 94),
  part(500, 4, 712, 64),
  ALL,
];

const Browser = ({ children, className = '', address = false }: { children?: React.ReactNode; className?: string; address?: boolean }) => (
  <div className={`w-browser ${className}`}>
    <div className="w-bar"><i /><i /><i /><span className={address ? 'w-address-on' : ''}>dpf-reinigung-engels.de</span></div>
    <div className="w-view">{children}</div>
  </div>
);

const Pictures = ({ cut, alt = '', eager }: { cut?: Cut; alt?: string; eager?: boolean }) => (
  <>
    <img src="/projects/dpf-reinigung-engels-plan.svg" alt={alt} width={1280} height={2000} loading={eager ? undefined : 'lazy'} decoding="async" />
    <img src="/projects/dpf-reinigung-engels-lang.webp" alt="" width={1280} height={2000} loading={eager ? undefined : 'lazy'} decoding="async"
      className="w-real" style={cut && { clipPath: inset(cut) }} />
  </>
);

/** Draft on the left, finished website on the right; the line between them can be moved. */
const Compare = ({ lang }: { lang: Lang }) => {
  const box = useRef<HTMLDivElement>(null);
  const [touched, setTouched] = useState(false);
  const set = (value: number) => box.current!.style.setProperty('--cut', `${value}%`);

  // The website is uncovered once when the page opens.
  useEffect(() => {
    if (touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const input = box.current!.querySelector('input')!;
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(Math.max((now - start - 350) / 1500, 0), 1);
      const value = 100 - 58 * (1 - (1 - t) ** 4);
      input.value = String(value);
      set(value);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [touched]);

  return (
    <div ref={box} className="w-compare">
      <Browser>
        <Pictures alt={UI[lang].alt} eager />
        <input type="range" min={0} max={100} step="any" defaultValue={42} aria-label={UI[lang].slider}
          onPointerDown={() => setTouched(true)} onKeyDown={() => setTouched(true)}
          onChange={(e) => set(Number(e.target.value))} />
        <span aria-hidden="true" className="w-line"><b><MoveHorizontal className="h-6 w-6" /></b></span>
      </Browser>
    </div>
  );
};

const Hero = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].webdesign;
  const ui = SERVICE_UI[lang];
  return (
    <section className="w-hero">
      <div className={wrap}>
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to={HOME_PATH[lang]} className="inline-block py-2.5 underline-offset-4 hover:underline">{ui.home}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium">{s.navLabel}</li>
          </ol>
        </nav>
        <h1 className="w-display w-title">{s.h1}</h1>
        <div className="w-hero-grid">
          <div className="w-hero-text">
            <p>{s.intro}</p>
            <Link to={BOOKING_PATHS[lang].book} className="w-button">{ui.cta} <ArrowRight aria-hidden="true" className="h-5 w-5" /></Link>
          </div>
          <Compare lang={lang} />
        </div>
      </div>
    </section>
  );
};

/** The benefits: whatever is being read about is finished on the page beside it. */
const Benefits = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].webdesign;
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = [...list.current!.children];
    const observer = new IntersectionObserver((entries) => {
      const hit = entries.find((e) => e.isIntersecting);
      if (hit) setActive(items.indexOf(hit.target));
    }, { rootMargin: window.matchMedia('(min-width: 1024px)').matches ? '-50% 0px -50% 0px' : '-68% 0px -32% 0px' });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const [top, right, bottom, left] = PARTS[active];
  const address = active === PARTS.length - 1;
  return (
    <section className="w-benefits">
      <div className={wrap}>
        <h2 className={heading}>{SERVICE_UI[lang].benefits}</h2>
        <div className="w-benefits-grid">
          <div aria-hidden="true" className="w-stick">
            <Browser address={address}>
              <Pictures cut={PARTS[active]} />
              <span className="w-frame" style={{ top: `${top}%`, right: `${right}%`, bottom: `${bottom}%`, left: `${left}%` }} />
            </Browser>
          </div>
          <ul ref={list}>
            {s.benefits.map((b, i) => (
              <li key={b.title} className={i === active ? 'w-active' : ''}>
                <h3 className="w-display">{b.title}</h3>
                <p>{b.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/** Page structure of the two packages: one long page, or several linked ones. */
const SiteMap = ({ pages }: { pages: 1 | 5 }) => {
  const page = (x: number, y: number, h: number) => (
    <g key={x} transform={`translate(${x} ${y})`}>
      <rect width="120" height={h} />
      <path d="M0 16H120M12 34H74M12 44H56" />
      <rect x="12" y="56" width="34" height="11" />
      {h > 100 && <path d="M0 84H120M12 100H44V126H12ZM60 100H108M60 111H100M60 122H108M0 142H120M12 158H108V190H12ZM12 158L108 190M108 158L12 190M0 206H120" />}
    </g>
  );
  return (
    <svg aria-hidden="true" viewBox={pages === 1 ? '-1 -1 122 222' : '-1 -1 542 222'} className={`w-map w-map-${pages}`}>
      {pages === 1 ? page(0, 0, 220) : (
        <>
          {page(210, 0, 84)}
          <path d="M270 84V110M60 136V110H480V136M200 110V136M340 110V136" />
          {[0, 140, 280, 420].map((x) => page(x, 136, 84))}
        </>
      )}
    </svg>
  );
};

/** Opens the order window; without JavaScript or without the shop it leads to the booking page. */
const OrderButton = ({ lang }: { lang: Lang }) => {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const booking = BOOKING_PATHS[lang].book;
  const open = async (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      await openOrderWindow();
    } catch {
      navigate(booking);
      return;
    }
    setBusy(false);
  };
  return (
    <a href={booking} onClick={open} aria-busy={busy} aria-haspopup="dialog" className="w-button w-button-blue mt-8">
      {UI[lang].order} <ArrowRight aria-hidden="true" className="h-5 w-5" />
    </a>
  );
};

const Packages = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].webdesign;
  const ui = SERVICE_UI[lang];
  return (
    <section className="w-packages">
      <div className={wrap}>
        <h2 className={heading}>{ui.packages}</h2>
        <div className="w-sheets">
          {s.packages!.map((p, i) => (
            <div key={p.name} className="w-sheet">
              <div>
                <h3 className="text-xl font-medium">{p.name}</h3>
                <p className="w-display w-price">{p.price}</p>
                <p className="mt-2 text-lg">{UI[lang].net}</p>
                <p className="w-sheet-text">{p.desc}</p>
                {i === 0
                  ? <OrderButton lang={lang} />
                  : <Link to={BOOKING_PATHS[lang].book} className="w-button mt-8">{ui.cta} <ArrowRight aria-hidden="true" className="h-5 w-5" /></Link>}
              </div>
              <SiteMap pages={i === 0 ? 1 : 5} />
            </div>
          ))}
        </div>
        <p className="w-note">{s.priceNote}</p>
      </div>
    </section>
  );
};

/** Four steps, four states of the same page. */
const Process = ({ lang }: { lang: Lang }) => (
  <section className="w-process">
    <div className={wrap}>
      <h2 className={heading}>{SERVICE_UI[lang].process}</h2>
      <ol>
        {SERVICES[lang].webdesign.steps.map((step, i) => (
          <li key={step.title}>
            <div aria-hidden="true">
              <Browser>
                {i === 0
                  ? <svg viewBox="0 0 1280 860" className="w-idea"><path d="M84 200H560M84 270H420M84 370H500M690 170H1190V620H690ZM84 480H300V550H84ZM84 720H1196V860M84 720V860" /></svg>
                  : <Pictures cut={[NONE, [0, 0, 0, 50] as const, ALL][i - 1]} />}
              </Browser>
            </div>
            <div>
              <h3 className="w-display">{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Faq = ({ lang }: { lang: Lang }) => (
  <section className="w-faq">
    <div className={`${wrap} w-faq-grid`}>
      <h2 className={heading}>{SERVICE_UI[lang].faq}</h2>
      <div>
        {SERVICES[lang].webdesign.faq.map((item) => (
          <details key={item.q} className="group">
            <summary>
              {item.q}
              <Plus aria-hidden="true" className="h-6 w-6 shrink-0 transition-transform group-open:rotate-45" />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export const WebdesignPage = ({ lang }: { lang: Lang }) => (
  <>
    <Hero lang={lang} />
    <Benefits lang={lang} />
    <Packages lang={lang} />
    <Process lang={lang} />
    <Faq lang={lang} />
  </>
);
