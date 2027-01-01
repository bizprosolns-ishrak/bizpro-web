export const ALLOWED_SERVICES = [
  'Business Consultancy',
  'ERP Solutions',
  'CRM Solutions',
  'Business Automation',
  'Custom Software Solutions',
  'Google Ad Manager Setup',
  'Custom Ad Manager Templates',
  'General Business Enquiry',
] as const;

export type InquiryService = (typeof ALLOWED_SERVICES)[number];

export interface ContactPayload {
  fullName: string;
  email: string;
  companyName: string;
  country: string;
  phone?: string;
  service: string;
  details: string;
  consent: boolean;
  /** Honeypot anti-spam field — must remain empty */
  website?: string;
  /** Epoch ms recorded when form rendered */
  startedAt?: number;
  /** Optional Cloudflare Turnstile verification token */
  turnstileToken?: string;
}

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

export interface ValidationResult {
  valid: boolean;
  errors: FieldErrors;
  sanitized: ContactPayload;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d\s().-]{6,25}$/;

export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function cleanMultilineText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLength);
}

export function validateContactPayload(raw: Partial<Record<keyof ContactPayload, unknown>>): ValidationResult {
  const sanitized: ContactPayload = {
    fullName: cleanText(raw.fullName, 120),
    email: cleanText(raw.email, 180).toLowerCase(),
    companyName: cleanText(raw.companyName, 150),
    country: cleanText(raw.country, 100),
    phone: cleanText(raw.phone, 30),
    service: cleanText(raw.service, 80),
    details: cleanMultilineText(raw.details, 3000),
    consent: raw.consent === true,
    website: cleanText(raw.website, 200),
    startedAt: typeof raw.startedAt === 'number' && Number.isFinite(raw.startedAt) ? raw.startedAt : undefined,
    turnstileToken: cleanText(raw.turnstileToken, 2048),
  };

  const errors: FieldErrors = {};

  if (sanitized.fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(sanitized.email)) {
    errors.email = 'Please enter a valid business email address.';
  }

  if (sanitized.companyName.length < 2) {
    errors.companyName = 'Please enter your company or organization name.';
  }

  if (sanitized.country.length < 2) {
    errors.country = 'Please enter your country.';
  }

  if (sanitized.phone && !PHONE_PATTERN.test(sanitized.phone)) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }

  if (!ALLOWED_SERVICES.includes(sanitized.service as InquiryService)) {
    errors.service = 'Please select a service you are interested in.';
  }

  if (sanitized.details.length < 20) {
    errors.details = 'Please share a brief overview of your requirements (at least 20 characters).';
  }

  if (!sanitized.consent) {
    errors.consent = 'Please confirm that BizProSolution may respond to your enquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}
