'use client';

import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { contactCopy, formEndpoint, honeypotField, projectTypeOptions } from '@/data/contact';
import type { ContactField, ContactResponse } from '@/types/contact';

const fieldOrder: ContactField[] = ['name', 'email', 'projectType', 'message'];
const fieldClass = 'mt-2 h-11';
const errorClass = 'mt-1.5 text-sm text-destructive';
const selectClass =
  'mt-2 h-11 w-full border border-input bg-input/30 px-3 text-base text-foreground transition-colors outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40';

type Status = 'idle' | 'pending' | 'success' | 'error';

const ContactForm = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  // A half-written message should survive a reload or a closed tab.
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      const form = formRef.current;
      if (!form) return;
      const data = new FormData(form);
      if (fieldOrder.some((field) => String(data.get(field) ?? '').trim() !== '')) event.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'pending') return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus('pending');
    setErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          projectType: data.get('projectType'),
          message: data.get('message'),
          [honeypotField]: data.get(honeypotField),
        }),
      });
      const result = (await response.json()) as ContactResponse;

      if (result.ok) {
        form.reset();
        setStatus('success');
        return;
      }

      const nextErrors = result.errors ?? {};
      setErrors(nextErrors);
      setStatus('error');
      const first = fieldOrder.find((field) => nextErrors[field]);
      const element = first ? form.elements.namedItem(first) : null;
      if (element instanceof HTMLElement) element.focus();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div ref={successRef} tabIndex={-1} role="status">
        <p className="display text-[1.5rem] sm:text-[1.75rem]">{contactCopy.successTitle}</p>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          {contactCopy.successBody} {contactCopy.replyPromise}
        </p>
      </div>
    );
  }

  return (
    // Without JavaScript the form posts straight to Formspree, which answers with its own thank-you page.
    <form ref={formRef} action={formEndpoint} method="POST" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">{contactCopy.nameLabel}</Label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            aria-required="true"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={fieldClass}
          />
          {errors.name ? (
            <p id="contact-name-error" className={errorClass}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="contact-email">{contactCopy.emailLabel}</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            maxLength={254}
            aria-required="true"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={fieldClass}
          />
          {errors.email ? (
            <p id="contact-email-error" className={errorClass}>
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <Label htmlFor="contact-project-type">{contactCopy.projectTypeLabel}</Label>
        <select
          id="contact-project-type"
          name="projectType"
          defaultValue=""
          autoComplete="off"
          aria-required="true"
          aria-invalid={errors.projectType ? true : undefined}
          aria-describedby={errors.projectType ? 'contact-project-type-error' : undefined}
          className={selectClass}
        >
          <option value="" disabled>
            {contactCopy.projectTypePlaceholder}
          </option>
          {projectTypeOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.projectType ? (
          <p id="contact-project-type-error" className={errorClass}>
            {errors.projectType}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <Label htmlFor="contact-message">{contactCopy.messageLabel}</Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={5000}
          autoComplete="off"
          aria-required="true"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className="mt-2 min-h-32"
        />
        {errors.message ? (
          <p id="contact-message-error" className={errorClass}>
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" type="text" name={honeypotField} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" className="h-11 px-4" disabled={status === 'pending'}>
          {status === 'pending' ? contactCopy.submitting : contactCopy.submit}
        </Button>
        <p aria-live="polite" className="text-sm text-destructive">
          {status === 'error' && Object.keys(errors).length === 0 ? contactCopy.formError : ''}
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
