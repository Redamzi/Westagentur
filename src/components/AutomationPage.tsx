import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { SERVICES, SERVICE_UI } from '../content/services';
import { BOOKING_PATHS } from '../content/booking';
import { CASE_STUDIES_BY_LANG, CASE_UI } from '../content/caseStudies';
import { HOME_PATH, type Lang } from '../seo/site';

interface Sheet {
  title: string;
  /** Message of the customer (first sheet only). */
  text?: string;
  rows?: readonly (readonly [string, string?])[];
  bars?: readonly string[];
  stamp?: string;
}

/** The sample request: how it arrives, then how it leaves each of the six machines. */
const SAMPLE: Record<Lang, { example: string; sheets: Sheet[] }> = {
  de: {
    example: 'Beispiel',
    sheets: [
      { title: 'Neue Anfrage', text: 'Guten Tag, ich brauche ein Angebot für die Fensterreinigung in unserem Büro. Viele Grüße, M.\u00a0Muster' },
      { title: 'Anfrage erfasst', rows: [['Name', 'M. Muster'], ['Leistung', 'Fensterreinigung'], ['Herkunft', 'Website']] },
      { title: 'Angebot', rows: [['Kunde', 'M. Muster'], ['Leistung', 'Fensterreinigung'], ['Status', 'Fertig']] },
      { title: 'Nachgefasst', rows: [['Angebot', 'Versendet'], ['Erinnerung', 'Versendet'], ['Antwort', 'Zusage']] },
      { title: 'Termin', rows: [['Kalender', 'Eingetragen'], ['CRM', 'Aktualisiert'], ['E-Mail', 'Bestätigt']] },
      { title: 'Auswertung', bars: ['Anfragen', 'Angebote', 'Termine'] },
      { title: 'Auftrag', rows: [['Anfrage'], ['Angebot'], ['Termin']], stamp: 'Erledigt' },
    ],
  },
  en: {
    example: 'Example',
    sheets: [
      { title: 'New enquiry', text: 'Hello, I need a quote for window cleaning at our office. Kind regards, M.\u00a0Sample' },
      { title: 'Enquiry captured', rows: [['Name', 'M. Sample'], ['Service', 'Window cleaning'], ['Source', 'Website']] },
      { title: 'Quote', rows: [['Customer', 'M. Sample'], ['Service', 'Window cleaning'], ['Status', 'Ready']] },
      { title: 'Followed up', rows: [['Quote', 'Sent'], ['Reminder', 'Sent'], ['Reply', 'Accepted']] },
      { title: 'Appointment', rows: [['Calendar', 'Booked'], ['CRM', 'Updated'], ['Email', 'Confirmed']] },
      { title: 'Report', bars: ['Enquiries', 'Quotes', 'Appointments'] },
      { title: 'Order', rows: [['Enquiry'], ['Quote'], ['Appointment']], stamp: 'Done' },
    ],
  },
};

const wrap = 'container mx-auto px-6';
const heading = 'a-display text-[length:clamp(2.6rem,6vw,5.5rem)] [text-wrap:balance]';

/** The sheet stays in the middle of the screen while belt and machines pass by. */
const Paper = ({ lang, index }: { lang: Lang; index: number }) => {
  const { example, sheets } = SAMPLE[lang];
  const s = sheets[index];
  return (
    <div aria-hidden="true" className={`a-stretch ${index === 0 ? 'a-stretch-first' : ''}`}>
      <div className="a-paper bg-white text-primary">
        <div className="flex items-baseline justify-between gap-3 border-b-2 border-primary pb-2.5">
          <p className="a-display text-[1.4rem]">{s.title}</p>
          <p className="text-xs font-medium">{example}</p>
        </div>
        {s.text && <p className="mt-3 leading-relaxed">{s.text}</p>}
        {s.rows && (
          <ul>
            {s.rows.map(([label, value]) => (
              <li key={label} className="flex items-center justify-between gap-3 border-b border-border py-2.5 text-[0.95rem]">
                <span>{label}</span>
                {value ? <span className="font-medium">{value}</span> : <Check className="h-5 w-5 text-[color:var(--a-red)]" strokeWidth={3} />}
              </li>
            ))}
          </ul>
        )}
        {s.bars?.map((label, i) => (
          <p key={label} className="mt-2.5 text-sm">
            {label}
            <span className="mt-1 block h-3.5 bg-[var(--a-red)]" style={{ width: `${100 - i * 24}%` }} />
          </p>
        ))}
        {s.stamp && <p className="a-display a-stamp">{s.stamp}</p>}
      </div>
    </div>
  );
};

