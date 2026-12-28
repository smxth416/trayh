export interface EnquiryInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
  consent: boolean;
  website?: string; // honeypot field
}

export type EnquiryFieldErrors = Partial<
  Record<'name' | 'email' | 'phone' | 'message' | 'consent', string>
>;

export interface EnquiryValidationResult {
  valid: boolean;
  spam: boolean;
  errors: EnquiryFieldErrors;
  sanitized: {
    name: string;
    email: string;
    phone: string;
    company: string;
    service: string;
    message: string;
    consent: boolean;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d\s\-()]{7,20}$/;

export function validateEnquiry(input: EnquiryInput): EnquiryValidationResult {
  const honeypot = (input.website ?? '').trim();
  const name = (input.name ?? '').trim();
  const email = (input.email ?? '').trim().toLowerCase();
  const phone = (input.phone ?? '').trim();
  const company = (input.company ?? '').trim();
  const service = (input.service ?? '').trim();
  const message = (input.message ?? '').trim();
  const consent = Boolean(input.consent);

  const sanitized = { name, email, phone, company, service, message, consent };

  if (honeypot.length > 0) {
    return {
      valid: false,
      spam: true,
      errors: {},
      sanitized,
    };
  }

  const errors: EnquiryFieldErrors = {};

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > 120) {
    errors.name = 'Name must be 120 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your work email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (phone.length > 0 && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Please enter a valid phone number, or leave it blank.';
  }

  if (message.length < 10) {
    errors.message = 'Please add a short note about your project (at least 10 characters).';
  } else if (message.length > 3000) {
    errors.message = 'Message must be 3,000 characters or fewer.';
  }

  if (!consent) {
    errors.consent = 'Please confirm we may use these details to reply to your enquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    spam: false,
    errors,
    sanitized,
  };
}

export type CookieConsentValue = 'accepted' | 'essential' | null;

export function parseCookieConsent(raw: string | null | undefined): CookieConsentValue {
  if (raw === 'accepted' || raw === 'essential') {
    return raw;
  }
  return null;
}

export function wordCount(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}
