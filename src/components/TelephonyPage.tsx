import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Phone, Plus } from 'lucide-react';
import { SERVICES, SERVICE_UI } from '../content/services';
import { BOOKING_PATHS } from '../content/booking';
import { HOME_PATH, type Lang } from '../seo/site';
import { openToni } from './toni/ToniLauncher';

/** Sample call and labels of the keypad. */
const SAMPLE = {
  de: {
    split: ' für ',
    title: 'So klingt ein Anruf',
    example: 'Beispiel',
    call: [
      ['bot', 'Guten Tag, hier ist der KI-Assistent der Firma Muster. Wie kann ich Ihnen helfen?'],
      ['caller', 'Meine Heizung ist ausgefallen. Ich brauche möglichst schnell einen Termin.'],
      ['bot', 'Das tut mir leid. Morgen um 8:30 Uhr ist ein Termin frei – passt das für Sie?'],
      ['caller', 'Ja, das passt.'],
    ],
    result: 'Termin eingetragen · Zusammenfassung per E-Mail',
    key: (n: number) => `Taste ${n}: Ton abspielen`,
  },
  en: {
    split: ' for ',
    title: 'What a call sounds like',
    example: 'Example',
    call: [
      ['bot', 'Hello, this is the AI assistant of Sample Ltd. How can I help you?'],
      ['caller', 'My heating has failed. I need an appointment as soon as possible.'],
      ['bot', 'I am sorry to hear that. There is a slot tomorrow at 8:30 am – does that suit you?'],
      ['caller', 'Yes, that works.'],
    ],
    result: 'Appointment booked · summary by email',
    key: (n: number) => `Key ${n}: play tone`,
  },
} as const;

const wrap = 'container mx-auto px-6';
const heading = 't-display text-[length:clamp(2.4rem,5.6vw,5rem)] [text-wrap:balance]';
const book = 'inline-flex items-center justify-center gap-2 rounded-full min-h-[60px] px-8 sm:whitespace-nowrap font-medium text-lg transition-colors duration-300';

/**
 * Coiled telephone cord as one line. `radius` and `sag` describe the size of the
 * loops and the height of the cord at a position between 0 and 1.
 */
const cordPath = (width: number, loops: number, radius: (t: number) => number, sag: (t: number) => number) => {
  const steps = loops * 9;
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const angle = t * loops * Math.PI * 2;
    return [t * width - radius(t) * 0.62 * Math.sin(angle), sag(t) - radius(t) * Math.cos(angle)];
  });
  // Smooth curve: through the middle between two points, bent by the points.
  return points.slice(1).reduce((path, [x, y], i) => {
    const [px, py] = points[i];
    return `${path}Q${px.toFixed(1)} ${py.toFixed(1)} ${((px + x) / 2).toFixed(1)} ${((py + y) / 2).toFixed(1)}`;
  }, `M${points[0].map((n) => n.toFixed(1)).join(' ')}`);
};
const HERO_CORD = cordPath(2400, 76, () => 40, (t) => {
  // Level behind the call, then swinging up on the left and down on the right.
  const out = Math.max(0, Math.abs(t - 0.5) - 0.14);
  return 120 + Math.sign(t - 0.5) * 66 * Math.sin(out * Math.PI * 3.2);
});
/** From a tangle to a calm, straight line: the four steps of the setup. */
const STEP_CORD = cordPath(1400, 26, (t) => Math.max(0, 1 - t / 0.86) ** 1.15 * (78 + 24 * Math.sin(t * 47)), (t) => 120 + Math.max(0, 1 - t / 0.8) * 26 * Math.sin(t * 31));

/** Voice as bars; the pattern is fixed so that server and browser draw the same. */
const Voice = ({ bars, className = '' }: { bars: number; className?: string }) => (
  <span aria-hidden="true" className={`t-voice flex items-center gap-[4px] ${className}`}>
    {Array.from({ length: bars }, (_, i) => (
      <span
        key={i}
        className="w-[4px] shrink-0 rounded-full bg-current"
        style={{ height: `${Math.round(18 + 82 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.43 + 0.6)))}%`, animationDelay: `${i * 45}ms` }}
      />
    ))}
  </span>
);

