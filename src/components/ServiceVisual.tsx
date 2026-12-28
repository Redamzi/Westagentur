import React from 'react';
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

const TEXT = {
  de: {
    web: ['Bildschirmfoto der Website DPF-Reinigung-Engels.de', 'Bildschirmfoto der Website Geokos-Prospektverteilung.de'],
  },
  en: {
    web: ['Screenshot of the website DPF-Reinigung-Engels.de', 'Screenshot of the website Geokos-Prospektverteilung.de'],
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

  return null;
};

export default ServiceVisual;
