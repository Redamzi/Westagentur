import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// Latin subset only, five files in total. Missing weights fall back to the nearest one
// (semibold renders as 700 in Space Grotesk and as 500 in Inter).
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/space-grotesk/latin-400.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-700.css';
import App, { resolvePage } from './App';
import { loadPage } from './pages/lazyPages';
import i18n from './i18n';
import { langFromPath } from './seo/site';
import './index.css';
import './visibility.css';
import './blog.css';
import './telephony.css';
import './automation.css';
import './references.css';
import './webdesign.css';
import './redesign.css';
import './cases.css';
import './booking.css';
import './guide.css';
import './legal.css';
import './home.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Match the language of the prerendered HTML before hydrating.
i18n.changeLanguage(langFromPath(window.location.pathname));

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Load the code of the current page first, so hydration can reuse the prerendered HTML directly.
// The prerendered HTML is painted first; hydration starts right after that frame, so the
// visitor never waits for JavaScript in front of a white screen.
const afterFirstPaint = (run: () => void) => requestAnimationFrame(() => setTimeout(run, 0));

loadPage(resolvePage(window.location.pathname).kind).finally(() => {
  if (rootElement.firstElementChild) {
    afterFirstPaint(() => ReactDOM.hydrateRoot(rootElement, app));
  } else {
    ReactDOM.createRoot(rootElement).render(app);
  }
});

// Fetch the code of a page as soon as a link to it is touched or hovered.
const prefetch = (event: Event) => {
  const link = (event.target as Element | null)?.closest?.('a[href^="/"]');
  if (link) loadPage(resolvePage(new URL((link as HTMLAnchorElement).href).pathname).kind);
};
document.addEventListener('pointerover', prefetch, { passive: true });
document.addEventListener('touchstart', prefetch, { passive: true });
document.addEventListener('focusin', prefetch);
