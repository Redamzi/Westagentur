import React from 'react';
import { Bot, CalendarCheck, PenLine, PhoneIncoming } from 'lucide-react';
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
    example: 'Beispiel',
    call: [
      ['bot', 'Guten Tag, hier ist der KI-Assistent der Firma Muster. Wie kann ich Ihnen helfen?'],
      ['caller', 'Meine Heizung ist ausgefallen. Ich brauche möglichst schnell einen Termin.'],
      ['bot', 'Das tut mir leid. Morgen um 8:30 Uhr ist ein Termin frei – passt das für Sie?'],
      ['caller', 'Ja, das passt.'],
    ],
    callResult: 'Termin eingetragen · Zusammenfassung per E-Mail',
    blogTitle: 'Neuer Beitrag',
    blogHead: 'Wann muss eine Fassade neu gestrichen werden?',
    blogShort: 'Kurz gesagt: Wenn die Farbe kreidet, Risse zeigt oder abblättert, meist nach 10 bis 15 Jahren. Lage und Untergrund entscheiden mit.',
    blogSections: ['Woran erkenne ich den richtigen Zeitpunkt?', 'Welche Jahreszeit passt?', 'Was gehört in ein Angebot?'],
    blogResult: 'Wartet auf Ihre Freigabe',
  },
  en: {
    web: ['Screenshot of the website DPF-Reinigung-Engels.de', 'Screenshot of the website Geokos-Prospektverteilung.de'],
    callTitle: 'What a call sounds like',
    example: 'Example',
    call: [
      ['bot', 'Hello, this is the AI assistant of Sample Ltd. How can I help you?'],
      ['caller', 'My heating has failed. I need an appointment as soon as possible.'],
      ['bot', 'I am sorry to hear that. There is a slot tomorrow at 8:30 am – does that suit you?'],
      ['caller', 'Yes, that works.'],
    ],
    callResult: 'Appointment booked · summary by email',
    blogTitle: 'New post',
    blogHead: 'When does a façade need repainting?',
    blogShort: 'In short: when the paint chalks, cracks or peels, usually after 10 to 15 years. Location and surface matter too.',
    blogSections: ['How do I spot the right moment?', 'Which season works best?', 'What belongs in a quote?'],
    blogResult: 'Waiting for your approval',
  },
} as const;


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

  if (serviceKey === 'blog') {
    return (
      <Panel title={t.blogTitle} note={t.example}>
        <p className="text-xl font-display font-semibold text-primary leading-snug mb-3">{t.blogHead}</p>
        <p className="text-sm text-muted leading-relaxed mb-5">{t.blogShort}</p>
        <ul className="border-t border-border">
          {t.blogSections.map((line) => (
            <li key={line} className="py-3 border-b border-border text-sm text-primary">{line}</li>
          ))}
        </ul>
        <p className="mt-5 flex items-center gap-2 text-sm text-primary">
          <PenLine aria-hidden="true" className="w-4 h-4 text-accent shrink-0" />
          {t.blogResult}
        </p>
      </Panel>
    );
  }

  return null;
};

export default ServiceVisual;
