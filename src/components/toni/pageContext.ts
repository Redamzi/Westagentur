/** Auf welcher Seite der Besucher Toni geöffnet hat (eingebettet: Angaben der einbettenden Seite). */
export const currentPage = (): { seite: string; titel: string } | null => {
  if (typeof window === 'undefined') return null;
  if (window.location.pathname.replace(/\/$/, '') === '/assistent') {
    const q = new URLSearchParams(window.location.search);
    const seite = q.get('seite') ?? '';
    return seite ? { seite, titel: q.get('titel') ?? '' } : null;
  }
  return { seite: window.location.pathname, titel: document.title };
};

/** Gleicher Hinweis wie server/src/pageContext.js, für den Sprachanruf. */
export const pageHint = (page: { seite: string; titel: string } | null): string => {
  if (!page || !/^\/[A-Za-z0-9\-._~/%]{0,199}$/.test(page.seite)) return '';
  const p = page.seite;
  const art = /^\/vorlagen\/anfrage\//.test(p)
    ? 'dem Anfrageformular zu einer Webseiten-Vorlage der Westagentur'
    : /^\/vorlagen\/[^/]+\/[^/]+\/[^/]+\//.test(p)
      ? 'einer Webseiten-Vorlage der Westagentur. Diese Vorlage kann er für seinen eigenen Betrieb bestellen: Design und Branchenbilder bleiben, Texte, Logo und Kontaktdaten werden auf seinen Betrieb angepasst'
      : /^\/vorlagen(\/|$)/.test(p)
        ? 'der Galerie mit Webseiten-Vorlagen der Westagentur'
        : 'einer Seite der Westagentur-Webseite';
  const titel = page.titel.slice(0, 150).replace(/[[\]„“"]/g, '');
  return `Der Besucher ist gerade auf ${art}${titel ? ` – Seite „${titel}“` : ''} (https://westagentur.de${p}). `
    + 'Beziehe deine Antworten darauf, berate passend zu dieser Seite und biete die passende Leistung der Westagentur an.';
};
