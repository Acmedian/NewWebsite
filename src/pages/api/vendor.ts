/* Vendor empanelment form handler.

   Stores submissions in D1. No email is sent — check them with:
     npx wrangler d1 execute acmedian-forms --remote \
       --command "SELECT * FROM vendor_submissions ORDER BY created_at DESC LIMIT 50"

   Turnstile verification runs only when TURNSTILE_SECRET is set, so the form
   works before the keys exist and tightens once they do. */

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });

/** Trim, collapse whitespace and cap length, so one bad field can't fill the table. */
const clean = (v: FormDataEntryValue | null, max = 500) =>
  typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '';

async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  const secret = (env as Record<string, string | undefined>).TURNSTILE_SECRET;
  if (!secret) return true; // not configured yet

  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    const out = (await res.json()) as { success?: boolean };
    return out.success === true;
  } catch {
    return false; // fail closed: a verification outage should not open the door
  }
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(400, { ok: false, error: 'Could not read the submitted form.' });
  }

  /* Honeypot: a field hidden from people and irresistible to bots.
     Answer as if it worked — telling a bot it failed only teaches it. */
  if (clean(form.get('website'))) return json(200, { ok: true });

  const token = clean(form.get('cf-turnstile-response'), 2048);
  if (!(await verifyTurnstile(token, clientAddress ?? null))) {
    return json(400, { ok: false, error: 'Verification failed. Please try again.' });
  }

  const row = {
    company: clean(form.get('company'), 200),
    contact: clean(form.get('contact'), 120),
    email: clean(form.get('email'), 200),
    phone: clean(form.get('phone'), 40),
    website: clean(form.get('site'), 200),
    city: clean(form.get('city'), 120),
    team_size: clean(form.get('team'), 60),
    specialisms: clean(form.get('specialisms'), 600),
    clients: clean(form.get('clients'), 600),
    notes: clean(form.get('notes'), 2000),
  };

  if (!row.company || !row.email) {
    return json(400, { ok: false, error: 'Company name and email are required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(row.email)) {
    return json(400, { ok: false, error: 'That email address does not look right.' });
  }

  const db = (env as Record<string, unknown>).DB as D1Database | undefined;
  if (!db) {
    return json(503, {
      ok: false,
      error: 'The form is temporarily unavailable. Please email us instead.',
    });
  }

  try {
    await db
      .prepare(
        `INSERT INTO vendor_submissions
           (company, contact, email, phone, website, city, team_size,
            specialisms, clients, notes, ip, user_agent, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        row.company,
        row.contact,
        row.email,
        row.phone,
        row.website,
        row.city,
        row.team_size,
        row.specialisms,
        row.clients,
        row.notes,
        clientAddress ?? '',
        (request.headers.get('user-agent') ?? '').slice(0, 300),
        new Date().toISOString()
      )
      .run();
  } catch {
    return json(500, {
      ok: false,
      error: 'We could not save that. Please email us and we will register you manually.',
    });
  }

  return json(200, {
    ok: true,
    message: 'Registered. We will send the vendor agreement within one working day.',
  });
};
