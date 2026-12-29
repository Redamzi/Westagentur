import React, { useState } from 'react';
import { useTranslation } from '../i18n';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../content/services';
import { HOME, JOURNEY, SERVICE_ITEM, priceRows } from '../content/home';
import { BOOKING_PATHS } from '../content/booking';
import ServiceArt from '../components/ServiceArt';
import OrderButton from '../components/OrderButton';
import type { Lang } from '../seo/site';

/** Entries in services.items without an own page. */
const EXTRA = [3, 5];

const useLang = () => (useTranslation().i18n.language === 'en' ? 'en' : 'de') as Lang;

/** Five colour fields, each in the colour of the page it leads to. On wide screens one of them is open. */
const Fields = ({ lang }: { lang: Lang }) => {
  const { t } = useTranslation();
  const home = HOME[lang];
  const items: { title: string; desc: string }[] = t('services.items', { returnObjects: true });
  const [open, setOpen] = useState(JOURNEY.indexOf('webdesign'));

  return (
    <section id="leistungen" className="scroll-mt-24">
      <h2 className="sr-only">{t('services.title')}</h2>
      <ul className="h-fields">
        {JOURNEY.map((key, i) => {
          const s = SERVICES[lang][key];
          const item = SERVICE_ITEM[key];
          return (
            <li key={key} data-service={key} className={`h-field ${i === open ? 'h-open' : ''}`}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)} onFocus={() => setOpen(i)}>
              <span aria-hidden="true" className="h-label">{s.navLabel.replace('Automatisierung', 'Auto\u00ADmatisierung')}</span>
              <div className="h-detail">
                <h3 className="h-display"><Link to={s.path}>{s.navLabel}</Link></h3>
                <p>{item === undefined ? s.intro : items[item].desc}</p>
                <p className="h-from">{home.from[key]}</p>
                <span aria-hidden="true" className="h-more">{home.open} <ArrowRight className="h-5 w-5" /></span>
              </div>
              <ServiceArt service={key} />
            </li>
          );
        })}
      </ul>
      <div className="container mx-auto px-6">
        <div className="h-also">
          <p className="h-also-title">{home.also}</p>
          {EXTRA.map((index) => (
            <div key={index}>
              <h3>{items[index].title}</h3>
              <p>{items[index].desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/** How the services work together: the way of one enquiry. */
const Story = ({ lang }: { lang: Lang }) => {
  const home = HOME[lang];
  return (
    <section className="h-story">
      <div className="container mx-auto px-6">
        <h2 className="h-display h-heading">{home.storyTitle}</h2>
        <ol>
          {JOURNEY.map((key) => (
            <li key={key} data-service={key}>
              <h3>{home.story[key][0]}</h3>
              <p>{home.story[key][1]}</p>
              <Link to={SERVICES[lang][key].path} className="h-textlink">{SERVICES[lang][key].navLabel}</Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const Prices = ({ lang }: { lang: Lang }) => {
  const home = HOME[lang];
  const { cols, title, intro, order, booking } = home.prices;
  return (
    <section id="preise" className="h-prices scroll-mt-16">
      <div className="container mx-auto px-6">
        <div className="h-head">
          <h2 className="h-display h-heading">{title}</h2>
          <p>{intro} {home.net}</p>
        </div>
        {/* The roles keep it a table for screen readers when phones show the rows as blocks. */}
        <table role="table">
          <thead role="rowgroup">
            <tr role="row">{cols.map((c) => <th key={c} role="columnheader" scope="col">{c}</th>)}<td role="cell" /></tr>
          </thead>
          <tbody role="rowgroup">
            {priceRows(lang).map((row) => (
              <tr key={row.name} role="row" data-service={row.service}>
                <th role="rowheader" scope="row"><Link to={SERVICES[lang][row.service].path}>{row.name}</Link></th>
                <td role="cell" data-col={cols[1]} className={row.once === '–' ? 'h-none' : 'h-price'}>{row.once}</td>
                <td role="cell" data-col={cols[2]} className={row.running === '–' ? 'h-none' : 'h-price'}>{row.running}</td>
                <td role="cell" className="h-included">{row.desc}</td>
                <td role="cell" className="h-do">
                  {row.action === 'order' && <OrderButton lang={lang} className="h-button h-button-small">{order}</OrderButton>}
                  {row.action === 'booking' && <Link to={BOOKING_PATHS[lang].book} className="h-textlink">{booking}</Link>}
                  {typeof row.action === 'object' && row.action.map((a) => <a key={a.href} href={a.href} className="h-textlink">{a.label}</a>)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

const Services = () => {
  const lang = useLang();
  return (
    <>
      <Fields lang={lang} />
      <Story lang={lang} />
      <Prices lang={lang} />
    </>
  );
};

export default Services;
