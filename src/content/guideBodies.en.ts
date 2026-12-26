// English article bodies of the guides (see guideBodies.ts). Loaded with the guide page only.
import { PRICES_EN as PRICES } from './guides.en';
import { TELEPHONY_EXTRAS } from './services';
import type { GuideBody } from './guideBodies';

export const GUIDE_BODIES_EN: Record<string, GuideBody> = {
  'website-kosten-mittelstand': {
    answer: `With us, a professional company website costs ${PRICES.webStarter} as a one-pager or compact website and ${PRICES.webPro} as a multi-page site with custom design. The final price mainly depends on four things: scope, design, content and features. Platforms, shops and custom software are priced after a free initial consultation.`,
    sections: [
      {
        heading: 'Prices by project type',
        table: {
          head: ['Project type', 'Typical scope', 'Price at Westagentur'],
          rows: [
            ['One-pager / compact website', 'One long page or a few subpages, contact form, legal texts included', PRICES.webStarter],
            ['Multi-page company website', 'Custom design, service pages, SEO structure, forms or appointment booking', PRICES.webPro],
            ['Website with automation', 'As above, plus integration with calendar, CRM, email or AI assistant', 'Quote after initial consultation'],
            ['Platform, portal, shop', 'User accounts, payments, your own business logic', 'Quote after initial consultation'],
          ],
        },
        note: 'All prices are net starting prices plus VAT. As of December 2026.',
      },
      {
        heading: 'What the cost of a company website depends on',
        paragraphs: ['Two quotes for “a website” can be far apart because they include different things. These points determine the price:'],
        list: [
          'Scope: number of pages and page types. Ten service pages each with their own layout cost more than ten pages following the same pattern.',
          'Design: a custom-designed site takes more time than an adapted template, but sets you apart from the competition.',
          'Content: do you supply copy and images, or should they be created? Missing content is the most common reason for delays.',
          'Features: appointment booking, quote calculator, multiple languages, customer area or shop increase the effort considerably.',
          'Integrations: interfaces to calendar, CRM, inventory system or phone assistant have to be developed and tested.',
          'Search engine basics: clean page structure, meta data, structured data and short loading times belong in a good quote.',
          'Legal and accessibility: privacy-compliant integration of fonts and services, usable with keyboard and screen reader.',
        ],
      },
      {
        heading: 'Running costs after launch',
        paragraphs: [
          'On top of the one-off price there are running items: domain and hosting, technical maintenance with updates and backups, and keeping the content up to date. How high these are depends on the technology. A system with many extensions needs regular updates; a lean, custom-coded website without extensions needs far less maintenance.',
          'For every quote, ask which running costs arise, whether there is a minimum term and whether the website belongs to you if you change provider.',
        ],
      },
      {
        heading: 'How to compare quotes properly',
        list: [
          'Is the design custom or a template?',
          'How many pages and revision rounds are included?',
          'Who writes the copy, who supplies the images?',
          'Are search engine basics, loading time optimisation and mobile display included?',
          'Are legal notice, privacy policy and consents taken into account?',
          'Who owns the code, the content and the domain?',
          'Buy or rent: what do you pay in total over three years?',
        ],
      },
      {
        heading: 'When the investment pays off',
        paragraphs: [
          'What matters is not the price of the website but what an enquiry is worth to your business. Calculate with your own figures: average order value, share of enquiries that turn into an order, and the number of additional enquiries you expect per month. This tells you after how many orders the website has paid for itself.',
          'A website only brings enquiries if it is found, loads quickly and clearly leads visitors to the next step. That is exactly what we design every page for.',
        ],
      },
    ],
  },

  'baukasten-oder-webagentur': {
    answer:
      'A website builder is enough if you quickly need a simple business card on the web and have the time to maintain it yourself. Custom development pays off as soon as the website is meant to bring in enquiries, has to be found in search engines and AI answers, or is connected to a calendar, CRM or other systems.',
    sections: [
      {
        heading: 'The comparison at a glance',
        table: {
          head: ['Criterion', 'Website builder', 'Custom development'],
          rows: [
            ['Cost', 'Low monthly fee, permanently', `One-off ${PRICES.webStarter}, then low running costs`],
            ['Time to launch', 'A few days if you build it yourself', 'Usually 4–8 weeks'],
            ['Your own effort', 'High: setup, copy and maintenance are up to you', 'Low: coordination and approvals'],
            ['Design', 'Template with limited customisation', 'Tailored to brand and target group'],
            ['Loading time', 'Depends on the provider, hardly controllable', 'Can be optimised specifically'],
            ['Findability', 'Basic functions available', 'Page structure, structured data and content freely designable'],
            ['Integrations', 'Only what the provider offers', 'Any interface possible'],
            ['Ownership', 'Website stays with the provider, moving is hardly possible', 'Code and content belong to you'],
          ],
        },
      },
      {
        heading: 'When a website builder is the right choice',
        list: [
          'You are just starting out and initially only need an address on the web.',
          'You have the time and inclination to handle setup and maintenance yourself.',
          'The website does not have to generate enquiries, only show contact details.',
          'You do not need any integration with other systems.',
        ],
      },
      {
        heading: 'When custom development pays off',
        list: [
          'The website is meant to bring in enquiries regularly and is part of your sales process.',
          'You compete for search terms and want to be named in search engines and AI answers.',
          'Enquiries should be processed automatically: appointment booking, callback, quote, follow-up.',
          'You need features no builder offers, such as a calculator, a customer portal or multiple languages.',
          'You want to stay independent and be able to move the website to another host at any time.',
        ],
      },
      {
        heading: 'What a website needs so that enquiries come in',
        paragraphs: ['Whether builder or agency: these points decide whether visitors turn into enquiries.'],
        list: [
          'A clear statement on the first screen: what do you offer, for whom, and what is the next step?',
          'A separate page for each service instead of one collective page.',
          'Short loading time, also on a smartphone on a mobile network.',
          'A simple route to the enquiry: form, appointment booking or callback without detours.',
          'Answers to the questions customers really ask before buying, including prices.',
          'Proof: references, case studies, verifiable results.',
        ],
      },
      {
        heading: 'Compare the total cost over three years',
        paragraphs: [
          'Website builders look cheap because the monthly fee is small. Project the fee over three years and add your own working time for setup and maintenance at your hourly rate. Compare this amount with the one-off price of a custom-coded website plus hosting. Only this comparison shows which solution is cheaper for you.',
        ],
      },
    ],
  },

  'ki-telefonie-dsgvo': {
    answer:
      'AI telephony is compatible with the GDPR if five requirements are met: the caller is told at the start that they are talking to an AI; there is a legal basis for the processing; a data processing agreement is in place with the provider; transfers to countries outside the EU are safeguarded; and recordings are only made with consent and deleted after fixed periods.',
    sections: [
      {
        heading: 'The checklist before you start',
        table: {
          head: ['Item', 'What has to be met'],
          rows: [
            ['Transparency', 'The assistant introduces itself as an AI at the start. Besides the GDPR, the EU AI Act requires this as well.'],
            ['Legal basis', 'Usually steps prior to a contract or legitimate interest (Art. 6(1)(b) or (f) GDPR), for example for appointment requests and enquiries.'],
            ['Data processing', 'Agreement under Art. 28 GDPR with the telephony provider and all sub-processors for speech recognition, language model and speech output.'],
            ['Place of processing', 'Processing in the EU or safeguarded transfer to third countries, for example through standard contractual clauses or the EU-US Data Privacy Framework.'],
            ['Recording', 'Recordings only after the express consent of the caller. Secretly recording conversations is a criminal offence in Germany (section 201 StGB).'],
            ['Data minimisation', 'The assistant only asks for what is needed for the request. Health data and other specially protected information need a separate review.'],
            ['Deletion periods', 'Fixed periods for recordings, transcripts and summaries, technically implemented and documented.'],
            ['Information', 'The privacy policy describes the phone assistant, the service providers involved and the storage period.'],
            ['No training', 'Contractually excluded that calls are used to train third-party AI models.'],
            ['Human contact', 'Callers can ask for a callback or to be forwarded to a human at any time.'],
          ],
        },
      },
      {
        heading: 'Where most projects fail',
        list: [
          'The notice about the AI is missing or only comes during the call.',
          'There is an agreement with the main provider, but the sub-processors have not been checked.',
          'Calls are recorded by default without the caller having agreed.',
          'Transcripts are stored indefinitely because nobody set up a deletion period.',
          'The privacy policy does not mention the phone assistant.',
        ],
      },
      {
        heading: 'Providers from the USA: is that possible?',
        paragraphs: [
          'Many building blocks of AI telephony come from providers in the USA. That is not inadmissible as such. What matters is whether the provider is certified under the EU-US Data Privacy Framework or offers standard contractual clauses, whether it concludes a data processing agreement and whether the processing can be fixed to a region in the EU.',
          'Anyone handling particularly sensitive calls, for example in medical practices, law firms or counselling centres, should insist on processing exclusively in the EU and coordinate the use with their data protection officer beforehand.',
        ],
      },
      {
        heading: 'What we clarify during setup',
        paragraphs: [
          'Before a phone assistant goes live for you, we jointly define which data it asks for, how long it is stored, which service providers are involved and how the notice to the caller is worded. You receive an overview of the service providers involved for your records.',
        ],
        note: 'This article gives an overview and does not replace legal advice. Have the use reviewed in your individual case by your data protection officer or a law firm.',
      },
    ],
  },

  'ki-telefonassistent-handwerk': {
    answer: `For trade businesses, the right AI phone assistant answers calls immediately, records the request with the right follow-up questions, recognises and forwards emergencies and enters appointments directly in the calendar. What matters is not the brand but that the assistant is tuned to your trade. With us, setup costs ${PRICES.telephonySetup}, ongoing operation ${PRICES.telephonyMonthly} including ${PRICES.telephonyIncluded}; each additional minute costs ${PRICES.telephonyMinute}.`,
    sections: [
      {
        heading: 'Why the phone costs trade businesses orders',
        paragraphs: [
          'If you are on a building site, on a roof or with a customer, you cannot answer the phone. Many callers do not leave a message on the answering machine but call the next business. A phone assistant answers every call, also in the evening and at the weekend, and hands the request over to you fully prepared.',
        ],
      },
      {
        heading: 'What the assistant takes over in a trade business',
        list: [
          'Record the request: what needs to be done, where, how urgently, who is the contact?',
          'Ask trade-specific follow-up questions, such as the year the heating was installed, the type of damage or the size of the area.',
          'Recognise emergencies, for example water damage or a heating failure, and forward them to the on-call service immediately.',
          'Enter and confirm appointments for site visits or maintenance directly in the calendar.',
          'Answer common questions: service area, opening hours, services, procedure.',
          'Deliver every call as a short summary by email.',
        ],
      },
      {
        heading: 'What trade businesses should look for when choosing',
        table: {
          head: ['Criterion', 'What matters'],
          rows: [
            ['German and technical terms', 'The assistant understands dialect, street names and the terms of your trade.'],
            ['Emergency rule', 'A clear rule for when a human is called immediately, with an on-call rota.'],
            ['Calendar', 'Appointments end up directly in your calendar, not in yet another piece of software.'],
            ['Phone number', 'Your familiar number stays; the assistant takes over via call forwarding.'],
            ['Handover', 'Summary with all the details you need for the callback or the quote.'],
            ['Data protection', 'Notice about the AI at the start, data processing agreement, fixed deletion periods.'],
            ['Cost', 'Setup, monthly price, included minutes and price per additional minute clearly stated.'],
          ],
        },
      },
      {
        heading: 'How the setup works',
        list: [
          'Check: we go through your typical calls and define what the assistant should know and ask.',
          'Setup: greeting, voice, knowledge and emergency rules are tuned to your business.',
          'Integration: calendar and email are connected, call forwarding is set up.',
          'Test phase: you call yourself and check typical cases before customers reach the assistant.',
          'Operation: we review calls and keep improving the answers.',
        ],
      },
      {
        heading: 'Test it first',
        paragraphs: [
          'On our AI telephony page you can try our own assistant directly in your browser. That way you hear what a call sounds like before you decide.',
        ],
      },
    ],
  },

  'ki-telefonie-vergleich': {
    answer: `AI telephony for small and medium-sized businesses comes in three forms: as a standard product you set up yourself, as an add-on feature of the phone system and as an individually configured solution. They differ in price, setup effort and adaptability. At Westagentur individual setup costs ${PRICES.telephonySetup}, ongoing operation ${PRICES.telephonyMonthly}.`,
    sections: [
      {
        heading: 'The three solution types compared',
        table: {
          head: ['Criterion', 'Standard product', 'Phone system with AI', 'Custom solution'],
          rows: [
            ['For whom', 'Small businesses with simple requests', 'Companies already using this provider’s phone system', 'Businesses with their own processes and integrations'],
            ['Setup', 'By yourself, via a web interface', 'By yourself or by the provider', 'By the service provider, to your specifications'],
            ['Customisation', 'Limited to the fields provided', 'Limited to the functions of the system', 'Call flow, knowledge and rules freely designable'],
            ['Integrations', 'Common calendars and email', 'Within the system', 'Calendar, CRM, industry software, custom interfaces'],
            ['Pricing model', 'Monthly package with a quota of minutes or calls', 'Surcharge per user or line', 'One-off setup plus monthly price'],
            ['Data protection', 'Check the provider’s documents', 'Check the provider’s documents', 'Service providers and storage periods are defined together'],
          ],
        },
      },
      {
        heading: 'What AI telephony costs',
        paragraphs: [
          'The costs almost always consist of four parts: a one-off setup, a monthly price with a quota of minutes, a price per additional call minute and the phone number. So never compare the monthly price alone; calculate with your actual number of calls and the average call duration.',
          `A sample calculation with our prices: 150 calls a month averaging two minutes add up to 300 call minutes. ${TELEPHONY_EXTRAS.includedMinutes} of them are included in the monthly price, the remaining 200 minutes cost €57. Together with the monthly price of €65 that is €122 net per month, or €130.55 with a dedicated phone number.`,
        ],
        table: {
          head: ['Item', 'Price at Westagentur'],
          rows: [
            ['Setup (one-off)', PRICES.telephonySetup],
            ['Operation (monthly)', `${PRICES.telephonyMonthly}, including ${PRICES.telephonyIncluded}`],
            ['Each additional call minute', PRICES.telephonyMinute],
            ['Dedicated phone number (optional)', PRICES.telephonyNumber],
            ['Call forwarding from your existing number', 'no extra charge'],
            ['Initial consultation and check', 'free'],
          ],
        },
        note: 'Net starting prices plus VAT. The exact price depends on call volume and integrations. As of December 2026.',
      },
      {
        heading: 'Questions you should ask every provider',
        list: [
          'How many minutes or calls are included in the monthly price, and what does each additional minute cost?',
          'Is there a minimum term?',
          'Where are calls processed and stored, and which sub-processors are involved?',
          'Is a data processing agreement offered?',
          'Are calls recorded, and can that be switched off?',
          'Can the assistant enter appointments in my calendar and forward calls to employees?',
          'Who adjusts the assistant when services or opening hours change?',
          'Can I test the solution before signing a contract?',
        ],
      },
      {
        heading: 'Which solution suits which business',
        list: [
          'Standard product: if the assistant should mainly record callback requests and you want to handle the setup yourself.',
          'Phone system with AI: if you already use a cloud phone system and its add-on feature covers your requests.',
          'Custom solution: if the assistant should qualify enquiries, book appointments, distinguish emergencies or pass data to your CRM.',
        ],
      },
    ],
  },

  'kundenanfragen-ki-bearbeiten': {
    answer:
      'Customer enquiries can be handled automatically in six steps: collect all incoming channels in one place, let an AI recognise the request, ask for missing details, assess the enquiry by fixed criteria, reply immediately or offer an appointment, and hand the case over in full to the responsible employee. A human still decides on quote and closing.',
    sections: [
      {
        heading: 'The six steps at a glance',
        table: {
          head: ['Step', 'What happens', 'Result'],
          rows: [
            ['1. Collect', 'Form, email, phone and chat come together in one system.', 'No enquiry gets lost.'],
            ['2. Recognise', 'The AI reads the enquiry and classifies it: new customer, existing customer, complaint, job application, advertising.', 'Every enquiry has a category.'],
            ['3. Complete', 'If details are missing, the system asks for them automatically, by email, chat or phone.', 'Complete details without a callback.'],
            ['4. Assess', 'Fixed criteria such as service, service area, scope and time frame produce a rating.', 'You see at once which enquiry comes first.'],
            ['5. Reply', 'The prospect immediately receives a suitable reply and can book an appointment.', 'Response in minutes instead of days.'],
            ['6. Hand over', 'The case ends up with the responsible employee or in the CRM, with a summary.', 'The callback starts with all the information.'],
          ],
        },
      },
      {
        heading: 'What “qualifying” actually means',
        paragraphs: [
          'Qualifying means checking whether an enquiry fits your offering and how urgent it is. You define the criteria for this, not the AI. Typical criteria are the service wanted, the location, the scope, the desired date and whether a budget has already been mentioned.',
          'The AI applies these criteria to every enquiry and justifies its rating in one sentence. That keeps it traceable why an enquiry was marked as urgent or as unsuitable.',
        ],
      },
      {
        heading: 'Where the limit of automation lies',
        list: [
          'Prices and binding commitments are still approved by a human.',
          'For complaints and sensitive matters the system hands over to an employee immediately.',
          'If the AI is unsure, it submits the enquiry for review instead of guessing.',
          'The prospect is told when they are writing or speaking with an automated system.',
        ],
      },
      {
        heading: 'What you need for it',
        list: [
          'A list of your most frequent enquiries and the follow-up questions you ask by hand today.',
          'Clear criteria for which enquiries you accept and which you do not.',
          'Access to the systems where enquiries arrive and are processed: mailbox, calendar, CRM.',
          'A contact person who gives feedback on the ratings during the first weeks.',
        ],
        paragraphs: ['New software is usually not needed. The automation builds on your existing systems and only adds what is missing.'],
      },
      {
        heading: 'An example from practice',
        paragraphs: [
          'For Mani Werbedienste GmbH we developed a portal that detects incoming orders on its own, checks the documents against the specifications and prepares the allocation. The system submits unclear consignments for review instead of executing them blindly. The case study describes the process in detail.',
        ],
      },
    ],
  },
};
