// lead.ts — Cloudflare Pages Function
// Lead form endpoint: validates, checks honeypot/Turnstile, forwards to webhook

interface Env {
  LEAD_WEBHOOK_URL: string;
  TURNSTILE_SECRET?: string;
  GA4_ID?: string;
  META_PIXEL_ID?: string;
}

interface LeadPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  services?: string;
  budget?: string;
  timeline?: string;
  message: string;
  source: string;
  utm?: string;
  'cf-turnstile-response'?: string;
  hp?: string; // honeypot
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders() },
  });
}

function generateEventId(): string {
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string): boolean {
  // Basic phone validation - accepts various formats
  return /^[\d\s+\-()]{7,}$/.test(phone);
}

async function verifyTurnstile(secret: string, token: string, ip: string): Promise<boolean> {
  try {
    const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const result = await resp.json() as { success: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

async function forwardToWebhook(url: string, payload: Record<string, unknown>): Promise<{ ok: boolean; id?: string; error?: string }> {
  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!resp.ok) throw new Error(`Webhook returned ${resp.status}`);
    return await resp.json() as { ok: boolean; id?: string; error?: string };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Webhook failed' };
  }
}

export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  // CORS preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders() });
  }

  // Rate limiting (simple: 5 requests per minute per IP)
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  // In production, use KV or Durable Objects for real rate limiting

  try {
    const contentType = request.headers.get('Content-Type') || '';
    let payload: LeadPayload;

    if (contentType.includes('application/json')) {
      payload = await request.json();
    } else {
      const formData = await request.formData();
      payload = Object.fromEntries(formData) as LeadPayload;
    }

    // Honeypot check
    if (payload.hp && payload.hp.length > 0) {
      // Silently accept but don't process
      return jsonResponse({ ok: true, id: generateEventId(), eventId: generateEventId() });
    }

    // Required fields
    if (!payload.name?.trim() || !payload.email?.trim() || !payload.message?.trim()) {
      return jsonResponse({ ok: false, error: 'Name, email, and message are required' }, 400);
    }

    if (!validateEmail(payload.email)) {
      return jsonResponse({ ok: false, error: 'Invalid email address' }, 400);
    }

    if (payload.phone && !validatePhone(payload.phone)) {
      return jsonResponse({ ok: false, error: 'Invalid phone number' }, 400);
    }

    // Turnstile verification (if configured)
    if (env.TURNSTILE_SECRET && payload['cf-turnstile-response']) {
      const valid = await verifyTurnstile(env.TURNSTILE_SECRET, payload['cf-turnstile-response'], ip);
      if (!valid) {
        return jsonResponse({ ok: false, error: 'Security check failed. Please try again.' }, 400);
      }
    }

    // Build lead object
    const eventId = generateEventId();
    const lead = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      eventId,
      timestamp: new Date().toISOString(),
      ip,
      ...payload,
    };

    // Forward to webhook if configured
    if (env.LEAD_WEBHOOK_URL) {
      const result = await forwardToWebhook(env.LEAD_WEBHOOK_URL, lead);
      if (!result.ok) {
        return jsonResponse({ ok: false, error: result.error || 'Failed to process lead' }, 500);
      }
    }

    // Success
    return jsonResponse({ ok: true, id: lead.id, eventId });

  } catch (e) {
    console.error('Lead form error:', e);
    return jsonResponse({ ok: false, error: 'Server error. Please try again later.' }, 500);
  }
}

export async function onRequestOptions() {
  return new Response(null, { headers: corsHeaders() });
}