const Hero = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].telephony;
  const ui = SERVICE_UI[lang];
  const { split } = SAMPLE[lang];
  const [first, second] = s.h1.split(split);
  return (
    <section className="relative overflow-hidden bg-[var(--t-yellow)] text-primary pt-24 md:pt-28 pb-14 md:pb-16">
      <div className={wrap}>
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to={HOME_PATH[lang]} className="inline-block py-2.5 underline-offset-4 hover:underline">{ui.home}</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium">{s.navLabel}</li>
          </ol>
        </nav>
      </div>
      <div className="t-line relative mt-6 md:mt-4 px-6">
        <svg aria-hidden="true" viewBox="0 0 2400 240" className="t-cord pointer-events-none absolute left-1/2 top-1/2 w-[1500px] md:w-[2400px] max-w-none">
          <defs><path id="t-cord" d={HERO_CORD} pathLength={100} fill="none" strokeWidth="9" strokeLinejoin="round" /></defs>
          <use href="#t-cord" stroke="currentColor" />
          {/* The call signal, running through the line from left to right. */}
          <use href="#t-cord" className="t-signal" />
        </svg>
        <h1 className="t-display t-title relative text-center">
          <span className="block">{first} </span>
          <span className="block">{`${split.trim()} ${second}`}</span>
        </h1>
        {/* The incoming call: answering it starts the live demo. */}
        <div className="t-box absolute left-1/2 top-1/2">
          <span aria-hidden="true" className="t-pulse" />
          <span aria-hidden="true" className="t-pulse t-pulse-late" />
          <button type="button" onClick={openToni} className="t-call group relative flex h-full w-full items-center gap-[clamp(0.9rem,2vw,2rem)] overflow-hidden rounded-full bg-primary text-[var(--t-yellow)]">
            <span className="t-answer grid aspect-square h-full shrink-0 place-items-center rounded-full bg-[var(--t-green)] text-white">
              <Phone aria-hidden="true" fill="currentColor" strokeWidth={0} className="t-ring h-[46%] w-[46%]" />
            </span>
            <span className="t-display whitespace-nowrap text-[length:clamp(1.25rem,3.1vw,2.7rem)] !leading-none">{ui.demo}</span>
            <Voice bars={24} className="ml-auto h-[56%] justify-end max-md:hidden" />
          </button>
        </div>
      </div>
      <div className={`${wrap} mt-9 md:mt-10 grid gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:gap-14 items-end`}>
        <p className="text-lg md:text-xl leading-relaxed max-w-[44rem] [text-wrap:pretty]">{s.intro}</p>
        <Link to={BOOKING_PATHS[lang].book} className={`${book} border-2 border-primary hover:bg-primary hover:text-white`}>
          {ui.cta} <ArrowRight aria-hidden="true" className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
};

