import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_UI, type CaseStudy } from '../content/caseStudies';
import { BOOKING_PATHS } from '../content/booking';
import type { Lang } from '../seo/site';
import CaseBreadcrumb from './CaseBreadcrumb';
import { blocksAlong, makeCity, routePath, type CityMap } from './cityMap';

const wrap = 'container mx-auto px-6';

type Route = [number, number][];
const CITY = makeCity(16, 10, 41);
const WALK: Route = [[7, 8], [7, 6], [10, 6], [10, 8], [13, 8], [13, 5], [9, 5], [9, 3], [12, 3], [12, 1], [15, 1]];
const PLACE = makeCity(6, 5, 977);
const ROUND: Route = [[1, 4], [1, 1], [3, 1], [3, 3], [5, 3], [5, 1]];

const Town = ({ city }: { city: CityMap }) => (
  <>
    {city.blocks.map((b) => <rect key={`${b.c}-${b.r}`} x={b.x} y={b.y} width={b.w} height={b.h} rx="3" className={b.park ? 'l-park' : 'l-block'} />)}
    <path d={city.blocks.map((b) => b.houses).join('')} className="l-houses" />
  </>
);

const Walk = ({ city, route }: { city: CityMap; route: Route }) => {
  const blocks = blocksAlong(city, route);
  const [x, y] = city.crossing(...route[0]);
  const [endX, endY] = city.crossing(...route[route.length - 1]);
  return (
    <>
      {blocks.map((b, i) => <path key={`${b.c}-${b.r}`} d={b.houses} className="l-done" style={{ '--at': (i / blocks.length).toFixed(3) } as React.CSSProperties} />)}
      <path d={routePath(city, route)} pathLength={1} className="l-route" />
      <circle cx={x} cy={y} r="11" className="l-start" />
      <g transform={`translate(${endX} ${endY})`} className="l-here"><circle r="26" /><circle r="12" /></g>
    </>
  );
};

/** The town at each of the four steps: area chosen, offers in, on the way, everything delivered. */
const Step = ({ index }: { index: number }) => {
  const area = PLACE.blocks.filter((b) => b.c >= 1 && b.c <= 4 && b.r >= 1 && b.r <= 3);
  const [x1, y1] = PLACE.crossing(1, 1);
  const [x2, y2] = PLACE.crossing(5, 4);
  return (
    <svg viewBox={`0 0 ${PLACE.width} ${PLACE.height}`} aria-hidden="true" preserveAspectRatio="xMidYMid slice" className={`l-tile l-tile-${index + 1}`}>
      <Town city={PLACE} />
      {index < 2 && <path d={`M${x1} ${y1}H${x2}V${y2}H${x1}Z`} className="l-area" />}
      {index === 1 && [[2, 1], [4, 2], [2, 4]].map(([c, r], i) => {
        const [x, y] = PLACE.crossing(c, r);
        return <path key={c + r} d={`M${x} ${y}c-34-38-34-78 0-78s34 40 0 78z`} className={i === 1 ? 'l-pin l-pin-on' : 'l-pin'} />;
      })}
      {index === 2 && <Walk city={PLACE} route={ROUND} />}
      {index === 3 && (
        <>
          <path d={area.map((b) => b.houses).join('')} className="l-done" />
          <g transform={`translate(${(x1 + x2) / 2} ${(y1 + y2) / 2})`} className="l-check"><circle r="58" /><path d="M-26 2L-7 21L28-19" /></g>
        </>
      )}
    </svg>
  );
};

/** Case study Direktverteilung: the page is a town map on which leaflets are delivered. */
const CaseLeaflets = ({ study, lang }: { study: CaseStudy; lang: Lang }) => {
  const ui = CASE_UI[lang];
  const steps = useRef<HTMLOListElement>(null);

  // The route to the next stop is walked while scrolling, forwards only.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const list = steps.current!;
    let far = 0;
    const draw = () => {
      const box = list.getBoundingClientRect();
      const way = Math.min(Math.max((window.innerHeight * 0.62 - box.top) / box.height, 0), 1);
      if (way > far || far === 0) list.style.setProperty('--way', String((far = Math.max(way, far))));
    };
    draw();
    window.addEventListener('scroll', draw, { passive: true });
    return () => window.removeEventListener('scroll', draw);
  }, []);

  return (
    <>
      <section className="l-hero">
        <svg viewBox={`330 40 ${CITY.width - 330} ${CITY.height - 80}`} preserveAspectRatio="xMaxYMid slice" aria-hidden="true" className="l-map">
          <Town city={CITY} />
          <Walk city={CITY} route={WALK} />
        </svg>
        <div className={wrap}>
          <CaseBreadcrumb lang={lang} client={study.client} />
          <div className="l-title">
            <h1 className="l-display">{study.headline}</h1>
            <p>{study.teaser}</p>
          </div>
        </div>
      </section>

      <section className="l-signs">
        <ul className={wrap}>
          {study.highlights.map((h) => <li key={h.label}><strong className="l-display">{h.value}</strong><span>{h.label}</span></li>)}
        </ul>
      </section>

      <section className="l-situation">
        <div className={wrap}>
          <h2 className="l-display l-heading">{ui.situation}</h2>
          <div>{study.situation.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
        </div>
      </section>

      <section className="l-solution">
        <div className={wrap}>
          <h2 className="l-display l-heading">{ui.solution}</h2>
          <ol ref={steps}>
            {study.solution.map((s, i) => (
              <li key={s.title}>
                <div><h3 className="l-display">{s.title}</h3><p>{s.text}</p></div>
                <Step index={i} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {study.features && (
        <section className="l-features">
          <div className={wrap}>
            <div>
              <h2 className="l-display l-heading">{study.features.title}</h2>
              <ul>{study.features.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="l-screen">
              <img src="/projects/direktverteilung-lang.webp" width={1280} height={2000} loading="lazy" decoding="async" alt={lang === 'en' ? `Screenshot of the website ${study.client}` : `Bildschirmfoto der Website ${study.client}`} />
            </div>
          </div>
        </section>
      )}

      <section className="l-result">
        <div className={wrap}>
          <h2 className="l-display l-heading">{ui.result}</h2>
          {study.result.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <ul className="l-tags">{study.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          <div className="l-links">
            <Link to={BOOKING_PATHS[lang].book} className="l-button">{ui.cta} <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" /></Link>
            <Link to={study.service.path} className="l-more">{study.service.label}</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default CaseLeaflets;
