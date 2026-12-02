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

Cloudflare **Workers**, not Pages — the `@astrojs/cloudflare` adapter dropped
Pages support. GitHub Actions builds and deploys on every push to `main`:

```
npm run build
npx wrangler deploy -c dist/server/wrangler.json
```

Bindings live in `wrangler.jsonc` at the repository root, which the adapter
merges into the generated `dist/server/wrangler.json`:

| Binding | Kind | Name |
| --- | --- | --- |
| `DB` | D1 | `acmedian-forms` |

CVs are not stored on Cloudflare. They go to Supabase Storage in the same
project RecruitAI uses, bucket `cvs`, private, written with the
`careers@acmedian.com` login. R2 would need a card on the Cloudflare account;
this reuses what is already paid for and keeps CVs beside RecruitAI's own data.

Worker secrets, each set with `npx wrangler secret put <NAME>`:

| Secret | Needed for | Value |
| --- | --- | --- |
| `KEYSTATIC_GITHUB_CLIENT_ID` | CMS sign-in | From the GitHub App (below) |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | CMS sign-in | From the GitHub App |
| `KEYSTATIC_SECRET` | CMS sessions | Any long random string |
| `TURNSTILE_SECRET` | Spam checks on both forms | Turnstile widget secret key |
| `RECRUITAI_EMAIL` | Forwarding CVs to RecruitAI | `careers@acmedian.com` |
| `RECRUITAI_PASSWORD` | Forwarding CVs to RecruitAI | That user's Supabase password |

The repository for the CMS is hardcoded in `keystatic.config.ts` rather than
read from the environment, because it is needed when the config is bundled and
the build runs in GitHub Actions, which has no access to the Worker's secrets.

Without `TURNSTILE_SECRET` the forms accept submissions without a spam check.
Without the two `RECRUITAI_` secrets a CV is still stored, and its row is
marked `skipped` instead of being forwarded.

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
- A way to read submissions without the command line. Both forms write to D1;
  until then, query it with `wrangler d1 execute` (see the comment at the top of
  each handler) and fetch a CV with
  a CV from Supabase Storage with the curl command in the handler's header comment.
- Re-forwarding CVs whose `recruitai_status` is not `created` or `duplicate`.
  Nothing does this yet, so check that column now and then.
- `cvEndpoint` and `vendorEndpoint` in Site settings are legacy. Both forms post
  to their own routes now; the settings are ignored and can be removed.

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