const SampleCall = ({ lang }: { lang: Lang }) => {
  const t = SAMPLE[lang];
  return (
    <section className="relative overflow-hidden bg-white text-primary py-20 md:py-28">
      <div className={wrap}>
        <div className="mb-10 md:mb-14 flex flex-wrap items-center gap-x-6 gap-y-4">
          <h2 className={heading}>{t.title}</h2>
          <span className="rounded-full border-2 border-primary px-4 py-1.5 text-sm font-medium">{t.example}</span>
        </div>
        <ol className="space-y-4 md:space-y-5">
          {t.call.map(([who, line]) => (
            <li
              key={line}
              className={`w-fit max-w-[min(100%,54rem)] rounded-[2rem] md:rounded-[3rem] px-7 py-7 md:px-12 md:py-10 ${who === 'bot' ? 'bg-primary text-white rounded-bl-md md:rounded-bl-lg' : 'ml-auto bg-[var(--t-yellow)] rounded-br-md md:rounded-br-lg'}`}
            >
              <Voice bars={Math.round(line.length / 2.2)} className={`t-spoken mb-5 h-8 md:h-10 overflow-hidden ${who === 'bot' ? 'text-[var(--t-yellow)]' : ''}`} />
              <p className="t-display !leading-[1.18] !tracking-[-0.015em] text-[length:clamp(1.4rem,2.7vw,2.4rem)] [text-wrap:pretty]">{line}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 md:mt-14 flex items-center gap-4 text-lg md:text-2xl font-medium">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[var(--t-green)] text-white"><CalendarCheck aria-hidden="true" className="h-7 w-7" /></span>
          {t.result}
        </p>
      </div>
    </section>
  );
};

/** The two frequencies of a telephone key. */
const ROWS = [697, 770];
const COLUMNS = [1209, 1336, 1477];
let audio: AudioContext | undefined;
const playKey = (index: number) => {
  audio ??= new AudioContext();
  const now = audio.currentTime;
  const volume = audio.createGain();
  volume.gain.setValueAtTime(0.05, now);
  volume.gain.setTargetAtTime(0, now + 0.14, 0.02);
  volume.connect(audio.destination);
  for (const frequency of [ROWS[Math.floor(index / 3)], COLUMNS[index % 3]]) {
    const tone = audio.createOscillator();
    tone.frequency.value = frequency;
    tone.connect(volume);
    tone.start(now);
    tone.stop(now + 0.3);
  }
};

/** The six benefits as keys of a telephone. */
const Benefits = ({ lang }: { lang: Lang }) => (
  <section className="relative bg-primary text-white py-20 md:py-28">
    <div className={wrap}>
      <h2 className={`${heading} mb-10 md:mb-14`}>{SERVICE_UI[lang].benefits}</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-7 md:gap-x-6 md:gap-y-9">
        {SERVICES[lang].telephony.benefits.map((b, i) => (
          <li key={b.title} className="t-key relative flex min-w-0 flex-col rounded-[1.75rem] md:rounded-[2.25rem] bg-[var(--t-yellow)] text-primary p-6 md:p-8">
            <button type="button" aria-label={SAMPLE[lang].key(i + 1)} onClick={() => playKey(i)} className="absolute inset-0 z-10 rounded-[inherit]" />
            <span aria-hidden="true" className="t-display !leading-[0.8] text-[length:clamp(5rem,8.5vw,8rem)]">{i + 1}</span>
            <h3 className="t-display !leading-[1.1] mt-8 md:mt-12 mb-3 text-[length:clamp(1.4rem,6.6vw,1.6rem)] xl:text-[1.85rem]">{b.title}</h3>
            <p className="text-lg leading-relaxed">{b.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const Prices = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].telephony;
  return (
    <section className="relative bg-[var(--t-pale)] text-primary py-20 md:py-28">
      <div className={wrap}>
        <h2 className={`${heading} mb-10 md:mb-14`}>{SERVICE_UI[lang].packages}</h2>
        <div className="space-y-4 md:space-y-5">
          {s.packages!.map((p, i) => (
            <div key={p.name} className={`grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-14 items-center rounded-[2.25rem] lg:rounded-full px-7 py-9 md:px-12 lg:px-20 lg:py-12 ${i ? 'bg-[var(--t-yellow)]' : 'bg-white'}`}>
              <div className="min-w-0">
                <h3 className="text-xl md:text-2xl font-medium">{p.name}</h3>
                <p className="t-display mt-3 !leading-none text-[length:clamp(2.3rem,5.4vw,4.9rem)]">{p.price}</p>
              </div>
              <div className="min-w-0">
                <p className="text-lg leading-relaxed">{p.desc}</p>
                {p.actions && (
                  <div className="mt-6 flex flex-col gap-3">
                    {p.actions.map((a, n) => (
                      <a key={a.href} href={a.href} className={`${book} ${n ? 'border-2 border-primary hover:bg-primary hover:text-white' : 'bg-primary text-white hover:opacity-85'}`}>
                        {a.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-[52rem] lg:ml-20 text-lg leading-relaxed">{s.priceNote}</p>
      </div>
    </section>
  );
};

const Steps = ({ lang }: { lang: Lang }) => (
  <section className="relative overflow-hidden bg-[var(--t-yellow)] text-primary py-20 md:py-28">
    <div className={wrap}>
      <h2 className={heading}>{SERVICE_UI[lang].process}</h2>
    </div>
    <svg aria-hidden="true" viewBox="14 0 1386 240" className="t-untangle my-8 md:my-10 w-[180%] sm:w-full max-w-none">
      <path d={STEP_CORD} fill="none" stroke="currentColor" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
    <div className={wrap}>
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
        {SERVICES[lang].telephony.steps.map((step, i) => (
          <li key={step.title} className="min-w-0">
            <h3 className="t-display !leading-[1.1] text-[1.6rem] xl:text-[1.85rem] mb-3">{i + 1}. {step.title}</h3>
            <p className="text-lg leading-relaxed">{step.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Questions = ({ lang }: { lang: Lang }) => (
  <section className="relative bg-white text-primary py-20 md:py-28">
    <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 items-start`}>
      <h2 className={`${heading} lg:sticky lg:top-28`}>{SERVICE_UI[lang].faq}</h2>
      <div className="min-w-0 space-y-3">
        {SERVICES[lang].telephony.faq.map((item) => (
          <details key={item.q} className="group rounded-[2rem] bg-[var(--t-pale)] open:bg-[var(--t-yellow)] transition-colors px-6 md:px-9">
            <summary className="flex items-center justify-between gap-6 py-6 md:py-7 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-lg md:text-xl font-medium">
              {item.q}
              <Plus aria-hidden="true" className="w-6 h-6 shrink-0 group-open:rotate-45 motion-safe:transition-transform" />
            </summary>
            <p className="pb-8 text-lg leading-relaxed max-w-[42rem]">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/** The whole AI telephony page: a telephone line that opens into a call (look: telephony.css). */
export const TelephonyPage = ({ lang }: { lang: Lang }) => (
  <>
    <Hero lang={lang} />
    <SampleCall lang={lang} />
    <Benefits lang={lang} />
    <Prices lang={lang} />
    <Steps lang={lang} />
    <Questions lang={lang} />
  </>
);
