import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_UI, type CaseStudy } from '../content/caseStudies';
import { BOOKING_PATHS } from '../content/booking';
import type { Lang } from '../seo/site';
import CaseBreadcrumb from './CaseBreadcrumb';

const wrap = 'container mx-auto px-6';
const COUNT = 1000;
const TOURS = 25;

const UI: Record<Lang, { before: string; now: string; day: string; minutes: string }> = {
  de: { before: 'Vorher', now: 'Heute', day: 'ein Arbeitstag', minutes: 'wenige Minuten' },
  en: { before: 'Before', now: 'Today', day: 'a full working day', minutes: 'a few minutes' },
};

/** About a thousand districts: they arrive in a mess and sort themselves into tours, once. */
const Districts = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext('2d')!;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const chaos = Array.from({ length: COUNT }, () => [Math.random(), Math.random(), (Math.random() - 0.5) * 3, Math.random()]);
    let frame = 0;
    let progress = calm ? 1 : 0;

    const draw = () => {
      const [w, h] = [el.clientWidth, el.clientHeight];
      const ratio = Math.min(window.devicePixelRatio, 2);
      if (el.width !== Math.round(w * ratio) || el.height !== Math.round(h * ratio)) {
        el.width = Math.round(w * ratio);
        el.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      // Tours as blocks of 5 x 8 districts; on narrow screens more rows of tours.
      const perRow = w < 640 ? 7 : 13;
      const rows = Math.ceil(TOURS / perRow);
      const cell = Math.min(w / (perRow * 6 - 1), h / (rows * 9 - 1));
      const left = (w - cell * (perRow * 6 - 1)) / 2;
      const size = cell * 0.78;
      for (let i = 0; i < COUNT; i++) {
        const tour = Math.floor(i / 40);
        const inTour = i % 40;
        const x = left + ((tour % perRow) * 6 + (inTour % 5)) * cell;
        const y = (Math.floor(tour / perRow) * 9 + Math.floor(inTour / 5)) * cell;
        const [cx, cy, turn, late] = chaos[i];
        const t = Math.min(Math.max(progress * 1.7 - (tour / TOURS) * 0.45 - late * 0.25, 0), 1);
        const e = 1 - (1 - t) ** 4;
        ctx.save();
        ctx.translate((cx * (w - size)) * (1 - e) + x * e + size / 2, (cy * (h - size)) * (1 - e) + y * e + size / 2);
        ctx.rotate(turn * (1 - e));
        ctx.fillStyle = tour % 5 === 2 ? '#fff' : '#062417';
        ctx.fillRect(-size / 2, -size / 2, size, size);
        ctx.restore();
      }
    };

    let start = 0;
    const step = (now: number) => {
      start ||= now;
      progress = Math.min(Math.max((now - start - 700) / 2600, 0), 1);
      draw();
      frame = progress < 1 ? requestAnimationFrame(step) : 0;
    };
    draw();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || calm) return;
      observer.disconnect();
      frame = requestAnimationFrame(step);
    }, { threshold: 0.3 });
    observer.observe(el);
    const resize = new ResizeObserver(draw);
    resize.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
    };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" className="p-districts" />;
};

/** One small picture per step, made of the same squares. #: district, o: marked, x: error, .: empty */
const PICTURES = [
  ['..........', '.#..#..#..', '..........', 'oooooooooo', '..........', '..#..#..#.'],
  ['##########', '##########', '####x#####', '##########', '##########', '##########'],
  ['###.##.###', '###.##.###', '###.##.###', '..........', '####.ooooo', '####.ooooo'],
  ['ooo.......', 'ooo...####', 'ooo...####', '......####', '..##......', '..##......'],
  ['##########', '##########', '######o###', '##########', '##########', '##########'],
];

const Picture = ({ rows, faint }: { rows: string[]; faint: boolean }) => (
  <svg viewBox="0 0 98 58" aria-hidden="true" className={faint ? 'p-picture p-faint' : 'p-picture'}>
    {rows.flatMap((row, y) => [...row].map((sign, x) => sign !== '.' && (
      <rect key={`${x}-${y}`} x={x * 10} y={y * 10} width="8" height="8" className={sign === 'o' ? 'p-on' : sign === 'x' ? 'p-error' : undefined} />
    )))}
  </svg>
);

/** Case study Mani Werbedienste: a thousand districts put themselves in order. */
const CaseDispatch = ({ study, lang }: { study: CaseStudy; lang: Lang }) => {
  const ui = CASE_UI[lang];
  const text = UI[lang];
  return (
    <>
      <section className="p-hero">
        <div className={wrap}>
          <CaseBreadcrumb lang={lang} client={study.client} />
          <h1 className="p-display">{study.headline}</h1>
          <Districts />
          <p className="p-teaser">{study.teaser}</p>
        </div>
      </section>

      <section className="p-situation">
        <div className={wrap}>
          <h2 className="p-display p-heading">{ui.situation}</h2>
          <div>{study.situation.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
        </div>
      </section>

      <section className="p-solution">
        <div className={wrap}>
          <h2 className="p-display p-heading">{ui.solution}</h2>
          <ol>
            {study.solution.map((s, i) => (
              <li key={s.title}>
                <Picture rows={PICTURES[i]} faint={i === 4} />
                <h3 className="p-display">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="p-result">
        <div className={wrap}>
          <h2 className="p-display p-heading">{ui.result}</h2>
          <dl className="p-bars">
            <div><dt>{text.before}</dt><dd><i /><span>{text.day}</span></dd></div>
            <div><dt>{text.now}</dt><dd><i /><span>{text.minutes}</span></dd></div>
          </dl>
          <div className="p-result-text">{study.result.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
          <ul className="p-facts">
            {study.highlights.map((h) => <li key={h.label}><strong className="p-display">{h.value}</strong><span>{h.label}</span></li>)}
          </ul>
          <div className="p-links">
            <Link to={BOOKING_PATHS[lang].book} className="p-button">{ui.cta} <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" /></Link>
            <Link to={study.service.path} className="p-more">{study.service.label}</Link>
          </div>
          <ul className="p-tags">{study.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </div>
      </section>
    </>
  );
};

export default CaseDispatch;
