/* Vendor empanelment form handler.

   Field names below match the inputs in src/pages/staffing/vendor-empanelment.astro
   exactly, including capitals and spaces. If a field is renamed there, rename it here.

   Submissions are stored in D1. No email is sent. Read them with:
     npx wrangler d1 execute acmedian-forms --remote \
       --command "SELECT * FROM vendor_submissions ORDER BY created_at DESC LIMIT 50"

   Turnstile verification runs only when TURNSTILE_SECRET is set. */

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

  /* Honeypot: hidden from people, irresistible to bots.
     Answer as if it worked — telling a bot it failed only teaches it. */
  if (clean(form.get('website'))) return json(200, { ok: true });

  const token = clean(form.get('cf-turnstile-response'), 2048);
  if (!(await verifyTurnstile(token, clientAddress ?? null))) {
    return json(400, { ok: false, error: 'Verification failed. Please try again.' });
  }

  const row = {
    company: clean(form.get('Company'), 200),
    website: clean(form.get('Website'), 200),
    gstin: clean(form.get('GSTIN'), 30),
    pan: clean(form.get('PAN'), 20),
    established: clean(form.get('Established'), 10),
    cities: clean(form.get('Cities'), 300),
    recruiters: clean(form.get('Recruiters'), 60),
    turnaround: clean(form.get('Turnaround'), 60),
    tech_areas: clean(form.get('Tech areas'), 600),
    current_clients: clean(form.get('Current clients'), 1000),
    contact_name: clean(form.get('Contact name'), 120),
    designation: clean(form.get('Designation'), 120),
    email: clean(form.get('Email'), 200),
    phone: clean(form.get('Phone'), 40),
    terms_read: form.get('Terms read') ? 1 : 0,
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
           (company, website, gstin, pan, established, cities, recruiters, turnaround,
            tech_areas, current_clients, contact_name, designation, email, phone,
            terms_read, ip, user_agent, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        row.company,
        row.website,
        row.gstin,
        row.pan,
        row.established,
        row.cities,
        row.recruiters,
        row.turnaround,
        row.tech_areas,
        row.current_clients,
        row.contact_name,
        row.designation,
        row.email,
        row.phone,
        row.terms_read,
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
