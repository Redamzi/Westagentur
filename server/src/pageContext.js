import { text } from './validate.js';

const PATH = /^\/[A-Za-z0-9\-._~/%]{0,199}$/;

/** Welche Art Seite der Besucher gerade sieht (für Tonis Beratung). */
export const pageKind = (path) => {
  if (/^\/vorlagen\/anfrage\//.test(path)) return 'dem Anfrageformular zu einer Webseiten-Vorlage der Westagentur';
  if (/^\/vorlagen\/[^/]+\/[^/]+\/[^/]+\//.test(path)) {
    return 'einer Webseiten-Vorlage der Westagentur. Diese Vorlage kann er für seinen eigenen Betrieb bestellen: '
      + 'Design und Branchenbilder bleiben, Texte, Logo und Kontaktdaten werden auf seinen Betrieb angepasst';
  }
  if (/^\/vorlagen(\/|$)/.test(path)) return 'der Galerie mit Webseiten-Vorlagen der Westagentur';
  return 'einer Seite der Westagentur-Webseite';
};

/** Hinweis für die erste Chat-Nachricht: auf welcher Seite der Besucher ist. Leer bei ungültiger Seite. */
export const pageContext = (rawPath, rawTitle) => {
  const path = text(rawPath, 200);
  if (!PATH.test(path)) return '';
  const title = text(rawTitle, 150).replace(/[[\]„“"]/g, '');
  return `[Hinweis an Toni, nicht vom Besucher geschrieben: Der Besucher ist gerade auf ${pageKind(path)}`
    + `${title ? ` – Seite „${title}“` : ''} (https://westagentur.de${path}). `
    + 'Beziehe deine Antworten darauf, berate passend zu dieser Seite und biete die passende Leistung der Westagentur an.]\n\n';
};
