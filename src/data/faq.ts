import { site } from '@/data/site';
import type { FaqEntry } from '@/types/faq';

const { knowsAbout } = site;
const knowsAboutList = `${knowsAbout.slice(0, -1).join(', ')} and ${knowsAbout[knowsAbout.length - 1]}`;

/**
 * The answers are the single source for the commercial terms (deposit, discovery, hourly work,
 * warranty, maintenance), so no other file should restate them.
 */
export const faqList: FaqEntry[] = [
  {
    id: 'availability',
    question: 'Is Leuri available for freelance work?',
    answer:
      'Yes. I take on freelance projects for up to 20 hours a week and can usually start within two weeks. I am also open to full-time roles, and I reply to every message within one working day.',
  },
  {
    id: 'technologies',
    question: 'What technologies does Leuri work with?',
    answer: `I work with ${knowsAboutList}, and the tools around them. That is what I use most, not a limit: I pick what fits the project, so if another database or framework is the better choice, that is what I use.`,
  },
  {
    id: 'remote',
    question: 'Does Leuri work remotely?',
    answer: 'Yes. I work remotely with clients anywhere in the EU, and I can meet in person in the Netherlands.',
  },
  {
    id: 'process-and-cost',
    question: 'How does a project start, and what does it cost?',
    answer:
      'It starts with a free 20-minute intro call. After that I write the scope and a fixed price for the package, and nothing starts until you approve it in writing. Fixed-price projects begin with a 50% deposit. A custom application starts with a paid discovery phase, which is deducted from the build if we go ahead. Work outside a package, such as bug fixes or extra scope, is billed hourly. Every project includes a 30-day bug-fix warranty, and monthly maintenance plans are available after launch.',
  },
  {
    id: 'languages',
    question: 'Which languages does Leuri work in?',
    answer:
      'I work in Spanish and English, and I am learning Dutch. Client sites can be in Dutch, English or Spanish; I translate with AI and you approve every text before it goes live.',
  },
  {
    id: 'existing-code',
    question: 'Can Leuri take over an existing codebase?',
    answer:
      'Yes — bug fixes, small improvements and consulting on a codebase someone else wrote, billed hourly after a short look at the code. I need repository access and a short walkthrough to start.',
  },
  {
    id: 'invoicing',
    question: 'Can Leuri invoice a Dutch company?',
    answer: `Yes. I am registered with the KvK (${site.kvk.number}) and invoice with 21% VAT.`,
  },
];
