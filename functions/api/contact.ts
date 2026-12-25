import { validateContactPayload, type ContactPayload } from '../../src/lib/validation';

interface KVNamespaceLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

export interface Env {
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  EMAIL_PROVIDER?: string;
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  ALLOWED_ORIGINS?: string;
  CONTACT_DRY_RUN?: string;
  RATE_LIMIT_KV?: KVNamespaceLike;
}

interface PagesFunctionContext<E = Env> {
  request: Request;
  env: E;
}

const MAX_BODY_BYTES = 16_384;
const MIN_SUBMIT_DURATION_MS = 2_500;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_SECONDS = 15 * 60;
const DUPLICATE_LOCK_SECONDS = 120;

// Best-effort in-isolate fallback when RATE_LIMIT_KV is not bound yet.
const memoryHits = new Map<string, { count: number; resetAt: number }>();

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAllowedOrigin(request: Request, env: Env): string | null {
  const origin = request.headers.get('Origin');
  if (!origin) return null; // Non-browser or same-origin navigation without Origin header

  const requestOrigin = new URL(request.url).origin;
  if (origin === requestOrigin) return origin;

  const configured = (env.ALLOWED_ORIGINS ?? 'https://bizprosolution.com,https://www.bizprosolution.com')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  return configured.includes(origin) ? origin : null;
}

function isOriginPermitted(request: Request, env: Env): boolean {
  const origin = request.headers.get('Origin');
  if (!origin) return true;
  return getAllowedOrigin(request, env) !== null;
}

async function checkRateLimit(ip: string, env: Env): Promise<boolean> {
  const key = `rl:contact:${ip}`;

  if (env.RATE_LIMIT_KV) {
    try {
      const currentRaw = await env.RATE_LIMIT_KV.get(key);
      const count = currentRaw ? Number.parseInt(currentRaw, 10) || 0 : 0;
      if (count >= RATE_LIMIT_MAX_REQUESTS) {
        return false;
      }
      await env.RATE_LIMIT_KV.put(key, String(count + 1), {
        expirationTtl: RATE_LIMIT_WINDOW_SECONDS,
      });
      return true;
    } catch {
      // Fall through to isolate check if KV throws unexpectedly
    }
  }

  const now = Date.now();
  const entry = memoryHits.get(key);
  if (!entry || now > entry.resetAt) {
    memoryHits.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_SECONDS * 1000 });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function checkDuplicateSubmission(payload: ContactPayload, env: Env): Promise<boolean> {
  if (!env.RATE_LIMIT_KV) return false;
  const hash = await sha256Hex(
    `${payload.email}|${payload.service}|${payload.details.toLowerCase()}`
  );
  const key = `dup:contact:${hash.slice(0, 32)}`;
  try {
    const exists = await env.RATE_LIMIT_KV.get(key);
    if (exists) return true;
    await env.RATE_LIMIT_KV.put(key, '1', { expirationTtl: DUPLICATE_LOCK_SECONDS });
  } catch {
    return false;
  }
  return false;
}

async function verifyTurnstile(token: string, secretKey: string, ip: string): Promise<boolean> {
  if (!token) return false;
  try {
    const form = new URLSearchParams({
      secret: secretKey,
      response: token,
      remoteip: ip,
    });
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
    });
    if (!res.ok) return false;
    const outcome = (await res.json()) as { success?: boolean };
    return outcome.success === true;
  } catch {
    return false;
  }
}

