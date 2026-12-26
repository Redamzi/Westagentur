import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import type { Lang } from '../../seo/site';

// Toni (call, chat and the Vapi SDK) is only loaded when a visitor opens the assistant.
const ToniDialog = lazy(() => import('../../sections/AIAssistant'));

const OPEN_EVENT = 'toni:open';

/** Opens the assistant from anywhere on the page (e.g. "Jetzt live testen"). */
export const openToni = () => window.dispatchEvent(new Event(OPEN_EVENT));

/** Floating button in the bottom right corner that opens Toni as a dialog. */
const ToniLauncher: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    // Old links to the former section (#ki-assistent) open the dialog.
    if (window.location.hash === '#ki-assistent') onOpen();
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 inline-flex items-center gap-3 min-h-[48px] pl-5 pr-6 rounded-full bg-[#0f172a] text-white border border-white/15 shadow-lg shadow-black/30 font-display font-semibold hover:bg-[#1e293b] transition-colors"
        >
          <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#4ade80]" />
          {lang === 'de' ? 'KI-Assistent' : 'AI assistant'}
        </button>
      )}
      {open && (
        <Suspense fallback={null}>
          <ToniDialog onClose={close} />
        </Suspense>
      )}
    </>
  );
};

export default ToniLauncher;
