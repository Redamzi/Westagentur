import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BOOKING_PATHS } from '../content/booking';
import type { Lang } from '../seo/site';
import { openOrderWindow } from './orderWindow';

/** Opens the order window; without JavaScript or without the shop it leads to the booking page. */
const OrderButton = ({ lang, className, children }: { lang: Lang; className: string; children: React.ReactNode }) => {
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
    <a href={booking} onClick={open} aria-busy={busy} aria-haspopup="dialog" className={className}>
      {children} <ArrowRight aria-hidden="true" className="h-5 w-5" />
    </a>
  );
};

export default OrderButton;
