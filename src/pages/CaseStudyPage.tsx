import React from 'react';
import CaseDispatch from '../components/CaseDispatch';
import CaseLeaflets from '../components/CaseLeaflets';
import { findCaseStudy } from '../content/caseStudies';
import type { Lang } from '../seo/site';

/** Every case study has its own design. */
const CaseStudyPage: React.FC<{ slug: string; lang?: Lang }> = ({ slug, lang = 'de' }) => {
  const study = findCaseStudy(slug, lang)!;
  return slug === 'direktverteilung' ? <CaseLeaflets study={study} lang={lang} /> : <CaseDispatch study={study} lang={lang} />;
};

export default CaseStudyPage;
