/* Build-time reader for the Keystatic content files in src/content.

   Content is loaded with Vite globs rather than the filesystem, so it is
   bundled at build time and needs no disk access at runtime. Keystatic's
   admin UI writes those same files; this module reads them.

   The exported shapes match what the old hand-written data modules
   exported, so page templates did not have to change. */

import { load as yamlLoad } from 'js-yaml';
import Markdoc from '@markdoc/markdoc';
import settingsFile from '../content/settings/index.json';

/* ---------- helpers ---------- */

/** Markdoc source -> HTML string. */
const toHtml = (src) =>
  src && src.trim() ? Markdoc.renderers.html(Markdoc.transform(Markdoc.parse(src))) : '';

/** Split a .mdoc file into its frontmatter object and its body. */
function parseMdoc(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!m) return { data: {}, body: raw };
  return { data: yamlLoad(m[1]) ?? {}, body: m[2] ?? '' };
}

/** YAML gives a Date for an unquoted date and a string for a quoted one.
    Normalise both to YYYY-MM-DD. */
const isoDate = (v) => {
  if (!v) return '';
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v).slice(0, 10);
};

/** Today, fixed at build time (see astro.config.mjs). ISO dates compare
    correctly as strings, so no Date objects are needed. */
const TODAY = import.meta.env.BUILD_DATE ?? '1970-01-01';

/** Folder name of a content entry: .../content/packages/<slug>/index.json */
const slugOf = (path) => path.split('/').slice(-2)[0];

/* ---------- site settings ---------- */

export const settings = {
  upworkProfile: settingsFile.upworkProfile ?? '',
  turnstileKey: settingsFile.turnstileKey ?? '',
  announcement: settingsFile.announcement ?? { show: false, text: '', href: '' },
};

/** Form endpoints. Empty string means "not wired" — the form falls back to mailto. */
export const endpoints = {
  cv: settingsFile.cvEndpoint ?? '',
  vendor: settingsFile.vendorEndpoint ?? '',
};

/* ---------- fixed-scope packages ---------- */

const packageFiles = import.meta.glob('../content/packages/*/index.json', { eager: true });

export const catalog = Object.entries(packageFiles)
  .map(([path, mod]) => {
    const e = mod.default ?? mod;
    return {
      slug: slugOf(path),
      title: e.title,
      service: e.service,
      blurb: e.blurb,
      includes: e.includes ?? [],
      turnaround: e.turnaround ?? '',
      url: e.url ?? '',
      order: e.order ?? 10,
    };
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

export const upwork = { profile: settings.upworkProfile };

export const catalogFor = (serviceSlug) => catalog.filter((c) => c.service === serviceSlug);

/* ---------- open positions ---------- */

const jobFiles = import.meta.glob('../content/jobs/*/*.mdoc', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export const jobs = Object.entries(jobFiles)
  .map(([path, raw]) => {
    const { data, body } = parseMdoc(raw);
    return {
      slug: slugOf(path),
      title: data.title,
      team: data.team ?? '',
      location: data.location ?? '',
      type: data.type ?? 'FULL_TIME',
      remote: data.onsite ?? 'On site',
      experience: data.experience ?? '',
      summary: data.summary ?? '',
      responsibilities: data.responsibilities ?? [],
      requirements: data.requirements ?? [],
      posted: isoDate(data.posted),
      valid: isoDate(data.validThrough),
      extraHtml: toHtml(body),
    };
  })
  .sort((a, b) => b.posted.localeCompare(a.posted));

/** Roles still open. A role past its closing date drops off the site and out of Google Jobs. */
export const liveJobs = () => jobs.filter((j) => !j.valid || j.valid >= TODAY);

/* ---------- blog ---------- */

const postFiles = import.meta.glob('../content/posts/*/*.mdoc', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export const posts = Object.entries(postFiles)
  .map(([path, raw]) => {
    const { data, body } = parseMdoc(raw);
    return {
      slug: slugOf(path),
      title: data.title,
      date: isoDate(data.date),
      author: data.author || 'Acmedian',
      summary: data.summary ?? '',
      topics: data.topics ?? [],
      service: data.service ?? '',
      draft: data.draft === true,
      html: toHtml(body),
    };
  })
  .filter((p) => !p.draft && (!p.date || p.date <= TODAY))
  .sort((a, b) => b.date.localeCompare(a.date));

/** Posts tagged to a service, for the service page's "writing" block. */
export const postsFor = (serviceSlug) => posts.filter((p) => p.service === serviceSlug);