/** Hero and benefits stand along one conveyor belt. */
const Line = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].automation;
  const ui = SERVICE_UI[lang];
  return (
    <section className="a-line relative bg-[var(--a-steel)] text-primary">
      <div className={wrap}>
        <div className="relative">
          <div aria-hidden="true" className="a-belt" />
          <div className="a-hero relative">
            <div className="a-text pt-24 md:pt-28 pb-10 lg:min-h-[calc(100svh-1rem)] flex flex-col">
              <nav aria-label="Breadcrumb" className="text-sm">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link to={HOME_PATH[lang]} className="inline-block py-2.5 underline-offset-4 hover:underline">{ui.home}</Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="font-medium">{s.navLabel}</li>
                </ol>
              </nav>
              <div className="my-auto pt-6 pb-16 lg:pb-10">
                <h1 className="a-display [text-wrap:balance] text-[length:clamp(2rem,10.2vw,5rem)] lg:text-[4.05rem] xl:text-[5.9rem] 2xl:text-[7.4rem]">{s.h1}</h1>
                <p className="mt-7 text-lg md:text-xl leading-relaxed max-w-[38rem] [text-wrap:pretty]">{s.intro}</p>
                <Link to={BOOKING_PATHS[lang].book} className="mt-9 inline-flex w-full sm:w-auto items-center justify-center gap-3 min-h-[64px] px-8 bg-[var(--a-red)] text-white text-lg font-medium transition-colors duration-300 hover:bg-primary">
                  {ui.cta} <ArrowRight aria-hidden="true" className="w-5 h-5" />
                </Link>
              </div>
              <h2 className={heading}>{ui.benefits}</h2>
            </div>
            <div aria-hidden="true" className="a-gap lg:hidden" />
            <Paper lang={lang} index={0} />
          </div>
          <ul>
            {s.benefits.map((b, i) => (
              <li key={b.title} className="a-station relative">
                <Paper lang={lang} index={i + 1} />
                <div className="a-machine relative z-10 flex bg-[var(--a-red)] text-white">
                  <div className="min-w-0 flex-1 self-center p-7 md:p-10 lg:pl-12">
                    <h3 className="a-display text-[length:clamp(1.9rem,4.4vw,3.9rem)] [overflow-wrap:anywhere]">{b.title}</h3>
                    <p className="mt-4 text-lg md:text-xl leading-relaxed max-w-[34rem]">{b.desc}</p>
                  </div>
                  <div aria-hidden="true" className="a-panel">
                    <span className="a-lights"><i /><i /><i /></span>
                    <span className="a-display text-[9.5rem] !leading-[0.75] max-lg:hidden">{i + 1}</span>
                  </div>
                  <span aria-hidden="true" className="a-curtain" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/** The prices as the type plate of a machine. */
const Prices = ({ lang }: { lang: Lang }) => {
  const s = SERVICES[lang].automation;
  return (
    <section className="relative bg-white text-primary py-20 md:py-28">
      <div className={wrap}>
        <h2 className={`${heading} mb-10 md:mb-14`}>{SERVICE_UI[lang].packages}</h2>
        <div className="a-plate relative bg-[var(--a-steel)] px-7 py-12 md:p-16">
          <span aria-hidden="true" className="a-screws"><i /><i /><i /><i /></span>
          <div className="border-2 border-primary divide-y-2 divide-primary">
            {s.packages!.map((p) => (
              <div key={p.name} className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:divide-x-2 divide-primary">
                <div className="min-w-0 px-5 pt-6 lg:pb-8 md:px-9 lg:pt-7">
                  <h3 className="text-xl font-medium">{p.name}</h3>
                  <p className="a-display mt-3 text-[length:clamp(2.4rem,5.6vw,5.2rem)] text-[color:var(--a-red)]">{p.price}</p>
                </div>
                <p className="self-stretch flex items-center px-5 pt-4 pb-7 md:px-9 lg:py-7 text-lg leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-lg leading-relaxed max-w-[52rem]">{s.priceNote}</p>
        </div>
      </div>
    </section>
  );
};

const Case = ({ lang }: { lang: Lang }) => {
  const study = CASE_STUDIES_BY_LANG[lang][0];
  const ui = CASE_UI[lang];
  return (
    <section className="relative bg-[var(--a-red)] text-white">
      <Link to={study.path} className="group block py-20 md:py-28">
        <div className={`${wrap} grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-20 items-end`}>
          <div className="min-w-0">
            <p className="mb-5 text-lg font-medium">{ui.label} · {study.client}</p>
            <h2 className={heading}>{study.headline}</h2>
          </div>
          <div className="min-w-0">
            <p className="text-lg leading-relaxed">{study.teaser}</p>
            <span className="mt-7 inline-flex min-h-[60px] items-center gap-3 bg-white px-7 text-lg font-medium text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
              {ui.read} <ArrowRight aria-hidden="true" className="w-5 h-5" />
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
};

/** Four steps as arrows on the belt, all pointing the same way. */
const Steps = ({ lang }: { lang: Lang }) => (
  <section className="relative bg-white text-primary py-20 md:py-28">
    <div className={wrap}>
      <h2 className={`${heading} mb-10 md:mb-14`}>{SERVICE_UI[lang].process}</h2>
      <ol className="a-steps grid xl:grid-cols-4">
        {SERVICES[lang].automation.steps.map((step, i) => (
          <li key={step.title} className="min-w-0">
            <span aria-hidden="true" className="a-display text-6xl xl:text-7xl">{i + 1}</span>
            <div className="min-w-0">
              <h3 className="a-display !leading-[1.05] text-[length:clamp(1.45rem,7vw,1.7rem)] mb-2.5 [hyphens:auto]">{step.title}</h3>
              <p className="text-lg leading-relaxed">{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Questions = ({ lang }: { lang: Lang }) => (
  <section className="relative bg-[var(--a-steel)] text-primary py-20 md:py-28">
    <div className={wrap}>
      <h2 className={`${heading} mb-10 md:mb-14`}>{SERVICE_UI[lang].faq}</h2>
      <div className="border-t-2 border-primary">
        {SERVICES[lang].automation.faq.map((item) => (
          <details key={item.q} className="group border-b-2 border-primary">
            <summary className="flex items-center justify-between gap-6 py-6 md:py-8 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="a-display !leading-[1.15] !tracking-[-0.01em] text-[length:clamp(1.35rem,2.6vw,2.2rem)]">{item.q}</span>
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-[var(--a-red)] text-white group-open:bg-primary transition-colors">
                <Plus aria-hidden="true" className="w-6 h-6 group-open:rotate-45 motion-safe:transition-transform" />
              </span>
            </summary>
            <p className="pb-9 text-lg md:text-xl leading-relaxed max-w-[48rem]">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/** The whole AI automation page: a request on a conveyor belt (look: automation.css). */
export const AutomationPage = ({ lang }: { lang: Lang }) => (
  <>
    <Line lang={lang} />
    <Prices lang={lang} />
    <Case lang={lang} />
    <Steps lang={lang} />
    <Questions lang={lang} />
  </>
);
