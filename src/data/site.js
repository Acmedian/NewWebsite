export const company = {
  name: 'Acmedian Technologies',
  legal: 'Acmedian Technologies Private Limited',
  cin: 'U62013PB2024PTC062228',
  gstin: '03ABBCA1848D1Z9',
  lin: '1-9427-9255-5',
  phone: '+91 62835 34979',
  phoneHref: '+916283534979',
  email: 'info@acmedian.com',
  registered:
    'Shop No. 25, Upper G.F., City Plaza, Peer Muchalla, Dhakoli, Derabassi, Mohali 160104, Punjab',
  office: '25, 26, 27 Citi Plaza, Peer Mushalla, Zirakpur, Punjab',
  offices: ['Zirakpur, Punjab', 'Noida, Uttar Pradesh', 'Hamirpur, Himachal Pradesh'],
  founded: 2023,
};

export const stats = [
  { to: 2023, label: 'Delivering since' },
  { to: 100, suffix: '+', label: 'Engineers engaged' },
  { to: 250, suffix: '+', label: 'Placements made' },
  { to: 70, suffix: '+', label: 'Projects delivered' },
];

/* The 17 service pages, grouped. slug drives /services/<slug> */
export const serviceGroups = [
  {
    title: 'Quality engineering',
    blurb: 'Testing that finds what matters, by people who have shipped software.',
    services: [
      { slug: 'accessibility-testing', name: 'Accessibility testing', short: 'WCAG and conformance across web, mobile and eLearning.' },
      { slug: 'automation-testing', name: 'Automation testing', short: 'Playwright and Cypress suites that survive your releases.' },
      { slug: 'test-automation-framework', name: 'Test automation frameworks', short: 'Frameworks built to be maintained, not abandoned.' },
      { slug: 'functional-testing', name: 'Functional testing', short: 'Manual coverage where judgement beats a script.' },
      { slug: 'performance-testing', name: 'Performance testing', short: 'Load, stress and soak, with findings you can act on.' },
      { slug: 'localization-testing', name: 'Localization testing', short: 'Language, layout and locale, checked by humans.' },
      { slug: 'ai-testing', name: 'AI testing', short: 'Evaluating model output, prompts and agent behaviour.' },
      { slug: 'cybersecurity-testing', name: 'Cybersecurity testing', short: 'Vulnerability assessment and secure-code review.' },
      { slug: 'ott-testing', name: 'OTT testing', short: 'Streaming, playback and device matrix coverage.' },
      { slug: 'etl-testing', name: 'ETL testing', short: 'Data pipelines validated end to end.' },
    ],
  },
  {
    title: 'Software development',
    blurb: 'Build teams that own delivery from requirements to release.',
    services: [
      { slug: 'web-development', name: 'Web app development', short: 'Product and platform work, built to last.' },
      { slug: 'mobile-development', name: 'Mobile development', short: 'iOS and Android, native and cross-platform.' },
      { slug: 'ui-ux-design', name: 'UI/UX design', short: 'Interfaces designed around the work people do.' },
      { slug: 'ms-dynamics', name: 'MS Dynamics', short: 'Implementation, customisation and support.' },
      { slug: 'blockchain-development', name: 'Blockchain development', short: 'Contracts and integrations, audited.' },
    ],
  },
  {
    title: 'Transformation',
    blurb: 'Change how the work runs, not just what gets built.',
    services: [
      { slug: 'agile-transformation', name: 'Agile transformation', short: 'Ceremonies that earn their time back.' },
      { slug: 'devops-transformation', name: 'DevOps transformation', short: 'Pipelines, environments and release discipline.' },
    ],
  },
];

export const allServices = serviceGroups.flatMap((g) =>
  g.services.map((s) => ({ ...s, group: g.title }))
);

export const products = {
  flagship: [
    {
      slug: 'veda',
      name: 'Veda',
      tag: 'Flagship · Learning',
      short:
        'Describe the course you need and Veda builds the blueprint, the content and a Storyline-native package, then keeps iterating with you.',
    },
    {
      slug: 'qura',
      name: 'QURA',
      tag: 'Flagship · Quality',
      short:
        'Agentic QA that tests what it did not write. Builds the cases, runs them, heals the broken ones, reports what a reviewer would have caught.',
    },
  ],
  rest: [
    { slug: 'dastavez', name: 'Dastavez', short: 'Multilingual document intelligence with OCR', status: 'Deployed · Government' },
    /* AcmeSecure is the suite over Aegis and Resilience, not a sibling of them.
       It has its own site at acmesecure.in. Keep the three together. */
    { slug: 'acmesecure', name: 'AcmeSecure', short: 'Wellbeing and mobile security, as one suite', status: 'Deployed · Suite' },
    { slug: 'aegis', name: 'Aegis', short: 'Mobile security policy enforcement', status: 'Deployed · AcmeSecure' },
    { slug: 'resilience', name: 'Resilience', short: 'Workforce wellbeing assessment', status: 'Deployed · AcmeSecure' },
    { slug: 'recruitai', name: 'RecruitAI', short: 'Semantic JD-to-CV matching', status: 'In use internally' },
    { slug: 'tenderforge', name: 'TenderForge', short: 'AI-assisted tender documentation', status: 'In use internally' },
    { slug: 'invoicing-portal', name: 'Invoicing Portal', short: 'GST-compliant billing and reconciliation', status: 'In use internally' },
    { slug: 'time-and-leave', name: 'Time and Leave', short: 'Time tracking and leave management', status: 'In use internally' },
    { slug: 'competency-meter', name: 'AI Competency Meter', short: 'AI skills assessment across six stages', status: 'In build' },
  ],
};

export const staffingLinks = [
  { href: '/staffing/open-positions', name: 'Open positions', short: 'Live roles across QA, automation, development and business analysis.' },
  { href: '/staffing/submit-cv', name: 'Submit your CV', short: 'Join the talent pool and we will call when a role fits.' },
  { href: '/staffing/vendor-empanelment', name: 'Vendor empanelment', short: 'Sourcing partners who can fill our client requirements.' },
];


/* Clients, as listed on the capability deck's Proof slide.
   `viaPartner` marks engagements that reached the end client through a
   partner or agency contract — shown as a single footnote, not per name. */
export const clients = [
  { name: 'Adobe', what: 'QA at scale', viaPartner: true },
  { name: 'Samsung', what: 'Engineering talent', viaPartner: true },
  { name: 'Johnson & Johnson', what: 'Accessibility and content QA', viaPartner: true },
  { name: 'NYPD', what: 'Development services', viaPartner: true },
  { name: 'Hollard', what: 'Insurance platform, full lifecycle', viaPartner: true },
  { name: 'Virgin Mobile', what: 'Telecom — Kuwait and Dubai' },
  { name: 'FriendiPay', what: 'Fintech — iOS, Android, web' },
  { name: 'Qualitest', what: 'Delivery partner' },
];


/* Where form submissions go. Empty string = not wired yet, and the form says
   so honestly instead of pretending to submit.
     cv      → RecruitAI endpoint on the Lightsail box
     vendor  → Cloudflare Function writing to R2 */
