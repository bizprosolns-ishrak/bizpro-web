import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import {
  ALLOWED_SERVICES,
  validateContactPayload,
  type FieldErrors,
} from '@/lib/validation';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';

interface ContactFormProps {
  turnstileSiteKey?: string;
}

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: Record<string, unknown>) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const DUPLICATE_GUARD_KEY = 'bps_last_enquiry_hash';
const DUPLICATE_WINDOW_MS = 60_000;

function simpleFingerprint(values: Record<string, unknown>): string {
  return JSON.stringify(values).toLowerCase();
}

export default function ContactForm({ turnstileSiteKey = '' }: ContactFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [details, setDetails] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // Honeypot

  const [startedAt] = useState<number>(() => Date.now());
  const [turnstileToken, setTurnstileToken] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    try {
      const requested = new URLSearchParams(window.location.search).get('service');
      if (requested && (ALLOWED_SERVICES as readonly string[]).includes(requested)) {
        setService(requested);
      }
    } catch {
      // Ignore invalid query strings
    }
  }, []);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileRef.current) return;

    const mountWidget = () => {
      if (!window.turnstile || !turnstileRef.current || widgetIdRef.current) return;
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: turnstileSiteKey,
        theme: 'light',
        callback: (token: string) => setTurnstileToken(token),
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken(''),
      });
    };

    if (window.turnstile) {
      mountWidget();
      return;
    }

    const scriptId = 'cf-turnstile-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
    script.addEventListener('load', mountWidget);
    return () => {
      script?.removeEventListener('load', mountWidget);
    };
  }, [turnstileSiteKey]);

  const clearFieldError = (field: keyof FieldErrors) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') return;

    setServerMessage('');

    const payload = {
      fullName,
      email,
      companyName,
      country,
      phone,
      service,
      details,
      consent,
      website,
      startedAt,
      turnstileToken,
    };

    const validation = validateContactPayload(payload);
    if (!validation.valid) {
      setErrors(validation.errors);
      setStatus('error');
      setServerMessage('Please review the highlighted fields and try again.');
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      setStatus('error');
      setServerMessage('Please complete the security verification check before submitting.');
      return;
    }

    // Duplicate-submission protection within a short window
    try {
      const fingerprint = simpleFingerprint({
        email: validation.sanitized.email,
        service: validation.sanitized.service,
        details: validation.sanitized.details,
      });
      const cached = sessionStorage.getItem(DUPLICATE_GUARD_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as { hash: string; ts: number };
        if (parsed.hash === fingerprint && Date.now() - parsed.ts < DUPLICATE_WINDOW_MS) {
          setStatus('error');
          setServerMessage(
            'This enquiry appears to have been submitted just moments ago. Please wait a minute before sending again.'
          );
          return;
        }
      }
    } catch {
      // sessionStorage may be unavailable; continue safely
    }

    setErrors({});
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.sanitized),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        referenceId?: string;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setStatus('error');
        setServerMessage(
          data?.error ??
            'We could not submit your enquiry right now. Please try again shortly or email info@bizprosolution.com directly.'
        );
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current);
          setTurnstileToken('');
        }
        return;
      }

      try {
        sessionStorage.setItem(
          DUPLICATE_GUARD_KEY,
          JSON.stringify({
            hash: simpleFingerprint({
              email: validation.sanitized.email,
              service: validation.sanitized.service,
              details: validation.sanitized.details,
            }),
            ts: Date.now(),
          })
        );
      } catch {
        // Ignore storage errors
      }

      setReferenceId(data.referenceId ?? '');
      setServerMessage(
        data.message ??
          'Thank you for contacting BizProSolution. Your enquiry has been received, and our team will follow up via email.'
      );
      setStatus('success');

      // Reset inputs
      setFullName('');
      setEmail('');
      setCompanyName('');
      setCountry('');
      setPhone('');
      setService('');
      setDetails('');
      setConsent(false);
      setTurnstileToken('');
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
      }
    } catch {
      setStatus('error');
      setServerMessage(
        'A network error prevented submission. Please check your connection or email info@bizprosolution.com directly.'
      );
    }
  }

  const inputBaseClass = (hasError: boolean) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-[0.9375rem] text-ink placeholder:text-muted/70 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-error focus:border-error focus:ring-error/20'
        : 'border-border focus:border-teal focus:ring-teal/20'
    }`;

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-success/30 bg-success-tint p-7 sm:p-9"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 size={24} className="mt-0.5 shrink-0 text-success" aria-hidden="true" />
          <div>
            <h3 className="font-display text-[1.25rem] font-bold text-navy">
              Enquiry Submitted Successfully
            </h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink">
              {serverMessage}
            </p>
            {referenceId && (
              <p className="mt-3 text-[0.8125rem] text-muted">
                Reference ID:{' '}
                <code className="rounded bg-white px-2 py-0.5 font-mono text-navy border border-border">
                  {referenceId}
                </code>
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                setStatus('idle');
                setServerMessage('');
                setReferenceId('');
              }}
              className="mt-6 btn-outline"
            >
              Send another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Business enquiry form">
      {/* Honeypot anti-spam trap */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field blank</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {status === 'error' && serverMessage && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-3 rounded-lg border border-error/30 bg-error-tint p-4 text-[0.9rem] text-error"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-[0.875rem] font-semibold text-navy">
            Full Name <span className="text-error" aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError('fullName');
            }}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={inputBaseClass(Boolean(errors.fullName))}
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-[0.8125rem] text-error">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-[0.875rem] font-semibold text-navy">
            Business Email <span className="text-error" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError('email');
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={inputBaseClass(Boolean(errors.email))}
            placeholder="name@company.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-[0.8125rem] text-error">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="companyName" className="mb-1.5 block text-[0.875rem] font-semibold text-navy">
            Company Name <span className="text-error" aria-hidden="true">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            required
            value={companyName}
            onChange={(e) => {
              setCompanyName(e.target.value);
              clearFieldError('companyName');
            }}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? 'companyName-error' : undefined}
            className={inputBaseClass(Boolean(errors.companyName))}
            placeholder="Your organization"
          />
          {errors.companyName && (
            <p id="companyName-error" className="mt-1.5 text-[0.8125rem] text-error">
              {errors.companyName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="country" className="mb-1.5 block text-[0.875rem] font-semibold text-navy">
            Country <span className="text-error" aria-hidden="true">*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            autoComplete="country-name"
            required
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              clearFieldError('country');
            }}
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? 'country-error' : undefined}
            className={inputBaseClass(Boolean(errors.country))}
            placeholder="e.g., Bangladesh, United Kingdom"
          />
          {errors.country && (
            <p id="country-error" className="mt-1.5 text-[0.8125rem] text-error">
              {errors.country}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-[0.875rem] font-semibold text-navy">
            Phone Number <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError('phone');
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={inputBaseClass(Boolean(errors.phone))}
            placeholder="+880 / international format"
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-[0.8125rem] text-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="service" className="mb-1.5 block text-[0.875rem] font-semibold text-navy">
            Service Interested In <span className="text-error" aria-hidden="true">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={service}
            onChange={(e) => {
              setService(e.target.value);
              clearFieldError('service');
            }}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'service-error' : undefined}
            className={inputBaseClass(Boolean(errors.service))}
          >
            <option value="">Select a service...</option>
            {ALLOWED_SERVICES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="service-error" className="mt-1.5 text-[0.8125rem] text-error">
              {errors.service}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="details" className="mb-1.5 block text-[0.875rem] font-semibold text-navy">
          Project Details <span className="text-error" aria-hidden="true">*</span>
        </label>
        <textarea
          id="details"
          name="details"
          rows={5}
          required
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
            clearFieldError('details');
          }}
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? 'details-error' : 'details-help'}
          className={inputBaseClass(Boolean(errors.details))}
          placeholder="Briefly describe your current business workflow, operational challenges, or ERP/CRM goals."
        />
        <p id="details-help" className="mt-1.5 text-[0.75rem] text-muted">
          Please avoid submitting passwords, confidential financial records, or sensitive personal data.
        </p>
        {errors.details && (
          <p id="details-error" className="mt-1 text-[0.8125rem] text-error">
            {errors.details}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              clearFieldError('consent');
            }}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-1 h-4 w-4 shrink-0 rounded border-border accent-teal"
          />
          <span className="text-[0.85rem] leading-relaxed text-muted">
            I agree that BizProSolution may review and respond to this enquiry in accordance with the{' '}
            <a href="/privacy" className="font-medium text-teal-dark underline underline-offset-2 hover:text-navy">
              Privacy Policy
            </a>
            . <span className="text-error" aria-hidden="true">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-1.5 text-[0.8125rem] text-error">
            {errors.consent}
          </p>
        )}
      </div>

      {turnstileSiteKey && (
        <div className="pt-1">
          <div ref={turnstileRef} />
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 size={17} className="animate-spin" aria-hidden="true" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send size={16} aria-hidden="true" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
