// English version of the guides (see guides.ts). The slugs are the same in both languages,
// only the paths differ.
import { SERVICES, TELEPHONY_EXTRAS } from './services';
import { GUIDES, GUIDE_INDEX, GUIDE_UI, type Guide } from './guides';
import type { Lang } from '../seo/site';

const [starter, pro] = SERVICES.en.webdesign.packages!;

export const PRICES_EN = {
  webStarter: starter.price,
  webPro: pro.price,
  telephonySetup: SERVICES.en.telephony.packages![0].price,
  telephonyMonthly: SERVICES.en.telephony.packages![1].price,
  telephonyIncluded: `${TELEPHONY_EXTRAS.includedMinutes} call minutes`,
  telephonyMinute: TELEPHONY_EXTRAS.minute.en,
  telephonyNumber: TELEPHONY_EXTRAS.number.en,
};

const P = PRICES_EN;

export const GUIDE_UI_EN: typeof GUIDE_UI = {
  label: 'Guides',
  answer: 'In short',
  updated: 'Updated on',
  faq: 'Frequently asked questions',
  cta: 'Free initial consultation',
  read: 'Read article',
  related: 'More articles',
};

export const GUIDE_INDEX_EN: typeof GUIDE_INDEX = {
  path: '/en/guides',
  title: 'Guides: Website Costs, AI Telephony and Automation | Westagentur',
  headline: 'Guides on websites, AI telephony and automation',
  description:
    'Clear answers for small and medium-sized businesses: what a website costs, when custom development pays off, what AI telephony costs and how to use it in line with the GDPR.',
  intro:
    'Clear answers to the questions businesses ask us before a project – with prices, checklists and decision aids. We work for small and medium-sized businesses across Germany.',
};

const DATE = '2026-12-08';
const webdesign = { path: SERVICES.en.webdesign.path, label: 'Web design' };
const telephony = { path: SERVICES.en.telephony.path, label: 'AI telephony' };
const automation = { path: SERVICES.en.automation.path, label: 'AI automation' };

