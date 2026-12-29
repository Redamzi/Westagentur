import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LogoMark from '../components/LogoMark';
import { HOME_PATH, type Lang } from '../seo/site';

const TEXT: Record<Lang, { title: string; desc: string; back: string }> = {
  de: { title: 'Seite nicht gefunden', desc: 'Die angeforderte Seite existiert nicht oder wurde verschoben.', back: 'Zur Startseite' },
  en: { title: 'Page not found', desc: 'The requested page does not exist or has been moved.', back: 'Back to home' },
};

const NotFound: React.FC<{ lang: Lang }> = ({ lang }) => (
  <section className="n-page">
    <div className="container mx-auto px-6">
      <p aria-hidden="true" className="n-code"><span>4</span><LogoMark className="n-mark" /><span>4</span></p>
      <h1>{TEXT[lang].title}</h1>
      <p className="n-text">{TEXT[lang].desc}</p>
      <Link to={HOME_PATH[lang]} className="btn-primary">
        {TEXT[lang].back} <ArrowRight aria-hidden="true" className="w-5 h-5" />
      </Link>
    </div>
  </section>
);

export default NotFound;
