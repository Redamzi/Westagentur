import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';

const AIAssistant = lazy(() => import('../sections/AIAssistant'));

/**
 * Toni allein, zum Einbetten als durchsichtige Ebene (z. B. auf den Webseiten-Vorlagen unter /vorlagen/).
 * Schließen meldet sich per postMessage bei der einbettenden Seite; ein Klick neben den Dialog schließt ebenfalls.
 */
const EmbeddedToni = () => {
  const [bereit, setBereit] = useState(false);

  useEffect(() => {
    for (const el of [document.documentElement, document.body]) {
      el.style.setProperty('background', 'transparent', 'important');
    }
    setBereit(true);
  }, []);

  const schliessen = useCallback(() => {
    if (window.parent !== window) window.parent.postMessage({ toni: 'schliessen' }, '*');
    else window.location.href = '/';
  }, []);

  if (!bereit) return null;
  return (
    <>
      <div className="fixed inset-0" onClick={schliessen} />
      <Suspense fallback={null}>
        <AIAssistant onClose={schliessen} />
      </Suspense>
    </>
  );
};

export default EmbeddedToni;
