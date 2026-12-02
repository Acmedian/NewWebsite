/* Candidate CV submission handler.

   Field names below match the inputs in src/pages/staffing/submit-cv.astro
   exactly, including capitals and spaces. If a field is renamed there,
   rename it here. Getting this wrong silently drops answers.

   What happens to a submission, in order:
     1. one sign-in to Supabase as the website's own RecruitAI user
     2. the CV file is stored in Supabase Storage, bucket `cvs`
     3. the whole submission is written to D1 (cv_submissions)
     4. the CV is forwarded to RecruitAI so the candidate joins the pipeline

   Only step 3 is required. If storage or the forward fails, the row is still
   written with recruitai_status recording what went wrong, and the candidate
   is told to email the CV rather than being asked to fill the form again.
   Nothing a candidate typed is ever thrown away because a service was down.

   Read submissions with:
     npx wrangler d1 execute acmedian-forms --remote \
       --command "SELECT id, created_at, name, email, skill, recruitai_status FROM cv_submissions ORDER BY created_at DESC LIMIT 50"

   Fetch a stored CV (cv_key already includes the bucket):
     curl -H "apikey: <anon key>" -H "authorization: Bearer <token>" \
       "https://<project>.supabase.co/storage/v1/object/<cv_key>" -o cv.pdf

   Turnstile verification runs only when TURNSTILE_SECRET is set.
   Storage and forwarding run only when RECRUITAI_EMAIL and RECRUITAI_PASSWORD
   are set. Both are Worker secrets. */

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

const vars = env as Record<string, string | undefined>;

/* RecruitAI runs FastAPI behind nginx. The upload route wants one multipart
   part named exactly "file", authorised by a Supabase password-grant token.
   It answers 201 for a new candidate and 200 {"status":"duplicate"} for one
   already in the org. Both mean the CV arrived. */
const SUPABASE_URL = vars.SUPABASE_URL ?? 'https://yflcxozfetyzorzkusxl.supabase.co';
const SUPABASE_ANON_KEY =
  vars.SUPABASE_ANON_KEY ?? 'sb_publishable_BVtT7B-1pX5no8j1hxsN_g_XmscuiFt';
const RECRUITAI_UPLOAD_URL =
  vars.RECRUITAI_UPLOAD_URL ?? 'https://recruitai.acmedian.com/api/resumes/upload';
const STORAGE_BUCKET = vars.SUPABASE_BUCKET ?? 'cvs';

const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED = ['.pdf', '.doc', '.docx'];

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });

/** Trim, collapse whitespace and cap length, so one bad field can't fill the table. */
const clean = (v: FormDataEntryValue | null, max = 500) =>
  typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '';

/** A filename safe to put in an object path and to hand back to a browser later. */
const safeName = (name: string) =>
  name
    .normalize('NFKD')
    .replace(/[^\w.\- ]+/g, '')
    .replace(/\s+/g, '_')
    .slice(-120) || 'cv';

async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  const secret = vars.TURNSTILE_SECRET;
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

/* One sign-in serves both the storage write and the RecruitAI forward.
   A fresh token each submission, so nothing here expires. */
async function signIn(): Promise<{ token: string; error: string }> {
  const email = vars.RECRUITAI_EMAIL;
  const password = vars.RECRUITAI_PASSWORD;
  if (!email || !password) return { token: '', error: 'skipped' };

  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: SUPABASE_ANON_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ email, password }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return { token: '', error: `auth_${res.status}` };
    const session = (await res.json()) as { access_token?: string };
    const token = session.access_token ?? '';
    return token ? { token, error: '' } : { token: '', error: 'auth_no_token' };
  } catch {
    return { token: '', error: 'auth_unreachable' };
  }
}

