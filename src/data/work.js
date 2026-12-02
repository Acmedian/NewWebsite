/* Case studies.
   Client names are OFF by default — several of these engagements reached their
   end client through partner or agency contracts, so the names stay out until
   those agreements are checked. Set `named: true` on an entry once cleared and
   the page will use `client` instead of `anon`. */

export const cases = [
  {
    slug: 'device-compliance',
    date: '2025-03',
    cover: 'devices',
    figures: [
      ['12,000', 'personnel in the deployment'],
      ['45%', 'of devices flagged on first scan'],
      ['Clean', 'on rescan after remediation'],
    ],
    anon: 'A Government of India department',
    client: '',
    named: false,
    title: 'Device compliance across 12,000 personnel',
    lede:
      'A hybrid application that scans managed devices for prohibited apps, reports what it finds, and keeps checking until the device is clean.',
    facts: [
      ['Sector', 'Government'],
      ['Region', 'India'],
      ['Scope', 'Product development, security implementation, deployment and support'],
    ],
    sections: [
      {
        h: 'The problem',
        p: [
          'The department needed to know, continuously rather than annually, which devices in service were carrying applications that policy prohibits. Periodic manual inspection does not scale across twelve thousand people, and it tells you about the day of the inspection rather than the day after it.',
        ],
      },
      {
        h: 'What we built',
        p: [
          'A hybrid application pairing a device-side scanner with a web console. The scanner identifies prohibited applications and reports them; the console shows compliance across the deployment, and the system keeps prompting until flagged applications are removed and the device scans clean.',
          'Authentication is multi-layered, the device-to-console channel is encrypted, and the whole thing was built to be operated by the department rather than by us.',
        ],
      },
      {
        h: 'What came out of it',
        p: [
          'On the first scan across the deployment, roughly 45 percent of devices were flagged as carrying at least one prohibited application — a number nobody had before the system existed. Those were worked through, and on rescan the large majority came back clean.',
          'The useful part is not the first number or the second one. It is that the department now gets both continuously, instead of discovering the gap at an audit.',
        ],
      },
    ],
    relevant: [
      'You have a device estate and a policy, and no way to see whether one matches the other',
      'Your compliance picture is a point-in-time report rather than a live one',
      'You need the system operated by your own people, inside your own environment',
    ],
  },
  {
    slug: 'wellbeing-platform',
    date: '2025-03',
    cover: 'wellbeing',
    figures: [
      ['12,000', 'personnel covered'],
      ['4,000+', 'assessed per cycle'],
      ['80%+', 'returned to normal stress levels'],
    ],
    anon: 'A Government of India department',
    client: '',
    named: false,
    title: 'Wellbeing assessment at department scale',
    lede:
      'A periodic self-assessment platform that gives an organisation a picture of workforce stress over time, and routes individuals to support early rather than late.',
    facts: [
      ['Sector', 'Government'],
      ['Region', 'India'],
      ['Scope', 'Product development, AI integration, reporting, deployment'],
    ],
    sections: [
      {
        h: 'The problem',
        p: [
          'The department had no structured way to understand workforce stress. Support existed, but it was reactive — it engaged once someone asked for it, which is later than anyone wants, and it produced no organisational picture at all.',
        ],
      },
      {
        h: 'What we built',
        p: [
          'A hybrid web and mobile platform running periodic structured self-assessments, with an anonymous mode so people can participate without identifying themselves. Responses feed a dashboard showing trends across the organisation, and individuals can request a one-to-one session through the platform.',
          'Where responses cross agreed thresholds, the system raises it with designated health professionals rather than with line management. That boundary was a design decision, not a configuration detail — the platform is only useful if people trust where their answers go.',
        ],
      },
      {
        h: 'How it has run',
        p: [
          'Assessment runs in batches of four to four and a half thousand people at a time, across a deployment of twelve thousand. It has now repeated over five quarters, which is what makes the data worth anything: a single survey is a snapshot, five quarters is a trend.',
          'Over four quarters of repeated assessment, more than 80 percent of the personnel who had registered elevated stress returned to normal levels. That is the number the department tracks, and it is only visible because the same people are assessed repeatedly rather than once.',
        ],
      },
    ],
    relevant: [
      'You need an organisational view of workforce wellbeing, not individual case notes',
      'Participation depends on people trusting what happens to their answers',
      'You want early routing to professional support rather than escalation to managers',
    ],
  },
  {
    slug: 'network-monitoring',
    date: '2025-01',
    cover: 'network',
    figures: [
      ['City-wide', 'network under monitoring'],
      ['Real time', 'replacing manual diagnostics'],
      ['Predictive', 'forecasting, not just alerting'],
    ],
    anon: 'A US network infrastructure provider, for a major municipal police department',
    client: 'CSquared Systems / NYPD',
    named: true,
    title: 'Network monitoring for a city-wide public safety network',
    lede:
      'A monitoring and analytics platform for an emergency communications network, where a blind spot is not an inconvenience.',
    facts: [
      ['Sector', 'Telecommunications, public safety'],
      ['Region', 'United States'],
      ['Scope', 'Platform development, dashboard, analytics, reporting'],
    ],
    sections: [
      {
        h: 'The problem',
        p: [
          'A city-wide communications network was being monitored largely after the fact. Diagnostics were manual, coverage gaps surfaced during incidents rather than before them, and the volume of data from the network outpaced the tooling used to read it.',
        ],
      },
      {
        h: 'What we built',
        p: [
          'A centralised dashboard giving one view of every device on the network, filterable by region, device type and performance metric, with coverage heatmaps and live analytics. Automated alerting flags degradation as it happens rather than when somebody notices.',
          'On top of that, predictive analytics that forecast likely failures from observed patterns, automated diagnostics that remove most of the manual work, and reporting with trend analysis and incident history.',
        ],
      },
      {
        h: 'Why it matters',
        p: [
          'For most networks, monitoring is an operational efficiency question. For an emergency communications network it is an availability question with a different cost of failure, and that changes what counts as an acceptable defect.',
        ],
      },
    ],
    relevant: [
      'Your monitoring tells you what already broke rather than what is about to',
      'Network data volume has outgrown the tools reading it',
      'Downtime has a consequence beyond revenue',
    ],
  },
  {
    slug: 'cloud-migration',
    date: '2024-08',
    cover: 'cloud',
    figures: [
      ['11', 'certified engineers on the team'],
      ['On-prem → Azure', 'applications and databases'],
      ['45 days', 'post-cutover standby'],
    ],
    anon: 'A US telecommunications company',
    client: 'AT&T',
    named: true,
    title: 'On-premise to Azure, without a bad weekend',
    lede:
      'Application and database migration to Azure, with the environments built as code rather than clicked together.',
    facts: [
      ['Sector', 'Telecommunications'],
      ['Region', 'United States'],
      ['Scope', 'Migration strategy, architecture, provisioning, cutover, validation'],
    ],
    sections: [
      {
        h: 'The problem',
        p: [
          'On-premise infrastructure was getting more expensive to maintain, less reliable than the business needed, and slow to provision — which meant development and testing waited on environments rather than the other way round.',
        ],
      },
      {
        h: 'How it ran',
        p: [
          'Discovery first: how each application actually worked, what the infrastructure genuinely required, and how the on-premise architecture compared with what Azure could do with scale sets, availability sets and zones. That produced a deployment design document with sizing and cost projections before anything moved.',
          'Then a proof of concept deployed by hand to prove the application ran, environments provisioned with Terraform and images built with Packer so they were reproducible, database migration with replication to keep downtime short, and traffic switched at cutover.',
          'Validation covered smoke testing, migration assessment and connectivity. The team stayed on standby for 45 days afterwards, which is the period when migration problems actually surface.',
        ],
      },
      {
        h: 'Why it matters',
        p: [
          'The failure mode of a cloud migration is not the cutover weekend. It is the six months afterwards, when nobody can reproduce an environment because it was built by hand and the person who built it has moved on.',
        ],
      },
    ],
    relevant: [
      'You are paying to maintain infrastructure you no longer want to run',
      'Provisioning an environment takes days and a ticket',
      'You need the target architecture costed before you commit to it',
    ],
  },
  {
    slug: 'jira-consolidation',
    date: '2025-03',
    cover: 'jira',
    figures: [
      ['30–40%', 'cut in licence and maintenance cost'],
      ['~$2,500', 'saved per month'],
      ['Zero', 'data loss at migration'],
    ],
    anon: 'A South African insurance group',
    client: 'Hollard',
    named: true,
    title: 'Five Jira instances into one',
    lede:
      'Consolidating multiple Jira instances into a single platform — the licence saving is the headline, the reporting is the part they kept thanking us for.',
    facts: [
      ['Sector', 'Insurance'],
      ['Region', 'South Africa'],
      ['Scope', 'Migration strategy, data mapping, workflow design, training, support'],
    ],
    sections: [
      {
        h: 'The problem',
        p: [
          'Separate Jira instances had grown up around separate teams. Each carried its own licence cost and its own administrative overhead, workflows and custom fields had diverged, data was duplicated across instances, and no report could see the whole organisation at once.',
        ],
      },
      {
        h: 'What we did',
        p: [
          'Mapped and validated the data before moving any of it, then consolidated the instances into one platform. Workflows were standardised rather than transplanted — the point of consolidating is lost if five sets of divergent custom workflows arrive intact in the new instance.',
          'Redundant fields, projects and users were cleaned up on the way through, permissions and roles were rebuilt deliberately, automation replaced several manual administrative routines, and the existing tool integrations were kept working. We wrote the documentation and trained the administrators who took it over.',
        ],
      },
      {
        h: 'What came out of it',
        p: [
          'Licence and maintenance costs fell by 30 to 40 percent, around $2,500 a month at their seat count. Migration completed with no data loss and minimal downtime.',
          'The less quantifiable gain was reporting: one instance means one view of what the organisation is working on, which was not available at any price beforehand.',
        ],
      },
    ],
    relevant: [
      'You are paying for several instances of the same tool',
      'Workflows have diverged to the point where no two teams work the same way',
      'You cannot get a report that covers the whole organisation',
    ],
  },
  {
    slug: 'insurance-platform',
    date: '2025-03',
    cover: 'insurance',
    figures: [
      ['End to end', 'requirements to production'],
      ['1 team', 'BA, PM, QA and release'],
      ['Direct', 'stakeholder engagement'],
    ],
    anon: 'A South African insurance group',
    client: 'Hollard',
    named: true,
    title: 'An insurance platform, run end to end',
    lede: 'We owned the full project lifecycle, not a testing queue inside someone else’s project.',
    facts: [
      ['Sector', 'Insurance'],
      ['Region', 'South Africa'],
      ['Scope', 'Business analysis, project management, QA, production rollout'],
    ],
    sections: [
      {
        h: 'What we did',
        p: [
          'Our business analysts met the client’s stakeholders directly and gathered requirements first hand. From those we wrote the project plan and owned the delivery schedule. All project communication ran through our team rather than the client’s. We performed QA across builds, then rolled the work out to pre-production and production.',
        ],
      },
      {
        h: 'Why it matters',
        p: [
          'Most vendors our size can only show the middle of that list. Testing against someone else’s specification is a different job from meeting the business, writing the plan, and standing behind a production release.',
        ],
      },
    ],
    relevant: [
      'You have a project with no clear owner and no written requirement yet',
      'You want one team accountable from discovery to release, not three handoffs',
      'You work in a regulated sector where production rollout is the risky part',
    ],
  },
  {
    slug: 'fintech-three-platforms',
    date: '2024-11',
    cover: 'fintech',
    figures: [
      ['3', 'platforms, one team'],
      ['1 pass', 'every defect checked on all three'],
      ['Manual', 'automation deliberately out of scope'],
    ],
    anon: 'A South African payments company',
    client: 'FriendiPay',
    named: true,
    title: 'Three platforms, one QA team',
    lede: 'A payments application tested across iOS, Android and web by a single team rather than three.',
    facts: [
      ['Sector', 'Fintech, payments'],
      ['Region', 'South Africa'],
      ['Scope', 'Functional manual testing across mobile and web'],
    ],
    sections: [
      {
        h: 'What we did',
        p: [
          'We took the application on all three surfaces and ran functional testing across them. One team held the full picture of how the product behaved, so a defect found on Android was checked on iOS and web before it went back to the developers — rather than being reported three times, or missed on two of the three.',
          'Automation was not in scope. That was the right call for the product at the time, and we said so.',
        ],
      },
      {
        h: 'Why it matters',
        p: [
          'Cross-platform consistency is where most small QA functions quietly fail. The web build gets the attention, the mobile builds get a smoke test, and the defects that reach customers are the ones that only appear on one platform.',
          'It also says something about how we scope. We will tell you when automation is not yet worth building, which is most of the time before a product has a stable regression suite to automate.',
        ],
      },
    ],
    relevant: [
      'You ship a web app and native mobile apps from the same product team',
      'Your mobile builds get less testing attention than your web build',
      'You operate in payments, or any domain where a defect costs money directly',
    ],
  },
  {
    slug: 'elearning-accessibility',
    date: '2024-06',
    cover: 'accessibility',
    figures: [
      ['4', 'operating systems'],
      ['5', 'assistive technologies'],
      ['Ongoing', 'relationship, not a one-off audit'],
    ],
    anon: 'A Fortune 500 pharmaceutical company',
    client: 'Johnson & Johnson',
    named: true,
    title: 'Accessibility testing with real assistive technology',
    lede: 'Learning content tested with the screen readers people actually use, on four operating systems.',
    facts: [
      ['Sector', 'Pharmaceutical'],
      ['Scope', 'Accessibility and content QA for Articulate Storyline eLearning'],
      ['Status', 'Ongoing relationship'],
    ],
    table: {
      head: ['Platform', 'Screen reader', 'Also tested'],
      rows: [
        ['Windows', 'JAWS, NVDA', 'Keyboard navigation, zoom, dynamic text'],
        ['macOS', 'VoiceOver', 'Keyboard navigation, zoom'],
        ['iOS', 'VoiceOver', 'Dynamic text, gestures'],
        ['Android', 'TalkBack', 'Dynamic text, gestures'],
      ],
    },
    sections: [
      {
        h: 'What we did',
        p: [
          'We test Storyline eLearning content against WCAG across all four platforms using the assistive technology itself, not a contrast checker and an automated scan.',
          'The content QA goes further than checking a course against its storyboard. We review voice consistency across a whole module, whether sentences make sense, whether wording is more complex than it needs to be, and whether terminology and tone hold from slide to slide. That is editorial judgement applied at QA stage, and it is the part clients find hardest to buy anywhere.',
        ],
      },
      {
        h: 'Why it matters',
        p: [
          'If you sell into enterprise, government, healthcare or education, your customers will eventually put accessibility in the contract. Most vendors our size claim it and mean an automated scan. We can tell you what a screen reader user actually experiences in your product.',
          'Two things we are straight about: we hold no formal accessibility certifications, and we do not produce VPAT or ACR reports. We do the testing and give you the findings. If you need the formal conformance document, that part needs a certified assessor.',
        ],
      },
    ],
    relevant: [
      'Accessibility is appearing in your customer contracts or RFPs',
      'You have an automated scan passing but no idea what a screen reader user hears',
      'You build learning content, documentation, or any product used in a regulated sector',
    ],
  },
  {
    slug: 'pathology-lab-platform',
    date: '2025-08',
    cover: 'health',
    figures: [
      ['3', 'applications shipped'],
      ['3', 'milestone payments'],
      ['2', 'app stores'],
    ],
    anon: 'A diagnostics chain in Chandigarh',
    client: '',
    named: false,
    title: 'Three applications, one MVP',
    lede: 'A complete lab booking platform: two mobile apps and an admin portal, delivered against milestones.',
    facts: [
      ['Sector', 'Healthcare, diagnostics'],
      ['Scope', 'Patient app, field staff app, admin and super admin portal'],
      ['Build', 'Hybrid — one codebase for Android and iOS'],
    ],
    table: {
      head: ['Component', 'Users', 'Purpose'],
      rows: [
        ['Patient mobile app', 'Patients', 'Find a lab, book a test, arrange home sample collection'],
        ['Phlebotomist mobile app', 'Field collection staff', 'Receive assignments, confirm collections in the field'],
        ['Admin web portal', 'Lab operators and super admins', 'Manage labs, tests, bookings and staff'],
      ],
    },
    sections: [
      {
        h: 'How it ran',
        p: [
          'The MVP scope and price were agreed up front and delivered across three milestone payments. Later phases — automation, payments, partner portals, multi-city expansion — were deliberately kept out of the MVP and scoped separately, so the client had something working in front of real users before committing further budget.',
        ],
      },
      {
        h: 'Why it matters',
        p: [
          'This is the engagement to point at when someone asks whether we only test. Three interfaces, two user types in the field, and a release to both app stores, on fixed scope with money tied to delivery.',
          'A client who wants everything in the MVP gets a conversation about what has to be in it for the product to be usable, and what can wait. That conversation saves more money than any rate negotiation.',
        ],
      },
    ],
    relevant: [
      'You need something built, not just tested',
      'You want a defined MVP with milestones rather than an open-ended retainer',
      'You are shipping to both app stores with a small team',
    ],
  },
];

export const nameOf = (c) => (c.named && c.client ? c.client : c.anon);


/* Grouping for the index: newest first, clustered by year then quarter. */
export const quarterOf = (ym) => `Q${Math.floor((Number(ym.split('-')[1]) - 1) / 3) + 1}`;
export const yearOf = (ym) => ym.split('-')[0];

export function grouped() {
  const sorted = [...cases].sort((a, b) => b.date.localeCompare(a.date));
  const years = [];
  for (const c of sorted) {
    const y = yearOf(c.date);
    let entry = years.find((e) => e.year === y);
    if (!entry) { entry = { year: y, items: [] }; years.push(entry); }
    entry.items.push(c);
  }
  return years;
}