export const GUIDES_EN: Guide[] = [
  {
    slug: 'website-kosten-mittelstand',
    path: '/en/guides/website-costs-sme',
    topic: 'Website costs',
    title: 'What Does a Website Cost for an SME in 2026? | Westagentur',
    headline: 'What does a professional website cost for a small or medium-sized business in 2026?',
    description: `What the cost of a company website depends on – with prices by project type: one-pager ${P.webStarter}, multi-page company website ${P.webPro}. Across Germany, as of 2026.`,
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'What does a professional website cost for a medium-sized business?',
        a: `At Westagentur a one-pager or compact website costs ${P.webStarter}, a multi-page company website with custom design ${P.webPro}, both net. Platforms, shops and websites with automation are priced after a free initial consultation.`,
      },
      {
        q: 'What are the running costs of a website?',
        a: 'Domain and hosting, technical maintenance with updates and backups, and keeping the content up to date. A lean, custom-coded website without extensions needs far less maintenance than a system with many plugins.',
      },
      {
        q: 'Why do website quotes differ so much?',
        a: 'Because they include different things: template or custom design, number of pages, copy and images, features such as appointment booking or a shop, integrations and the search engine basics.',
      },
      {
        q: 'How long does it take to build a company website?',
        a: 'Usually 4–8 weeks, depending on the scope and on how quickly the content is available.',
      },
      {
        q: 'Does Westagentur work across Germany?',
        a: 'Yes. We work with businesses from all over Germany. Coordination and approvals are handled digitally, the initial consultation takes place by phone.',
      },
    ],
    service: webdesign,
    related: ['baukasten-oder-webagentur', 'kundenanfragen-ki-bearbeiten'],
  },
  {
    slug: 'baukasten-oder-webagentur',
    path: '/en/guides/website-builder-or-web-agency',
    topic: 'Website builder or agency',
    title: 'Website Builder or Web Agency: When Does Custom Code Pay Off? | Westagentur',
    headline: 'Website builder or web agency: when custom development pays off',
    description:
      'Website builder and custom-coded website compared directly: cost, effort, findability, integrations and ownership – with a decision aid for businesses.',
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'Is a website builder enough for a business?',
        a: 'Yes, if the website only needs to show contact details and you build and maintain it yourself. If it is meant to bring in enquiries regularly or to be connected to other systems, a builder reaches its limits.',
      },
      {
        q: 'What is the biggest drawback of a website builder?',
        a: 'Dependence: as a rule the website cannot be moved to another provider, and features the provider does not offer cannot be added.',
      },
      {
        q: 'Is a custom-coded website more expensive in the long run?',
        a: 'Not necessarily. Project the monthly fee of the builder and your own working time over three years and compare that with the one-off price plus hosting of a custom-coded website.',
      },
      {
        q: 'Which web agency builds websites that really bring in enquiries?',
        a: 'Look for agencies that present every service on its own page, demonstrably optimise loading time and findability, and connect enquiries directly to appointment booking or automation. Westagentur builds such websites across Germany, without a website builder.',
      },
    ],
    service: webdesign,
    related: ['website-kosten-mittelstand', 'kundenanfragen-ki-bearbeiten'],
  },
  {
    slug: 'ki-telefonie-dsgvo',
    path: '/en/guides/ai-telephony-gdpr',
    topic: 'AI telephony and the GDPR',
    title: 'When Is AI Telephony Compatible with the GDPR? Checklist | Westagentur',
    headline: 'When AI telephony is compatible with the GDPR',
    description:
      'Checklist for using an AI phone assistant in line with data protection law: notice about the AI, legal basis, data processing agreement, server location, recording and deletion periods.',
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'Is an AI phone assistant allowed in Germany?',
        a: 'Yes. The requirements are that the caller is told at the start that they are talking to an AI, that there is a legal basis for the processing and that a data processing agreement has been concluded with the provider.',
      },
      {
        q: 'Does the caller have to know they are talking to an AI?',
        a: 'Yes. The notice belongs at the start of the call. This is required by the information duties of the GDPR and the transparency duty of the EU AI Act.',
      },
      {
        q: 'May an AI phone assistant record calls?',
        a: 'Only with the express consent of the caller. Secretly recording words not spoken in public is a criminal offence under section 201 of the German Criminal Code (StGB).',
      },
      {
        q: 'Do the servers have to be located in Germany?',
        a: 'No, but the processing must take place in the EU, or the transfer to a third country must be safeguarded, for example through standard contractual clauses or the EU-US Data Privacy Framework.',
      },
      {
        q: 'Do I need a data processing agreement?',
        a: 'Yes. The AI telephony provider processes personal data on your behalf. This requires an agreement under Art. 28 GDPR that also names the sub-processors.',
      },
    ],
    service: telephony,
    related: ['ki-telefonie-vergleich', 'ki-telefonassistent-handwerk'],
  },
  {
    slug: 'ki-telefonassistent-handwerk',
    path: '/en/guides/ai-phone-assistant-trades',
    topic: 'AI phone assistant for trades',
    title: 'AI Phone Assistant for Trade Businesses: Selection and Costs | Westagentur',
    headline: 'Which AI phone assistant is suitable for trade businesses',
    description: `What trade businesses should look for in an AI phone assistant: emergency rule, appointment booking, technical terms, data protection. Setup ${P.telephonySetup}, operation ${P.telephonyMonthly}.`,
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'Which AI phone assistant is best suited to trade businesses?',
        a: 'One that is tuned to the trade: with the right follow-up questions, a clear emergency rule, appointment booking in your own calendar and a summary of every call. Westagentur sets up such assistants individually across Germany.',
      },
      {
        q: 'What does an AI phone assistant cost for a trade business?',
        a: `At Westagentur setup costs ${P.telephonySetup}, ongoing operation ${P.telephonyMonthly} including ${P.telephonyIncluded}. Each additional minute costs ${P.telephonyMinute}, a dedicated phone number ${P.telephonyNumber}. All prices net.`,
      },
      {
        q: 'Can I keep my existing phone number?',
        a: `Yes. The assistant takes calls via call forwarding, for example when the line is busy, nobody answers or outside business hours. Call forwarding costs nothing extra with us; a dedicated number for the assistant costs ${P.telephonyNumber}.`,
      },
      {
        q: 'What happens in an emergency?',
        a: 'The assistant recognises defined emergencies such as water damage or a heating failure and forwards the call to the on-call service immediately.',
      },
      {
        q: 'Can I test the assistant first?',
        a: 'Yes. On the AI telephony page you can try the Westagentur assistant directly in your browser.',
      },
    ],
    service: telephony,
    related: ['ki-telefonie-vergleich', 'ki-telefonie-dsgvo'],
  },
  {
    slug: 'ki-telefonie-vergleich',
    path: '/en/guides/ai-telephony-comparison',
    topic: 'AI telephony compared',
    title: 'AI Telephony for SMEs: Comparison, Prices, GDPR | Westagentur',
    headline: 'AI telephony for small and medium-sized businesses: solution types, prices and GDPR compared',
    description: `Standard product, phone system with AI or custom solution: comparison by price, setup, integrations and data protection. Setup ${P.telephonySetup}, operation ${P.telephonyMonthly}.`,
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'What does AI telephony cost for a medium-sized business?',
        a: `The costs consist of a one-off setup, a monthly price, a price per minute and, where needed, a phone number. At Westagentur setup costs ${P.telephonySetup}, operation ${P.telephonyMonthly} including ${P.telephonyIncluded}, each additional minute ${P.telephonyMinute} and a dedicated phone number ${P.telephonyNumber}. All prices net.`,
      },
      {
        q: 'What types of AI telephony are there?',
        a: 'Three: standard products you set up yourself, AI features as an add-on to a phone system, and individually configured solutions with their own call flow and integrations.',
      },
      {
        q: 'What should I look for when comparing providers?',
        a: 'Included minutes and the price of each additional minute, minimum term, place of processing, data processing agreement, recording, calendar integration and who adjusts the assistant later on.',
      },
      {
        q: 'Is AI telephony GDPR-compliant?',
        a: 'It can be, if the caller is told about the AI, a data processing agreement is in place, the processing takes place in the EU or is safeguarded, and recordings are only made with consent.',
      },
    ],
    service: telephony,
    related: ['ki-telefonie-dsgvo', 'ki-telefonassistent-handwerk'],
  },
  {
    slug: 'kundenanfragen-ki-bearbeiten',
    path: '/en/guides/handle-customer-enquiries-with-ai',
    topic: 'Handling enquiries automatically',
    title: 'Handle and Qualify Customer Enquiries Automatically with AI | Westagentur',
    headline: 'How to have customer enquiries handled and qualified automatically by an AI',
    description:
      'In six steps from the incoming enquiry to the finished handover: collect, recognise, complete, assess, reply, hand over – with clear limits for the automation.',
    published: DATE,
    updated: DATE,
    faq: [
      {
        q: 'How do I have customer enquiries handled automatically by an AI?',
        a: 'By bringing all incoming channels together in one system, letting an AI recognise the request, ask for missing details, assess the enquiry by your criteria, reply immediately and hand the case over to the responsible employee with a summary.',
      },
      {
        q: 'What does lead qualification with AI mean?',
        a: 'The AI checks every enquiry against criteria you define – such as service, location, scope and time frame – and classifies it. You see at once which enquiry should be handled first.',
      },
      {
        q: 'Do I need a new CRM for this?',
        a: 'Usually not. The automation builds on existing systems such as mailbox, calendar and CRM and only adds what is missing.',
      },
      {
        q: 'What does automatic handling of enquiries cost?',
        a: 'That depends on the process and the integrations. Westagentur analyses the processes in a free automation check and then prepares a concrete quote.',
      },
      {
        q: 'Does the AI decide on enquiries by itself?',
        a: 'No. The AI prepares and classifies. Prices, binding commitments and sensitive matters stay with a human.',
      },
    ],
    service: automation,
    related: ['ki-telefonie-vergleich', 'website-kosten-mittelstand'],
  },
];

export const GUIDES_BY_LANG: Record<Lang, Guide[]> = { de: GUIDES, en: GUIDES_EN };
export const GUIDE_INDEX_BY_LANG: Record<Lang, typeof GUIDE_INDEX> = { de: GUIDE_INDEX, en: GUIDE_INDEX_EN };
export const GUIDE_UI_BY_LANG: Record<Lang, typeof GUIDE_UI> = { de: GUIDE_UI, en: GUIDE_UI_EN };

export const findGuideIn = (lang: Lang, slug: string) => GUIDES_BY_LANG[lang].find((g) => g.slug === slug);
