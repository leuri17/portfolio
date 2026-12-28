import { contactErrors, formEndpoint, honeypotField, projectTypeOptions } from '@/data/contact';
import type { ContactField } from '@/types/contact';

const subject = 'New message from leurialonso.dev';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const maxLength = { name: 100, email: 254, message: 5000 };

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

/** Validates a message and hands it to Formspree, so the browser never talks to the form endpoint. */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const fields: Record<string, unknown> =
    typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {};
  const name = text(fields.name);
  const email = text(fields.email);
  const projectType = text(fields.projectType);
  const message = text(fields.message);

  // A filled honeypot is a bot: answer as if it worked, so the endpoint gives nothing away.
  if (text(fields[honeypotField])) return Response.json({ ok: true });

  const errors: Partial<Record<ContactField, string>> = {};
  if (!name || name.length > maxLength.name) errors.name = contactErrors.name;
  if (!emailPattern.test(email) || email.length > maxLength.email) errors.email = contactErrors.email;
  if (!projectTypeOptions.includes(projectType)) errors.projectType = contactErrors.projectType;
  if (!message || message.length > maxLength.message) errors.message = contactErrors.message;

  if (Object.keys(errors).length > 0) return Response.json({ ok: false, errors }, { status: 422 });

  try {
    const response = await fetch(formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, projectType, message, _subject: subject }),
    });
    if (!response.ok) return Response.json({ ok: false }, { status: 502 });
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}
