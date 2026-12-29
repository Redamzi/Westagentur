import React, { useCallback, useEffect, useState } from 'react';
import { BOOKING_TEXT, formatSlot } from '../content/booking';
import type { Lang } from '../seo/site';

interface SlotDay {
  date: string;
  slots: string[];
}

interface SlotPickerProps {
  lang: Lang;
  selected?: string;
  onSelect: (start: string, timeZone: string) => void;
  /** Change this value to force a reload (e.g. after a slot was taken). */
  reloadKey?: number;
}

const SlotPicker: React.FC<SlotPickerProps> = ({ lang, selected, onSelect, reloadKey = 0 }) => {
  const text = BOOKING_TEXT[lang];
  const [state, setState] = useState<'loading' | 'error' | 'ready'>('loading');
  const [days, setDays] = useState<SlotDay[]>([]);
  const [timeZone, setTimeZone] = useState('Europe/Berlin');
  const [activeDate, setActiveDate] = useState<string>();

  const load = useCallback(async () => {
    setState('loading');
    try {
      const res = await fetch('/api/slots?days=31');
      if (!res.ok) throw new Error();
      const data = await res.json();
      setDays(data.days);
      setTimeZone(data.timezone);
      setActiveDate((current) => (data.days.some((d: SlotDay) => d.date === current) ? current : data.days[0]?.date));
      setState('ready');
    } catch {
      setState('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, reloadKey]);

  if (state === 'loading') return <p className="text-muted" role="status">{text.loading}</p>;
  if (state === 'error') {
    return (
      <div role="alert" className="text-muted">
        {text.loadError}{' '}
        <button onClick={load} className="text-accent underline underline-offset-2 min-h-[44px]">{text.retry}</button>
      </div>
    );
  }
  if (!days.length) return <p className="text-muted">{text.noSlots}</p>;

  const active = days.find((d) => d.date === activeDate) ?? days[0];
  // The month sheet: columns from Monday to the last weekday with free slots, one row per week.
  const noon = (date: string) => `${date}T12:00:00Z`;
  const weekday = (date: string) => (new Date(noon(date)).getUTCDay() + 6) % 7;
  const monday = (date: string) => Date.parse(noon(date)) / 864e5 - weekday(date);
  const firstMonday = monday(days[0].date);
  const columns = Math.max(5, ...days.map((d) => weekday(d.date) + 1));
  const part = (date: string, options: Intl.DateTimeFormatOptions) => formatSlot(noon(date), lang, 'UTC', options);

  return (
    <div className="b-picker">
      <p aria-hidden="true" className="b-leaf">
        <span>{part(active.date, { month: 'long' })}</span>
        <strong>{Number(active.date.slice(8))}</strong>
        <span>{part(active.date, { weekday: 'long' })}</span>
      </p>
      <div>
        <h2 className="b-label">{text.chooseDay}</h2>
        <div role="group" aria-label={text.chooseDay} className="b-month" style={{ '--columns': columns } as React.CSSProperties}>
          {Array.from({ length: columns }, (_, i) => (
            <span key={i} aria-hidden="true" className="b-weekday">{formatSlot(new Date((firstMonday + i) * 864e5).toISOString(), lang, 'UTC', { weekday: 'short' })}</span>
          ))}
          {days.map((d, i) => (
            <button
              key={d.date}
              type="button"
              aria-pressed={d.date === active.date}
              aria-label={part(d.date, { weekday: 'long', day: 'numeric', month: 'long' })}
              onClick={() => setActiveDate(d.date)}
              style={{ gridColumn: weekday(d.date) + 1, gridRow: (monday(d.date) - firstMonday) / 7 + 2 }}
            >
              {Number(d.date.slice(8))}
              {(i === 0 || days[i - 1].date.slice(0, 7) !== d.date.slice(0, 7)) && <small>{part(d.date, { month: 'short' })}</small>}
            </button>
          ))}
        </div>
      </div>

      <div className="b-times">
        <h2 className="b-label">{text.chooseTime}</h2>
        <div role="group" aria-label={text.chooseTime}>
          {active.slots.map((iso) => (
            <button key={iso} type="button" aria-pressed={iso === selected} onClick={() => onSelect(iso, timeZone)}>
              {formatSlot(iso, lang, timeZone, { hour: '2-digit', minute: '2-digit' })}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">{text.timezone}</p>
      </div>
    </div>
  );
};

export default SlotPicker;
