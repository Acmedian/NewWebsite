# Acmedian website

Astro 7, static output, with a Keystatic CMS for the content your team edits.
Deploys to Cloudflare Pages/Workers.

```bash
npm install
npm run dev     # site at http://localhost:4321, CMS at /keystatic
npm run build   # dist/client = the site, dist/server = the CMS routes
```

## Who edits what

The CMS at **/keystatic** covers:

| Section | What it controls |
| --- | --- |
| Blog posts | The `/blog` section. Draft posts and future-dated posts are not published. |
| Fixed-scope packages | The `/packages` page and the package block on each service page. |
| Open positions | `/staffing/open-positions`, including the Google Jobs markup. A role past its closing date drops off the site automatically. |
| Site settings | Upwork profile URL, the two form endpoints, and the announcement bar. |

Everything else — service page copy, product pages, case studies, company
facts — still lives in `src/data/`. Those change rarely and some of them carry
legal weight (CIN, registered office), so they are deliberately not editable
from a web form. Ask whoever maintains the repo.

Editing in the CMS writes a file in this repository and commits it. The commit
triggers a Cloudflare build, so a change is live in a minute or two. Nothing is
stored in a database, and the published site needs no server to serve content.

## Deployment

Cloudflare Pages, connected to this repository.

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 22 or later

Environment variables:

| Variable | Needed for | Value |
| --- | --- | --- |
| `KEYSTATIC_GITHUB_REPO` | CMS in production | `owner/repo` for this repository |
| `KEYSTATIC_GITHUB_CLIENT_ID` | CMS sign-in | From the GitHub App (below) |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | CMS sign-in | From the GitHub App |
| `KEYSTATIC_SECRET` | CMS sessions | Any long random string |

Without `KEYSTATIC_GITHUB_REPO` the CMS falls back to local filesystem mode,
which works in development and does nothing useful in production.

### GitHub App for CMS sign-in

Keystatic signs editors in with GitHub so each change is attributed to a real
person. Create a GitHub App on the organisation that owns this repository:

- Homepage URL: `https://www.acmedian.com`
- Callback URL: `https://www.acmedian.com/api/keystatic/github/oauth/callback`
- Request user authorisation (OAuth) during installation: **on**
- Repository permissions: Contents **read and write**, Pull requests **read and write**, Metadata **read**
- Install it on this repository only

Then give each editor read/write access to the repository. Anyone without
repository access cannot sign in to the CMS, which is the access control.

## Things still to wire

- `upworkProfile` and each package's Upwork catalog URL — in Site settings and
  Fixed-scope packages. Until a package has a URL its card points at the contact
  form rather than a dead link.
- `cvEndpoint` — the RecruitAI endpoint. Empty means the CV form falls back to a
  pre-filled email.
- `vendorEndpoint` — a Cloudflare form handler, plus Turnstile for spam.
- Photographs for the About page and the case study covers, which currently use
  generated diagrams.
- Real figures in the case study stat tiles.

## Notes for whoever picks this up

- `src/data/cms.js` reads the content files with Vite globs rather than
  Keystatic's filesystem reader. The Cloudflare adapter bundles the server code
  with a different working directory, so the filesystem reader finds nothing.
- The Cloudflare build sandbox reports an epoch-zero clock, so "today" is pinned
  at build time in `astro.config.mjs` as `import.meta.env.BUILD_DATE`. Anything
  date-dependent — draft posts, expired jobs — must compare against that, not
  against `new Date()`.
- `flatten.mjs` exists only to flatten the build for a preview host with no
  directory-index support. It is not part of the deployment.
- The site assistant's knowledge base (`/assistant-index.json`) is generated at
  build time from the same data the pages use, so it cannot drift from what the
  site says. It is retrieval over that index — there is no language model in it.