async function sendViaResend(params: {
  apiKey: string;
  to: string;
  from: string;
  referenceId: string;
  payload: ContactPayload;
}): Promise<{ ok: boolean; error?: string }> {
  const { apiKey, to, from, referenceId, payload } = params;

  const subject = `[BizProSolution Enquiry] ${payload.service} — ${payload.companyName}`;

  const textBody = [
    `New website enquiry received (Reference: ${referenceId})`,
    '------------------------------------------------------------',
    `Full Name: ${payload.fullName}`,
    `Business Email: ${payload.email}`,
    `Company: ${payload.companyName}`,
    `Country: ${payload.country}`,
    `Phone: ${payload.phone || 'Not provided'}`,
    `Service Interested In: ${payload.service}`,
    '',
    'Project Details:',
    payload.details,
    '',
    'Consent: Confirmed via website enquiry form.',
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #202B3C; max-width: 640px; line-height: 1.6;">
      <div style="background: #142D4E; color: #FFFFFF; padding: 18px 24px; border-radius: 8px 8px 0 0;">
        <strong style="font-size: 16px;">BizProSolution — New Website Enquiry</strong>
        <div style="font-size: 12px; color: #5AC2C6; margin-top: 4px;">Reference: ${escapeHtml(referenceId)}</div>
      </div>
      <div style="border: 1px solid #DCE3EC; border-top: none; padding: 24px; border-radius: 0 0 8px 8px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; font-weight: bold; width: 170px; color: #142D4E;">Full Name:</td><td>${escapeHtml(payload.fullName)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold; color: #142D4E;">Business Email:</td><td><a href="mailto:${escapeHtml(payload.email)}">${escapeHtml(payload.email)}</a></td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold; color: #142D4E;">Company:</td><td>${escapeHtml(payload.companyName)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold; color: #142D4E;">Country:</td><td>${escapeHtml(payload.country)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold; color: #142D4E;">Phone:</td><td>${escapeHtml(payload.phone || 'Not provided')}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold; color: #142D4E;">Service:</td><td>${escapeHtml(payload.service)}</td></tr>
        </table>
        <hr style="border: none; border-top: 1px solid #DCE3EC; margin: 18px 0;" />
        <p style="font-weight: bold; color: #142D4E; margin: 0 0 8px;">Project Details:</p>
        <p style="white-space: pre-wrap; margin: 0; background: #F3F6FA; padding: 14px; border-radius: 6px;">${escapeHtml(payload.details)}</p>
        <p style="font-size: 12px; color: #526073; margin-top: 18px;">Privacy consent confirmed on bizprosolution.com contact form.</p>
      </div>
    </div>
  `;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      return { ok: false, error: `Email provider returned HTTP ${res.status}` };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Failed to reach email delivery service.' };
  }
}

export async function onRequestOptions(context: PagesFunctionContext): Promise<Response> {
  const allowedOrigin = getAllowedOrigin(context.request, context.env);
  if (!allowedOrigin) {
    return new Response(null, { status: 403 });
  }
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  });
}

export async function onRequestPost(context: PagesFunctionContext): Promise<Response> {
  const { request, env } = context;

  // 1. Origin guard
  if (!isOriginPermitted(request, env)) {
    return jsonResponse({ ok: false, error: 'Request origin is not permitted.' }, 403);
  }

  const allowedOrigin = getAllowedOrigin(request, env);
  const corsHeaders: Record<string, string> = allowedOrigin
    ? { 'Access-Control-Allow-Origin': allowedOrigin, Vary: 'Origin' }
    : {};

  // 2. Content-Type & body size guard
  const contentType = request.headers.get('Content-Type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ ok: false, error: 'Expected JSON request body.' }, 415, corsHeaders);
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Request payload is too large.' }, 413, corsHeaders);
  }

  let parsed: Record<string, unknown>;
  try {
    const candidate: unknown = JSON.parse(rawBody);
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400, corsHeaders);
    }
    parsed = candidate as Record<string, unknown>;
  } catch {
    return jsonResponse({ ok: false, error: 'Malformed JSON payload.' }, 400, corsHeaders);
  }

  // 3. Rate limit check by client IP
  const clientIp = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowedByRateLimit = await checkRateLimit(clientIp, env);
  if (!allowedByRateLimit) {
    return jsonResponse(
      {
        ok: false,
        error: 'Too many enquiries submitted recently. Please wait 15 minutes or email info@bizprosolution.com directly.',
      },
      429,
      corsHeaders
    );
  }

  // 4. Shared validation
  const validation = validateContactPayload(parsed);

  // 5. Honeypot anti-spam trap (return neutral success so bots do not adapt)
  if (validation.sanitized.website) {
    return jsonResponse(
      {
        ok: true,
        referenceId: 'BPS-RECEIVED',
        message: 'Thank you for contacting BizProSolution.',
      },
      200,
      corsHeaders
    );
  }

  // 6. Minimum human interaction time check
  if (
    typeof validation.sanitized.startedAt === 'number' &&
    Date.now() - validation.sanitized.startedAt < MIN_SUBMIT_DURATION_MS
  ) {
    return jsonResponse(
      {
        ok: false,
        error: 'Please take a moment to review your enquiry before submitting.',
      },
      400,
      corsHeaders
    );
  }

  if (!validation.valid) {
    return jsonResponse(
      {
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors: validation.errors,
      },
      400,
      corsHeaders
    );
  }

  // 7. Cloudflare Turnstile verification (when secret key is configured)
  if (env.TURNSTILE_SECRET_KEY) {
    const turnstileOk = await verifyTurnstile(
      validation.sanitized.turnstileToken ?? '',
      env.TURNSTILE_SECRET_KEY,
      clientIp
    );
    if (!turnstileOk) {
      return jsonResponse(
        {
          ok: false,
          error: 'Security verification failed. Please complete the check and try again.',
        },
        400,
        corsHeaders
      );
    }
  }

  // 8. Server-side duplicate-submission protection (when KV bound)
  const isDuplicate = await checkDuplicateSubmission(validation.sanitized, env);
  if (isDuplicate) {
    return jsonResponse(
      {
        ok: false,
        error: 'This enquiry was just received. Please wait a couple of minutes before submitting again.',
      },
      409,
      corsHeaders
    );
  }

  const referenceId = `BPS-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  // 9. Local dry-run support
  if (env.CONTACT_DRY_RUN === 'true') {
    return jsonResponse(
      {
        ok: true,
        referenceId,
        message:
          'Dry-run mode: your enquiry passed validation. Configure RESEND_API_KEY and sender settings to enable email delivery.',
      },
      200,
      corsHeaders
    );
  }

  // 10. Email notification delivery
  const provider = (env.EMAIL_PROVIDER ?? 'resend').toLowerCase();
  const toEmail = env.CONTACT_TO_EMAIL ?? 'info@bizprosolution.com';
  const fromEmail = env.CONTACT_FROM_EMAIL ?? 'no-reply@bizprosolution.com';

  if (provider !== 'resend' || !env.RESEND_API_KEY) {
    return jsonResponse(
      {
        ok: false,
        error:
          'The enquiry email service is not yet configured. Please email info@bizprosolution.com directly in the meantime.',
      },
      503,
      corsHeaders
    );
  }

  const delivery = await sendViaResend({
    apiKey: env.RESEND_API_KEY,
    to: toEmail,
    from: fromEmail,
    referenceId,
    payload: validation.sanitized,
  });

  if (!delivery.ok) {
    return jsonResponse(
      {
        ok: false,
        error:
          'We were unable to deliver your enquiry notification right now. Please try again later or email info@bizprosolution.com directly.',
      },
      502,
      corsHeaders
    );
  }

  return jsonResponse(
    {
      ok: true,
      referenceId,
      message:
        'Thank you for contacting BizProSolution. Your enquiry has been received, and our team will follow up via email.',
    },
    200,
    corsHeaders
  );
}
