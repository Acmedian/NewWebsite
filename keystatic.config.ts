import { config, collection, singleton, fields } from '@keystatic/core';

/* Acmedian CMS.
   Content is stored as files in this repository — no database, no server.
   Editing in the admin UI commits to GitHub, which triggers a rebuild.

   Local development uses the filesystem (storage kind 'local').
   Production uses GitHub; set KEYSTATIC_GITHUB_REPO to "owner/repo". */

/* The repository is needed when this config is bundled, not at runtime, so it
   is written here rather than read from an environment variable — the build
   runs in GitHub Actions, which does not have the Worker's secrets. */
const repo = 'Acmedian/NewWebsite' as `${string}/${string}`;

export default config({
  storage: import.meta.env?.DEV ? { kind: 'local' } : { kind: 'github', repo },

  ui: {
    brand: { name: 'Acmedian' },
    navigation: {
      Content: ['posts', 'packages'],
      Staffing: ['jobs'],
      Site: ['settings'],
    },
  },

  singletons: {
    settings: singleton({
      label: 'Site settings',
      path: 'src/content/settings/',
      format: { data: 'json' },
      schema: {
        upworkProfile: fields.text({
          label: 'Upwork agency profile URL',
          description:
            'Leave empty to hide all Upwork links across the site. Adding it shows the profile buttons on the packages page.',
        }),
        cvEndpoint: fields.text({
          label: 'CV submission endpoint',
          description:
            'The RecruitAI endpoint the CV form posts to. Empty means the form falls back to a pre-filled email.',
        }),
        vendorEndpoint: fields.text({
          label: 'Vendor empanelment endpoint',
          description:
            'Legacy field. The vendor form now posts to /api/vendor and stores submissions in D1, so this can stay empty.',
        }),
        turnstileKey: fields.text({
          label: 'Turnstile site key',
          description:
            'The public site key from Cloudflare Turnstile. Empty means the vendor form runs without a spam check. The secret key is a Worker secret, not set here.',
        }),
        announcement: fields.object(
          {
            show: fields.checkbox({ label: 'Show announcement bar', defaultValue: false }),
            text: fields.text({ label: 'Text' }),
            href: fields.text({ label: 'Link (optional)' }),
          },
          { label: 'Announcement bar' }
        ),
      },
    }),
  },

  collections: {
    posts: collection({
      label: 'Blog posts',
      path: 'src/content/posts/*/',
      slugField: 'title',
      format: { contentField: 'body' },
      columns: ['title', 'date'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({
          label: 'Published',
          defaultValue: { kind: 'today' },
          description: 'Posts dated in the future are not published.',
        }),
        author: fields.text({ label: 'Author', defaultValue: 'Acmedian' }),
        summary: fields.text({
          label: 'Summary',
          multiline: true,
          description:
            'One or two sentences. Used on the blog index, in search results and as the meta description — so write it for someone deciding whether to click.',
          validation: { length: { min: 40, max: 320 } },
        }),
        topics: fields.array(fields.text({ label: 'Topic' }), {
          label: 'Topics',
          itemLabel: (p) => p.value,
          description: 'Two or three. Shown as chips and used for related posts.',
        }),
        service: fields.select({
          label: 'Related service',
          description: 'Links the post to a service page. Optional.',
          options: [
            { label: '— none —', value: '' },
            { label: 'Accessibility testing', value: 'accessibility-testing' },
            { label: 'Automation testing', value: 'automation-testing' },
            { label: 'Test automation frameworks', value: 'test-automation-framework' },
            { label: 'Functional testing', value: 'functional-testing' },
            { label: 'Performance testing', value: 'performance-testing' },
            { label: 'Localization testing', value: 'localization-testing' },
            { label: 'AI testing', value: 'ai-testing' },
            { label: 'Cybersecurity testing', value: 'cybersecurity-testing' },
            { label: 'OTT testing', value: 'ott-testing' },
            { label: 'ETL testing', value: 'etl-testing' },
            { label: 'Web app development', value: 'web-development' },
            { label: 'Mobile development', value: 'mobile-development' },
            { label: 'UI/UX design', value: 'ui-ux-design' },
            { label: 'MS Dynamics', value: 'ms-dynamics' },
            { label: 'Blockchain development', value: 'blockchain-development' },
            { label: 'Agile transformation', value: 'agile-transformation' },
            { label: 'DevOps transformation', value: 'devops-transformation' },
          ],
          defaultValue: '',
        }),
        draft: fields.checkbox({
          label: 'Draft',
          description: 'Draft posts are not built into the site.',
          defaultValue: true,
        }),
        body: fields.markdoc({ label: 'Body' }),
      },
    }),

    packages: collection({
      label: 'Fixed-scope packages',
      path: 'src/content/packages/*/',
      slugField: 'title',
      format: { data: 'json' },
      columns: ['title', 'service'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        service: fields.select({
          label: 'Service',
          description: 'The package appears on this service page.',
          options: [
            { label: 'Accessibility testing', value: 'accessibility-testing' },
            { label: 'Automation testing', value: 'automation-testing' },
            { label: 'Test automation frameworks', value: 'test-automation-framework' },
            { label: 'Functional testing', value: 'functional-testing' },
            { label: 'Performance testing', value: 'performance-testing' },
            { label: 'Localization testing', value: 'localization-testing' },
            { label: 'AI testing', value: 'ai-testing' },
            { label: 'Cybersecurity testing', value: 'cybersecurity-testing' },
            { label: 'OTT testing', value: 'ott-testing' },
            { label: 'ETL testing', value: 'etl-testing' },
            { label: 'Web app development', value: 'web-development' },
            { label: 'Mobile development', value: 'mobile-development' },
            { label: 'UI/UX design', value: 'ui-ux-design' },
            { label: 'MS Dynamics', value: 'ms-dynamics' },
            { label: 'Blockchain development', value: 'blockchain-development' },
            { label: 'Agile transformation', value: 'agile-transformation' },
            { label: 'DevOps transformation', value: 'devops-transformation' },
          ],
          defaultValue: 'accessibility-testing',
        }),
        blurb: fields.text({ label: 'Blurb', multiline: true, validation: { length: { min: 40 } } }),
        includes: fields.array(fields.text({ label: 'Item' }), {
          label: 'What is included',
          itemLabel: (p) => p.value,
        }),
        turnaround: fields.text({
          label: 'Turnaround',
          description: 'Shown as a chip — e.g. "2 weeks", "1–2 weeks per locale", "Ongoing".',
        }),
        url: fields.text({
          label: 'Upwork catalog URL',
          description:
            'Leave empty until the listing is live. The card then says "Ask us to scope it" and points at the contact page instead of a dead link.',
        }),
        order: fields.integer({
          label: 'Sort order',
          defaultValue: 10,
          description: 'Lower numbers appear first within a service.',
        }),
      },
    }),

    jobs: collection({
      label: 'Open positions',
      path: 'src/content/jobs/*/',
      slugField: 'title',
      format: { contentField: 'about' },
      columns: ['title', 'team', 'validThrough'],
      schema: {
        title: fields.slug({ name: { label: 'Role title' } }),
        team: fields.text({ label: 'Team', description: 'e.g. Quality engineering' }),
        location: fields.text({ label: 'Location', defaultValue: 'Zirakpur, Punjab' }),
        type: fields.select({
          label: 'Employment type',
          options: [
            { label: 'Full time', value: 'FULL_TIME' },
            { label: 'Part time', value: 'PART_TIME' },
            { label: 'Contract', value: 'CONTRACTOR' },
            { label: 'Internship', value: 'INTERN' },
          ],
          defaultValue: 'FULL_TIME',
        }),
        experience: fields.text({ label: 'Experience', description: 'e.g. 4–7 years' }),
        onsite: fields.select({
          label: 'Work arrangement',
          options: [
            { label: 'On site', value: 'On site' },
            { label: 'Hybrid', value: 'Hybrid' },
            { label: 'Remote', value: 'Remote' },
          ],
          defaultValue: 'On site',
        }),
        summary: fields.text({ label: 'Summary', multiline: true }),
        responsibilities: fields.array(fields.text({ label: 'Item' }), {
          label: 'What you will do',
          itemLabel: (p) => p.value,
        }),
        requirements: fields.array(fields.text({ label: 'Item' }), {
          label: 'What we are looking for',
          itemLabel: (p) => p.value,
        }),
        posted: fields.date({ label: 'Posted', defaultValue: { kind: 'today' } }),
        validThrough: fields.date({
          label: 'Closes',
          description:
            'Google removes job listings after this date, and the site stops showing them. Keep it current.',
        }),
        about: fields.markdoc({ label: 'Extra detail (optional)' }),
      },
    }),
  },
});
