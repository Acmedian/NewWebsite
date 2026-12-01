/* Case studies.
   Client names are OFF by default — several of these engagements reached their
   end client through partner or agency contracts, so the names stay out until
   those agreements are checked. Set `named: true` on an entry once cleared and
   the page will use `client` instead of `anon`. */

export const cases = [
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