/** Returns the stored object path including the bucket, or '' if it failed. */
async function storeCv(token: string, file: File, path: string): Promise<string> {
  try {
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${path}`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        authorization: `Bearer ${token}`,
        'content-type': file.type || 'application/octet-stream',
        'cache-control': '3600',
        'x-upsert': 'false',
      },
      body: file.stream(),
      signal: AbortSignal.timeout(25_000),
    });
    return res.ok ? path : '';
  } catch {
    return '';
  }
}

type Forward = { status: string; candidateId: string };

async function forwardToRecruitAI(token: string, file: File): Promise<Forward> {
  try {
    const body = new FormData();
    body.append('file', file, file.name || 'cv.pdf');

    const res = await fetch(RECRUITAI_UPLOAD_URL, {
      method: 'POST',
      headers: { authorization: `Bearer ${token}` },
      body,
      signal: AbortSignal.timeout(25_000),
    });

    let out: Record<string, unknown> = {};
    try { out = (await res.json()) as Record<string, unknown>; } catch { /* not JSON */ }

    const id = String(out.id ?? (out.candidate as Record<string, unknown> | undefined)?.id ?? '');

    if (res.status === 201) return { status: 'created', candidateId: id };
    if (res.status === 200) return { status: String(out.status ?? 'ok'), candidateId: id };
    return { status: `http_${res.status}`, candidateId: '' };
  } catch {
    return { status: 'upload_unreachable', candidateId: '' };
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
    name: clean(form.get('Name'), 160),
    email: clean(form.get('Email'), 200),
    phone: clean(form.get('Phone'), 40),
    location: clean(form.get('Location'), 160),
    skill: clean(form.get('Skill'), 80),
    experience: clean(form.get('Experience'), 40),
    tools: clean(form.get('Tools'), 500),
    notice: clean(form.get('Notice'), 40),
    openness: clean(form.get('Openness'), 40),
    current_ctc: clean(form.get('Current CTC'), 60),
    expected_ctc: clean(form.get('Expected CTC'), 60),
    notes: clean(form.get('Notes'), 2000),
    consent: form.get('Consent') ? 1 : 0,
  };

  if (!row.name || !row.email || !row.phone) {
    return json(400, { ok: false, error: 'Name, email and phone are required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(row.email)) {
    return json(400, { ok: false, error: 'That email address does not look right.' });
  }
  if (!row.consent) {
    return json(400, { ok: false, error: 'Please tick the consent box so we may keep your details.' });
  }

  const file = form.get('CV');
  if (!(file instanceof File) || file.size === 0) {
    return json(400, { ok: false, error: 'Please attach your CV.' });
  }
  if (file.size > MAX_BYTES) {
    return json(400, { ok: false, error: 'Keep the file under 8 MB.' });
  }
  const lower = file.name.toLowerCase();
  if (!ALLOWED.some((ext) => lower.endsWith(ext))) {
    return json(400, { ok: false, error: 'Send a PDF or Word document.' });
  }

  const db = (env as Record<string, unknown>).DB as D1Database | undefined;
  if (!db) {
    return json(503, {
      ok: false,
      error: 'The form is temporarily unavailable. Please email us instead.',
    });
  }

  const now = new Date();
  const path = `${STORAGE_BUCKET}/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, '0')}/${crypto.randomUUID()}-${safeName(file.name)}`;

  const auth = await signIn();
  let cvKey = '';
  let forward: Forward = { status: auth.error || 'pending', candidateId: '' };

  if (auth.token) {
    /* Store before forwarding: RecruitAI keeps its own copy of the resume,
       but ours is the one we control. */
    cvKey = await storeCv(auth.token, file, path);
    forward = await forwardToRecruitAI(auth.token, file);
    if (!cvKey && forward.status === 'created') forward.status = 'created_no_file';
    if (!cvKey && forward.status === 'duplicate') forward.status = 'duplicate_no_file';
  }

  try {
    await db
      .prepare(
        `INSERT INTO cv_submissions
           (name, email, phone, location, skill, experience, tools, notice, openness,
            current_ctc, expected_ctc, notes, consent, cv_key, cv_filename, cv_bytes,
            recruitai_status, recruitai_candidate_id, ip, user_agent, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        row.name,
        row.email,
        row.phone,
        row.location,
        row.skill,
        row.experience,
        row.tools,
        row.notice,
        row.openness,
        row.current_ctc,
        row.expected_ctc,
        row.notes,
        row.consent,
        cvKey,
        safeName(file.name),
        file.size,
        forward.status,
        forward.candidateId,
        clientAddress ?? '',
        (request.headers.get('user-agent') ?? '').slice(0, 300),
        now.toISOString()
      )
      .run();
  } catch {
    return json(500, {
      ok: false,
      error: 'We could not save that. Please email us and we will register you manually.',
    });
  }

  /* Their answers are filed either way. Only the file itself might be missing,
     and if it is, say so plainly rather than claiming everything went through. */
  if (!cvKey) {
    return json(200, {
      ok: true,
      message:
        'Your details are with us, but the file upload did not complete. Please email your CV and we will attach it to this application.',
    });
  }

  return json(200, {
    ok: true,
    message: 'Received. We read every CV, and we will call you if there is a fit.',
  });
};
