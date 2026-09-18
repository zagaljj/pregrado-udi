/**
 * POST /api/contact — Vercel Node serverless function.
 * Sends admission-lead form submissions to the admissions inbox via the
 * Resend HTTP API (no `resend` npm dependency — raw `fetch` per design).
 *
 * Required env vars (set in Vercel Project Settings → Environment Variables,
 * SERVER-SIDE only — never prefix with `VITE_` or they leak into the client bundle):
 *   RESEND_API_KEY     — Resend API key (secret)
 *   CONTACT_TO_EMAIL    — admissions inbox address that receives leads
 *   CONTACT_FROM_EMAIL  — sender address Resend sends "from"
 *
 * CONTACT_FROM_EMAIL / sending domain note:
 *   Until DNS for a verified sending domain (e.g. udi.edu.bo) is configured
 *   in Resend, set CONTACT_FROM_EMAIL to Resend's sandbox sender
 *   (`onboarding@resend.dev`) or an address on any domain already verified
 *   in the Resend dashboard. Once the org's domain is verified in Resend and
 *   its DNS records are published, just update the CONTACT_FROM_EMAIL env
 *   var in Vercel to an address on that domain — no code change required.
 *
 * Response contract:
 *   200 { ok: true }
 *   400 { ok: false, error: 'validation' | 'spam' }
 *   429 { ok: false, error: 'rate_limit' }
 *   502 { ok: false, error: 'delivery' }
 */

// Best-effort, per-lambda-instance in-memory rate limit (resets on cold start).
// 5 submissions per 10 minutes per IP.
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const rateLimitStore = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return String(forwarded).split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function validateFields(body) {
  const required = ['name', 'phone', 'grade', 'school', 'career'];
  for (const field of required) {
    if (typeof body[field] !== 'string' || body[field].trim().length === 0) {
      return false;
    }
  }
  return true;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return res.status(429).json({ ok: false, error: 'rate_limit' });
  }

  const body = req.body || {};

  // Honeypot: `company` field must stay empty. Bots that fill every input reveal themselves here.
  if (typeof body.company === 'string' && body.company.trim().length > 0) {
    return res.status(400).json({ ok: false, error: 'spam' });
  }

  if (!validateFields(body)) {
    return res.status(400).json({ ok: false, error: 'validation' });
  }

  const { name, phone, parentPhone, grade, school, career } = body;

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

  if (!apiKey || !toEmail) {
    console.error('Missing RESEND_API_KEY or CONTACT_TO_EMAIL env vars');
    return res.status(502).json({ ok: false, error: 'delivery' });
  }

  const html = `
    <h2>Nueva solicitud de inscripción</h2>
    <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
    <p><strong>Celular:</strong> ${escapeHtml(phone)}</p>
    <p><strong>Celular Padre/Tutor:</strong> ${escapeHtml(parentPhone || '-')}</p>
    <p><strong>Curso:</strong> ${escapeHtml(grade)}</p>
    <p><strong>Colegio:</strong> ${escapeHtml(school)}</p>
    <p><strong>Carrera de interés:</strong> ${escapeHtml(career)}</p>
  `;

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `Nueva solicitud de inscripción — ${name}`,
        html,
      }),
    });

    if (!resendResponse.ok) {
      const errorBody = await resendResponse.text();
      console.error('Resend delivery failed:', resendResponse.status, errorBody);
      return res.status(502).json({ ok: false, error: 'delivery' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Resend request threw:', err);
    return res.status(502).json({ ok: false, error: 'delivery' });
  }
}
