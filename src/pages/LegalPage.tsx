import React from 'react';
import ProtectedContact from '../components/ProtectedContact';
import { LEGAL_CONTENT, type LegalKey } from '../content/legal';

// {{email}} / {{phone}} become click-to-reveal links.
const renderBody = (body: string) =>
  body.split(/(\{\{email\}\}|\{\{phone\}\})/).map((part, i) =>
    part === '{{email}}' ? (
      <ProtectedContact key={i} kind="email" lang="de" className="text-accent" />
    ) : part === '{{phone}}' ? (
      <ProtectedContact key={i} kind="phone" lang="de" className="text-accent" />
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );

const LegalPage: React.FC<{ legalKey: LegalKey }> = ({ legalKey }) => {
  const content = LEGAL_CONTENT[legalKey];

  return (
    <section className="a-page">
      <div className="container mx-auto px-6">
        <h1>{content.title}</h1>
        {content.updated && <p className="a-date">{content.updated}</p>}
        <div className="a-body">
          <nav aria-label="Inhalt">
            <ol>{content.sections.map((section, i) => <li key={section.heading}><a href={`#abschnitt-${i + 1}`}>{section.heading}</a></li>)}</ol>
          </nav>
          <div>
            {content.sections.map((section, i) => (
              <section key={section.heading} id={`abschnitt-${i + 1}`}>
                <h2>{section.heading}</h2>
                <p>{renderBody(section.body)}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalPage;
