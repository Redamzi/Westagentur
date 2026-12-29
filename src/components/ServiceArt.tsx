import React from 'react';
import type { ServiceKey } from '../content/services';
import { cordPath } from './cord';

/** One motif per service, taken from its own page. Moving parts play once when the field opens (home.css). */
const CORD = cordPath(420, 15, () => 24, (t) => 60 + 34 * Math.sin(t * 5));

const Gauge = () => {
  const ticks = Array.from({ length: 25 }, (_, i) => i);
  return (
    <svg viewBox="0 0 440 340">
      {ticks.map((i) => (
        <path key={i} d={i % 4 ? 'M0-226V-250' : 'M0-206V-250'} transform={`translate(270 290) rotate(${-120 + i * 10})`}
          stroke={i > 17 ? '#fff' : '#16100d'} strokeWidth={i % 4 ? 5 : 9} />
      ))}
      <g className="h-needle"><path d="M-9 26 0-196 9 26Z" fill="#16100d" transform="translate(270 290)" /></g>
      <circle cx="270" cy="290" r="26" fill="#16100d" /><circle cx="270" cy="290" r="8" fill="#ff6038" />
    </svg>
  );
};

const Article = () => (
  <svg viewBox="0 0 440 340">
    <g className="h-sheet-back"><rect x="150" y="70" width="250" height="330" fill="#f0a5bb" transform="rotate(9 275 235)" /></g>
    <g className="h-sheet">
      <rect x="120" y="40" width="262" height="340" fill="#0d4a35" />
      <path d="M196 118c0-34 24-54 56-54s56 20 56 50c0 42-50 44-50 82M258 222v2" fill="none" stroke="#f8c4d3" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M148 268H354M148 290H354M148 312H300" stroke="#f8c4d3" strokeWidth="7" />
    </g>
  </svg>
);

const Browser = () => (
  <div className="h-window">
    <span><i /><i /><i /></span>
    <img src="/projects/dpf-reinigung-engels.webp" alt="" width={756} height={400} decoding="async" />
  </div>
);

const Call = () => (
  <svg viewBox="0 0 440 340">
    <path d={CORD} transform="translate(300 120)" fill="none" stroke="#16150f" strokeWidth="8" strokeLinejoin="round" />
    <rect x="16" y="130" width="336" height="104" rx="52" fill="#16150f" />
    <circle cx="68" cy="182" r="40" fill="#0a8f3a" />
    <path transform="translate(48 162) scale(1.66)" fill="#fff" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    <g className="h-voice" fill="#ffd400">
      {Array.from({ length: 15 }, (_, i) => {
        const h = Math.round(10 + 46 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.43 + 0.6)));
        return <rect key={i} x={138 + i * 12} y={182 - h / 2} width="6" height={h} rx="3" style={{ animationDelay: `${i * 45}ms` }} />;
      })}
    </g>
  </svg>
);

const Belt = () => (
  <svg viewBox="0 0 440 340">
    <g className="h-item"><rect x="20" y="164" width="92" height="106" fill="#fff" /><path d="M36 190H96M36 208H96M36 226H76" stroke="#d9001b" strokeWidth="7" /></g>
    <g className="h-done"><rect x="316" y="164" width="92" height="106" fill="#fff" /><path d="m338 216 17 18 32-38" fill="none" stroke="#d9001b" strokeWidth="12" /></g>
    <path d="M150 90H290V270H150Z" fill="#121516" /><path d="M150 70H290V90H150Z" fill="#fff" />
    <circle cx="220" cy="170" r="30" fill="none" stroke="#fff" strokeWidth="8" strokeDasharray="12 11.56" /><circle cx="220" cy="170" r="17" fill="none" stroke="#fff" strokeWidth="8" />
    <path d="M-40 270H480V312H-40Z" fill="#121516" />
    {[10, 80, 150, 220, 290, 360, 430].map((x) => <circle key={x} cx={x} cy="291" r="9" fill="#d9001b" />)}
  </svg>
);

const ART: Record<ServiceKey, React.FC> = { visibility: Gauge, blog: Article, webdesign: Browser, telephony: Call, automation: Belt };

const ServiceArt = ({ service }: { service: ServiceKey }) => {
  const Art = ART[service];
  return <div aria-hidden="true" className="h-art"><Art /></div>;
};

export default ServiceArt;
