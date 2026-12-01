/* Service pages, batch 2 — the remaining QE page, software development
   and transformation. Same shape as the accessibility page. */

export const batch2 = {
  'etl-testing': {
    h1: 'ETL testing',
    lede:
      'Data pipelines validated end to end — because a report that is quietly wrong is worse than one that fails loudly.',
    intro: [
      'When an application breaks, somebody notices. When a pipeline breaks, the dashboard still renders, the numbers still look plausible, and a decision gets made on figures that stopped being accurate three weeks ago.',
      'ETL testing is about catching that. Not whether the job ran, but whether what came out the other end is the same data, correctly transformed, completely loaded.',
    ],
    sections: [
      {
        h2: 'What we validate',
        list: [
          '**Completeness** — row counts and control totals reconciled between source and target, not sampled and hoped for.',
          '**Correctness** — transformation logic verified against the specification, including the edge cases nobody documented.',
          '**Data types and precision** — the classic silent failure, where a decimal is truncated or a timestamp loses its timezone.',
          '**Referential integrity** — orphaned records, broken keys, lookups that silently defaulted.',
          '**Duplicates and nulls** — what the pipeline does with records it was not designed for.',
          '**Incremental loads** — late-arriving data, reruns, and whether the job is idempotent when it is replayed.',
          '**Historical correctness** — slowly changing dimensions that stopped tracking change.',
        ],
      },
      {
        h2: 'How we work',
        body: [
          'We write reconciliation queries that run as part of your pipeline, not as a one-off audit. A row-count check and a checksum per load costs almost nothing to run and catches most of what goes wrong in production.',
          'For transformation logic we build a test dataset that deliberately includes the awkward cases — nulls, duplicates, out-of-range values, unexpected encodings — and verify the pipeline handles each one the way the business expects rather than the way the code happens to.',
        ],
      },
      {
        h2: 'Reporting',
        body: [
          'Findings come with the query that found them, so your data engineers can reproduce the failure immediately. We also hand over the reconciliation suite so it keeps running after we leave.',
        ],
      },
    ],
    faqs: [
      { q: 'Can you test without access to production data?', a: 'Yes. We work with masked or synthetic data that preserves the shape and distribution of the real thing. For reconciliation we can work from aggregates rather than records where privacy requires it.' },
      { q: 'What platforms do you cover?', a: 'SQL databases, cloud warehouses such as Snowflake, BigQuery and Redshift, and orchestration through Airflow or your existing scheduler. The validation logic is largely platform-independent.' },
      { q: 'Should checks run in the pipeline or separately?', a: 'In the pipeline, for anything that should stop a bad load. A separate audit tells you a problem existed; an in-pipeline check stops it reaching the report.' },
    ],
    related: ['automation-testing', 'web-development', 'devops-transformation'],
  },

  'web-development': {
    h1: 'Web app development',
    lede:
      'Product and platform work built with AI deliberately — module by module, reviewed as it goes, so your team still owns the code.',
    intro: [
      'We build with AI. Not as a marketing line — it is how the work actually happens here. The difference is in how.',
      'The failure mode of AI-assisted development is a working application nobody understands. It ships, it passes, and then a requirement changes and the team discovers they cannot safely touch it. We avoid that by refusing to generate large pieces at once.',
    ],
    sections: [
      {
        h2: 'How we build',
        list: [
          '**Brainstorm first** — the architecture is argued out before a line is generated, with AI as a thinking partner, not an author.',
          '**Module by module** — each piece is generated, read, understood and integrated before the next one starts. An engineer can explain every boundary.',
          '**Verified as it goes** — tests written alongside, not retrofitted at the end when nobody remembers the intent.',
          '**Reviewed by engineers** — a human signs off on every merge. AI accelerates writing; it does not accept the code.',
        ],
      },
      {
        h2: 'Why that matters to you',
        body: [
          'If every AI tool vanished tomorrow, your software would carry on. Your team could extend it, debug it and hand it to the next engineer. That is the test we hold ourselves to, and it is the difference between fast and disposable.',
          'It also makes handover real. Documentation describes a system somebody actually understands, rather than reverse-engineering what was generated.',
        ],
      },
      {
        h2: 'What we build',
        body: [
          'Internal platforms, customer-facing products, government deployments, dashboards and portals, API-first backends, and AI features inside existing applications. Our own products — Veda, QURA, Dastavez, RecruitAI and the rest — were built the same way, which is the strongest evidence we can offer.',
        ],
      },
      {
        h2: 'Stack',
        body: [
          'React, Next.js and Astro on the front end; Node, Python and .NET on the back; Postgres and SQL Server; AWS, Azure and Cloudflare. We work in your stack where you have one rather than importing ours.',
        ],
      },
    ],
    faqs: [
      { q: 'Does AI-written code mean lower quality?', a: 'It means faster writing and the same review discipline. Every module is read and understood by an engineer before it integrates, and tests are written alongside the code. The risk with AI is unreviewed volume, and that is exactly what building module by module prevents.' },
      { q: 'Who owns the code and the IP?', a: 'You do, on full payment, as set out in the engagement. The repository is yours from the first commit — we work in it, we do not hold it.' },
      { q: 'Can you take over an existing codebase?', a: 'Yes. We start with an assessment — structure, test coverage, dependency risk — and give you an honest read on what to keep and what to replace, before quoting the work.' },
      { q: 'How do you price?', a: 'Milestone-based, paid upfront per milestone. Fixed scope where the requirement is clear, time and materials where it genuinely is not — and we will say which we think applies rather than quoting a fixed price on a moving target.' },
    ],
    related: ['mobile-development', 'ui-ux-design', 'devops-transformation'],
  },

  'mobile-development': {
    h1: 'Mobile development',
    lede:
      'iOS and Android, native and cross-platform — chosen on what the app actually needs, not on what we prefer to write.',
    intro: [
      'Most mobile projects make the framework decision first and discover the consequences later. The honest answer depends on what the app does: how much it leans on device hardware, how different the two platforms need to feel, and who will maintain it in two years.',
      'We make that call with you, in the open, before any code exists.',
    ],
    sections: [
      {
        h2: 'Native or cross-platform',
        list: [
          '**React Native or Flutter** when the app is mostly screens, forms and API calls, and one team should own both platforms.',
          '**Native (Swift, Kotlin)** when you need deep hardware access, platform-specific interaction patterns, or performance that a bridge will cost you.',
          '**A mix** — a cross-platform shell with native modules where it matters — more often than people expect.',
        ],
      },
      {
        h2: 'What we handle',
        body: [
          'Design through store submission: build, offline behaviour, push notifications, background sync, crash reporting, store listings and review responses, and the first release cycle after launch, which is where most of the real defects surface.',
          'We have built field apps for government deployments and consumer apps for private clients, including phlebotomist and patient apps for a pathology platform where offline-first was not optional.',
        ],
      },
      {
        h2: 'Testing is not separate',
        body: [
          'We are a QA company that also builds. Device matrices, accessibility with VoiceOver and TalkBack, performance on low-end hardware and real network conditions are part of the build, not a phase afterwards.',
        ],
      },
    ],
    faqs: [
      { q: 'How long does a mobile app take?', a: 'A focused MVP is typically eight to sixteen weeks depending on backend complexity. Store review adds days, not weeks, but a rejection can add a cycle — we design for the guidelines rather than hoping.' },
      { q: 'Do you handle app store submission?', a: 'Yes, under your developer account, including listings, screenshots, privacy declarations and responses to review. The account stays yours.' },
      { q: 'What about offline use?', a: 'Designed in from the start when the app needs it. Retrofitting offline support into an app that assumed connectivity is close to a rewrite, so it is one of the first questions we ask.' },
    ],
    related: ['web-development', 'ui-ux-design', 'ott-testing'],
  },

  'ui-ux-design': {
    h1: 'UI/UX design',
    lede:
      'Interfaces designed around the work people actually do, by a team that also has to test and build them.',
    intro: [
      'Design that has never been tested tends to look good and work badly. We design knowing we will be the ones running the accessibility audit and building the screens, which changes the decisions.',
      'The starting point is always the same: what is the person using this trying to get done, and what is in their way.',
    ],
    sections: [
      {
        h2: 'What we do',
        list: [
          '**Discovery** — user flows, the current process, and where it breaks for the people in it.',
          '**Information architecture** — navigation and hierarchy settled before anything is styled.',
          '**Wireframes** — structure first, so arguments about layout happen before they are expensive.',
          '**Visual design** — type, colour, spacing and components, built as a system rather than per screen.',
          '**Design system** — tokens and components your developers implement once and reuse.',
          '**Prototypes** — clickable, for testing with real users before the build commits.',
        ],
      },
      {
        h2: 'Accessible by default',
        body: [
          'Contrast ratios, focus states, touch target sizes, keyboard order and labelled controls are decided at design time, because they are cheap then and expensive later. We do accessibility testing for a living; we are not going to hand our own developers a design that fails it.',
        ],
      },
      {
        h2: 'Government and enterprise work',
        body: [
          'Public-sector interfaces have constraints consumer apps do not: multiple languages, low-bandwidth users, older devices, and users who were not consulted about the change. We design for the whole range rather than the ideal case.',
        ],
      },
    ],
    faqs: [
      { q: 'Can you design without building?', a: 'Yes — design handover with a system and specifications your own developers implement. We will flag anything in the design we think will be hard to build or hard to maintain.' },
      { q: 'Do you redesign existing products?', a: 'Often. We start with a usability and accessibility review of what exists, so the redesign is driven by identified problems rather than a change of taste.' },
      { q: 'What tools do you work in?', a: 'Figma, with components and tokens set up so the handover is usable. Prototypes live there too, so feedback sits next to the thing it is about.' },
    ],
    related: ['web-development', 'accessibility-testing', 'mobile-development'],
  },

  'ms-dynamics': {
    h1: 'MS Dynamics',
    lede:
      'Implementation, customisation and support for Dynamics 365 — with a clear line between configuring the platform and fighting it.',
    intro: [
      'Dynamics projects usually go wrong in one of two directions. Either the business is forced into the platform\'s defaults and nobody uses the result, or the platform is customised so heavily that every upgrade becomes a project of its own.',
      'The work is in deciding, process by process, which side of that line each requirement sits on — and being willing to tell you when a process should change instead of the software.',
    ],
    sections: [
      {
        h2: 'What we cover',
        list: [
          '**Sales and Customer Service** — pipeline, cases, queues, SLAs and the automation around them.',
          '**Configuration first** — forms, views, business rules and flows before any code.',
          '**Custom development** — plugins, PCF controls and custom APIs where configuration genuinely cannot reach.',
          '**Power Platform** — Power Automate, Power Apps and Power BI, which often remove the need for custom work entirely.',
          '**Integration** — ERP, finance, telephony and your own applications, through supported interfaces.',
          '**Data migration** — from spreadsheets or a legacy CRM, with reconciliation so you can trust what landed.',
        ],
      },
      {
        h2: 'Adoption decides the outcome',
        body: [
          'A technically correct implementation that the sales team works around is a failed implementation. We plan training, run a pilot with real users, and measure adoption after go-live rather than declaring success at handover.',
        ],
      },
      {
        h2: 'Support',
        body: [
          'Ongoing administration, release-wave readiness, user support and incremental change. Microsoft ships two major waves a year, and a customised environment needs someone checking what they will do to it.',
        ],
      },
    ],
    faqs: [
      { q: 'How much customisation is too much?', a: 'The test is upgrade cost. If a change means re-testing a custom plugin on every release wave, it needs to be worth that permanently. Most requirements that feel like they need code can be met with configuration and a changed process.' },
      { q: 'Can you take over an existing implementation?', a: 'Yes. We start with a review of the customisations in place, the technical debt they carry, and what is safe to simplify — which is usually more than clients expect.' },
      { q: 'Do you also test the implementation?', a: 'Yes, and we would recommend it. Business process flows, permissions by role, integrations and migrated data all need verifying, and permission errors in particular do not surface until the wrong person tries something.' },
    ],
    related: ['web-development', 'agile-transformation', 'etl-testing'],
  },

  'blockchain-development': {
    h1: 'Blockchain development',
    lede:
      'Smart contracts and integrations, audited — and an honest answer first about whether you need a blockchain at all.',
    intro: [
      'Most problems brought to us as blockchain problems are database problems. A shared ledger earns its complexity when several parties who do not fully trust each other need an agreed record that none of them can quietly change.',
      'When that is genuinely the case, we build it. When it is not, we say so, because a distributed ledger adds cost, latency and irreversibility you will spend years managing.',
    ],
    sections: [
      {
        h2: 'What we build',
        list: [
          '**Smart contracts** — Solidity on EVM chains, written for auditability rather than cleverness.',
          '**Tokens and asset representation** — where the on-chain record maps to something real and that mapping has to hold.',
          '**Integration** — connecting an existing application to chain state without making the whole product depend on block times.',
          '**Permissioned networks** — Hyperledger-style deployments for consortium and government use cases.',
          '**Verification and provenance** — document and credential authenticity, which is where most of the genuinely useful work sits.',
        ],
      },
      {
        h2: 'Security is the whole job',
        body: [
          'Deployed contract code is immutable and holds value, so a defect is not a bug report, it is a loss. We write for the known classes — reentrancy, access control, integer handling, oracle manipulation, front-running — and test against them deliberately.',
          'For anything holding meaningful value we recommend an independent third-party audit in addition to our own review. We will tell you that up front rather than after deployment.',
        ],
      },
      {
        h2: 'What we do not do',
        body: [
          'We do not advise on tokenomics, fundraising, or anything that amounts to financial advice, and we do not take on projects whose purpose is speculative issuance. We build the engineering.',
        ],
      },
    ],
    faqs: [
      { q: 'Do we actually need a blockchain?', a: 'Often not. If one organisation controls the data, a database with an audit log is cheaper, faster and reversible. The case for a ledger is multiple parties, mutual distrust, and a shared record none can unilaterally alter.' },
      { q: 'Which chains do you work with?', a: 'EVM-compatible public chains and Layer 2s, and Hyperledger Fabric for permissioned networks. The choice follows your requirements on cost, finality and who needs to participate.' },
      { q: 'Do you audit contracts?', a: 'We review and test our own and others\' contracts against known vulnerability classes. For contracts holding significant value, commission an independent specialist audit as well — a review by the team that wrote the code is not a substitute.' },
    ],
    related: ['cybersecurity-testing', 'web-development', 'ai-testing'],
  },

  'agile-transformation': {
    h1: 'Agile transformation',
    lede:
      'Ceremonies that earn their time back — and the uncomfortable conversations that make them work.',
    intro: [
      'Most teams described as "not agile enough" are running every ceremony in the book. There is a standup, a planning session, a retro and a demo. What is missing is the thing the ceremonies exist to produce: a team that can say no, change direction on evidence, and finish what it starts.',
      'So we do not start by installing a framework. We start by watching how decisions actually get made.',
    ],
    sections: [
      {
        h2: 'What we look at',
        list: [
          '**Where work comes from** — and whether anything can be refused or deferred.',
          '**What "done" means** — written down, or re-litigated every sprint.',
          '**How estimates are used** — as a forecast, or as a commitment somebody will be held to.',
          '**What happens to retro actions** — the clearest single indicator of whether the process is real.',
          '**Who talks to the customer** — and whether the team hears it directly or through three layers.',
        ],
      },
      {
        h2: 'What we change',
        body: [
          'Usually fewer things than expected, and rarely the framework. Backlog quality, a definition of done with teeth, smaller work items, a planning session that says no, and a retro that produces one change actually carried out.',
          'We also fix the tooling, because process lives in Jira whether you like it or not. We are Jira administrators — workflows, boards, fields and reports get configured to match the process rather than the process bending around a default board.',
        ],
      },
      {
        h2: 'Honest about limits',
        body: [
          'Agile practices cannot fix a team without authority over its own work, or an organisation that funds projects annually and asks for adaptability quarterly. Where that is the constraint, we say so plainly — it is a management decision, not a process gap, and pretending otherwise wastes your money.',
        ],
      },
    ],
    faqs: [
      { q: 'Scrum, Kanban or something else?', a: 'Kanban for interrupt-driven work such as support and platform teams. Scrum where work can genuinely be batched into a sprint and protected. Most teams end up with a hybrid, and that is fine if it is deliberate.' },
      { q: 'Do you provide certification training?', a: 'No. We coach teams in their actual work rather than running certification courses, and we would rather your team learn on their own backlog than on a case study.' },
      { q: 'How long does this take?', a: 'Visible change in six to eight weeks; habit in six months. Anyone promising a transformation in a two-day workshop is selling the workshop.' },
    ],
    related: ['devops-transformation', 'functional-testing', 'ms-dynamics'],
  },

  'devops-transformation': {
    h1: 'DevOps transformation',
    lede:
      'Pipelines, environments and release discipline — so deploying stops being an event.',
    intro: [
      'The symptom is familiar. Releases happen on a Friday night, take four hours, need three people on a call, and sometimes get rolled back. Everyone knows it should be better and nobody has time to fix it because the next release is coming.',
      'The way out is incremental: make the pipeline do one more thing each cycle until the deployment is unremarkable.',
    ],
    sections: [
      {
        h2: 'Where we start',
        list: [
          '**Build reproducibility** — same commit, same artefact, every time, on any machine.',
          '**Automated tests in the pipeline** — gating the merge, not run manually afterwards.',
          '**Environment parity** — staging that resembles production closely enough to be evidence.',
          '**Infrastructure as code** — Terraform or equivalent, so environments are created rather than remembered.',
          '**Deployment automation** — one command or one click, with a rollback that has actually been tested.',
          '**Observability** — logs, metrics and alerts that tell you a release went wrong before a customer does.',
        ],
      },
      {
        h2: 'Quality gates that mean something',
        body: [
          'A pipeline that runs tests nobody trusts is theatre. We make the gates meaningful: a suite fast enough that nobody wants to skip it, failures that are real rather than flaky, and a clear rule about what blocks a release.',
          'This is where being a QA company first changes the result. Most DevOps work installs the pipeline and leaves the test strategy to someone else; the gate is the point.',
        ],
      },
      {
        h2: 'Tooling',
        body: [
          'GitHub Actions, Azure DevOps, Jenkins and GitLab CI; Docker and Kubernetes where the complexity is justified and plain containers or managed platforms where it is not. We work with what you have unless there is a specific reason to move.',
        ],
      },
    ],
    faqs: [
      { q: 'Do we need Kubernetes?', a: 'Probably not yet. It solves problems of scale and multi-service orchestration at the cost of operational complexity most teams underestimate. A managed container platform covers a great deal before that trade becomes worthwhile.' },
      { q: 'How do we start if our deployments are entirely manual?', a: 'Automate the build first, then the tests, then one environment\'s deployment. Each step pays for itself, and you keep shipping throughout — a six-month pipeline project with no interim value tends not to finish.' },
      { q: 'Is continuous deployment the goal?', a: 'Not necessarily. Continuous delivery — any commit could be released safely — is the goal. Whether you then release automatically is a business decision, and plenty of regulated products should not.' },
    ],
    related: ['automation-testing', 'performance-testing', 'agile-transformation'],
  },
};
