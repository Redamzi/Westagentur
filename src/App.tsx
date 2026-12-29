import React, { Suspense, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from './i18n';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToniLauncher from './components/toni/ToniLauncher';
import CTA from './sections/CTA';
import Home from './pages/Home';
import { LazyPage } from './pages/lazyPages';

const EmbeddedToni = React.lazy(() => import('./pages/EmbeddedToni'));
import { findPage, notFoundPage, type PageDef } from './seo/pages';
import { applyHeadTags } from './seo/head';
import { langFromPath } from './seo/site';

export const resolvePage = (pathname: string): PageDef =>
  findPage(pathname) ?? notFoundPage(pathname, langFromPath(pathname));

/** Pages with one look for all of their kind; services and case studies each have their own (src/*.css). */
const LOOKS: Partial<Record<PageDef['kind'], string>> = {
  home: 'home', references: 'references', redesign: 'redesign', booking: 'booking', manage: 'booking', guide: 'guide', legal: 'legal', notfound: 'notfound',
};

const PageContent = ({ page }: { page: PageDef }) => {
  switch (page.kind) {
    case 'home':
      return <Home />;
    case 'service':
      return <LazyPage kind="service" serviceKey={page.serviceKey!} lang={page.lang} />;
    case 'legal':
      return <LazyPage kind="legal" legalKey={page.legalKey!} />;
    case 'booking':
      return <LazyPage kind="booking" lang={page.lang} />;
    case 'case':
      return <LazyPage kind="case" slug={page.caseSlug!} lang={page.lang} />;
    case 'references':
      return <LazyPage kind="references" lang={page.lang} />;
    case 'redesign':
      return <LazyPage kind="redesign" lang={page.lang} />;
    case 'guide':
      return <LazyPage kind="guide" slug={page.guideSlug} lang={page.lang} />;
    case 'manage':
      return <LazyPage kind="manage" lang={page.lang} />;
    default:
      return <LazyPage kind="notfound" lang={page.lang} />;
  }
};

function App() {
  const { pathname, hash } = useLocation();
  const { i18n } = useTranslation();
  const page = resolvePage(pathname);
  const isFirstRender = useRef(true);
  const lastPath = useRef(pathname);

  useEffect(() => {
    if (i18n.language !== page.lang) i18n.changeLanguage(page.lang);
    applyHeadTags(page);
    // Cookieless page view count (see server/src/app.js)
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: pathname, referrer: document.referrer }),
      keepalive: true,
    }).catch(() => undefined);
  }, [page.path, page.lang]);

  // Scroll to the anchor after navigation, or to the top on a new page.
  // Deferred two frames so the new page has rendered and laid out.
  useEffect(() => {
    const firstRender = isFirstRender.current;
    isFirstRender.current = false;
    // Smooth only for jumps within the same page; a new page starts at its target right away.
    const samePage = !firstRender && lastPath.current === pathname;
    lastPath.current = pathname;
    const smooth = samePage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
        if (target) {
          target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
        } else if (!firstRender) {
          window.scrollTo(0, 0);
        }
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  if (page.kind === 'assistant') {
    return (
      <Suspense fallback={null}>
        <EmbeddedToni />
      </Suspense>
    );
  }

  if (page.kind === 'admin') {
    return (
      <main className="bg-background text-primary">
        <Suspense fallback={null}>
          <LazyPage kind="admin" />
        </Suspense>
      </main>
    );
  }

  const showCta = page.kind !== 'booking' && page.kind !== 'manage';

  return (
    <div data-look={LOOKS[page.kind] ?? page.caseSlug ?? page.serviceKey} className="min-h-screen bg-background text-primary">
      <Navbar page={page} />
      <main>
        <Suspense fallback={<div className="min-h-screen" />}>
          <PageContent page={page} />
        </Suspense>
      </main>
      {showCta && <CTA page={page} />}
      <Footer lang={page.lang} />
      {showCta && <ToniLauncher lang={page.lang} />}
    </div>
  );
}

export default App;
