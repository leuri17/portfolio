import type { Booking, Maintenance, ProcessStep, Service } from '@/types/services';

export const serviceList: Service[] = [
  {
    id: 'starter-website',
    name: 'Starter website',
    summary: 'A small, fast site for an independent business that needs to be found and contacted.',
    bestFor: 'Restaurants, salons, shops, portfolios and other small independent businesses.',
    deliverables: [
      'A homepage and one editable content page, such as a menu, an about page or a services page',
      'Contact details and a contact form',
      'A design that works on phones and desktops',
      'Basic on-page SEO: metadata, sitemap and social sharing',
      'Connection to a domain you already own',
      'One language, in Dutch, English or Spanish, with your texts translated if they are in another of those three',
      'One round of consolidated revisions',
      'A 30-minute walkthrough of the CMS and basic handover documentation',
    ],
    notIncluded: ['Custom backend functionality', 'Complex third-party integrations'],
    scope: '1–2 weeks after I have your content.',
  },
  {
    id: 'business-website',
    name: 'Business website',
    summary: 'A multi-page site with a CMS section and one standard integration.',
    bestFor: 'Small businesses that need more pages and one standard integration.',
    deliverables: [
      'Everything in the Starter website',
      'Up to five agreed pages in total',
      'A CMS for one content section: services, products or a blog',
      'One standard third-party integration, such as a booking widget, a reviews widget or a map',
      'Two rounds of consolidated revisions',
    ],
    notIncluded: [
      'Custom API integrations, authentication and backend functionality, which are quoted separately',
      'Pages and features beyond the agreed scope',
    ],
    scope: '2–3 weeks after I have your content.',
  },
  {
    id: 'small-automation',
    name: 'Small automation',
    summary: 'One repetitive task, handled automatically between the tools you already use.',
    bestFor:
      'A task that costs you time every week: website requests, booking reminders, or orders and invoices gathered in one place.',
    deliverables: [
      'A 30-minute conversation about how the task works today',
      'One workflow between tools you already use',
      'Testing with your real cases',
      'A 30-minute walkthrough and a one-page guide',
      'One round of revisions',
    ],
    notIncluded: [
      'Subscriptions for the connected tools',
      'Workflows that need their own login or screens, which are custom web applications',
    ],
    scope: '1–2 weeks.',
  },
  {
    id: 'custom-web-application',
    name: 'Custom web application',
    summary: 'An internal tool, a dashboard or an MVP built around one core workflow.',
    bestFor: 'Internal tools, dashboards, MVPs, reservation workflows and custom CRUD applications.',
    deliverables: [
      'One core workflow and one type of user, agreed in discovery',
      'Development, testing and deployment of the agreed functionality',
      'Handover documentation and a one-hour walkthrough',
      'One round of consolidated revisions per agreed milestone',
    ],
    notIncluded: ['Several user roles, payments and extra integrations, which are scoped separately'],
    scope: 'Typically 4–8 weeks, depending on scope. The final price and dates are confirmed after discovery.',
  },
];

export const maintenance: Maintenance = {
  name: 'Maintenance and support',
  summary:
    'Hosting, uptime monitoring, monthly updates and a small monthly allowance for text or photo changes. Two plans, both cancel monthly.',
};

export const processSteps: ProcessStep[] = [
  {
    name: 'Intro call',
    description:
      'A free 20-minute call to hear what you need, check that it fits what I do, and answer your questions.',
  },
  {
    name: 'Proposal',
    description:
      'I write down the scope, the deliverables and a fixed price, and nothing starts until you approve it in writing. A custom application begins with a paid discovery phase, so the plan and the price rest on real requirements.',
  },
  {
    name: 'Build and handover',
    description:
      'I build, test and deploy, then hand over the documentation and walk you through it. Delivery dates assume you send content and feedback on time.',
  },
];

export const servicesHeadline = 'I build websites, small automations and web applications.';

export const audience =
  'Small businesses in and around Rotterdam, and founders and teams anywhere in the EU. Agencies are welcome when they need an extra pair of hands.';

export const workingLanguages = 'Spanish and English';

export const booking: Booking = {
  label: 'Book a 20-min intro call',
  url: 'https://cal.com/leurialonso/intro',
};
