import React from 'react';
import { Link } from 'react-router-dom';
import { REFERENCES } from '../content/references';
import { HOME_PATH, type Lang } from '../seo/site';

const CaseBreadcrumb = ({ lang, client }: { lang: Lang; client: string }) => (
  <nav aria-label="Breadcrumb" className="text-sm">
    <ol className="flex flex-wrap items-center gap-2">
      <li><Link to={HOME_PATH[lang]} className="inline-block py-2.5 underline-offset-4 hover:underline">{lang === 'en' ? 'Home' : 'Start'}</Link></li>
      <li aria-hidden="true">/</li>
      <li><Link to={REFERENCES[lang].path} className="inline-block py-2.5 underline-offset-4 hover:underline">{lang === 'en' ? 'References' : 'Referenzen'}</Link></li>
      <li aria-hidden="true">/</li>
      <li aria-current="page" className="font-medium">{client}</li>
    </ol>
  </nav>
);

export default CaseBreadcrumb;
