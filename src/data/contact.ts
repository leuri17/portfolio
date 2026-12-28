import { serviceList } from '@/data/services';
import type { ContactField } from '@/types/contact';

/** The contact band: what the form asks, and what it answers. */
export const contactCopy = {
  label: 'Contact',
  headline: 'Tell me about your project.',
  replyPromise: 'I reply within 1 working day.',
  emailAction: 'Get in touch',
  nameLabel: 'Name',
  emailLabel: 'Email',
  projectTypeLabel: 'Project type',
  projectTypePlaceholder: 'Choose one…',
  messageLabel: 'Message',
  submit: 'Send message',
  submitting: 'Sending…',
  successTitle: 'Message sent.',
  successBody: 'Thanks for writing.',
  formError: 'Your message could not be sent. Please try again, or email me directly.',
} as const;

/** The four services, so the options cannot drift from the Services band, then the two that are not a service. */
export const projectTypeOptions: readonly string[] = [
  ...serviceList.map((service) => service.name),
  'A role or contract',
  'Something else',
];

/** Formspree's own honeypot field: a bot fills it, a person never sees it. */
export const honeypotField = '_gotcha';

/** The form's endpoint. The ID is public by design: it is the form's action when JavaScript is off. */
export const formEndpoint = 'https://formspree.io/f/xrpkyrrn';

export const contactErrors: Record<ContactField, string> = {
  name: 'Please enter your name.',
  email: 'Please enter a valid email address.',
  projectType: 'Please choose a project type.',
  message: 'Please write a short message.',
};
