import React from 'react';
import { Bot, CalendarCheck, Check, Minus, PhoneIncoming, TrendingUp } from 'lucide-react';
import type { ServiceKey } from '../content/services';
import type { Lang } from '../seo/site';
import { FlowFigure } from '../sections/Hero';

/** Screenshot of a customer site inside a plain browser frame. */
const BrowserFrame = ({ src, alt, className = '' }: { src: string; alt: string; className?: string }) => (
  <div className={`border border-border bg-surface shadow-2xl shadow-black ${className}`}>
    <div aria-hidden="true" className="flex items-center gap-1.5 px-3 h-7 border-b border-border">
      <span className="w-2 h-2 rounded-full bg-border" />
      <span className="w-2 h-2 rounded-full bg-border" />
      <span className="w-2 h-2 rounded-full bg-border" />
    </div>
    <img src={src} alt={alt} width={756} height={400} decoding="async" className="block w-full h-auto" />
  </div>
);

const Panel = ({ title, note, children }: { title: string; note: string; children: React.ReactNode }) => (
  <div className="border border-border bg-surface p-6 xl:p-7 shadow-2xl shadow-black">
    <div className="flex items-baseline justify-between gap-4 pb-4 mb-5 border-b border-border">
      <p className="font-display font-semibold text-primary">{title}</p>
      <p className="text-xs text-muted uppercase tracking-wider">{note}</p>
    </div>
    {children}
  </div>
);

const TEXT = {
  de: {
    web: ['Bildschirmfoto der Website DPF-Reinigung-Engels.de', 'Bildschirmfoto der Website Geokos-Prospektverteilung.de'],
    callTitle: 'So klingt ein Anruf',
    reportTitle: 'So sieht ein Bericht aus',
    example: 'Beispiel',
    call: [
      ['bot', 'Guten Tag, hier ist der KI-Assistent der Firma Muster. Wie kann ich Ihnen helfen?'],
      ['caller', 'Meine Heizung ist ausgefallen. Ich brauche möglichst schnell einen Termin.'],
      ['bot', 'Das tut mir leid. Morgen um 8:30 Uhr ist ein Termin frei – passt das für Sie?'],
      ['caller', 'Ja, das passt.'],
    ],
    callResult: 'Termin eingetragen · Zusammenfassung per E-Mail',
    google: 'Google-Plätze',
    place: 'Platz',
    ai: 'Empfehlen KI-Assistenten Sie?',
    keywords: [['maler musterstadt', 4, '+2'], ['fassade streichen musterstadt', 7, '+5'], ['malerbetrieb in der nähe', 12, '±0']],
    yes: 'ja',
    no: 'noch nicht',
  },
  en: {
    web: ['Screenshot of the website DPF-Reinigung-Engels.de', 'Screenshot of the website Geokos-Prospektverteilung.de'],
    callTitle: 'What a call sounds like',
    reportTitle: 'What a report looks like',
    example: 'Example',
    call: [
      ['bot', 'Hello, this is the AI assistant of Sample Ltd. How can I help you?'],
      ['caller', 'My heating has failed. I need an appointment as soon as possible.'],
      ['bot', 'I am sorry to hear that. There is a slot tomorrow at 8:30 am – does that suit you?'],
      ['caller', 'Yes, that works.'],
    ],
    callResult: 'Appointment booked · summary by email',
    google: 'Google positions',
    place: 'Position',
    ai: 'Do AI assistants recommend you?',
    keywords: [['painter sampletown', 4, '+2'], ['house painting sampletown', 7, '+5'], ['painter near me', 12, '±0']],
    yes: 'yes',
    no: 'not yet',
  },
} as const;

const AI_NAMES: [string, boolean][] = [['ChatGPT', true], ['Gemini', true], ['Claude', false], ['Perplexity', true]];

/** What the service delivers, shown next to the headline of its page. */
const ServiceVisual: React.FC<{ serviceKey: ServiceKey; lang: Lang }> = ({ serviceKey, lang }) => {
  const t = TEXT[lang];

  if (serviceKey === 'automation') return <FlowFigure lang={lang} />;

  if (serviceKey === 'webdesign') {
    return (
      <div className="relative pb-[18%] pr-[8%]">
        <BrowserFrame src="/projects/dpf-reinigung-engels.webp" alt={t.web[0]} />
        <BrowserFrame src="/projects/geokos.webp" alt={t.web[1]} className="absolute bottom-0 right-0 w-[62%]" />
      </div>
    );
  }

  if (serviceKey === 'telephony') {
    return (
      <Panel title={t.callTitle} note={t.example}>
        <ol className="space-y-3">
          {t.call.map(([who, line]) => (
            <li key={line} className={`flex gap-3 ${who === 'caller' ? 'flex-row-reverse text-right' : ''}`}>
              <span className={`shrink-0 w-9 h-9 flex items-center justify-center border ${who === 'bot' ? 'border-accent/60 bg-accent/10 text-accent' : 'border-border text-muted'}`}>
                {who === 'bot' ? <Bot aria-hidden="true" className="w-4 h-4" /> : <PhoneIncoming aria-hidden="true" className="w-4 h-4" />}
              </span>
              <p className={`px-4 py-2.5 border text-sm leading-relaxed ${who === 'bot' ? 'border-border bg-background text-primary' : 'border-border text-muted'}`}>{line}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 pt-4 border-t border-border flex items-center gap-2 text-sm text-primary">
          <CalendarCheck aria-hidden="true" className="w-4 h-4 text-accent shrink-0" />
          {t.callResult}
        </p>
      </Panel>
    );
  }

  return (
    <Panel title={t.reportTitle} note={t.example}>
      <p className="text-xs font-display uppercase tracking-[0.2em] text-muted mb-3">{t.google}</p>
      <ul className="mb-6">
        {t.keywords.map(([keyword, place, change]) => (
          <li key={keyword} className="flex items-center justify-between gap-4 py-2.5 border-b border-border last:border-b-0">
            <span className="text-sm text-primary min-w-0 truncate">{keyword}</span>
            <span className="shrink-0 flex items-center gap-3 text-sm tabular-nums">
              <span className="font-display font-semibold text-primary">{t.place} {place}</span>
              <span className={`inline-flex items-center gap-1 w-12 ${change.startsWith('+') ? 'text-accent' : 'text-muted'}`}>
                {change.startsWith('+') ? <TrendingUp aria-hidden="true" className="w-3.5 h-3.5" /> : <Minus aria-hidden="true" className="w-3.5 h-3.5" />}
                {change}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="text-xs font-display uppercase tracking-[0.2em] text-muted mb-3">{t.ai}</p>
      <ul className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2">
        {AI_NAMES.map(([name, recommends]) => (
          <li key={name} className="flex items-center justify-between gap-2 px-3 py-2.5 border border-border bg-background text-sm">
            <span className="text-primary">{name}</span>
            <span className={`inline-flex items-center gap-1 whitespace-nowrap ${recommends ? 'text-accent' : 'text-muted'}`}>
              {recommends && <Check aria-hidden="true" className="w-3.5 h-3.5" />}
              {recommends ? t.yes : t.no}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
};

export default ServiceVisual;
