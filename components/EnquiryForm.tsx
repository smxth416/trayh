'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { type EnquiryFieldErrors, validateEnquiry } from '@/lib/validation';

interface EnquiryResponseState {
  status: 'idle' | 'success' | 'error';
  message: string;
  fieldErrors: EnquiryFieldErrors;
}

const INITIAL_STATE: EnquiryResponseState = {
  status: 'idle',
  message: '',
  fieldErrors: {},
};

interface EnquiryFormProps {
  defaultService?: string;
  compact?: boolean;
  dark?: boolean;
  submitLabel?: string;
}

export default function EnquiryForm({
  defaultService = '',
  compact = false,
  dark = false,
  submitLabel = 'Send enquiry',
}: EnquiryFormProps) {
  const formId = useId();
  const [state, setState] = useState<EnquiryResponseState>(INITIAL_STATE);
  const [isPending, setIsPending] = useState(false);

  const errors: EnquiryFieldErrors = state.fieldErrors;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isPending) return;

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      company: String(fd.get('company') ?? ''),
      service: String(fd.get('service') ?? defaultService),
      message: String(fd.get('message') ?? ''),
      consent: fd.get('consent') === 'on',
      website: String(fd.get('website') ?? ''),
    };

    const check = validateEnquiry(payload);
    if (!check.valid && !check.spam) {
      setState({
        status: 'error',
        message: '',
        fieldErrors: check.errors,
      });
      return;
    }

    setIsPending(true);
    setState(INITIAL_STATE);

    try {
      const response = await fetch('/api/enquiry/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as Partial<EnquiryResponseState>;
      if (response.ok && data.status === 'success') {
        trackEvent('form_submitted', { service: defaultService || 'general' });
        setState({
          status: 'success',
          message: data.message || 'Thank you. Your message has been received.',
          fieldErrors: {},
        });
      } else {
        setState({
          status: 'error',
          message: data.message || 'Please check the highlighted fields and try again.',
          fieldErrors: data.fieldErrors ?? {},
        });
      }
    } catch {
      setState({
        status: 'error',
        message: 'We could not send your enquiry right now. Please email info@trayh.com directly.',
        fieldErrors: {},
      });
    } finally {
      setIsPending(false);
    }
  };

  if (state.status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`animate-panel-enter rounded-[24px] p-6 sm:p-8 ${
          dark
            ? 'bg-[#f8f0e2]/10 text-[#f8f0e2] shadow-[inset_0_0_0_1px_rgba(248,240,226,0.20)]'
            : 'bg-[#f2e8d7] text-[#1a1d3c] shadow-[inset_0_0_0_1px_rgba(26,29,60,0.12)]'
        }`}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
          <div className="space-y-2">
            <h3
              className={`text-[20px] leading-[32px] font-medium ${
                dark ? 'text-[#f8f0e2]' : 'text-[#1a1d3c]'
              }`}
            >
              Enquiry received
            </h3>
            <p
              className={`text-[15px] leading-[27px] ${
                dark ? 'text-[#f8f0e2]/85' : 'text-[#4b4f70]'
              }`}
            >
              {state.message}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const labelClass = `block text-[13px] leading-[25px] font-medium ${
    dark ? 'text-[#f8f0e2]/90' : 'text-[#1a1d3c]'
  }`;
  const inputClass = `mt-1.5 w-full rounded-[999px] px-5 py-3 text-[15px] leading-[24px] outline-none transition-all duration-150 [transition-timing-function:var(--ease-out)] ${
    dark
      ? 'bg-[#f8f0e2]/[0.08] text-[#f8f0e2] placeholder:text-[#f8f0e2]/45 shadow-[inset_0_0_0_1px_rgba(248,240,226,0.18)] hover:shadow-[inset_0_0_0_1px_rgba(248,240,226,0.32)] focus:bg-[#f8f0e2]/[0.12] focus:shadow-[inset_0_0_0_1.5px_#f8f0e2,0_0_0_4px_rgba(248,240,226,0.10)]'
      : 'bg-[#f8f0e2] text-[#1a1d3c] placeholder:text-[#4b4f70]/60 shadow-[inset_0_0_0_1px_rgba(26,29,60,0.14)] hover:shadow-[inset_0_0_0_1px_rgba(26,29,60,0.28)] focus:shadow-[inset_0_0_0_1.5px_#1a1d3c,0_0_0_4px_rgba(26,29,60,0.08)]'
  }`;
  const textareaClass = `mt-1.5 w-full rounded-[16px] px-5 py-3.5 text-[15px] leading-[26px] outline-none transition-all duration-150 [transition-timing-function:var(--ease-out)] ${
    dark
      ? 'bg-[#f8f0e2]/[0.08] text-[#f8f0e2] placeholder:text-[#f8f0e2]/45 shadow-[inset_0_0_0_1px_rgba(248,240,226,0.18)] hover:shadow-[inset_0_0_0_1px_rgba(248,240,226,0.32)] focus:bg-[#f8f0e2]/[0.12] focus:shadow-[inset_0_0_0_1.5px_#f8f0e2,0_0_0_4px_rgba(248,240,226,0.10)]'
      : 'bg-[#f8f0e2] text-[#1a1d3c] placeholder:text-[#4b4f70]/60 shadow-[inset_0_0_0_1px_rgba(26,29,60,0.14)] hover:shadow-[inset_0_0_0_1px_rgba(26,29,60,0.28)] focus:shadow-[inset_0_0_0_1.5px_#1a1d3c,0_0_0_4px_rgba(26,29,60,0.08)]'
  }`;
  const errorTextClass = `mt-1.5 text-[13px] leading-[22px] font-medium ${
    dark ? 'text-[#ffd0b8]' : 'text-[#8a2d0d]'
  }`;

  const hpId = `${formId}-hp`;
  const nameId = `${formId}-name`;
  const emailId = `${formId}-email`;
  const phoneId = `${formId}-phone`;
  const companyId = `${formId}-company`;
  const serviceId = `${formId}-service`;
  const messageId = `${formId}-message`;
  const consentId = `${formId}-consent`;

  return (
    <form onSubmit={handleSubmit} noValidate suppressHydrationWarning className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor={hpId}>Leave this field empty</label>
        <input
          id={hpId}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          suppressHydrationWarning
        />
      </div>

      {defaultService ? <input type="hidden" name="service" value={defaultService} /> : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={nameId} className={labelClass}>
            Name
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            suppressHydrationWarning
            className={inputClass}
          />
          {errors.name ? (
            <p role="alert" className={errorTextClass}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={emailId} className={labelClass}>
            Work email
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            suppressHydrationWarning
            className={inputClass}
          />
          {errors.email ? (
            <p role="alert" className={errorTextClass}>
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      {!compact ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={phoneId} className={labelClass}>
              Phone (optional)
            </label>
            <input
              id={phoneId}
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+44 or +91"
              aria-invalid={Boolean(errors.phone)}
              suppressHydrationWarning
              className={inputClass}
            />
            {errors.phone ? (
              <p role="alert" className={errorTextClass}>
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={companyId} className={labelClass}>
              Company (optional)
            </label>
            <input
              id={companyId}
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Business name"
              suppressHydrationWarning
              className={inputClass}
            />
          </div>
        </div>
      ) : null}

      {!compact && !defaultService ? (
        <div>
          <label htmlFor={serviceId} className={labelClass}>
            What do you need help with? (optional)
          </label>
          <select
            id={serviceId}
            name="service"
            defaultValue=""
            suppressHydrationWarning
            className={inputClass}
          >
            <option value="" className="text-[#1a1d3c]">
              Select a service
            </option>
            <option value="Custom ERP development" className="text-[#1a1d3c]">
              Custom ERP development
            </option>
            <option value="CRM development" className="text-[#1a1d3c]">
              CRM development
            </option>
            <option value="Inventory management" className="text-[#1a1d3c]">
              Inventory management
            </option>
            <option value="Invoicing software" className="text-[#1a1d3c]">
              Invoicing software
            </option>
            <option value="HRMS and HRIS" className="text-[#1a1d3c]">
              HRMS and HRIS
            </option>
            <option value="Project management software" className="text-[#1a1d3c]">
              Project management software
            </option>
            <option value="Web development" className="text-[#1a1d3c]">
              Web development
            </option>
            <option value="E-commerce development" className="text-[#1a1d3c]">
              E-commerce development
            </option>
            <option value="Custom software development" className="text-[#1a1d3c]">
              Custom software development
            </option>
            <option value="Brand identity" className="text-[#1a1d3c]">
              Brand identity and logo design
            </option>
          </select>
        </div>
      ) : null}

      <div>
        <label htmlFor={messageId} className={labelClass}>
          Tell us what slows your business down
        </label>
        <textarea
          id={messageId}
          name="message"
          rows={compact ? 3 : 5}
          placeholder="Current tools, team size, or the process you want to fix."
          aria-invalid={Boolean(errors.message)}
          suppressHydrationWarning
          className={textareaClass}
        />
        {errors.message ? (
          <p role="alert" className={errorTextClass}>
            {errors.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={consentId}
          className={`flex cursor-pointer items-start gap-3 text-[13px] leading-[24px] ${
            dark ? 'text-[#f8f0e2]/80' : 'text-[#4b4f70]'
          }`}
        >
          <input
            id={consentId}
            name="consent"
            type="checkbox"
            suppressHydrationWarning
            className={`mt-1 h-4 w-4 shrink-0 ${dark ? 'accent-[#f8f0e2]' : 'accent-[#1a1d3c]'}`}
          />
          <span>
            I agree that Trayh may use these details to reply to my enquiry, as explained in the{' '}
            <Link
              href="/privacy/"
              className={`font-medium underline underline-offset-4 ${
                dark ? 'text-[#f8f0e2]' : 'text-[#1a1d3c]'
              }`}
            >
              privacy notice
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <p role="alert" className={errorTextClass}>
            {errors.consent}
          </p>
        ) : null}
      </div>

      {state.status === 'error' && state.message ? (
        <p role="alert" className={errorTextClass}>
          {state.message}
        </p>
      ) : null}

      <div className="pt-2">
        <button
          type="submit"
          disabled={isPending}
          suppressHydrationWarning
          className={`${dark ? 'btn-inverse' : 'btn-primary'} group min-h-[48px] px-7 py-3 text-[15px] leading-[27px] disabled:opacity-60`}
        >
          <span>{isPending ? 'Sending...' : submitLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </form>
  );
}
